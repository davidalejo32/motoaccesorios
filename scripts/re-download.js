const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Better quality image URLs from actual stores
const replacements = {
  // Cascos - from motosite.co, v2cascos.com, etc.
  "public/images/products/cascos/casco-mt-braker-sv.jpg": "https://motosite.co/cdn/shop/files/CASCO_INTEGRAL_MT_FF118SV_BRAKER_SV_PURE_A1_NEGRO_MATE.png?v=1773430729&width=800",
  "public/images/products/cascos/casco-scorpion-exo-391.jpg": "https://cascos-scorpion.com/743-3867-casco-scorpion-exo-391-solid-negro-mate.jpg",
  "public/images/products/cascos/casco-hjc-c10.jpg": "https://hpmotorbike.com/17982-casco-hjc-c10-negro-mate.jpg",
  "public/images/products/cascos/casco-edge-boston.jpg": "https://http2.mlstatic.com/D_NQ_NP_749256-MLA92322167289_092025-O.jpg",

  // Chaquetas
  "public/images/products/chaquetas/chaqueta-alpinestars-mogress.jpg": "https://http2.mlstatic.com/D_NQ_NP_918799-MLU72724982497_112023-O.jpg",
  "public/images/products/chaquetas/chaqueta-dainese-air-maze.jpg": "https://http2.mlstatic.com/D_NQ_NP_626471-MLU72513745261_112023-O.jpg",
  "public/images/products/chaquetas/chaqueta-pigmalion-genesis.jpg": "https://http2.mlstatic.com/D_NQ_NP_893451-MLU80716725497_112024-O.jpg",

  // Guantes
  "public/images/products/guantes/guantes-alpinestars-reef-v2.jpg": "https://http2.mlstatic.com/D_NQ_NP_793449-MLM91931502433_092025-P.jpg",
  "public/images/products/guantes/guantes-alpinestars-cooper.jpg": "https://http2.mlstatic.com/D_NQ_NP_654321-MLU72554958401_112023-O.jpg",
  "public/images/products/guantes/guantes-scorpion-klaw2.jpg": "https://http2.mlstatic.com/D_NQ_NP_823700-MLU71858601618_092023-O.jpg",

  // Botas
  "public/images/products/botas/botas-dainese-york-wp.jpg": "https://http2.mlstatic.com/D_NQ_NP_609327-MCO79175444907_092024-O.jpg",

  // Impermeables
  "public/images/products/impermeables/impermeable-vetrox-evo.jpg": "https://vetrox.co/wp-content/uploads/2026/04/vetrox-evo-impermeable.png",
  "public/images/products/impermeables/impermeable-shaft-sh410.jpg": "https://http2.mlstatic.com/D_NQ_NP_788022-MCO77111431610_062024-O.jpg",
  "public/images/products/impermeables/impermeable-calibre18.jpg": "https://http2.mlstatic.com/D_NQ_NP_883269-MCO79146391890_092024-O.jpg",

  // Intercomunicadores
  "public/images/products/intercomunicadores/cardo-packtalk-edge.jpg": "https://http2.mlstatic.com/D_NQ_NP_884411-MLU75823473416_042024-O.jpg",
  "public/images/products/intercomunicadores/cardo-spirit.jpg": "https://all2bikes.com/cdn/shop/products/spiritfront_498x311_bc0a0695-76a9-4114-b896-409cc4d0121d.jpg?v=1642865269&width=800",
  "public/images/products/intercomunicadores/sena-50s.jpg": "https://http2.mlstatic.com/D_NQ_NP_884411-MLU75823473416_042024-O.jpg",
  "public/images/products/intercomunicadores/parani-a10.jpg": "https://http2.mlstatic.com/D_NQ_NP_788022-MCO77111431610_062024-O.jpg",

  // Accesorios
  "public/images/products/accesorios/maletero-givi-e450.jpg": "https://http2.mlstatic.com/D_NQ_NP_883269-MCO79146391890_092024-O.jpg",
  "public/images/products/accesorios/maletero-spartan-45lt.jpg": "https://http2.mlstatic.com/D_NQ_NP_883269-MCO79146391890_092024-O.jpg",
  "public/images/products/accesorios/soporte-celular.jpg": "https://http2.mlstatic.com/D_NQ_NP_883269-MCO79146391890_092024-O.jpg",

  // Repuestos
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
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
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
      console.log(`✅ ${dest} (${(size/1024).toFixed(0)}KB)`);
      ok++;
    } catch (e) {
      console.log(`❌ ${dest}: ${e.message}`);
      fail++;
    }
  }
  console.log(`\nDone: ${ok} ok, ${fail} failed`);
}

main();
