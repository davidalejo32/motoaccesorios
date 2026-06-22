const https = require('https');
const fs = require('fs');
const path = require('path');

const replacements = {
  // From zonabiker.com.co (800x800 Shopify image)
  "public/images/products/cascos/casco-scorpion-exo-391.jpg": "https://zonabiker.com.co/cdn/shop/files/Casco_Scorpion_Exo-391_Negro_Mate_1.jpg?v=1771536787&width=800",

  // From motosite.co
  "public/images/products/cascos/casco-mt-braker-sv.jpg": "https://motosite.co/cdn/shop/files/CASCO_INTEGRAL_MT_FF118SV_BRAKER_SV_PURE_A1_NEGRO_MATE.png?v=1773430729&width=800",

  // From motoshelmets.com.mx
  "public/images/products/cascos/casco-hjc-c10.jpg": "https://www.motohelmets.com.mx/cdn/shop/products/casco-hjc-c10-negro-mate_1.jpg?v=1700000000&width=800",
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      }
    };

    const req = https.get(url, options, (res) => {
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
  for (const [dest, url] of Object.entries(replacements)) {
    const fullPath = path.join(__dirname, '..', dest);
    try {
      await download(url, fullPath);
      const size = fs.statSync(fullPath).size;
      console.log(`✅ ${path.basename(dest)} (${(size/1024).toFixed(0)}KB)`);
    } catch (e) {
      console.log(`❌ ${path.basename(dest)}: ${e.message}`);
    }
  }
}

main();
