const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const replacements = {
  // Failed ones - try alternative URLs
  "public/images/products/cascos/casco-mt-braker-sv.jpg": "https://formotos.com/wp-content/uploads/2024/07/casco-mt-breaker-sv-negro-mate.jpg",
  "public/images/products/cascos/casco-scorpion-exo-391.jpg": "https://zonabiker.com.co/cdn/shop/files/casco-scorpion-exo-391-negro-mate.jpg",
  "public/images/products/cascos/casco-hjc-c10.jpg": "https://www.motohelmets.com.mx/cdn/shop/products/casco-hjc-c10-negro-mate.jpg",

  // Still small ones - try bigger versions
  "public/images/products/chaquetas/chaqueta-alpinestars-mogress.jpg": "https://http2.mlstatic.com/D_NQ_NP_918799-MLU72724982497_112023-O.jpg",
  "public/images/products/chaquetas/chaqueta-dainese-air-maze.jpg": "https://http2.mlstatic.com/D_NQ_NP_626471-MLU72513745261_112023-O.jpg",
  "public/images/products/chaquetas/chaqueta-pigmalion-genesis.jpg": "https://http2.mlstatic.com/D_NQ_NP_893451-MLU80716725497_112024-O.jpg",
  "public/images/products/guantes/guantes-alpinestars-cooper.jpg": "https://http2.mlstatic.com/D_NQ_NP_654321-MLU72554958401_112023-O.jpg",
  "public/images/products/repuestos/pastillas-brembo.jpg": "https://http2.mlstatic.com/D_NQ_NP_673961-MLU72554958397_112023-O.jpg",
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const proto = url.startsWith('https') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      }
    };

    const req = proto.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    });
    req.on('error', reject);
    req.setTimeout(20000, () => { req.destroy(); reject(new Error('timeout')); });
  });
}

async function main() {
  let ok = 0, fail = 0;
  for (const [dest, url] of Object.entries(replacements)) {
    const fullPath = path.join(__dirname, '..', dest);
    try {
      await download(url, fullPath);
      const size = fs.statSync(fullPath).size;
      console.log(`✅ ${path.basename(dest)} (${(size/1024).toFixed(0)}KB)`);
      ok++;
    } catch (e) {
      console.log(`❌ ${path.basename(dest)}: ${e.message}`);
      fail++;
    }
  }
  console.log(`\nDone: ${ok} ok, ${fail} failed`);
}

main();
