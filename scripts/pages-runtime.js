(() => {
  const assetManager = window.spine.AssetManager;
  const originalDownload = assetManager.downloadText;

  assetManager.downloadText = function (url, success, error) {
    if (!/\/(?:story_l2d|login_screen)\/[^?]+\.json$/.test(url)) {
      return originalDownload(url, success, error);
    }

    fetch(`${url}.gz`).then(async response => {
      if (!response.ok) throw new Error(`Animation download returned HTTP ${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return new TextDecoder().decode(bytes);
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).text();
    }).then(success, failure => error(0, failure.message));
  };
})();
