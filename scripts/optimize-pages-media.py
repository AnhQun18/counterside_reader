import gzip
import json
import os
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path, PurePosixPath

from imageio_ffmpeg import get_ffmpeg_exe
from PIL import Image


source, output = map(Path, sys.argv[1:])
manifest = json.load(sys.stdin)
ffmpeg = get_ffmpeg_exe()
workers = min(os.cpu_count() or 2, 6)
backgrounds = manifest['restoredBackgrounds']
inputs = ['intro.mp4', *manifest['music'], *backgrounds.values()]
for model in manifest['models']:
    inputs.extend([model + '.json', model + '.atlas'])
for relative in inputs:
    if not (source / relative).is_file():
        raise FileNotFoundError(source / relative)


def write(relative, content):
    path = output / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(content)


def convert_model(model):
    skeleton = model + '.json'
    write(skeleton + '.gz', gzip.compress((source / skeleton).read_bytes(), compresslevel=6, mtime=0))

    atlas = model + '.atlas'
    directory = PurePosixPath(model).parent
    lines = (source / atlas).read_text(encoding='utf-8').splitlines(keepends=True)
    for index, line in enumerate(lines):
        page = line.strip()
        if not page.endswith('.png'):
            continue
        texture = directory / page
        # Atlas coordinates still refer to the original texture dimensions.
        with Image.open(source / texture) as image:
            encoded = BytesIO()
            image.save(encoded, format='WEBP', quality=75, method=3, exact=True)
        write(texture.with_suffix('.webp'), encoded.getvalue())
        lines[index] = line.replace(page, texture.with_suffix('.webp').name, 1)
    write(atlas, ''.join(lines).encode())


def encode(relative, options):
    target = output / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        ffmpeg, '-nostdin', '-hide_banner', '-loglevel', 'error', '-threads', '1', '-i', str(source / relative),
        *options, '-threads', '1', str(target),
    ], check=True)


def convert_music(relative):
    encode(relative, ['-vn', '-c:a', 'libvorbis', '-ac', '1', '-ar', '24000', '-b:a', '32k'])


def convert_comic(path):
    relative = path.relative_to(source)
    with Image.open(path) as image:
        image.thumbnail((560, image.height), Image.Resampling.LANCZOS)
        encoded = BytesIO()
        image.save(encoded, format='WEBP', quality=68, method=2)
    if encoded.tell() >= path.stat().st_size:
        target = output / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, target)
    else:
        write(relative, encoded.getvalue())


for destination, original in backgrounds.items():
    with Image.open(source / original) as image:
        encoded = BytesIO()
        image.save(encoded, format='WEBP', lossless=True, exact=True)
    write(destination, encoded.getvalue())

encode('intro.mp4', [
    '-vf', r'scale=min(720\,iw):-2,fps=24', '-c:v', 'libx264', '-crf', '28', '-preset', 'fast',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart',
])
print('Encoded the opening video.', flush=True)

with ThreadPoolExecutor(max_workers=workers) as pool:
    for _ in pool.map(convert_model, manifest['models']):
        pass
    print(f"Optimized {len(manifest['models'])} animated models.", flush=True)
    for _ in pool.map(convert_music, manifest['music']):
        pass
    print(f"Encoded {len(manifest['music'])} music tracks.", flush=True)
    comics = [path for directory in ('comics_en', 'comics_kr') for path in (source / directory).rglob('*.webp')]
    for _ in pool.map(convert_comic, comics):
        pass
    print(f'Prepared {len(comics)} comic images.', flush=True)
