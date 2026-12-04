"""Translate an extracted Vietnamese corpus with local CTranslate2 models."""

import argparse
from collections import defaultdict
from itertools import batched
import json
from pathlib import Path
import time

import ctranslate2
import sentencepiece


NLLB_CODES = {"KOREA": "kor_Hang", "JPN": "jpn_Jpan", "TWN": "zho_Hant"}


def translate_group(records, model_dir, threads):
    language = records[0][0]
    marian = language == "ENG"
    folder = model_dir / ("marian" if marian else "nllb")
    source = sentencepiece.SentencePieceProcessor(
        model_file=str(folder / ("source.spm" if marian else "sentencepiece.bpe.model"))
    )
    target = sentencepiece.SentencePieceProcessor(model_file=str(folder / "target.spm")) if marian else source
    model = ctranslate2.Translator(str(folder), compute_type="int8", intra_threads=threads)

    def decode(result):
        pieces = result.hypotheses[0]
        return target.decode(pieces if marian else pieces[1:]).strip()

    # Similar input lengths keep batched decoding efficient.
    for batch in batched(sorted(records, key=lambda record: len(record[1])), 512):
        phrases = source.encode([record[1] for record in batch], out_type=str)
        prefix = ">>vie<<" if marian else NLLB_CODES[language]
        inputs = [[prefix, *phrase, "</s>"] for phrase in phrases]
        options = {"target_prefix": [["vie_Latn"]] * len(inputs)} if not marian else {}
        results = model.translate_batch(
            inputs, max_batch_size=96, beam_size=1, replace_unknowns=True,
            max_input_length=512, max_decoding_length=256, **options,
        )
        completed = []
        for index, ((code, original), result) in enumerate(zip(batch, results, strict=True)):
            text = decode(result)
            if not text or "\ufffd" in text or "\u2047" in text:
                if not any(char.isalpha() for char in original):
                    text = original
                else:
                    retry_options = {} if marian else {"target_prefix": [["vie_Latn"]]}
                    text = decode(model.translate_batch(
                        [inputs[index]], beam_size=4, replace_unknowns=True,
                        max_input_length=512, max_decoding_length=256, **retry_options,
                    )[0])
            if text and "\ufffd" not in text and "\u2047" not in text:
                completed.append((code, original, text))
            else:
                print("Could not translate:", json.dumps([code, original]), flush=True)
        yield completed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("work", type=Path)
    parser.add_argument("--threads", type=int, default=4)
    args = parser.parse_args()

    output = args.work / "translated.jsonl"
    completed = set()
    if output.exists():
        with output.open("r+b") as stream:
            while line := stream.readline():
                if not line.endswith(b"\n"):
                    stream.truncate(stream.tell() - len(line))
                    break
                language, source, _ = json.loads(line)
                completed.add((language, source))

    pending = defaultdict(list)
    with (args.work / "source.jsonl").open(encoding="utf-8") as stream:
        for line in stream:
            language, source = json.loads(line)
            if (language, source) not in completed:
                pending[language].append((language, source))

    done = len(completed)
    total = done + sum(map(len, pending.values()))
    start = time.monotonic()
    print(f"Reusing {done:,} translations. Remaining: {total - done:,}.", flush=True)
    with output.open("a", encoding="utf-8", newline="\n") as stream:
        for language, records in sorted(pending.items()):
            print(f"{language}: {len(records):,} phrases", flush=True)
            for batch in translate_group(records, args.work, args.threads):
                for item in batch:
                    stream.write(json.dumps(item, ensure_ascii=False) + "\n")
                stream.flush()
                done += len(batch)
                elapsed = time.monotonic() - start
                rate = (done - len(completed)) / elapsed
                remaining = (total - done) / rate / 60
                print(f"{done:,}/{total:,}, {rate:.1f} phrases/s, ~{remaining:.0f} min remaining", flush=True)


if __name__ == "__main__":
    main()
