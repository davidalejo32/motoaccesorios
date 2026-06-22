const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const imageDir = path.join(__dirname, '..', 'public', 'images', 'products');

const products = [
  // CASCOS
  { file: 'cascos/casco-mt-thunder-4-sv.jpg', url: 'https://motosite.co/cdn/shop/files/CASCO_INTEGRAL_MT_FF118SV_THUNDER_4_SV_PURE_A1_NEGRO_MATE.png?v=1773430729' },
  { file: 'cascos/casco-mt-braker-sv.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYBDALYcHrkpNKlsKYQhYVQvBRUSmfTdCXHw&s' },
  { file: 'cascos/casco-spartan-draken.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_981682-MLA92928404617_092025-O.webp' },
  { file: 'cascos/casco-spartan-panther.jpg', url: 'https://media.falabella.com/falabellaCO/154745697_01/w=1500,h=1500,fit=cover' },
  { file: 'cascos/casco-scorpion-exo-391.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJQj5X4qztAlnXeFPusaTsqTqblOreaj5Fdw&s' },
  { file: 'cascos/casco-hjc-c10.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbZGgA-ijsOQsDlReX-jwncyeJ1BAY5HsuNQ&s' },
  { file: 'cascos/casco-edge-boston.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_749256-MLA92322167289_092025-O.webp' },
  { file: 'cascos/casco-mt-stinger-2.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq9p25RrsqkLY6Mj7IzDEepZ3Ol63OnvdR4w&s' },
  // CHAQUETAS
  { file: 'chaquetas/chaqueta-alpinestars-mogress.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAciOUOS39RmW2v1gzBFuNaY8zzcFrP5SGOg&s' },
  { file: 'chaquetas/chaqueta-revit-flare-3.jpg', url: 'https://all2bikes.com/cdn/shop/files/091224093911_83598068084808799.jpg?v=1743718373' },
  { file: 'chaquetas/chaqueta-dainese-air-maze.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa9Gl08UXqVd1PxC2Q-OlSdF2Std2fiK4tVA&s' },
  { file: 'chaquetas/chaqueta-ls2-commuter.jpg', url: 'https://www.ls2colombia.com/wp-content/uploads/LS2-COMMUTER_MAN_01.png' },
  { file: 'chaquetas/chaqueta-pigmalion-genesis.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTun5YGC2ZXjLMKw7fFOfYczJrzliC3Jst-eA&s' },
  // GUANTES
  { file: 'guantes/guantes-alpinestars-reef-v2.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN5iN-qZpCeP8FyDZSt2w5LNicluLj1wA_Kg&s' },
  { file: 'guantes/guantes-alpinestars-sp3.jpg', url: 'https://all2bikes.com/cdn/shop/files/alpinestars_sp3_gloves_1800x1800_2.jpg?v=1743774656&width=1800' },
  { file: 'guantes/guantes-dainese-air-maze.jpg', url: 'https://http2.mlstatic.com/D_Q_NP_2X_793449-MLM91931502433_092025-P.webp' },
  { file: 'guantes/guantes-spartan-treviso.jpg', url: 'https://myspartanhelmets.com/wp-content/uploads/spartan-guante-treviso-amarillo-03-600x600.webp' },
  { file: 'guantes/guantes-alpinestars-bogota.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_823700-MLU71858601618_092023-O.webp' },
  { file: 'guantes/guantes-alpinestars-cooper.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSJXM5U7Sy40KdKOoWuV8eEn7Z7Mr5xWTPhw&s' },
  { file: 'guantes/guantes-scorpion-klaw2.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMeKj6rZI8wkQfVECSX8NqxuHUX7o50sbacQ&s' },
  // BOTAS
  { file: 'botas/botas-alpinestars-cr-x.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_609327-MCO79175444907_092024-O.webp' },
  { file: 'botas/botas-dainese-york-wp.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBm5nFDeY0t9I9e3F3gYxjlaP-5vXo1AguzQ&s' },
  { file: 'botas/botas-alpinestars-smx6.jpg', url: 'https://all2bikes.com/products/botas-alpinestars-smx-6-v3?srsltid=AfmBOorUkr2aOlc8ZrQdC-D2kCxUaEj0-FeQUh04I9o8mwiRBNnGZHVz' },
  // IMPERMEABLES
  { file: 'impermeables/impermeable-vetrox-premium.jpg', url: 'https://vetrox.co/wp-content/uploads/2026/04/vetrox-evo-impermeable.png' },
  { file: 'impermeables/impermeable-vetrox-evo.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV_byqRAnWJ9vo-y1vsUHW_hDdGElxQlARaQ&s' },
  { file: 'impermeables/impermeable-shaft-sh410.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkqiVxx8Hh641o0OV5bBPblflTEcM_mC_naw&s' },
  { file: 'impermeables/impermeable-calibre18.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfB53Ry0Bz4ZZR0FVUPJt-JqZ_6OgQ6wCSjg&s' },
  // INTERCOMUNICADORES
  { file: 'intercomunicadores/cardo-packtalk-edge.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzhN6ndwanedrjdXkoJrQDekJKNpqi6gM26w&s' },
  { file: 'intercomunicadores/sena-50s.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5D3xHng8empf-CLf5Qq8-CnJESuHWSTAE2w&s' },
  { file: 'intercomunicadores/cardo-freecom-2x.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_884411-MLU75823473416_042024-O.webp' },
  { file: 'intercomunicadores/cardo-spirit.jpg', url: 'https://all2bikes.com/cdn/shop/products/spiritfront_498x311_bc0a0695-76a9-4114-b896-409cc4d0121d.jpg?v=1642865269&width=498' },
  { file: 'intercomunicadores/parani-a10.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_788022-MCO77111431610_062024-O.webp' },
  { file: 'intercomunicadores/sena-5s.jpg', url: 'https://www.sena.com/wp-content/uploads/2023/12/5s_main.png' },
  // ACCESORIOS
  { file: 'accesorios/maletero-givi-e450.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsJtqEOWADVqbH8Gtsh3LfZ-WY9OebiALtnA&s' },
  { file: 'accesorios/maletero-spartan-45lt.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQffgDo90lrS3wAKAdgMnFQDGayouOcpu_9uw&s' },
  { file: 'accesorios/soporte-celular.jpg', url: 'https://http2.mlstatic.com/D_NQ_NP_883269-MCO79146391890_092024-O.webp' },
  // REPUESTOS
  { file: 'repuestos/pastillas-brembo.jpg', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMXUDrWrMf_PLFonDeM2XuaR2jSPWM9FhQpw&s' },
  { file: 'repuestos/aceite-motul-5100.jpg', url: 'https://www.americanmotos.com/cdn/shop/files/MOTUL510010W-404T1L.jpg?v=1700286720' },
];

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const request = protocol.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
      },
      timeout: 15000,
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        fs.writeFileSync(filepath, buffer);
        resolve(filepath);
      });
      response.on('error', reject);
    });
    request.on('error', reject);
    request.on('timeout', () => {
      request.destroy();
      reject(new Error(`Timeout for ${url}`));
    });
  });
}

async function main() {
  console.log('Descargando 38 imagenes de productos...\n');

  let success = 0;
  let failed = 0;

  for (const [i, prod] of products.entries()) {
    const filepath = path.join(imageDir, prod.file);
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    try {
      process.stdout.write(`[${i + 1}/38] ${prod.file}...`);
      await downloadImage(prod.url, filepath);
      const size = fs.statSync(filepath).size;
      console.log(` OK (${(size / 1024).toFixed(1)} KB)`);
      success++;
    } catch (error) {
      console.log(` FALLO: ${error.message}`);
      failed++;
    }
  }

  console.log(`\n✅ Descargadas: ${success}`);
  if (failed > 0) console.log(`❌ Fallidas: ${failed}`);
}

main();
