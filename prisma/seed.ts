import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Semillando base de datos con productos reales colombianos...");

  await prisma.favoritos.deleteMany();
  await prisma.resenas.deleteMany();
  await prisma.pago_pedido.deleteMany();
  await prisma.pedidos_items.deleteMany();
  await prisma.pedidos.deleteMany();
  await prisma.carrito.deleteMany();
  await prisma.direcciones_usuario.deleteMany();
  await prisma.imagenes_producto.deleteMany();
  await prisma.variantes_producto.deleteMany();
  await prisma.productos.deleteMany();
  await prisma.categorias.deleteMany();
  await prisma.marcas.deleteMany();
  await prisma.usuarios.deleteMany();

  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.usuarios.create({
    data: {
      nombre: "Administrador",
      email: "admin@motoacc.com",
      contrasena: adminPassword,
      telefono: "+57 300 000 0000",
      rol: "ADMINISTRADOR",
      puntos_lealtad: 0,
    },
  });

  const userPassword = await bcrypt.hash("usuario123", 12);
  await prisma.usuarios.create({
    data: {
      nombre: "Carlos Rodríguez",
      email: "carlos@ejemplo.com",
      contrasena: userPassword,
      telefono: "+57 310 123 4567",
      direccion: "Carrera 7 #45-12, Chapinero",
      ciudad: "Bogotá",
      codigo_postal: "110311",
      pais: "Colombia",
      rol: "COMPRADOR",
      puntos_lealtad: 8500,
    },
  });

  await prisma.usuarios.create({
    data: {
      nombre: "María López",
      email: "maria@ejemplo.com",
      contrasena: userPassword,
      telefono: "+57 320 987 6543",
      direccion: "Calle 10 #5-30, El Poblado",
      ciudad: "Medellín",
      codigo_postal: "050021",
      pais: "Colombia",
      rol: "COMPRADOR",
      puntos_lealtad: 15200,
    },
  });

  console.log("✅ Usuarios creados");

  const catCascos = await prisma.categorias.create({
    data: {
      nombre: "Cascos",
      slug: "cascos",
      descripcion: "Cascos integrales, abiertos, modulares y semijgos certificados DOT/ECE",
      imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    },
  });

  const catChaquetas = await prisma.categorias.create({
    data: {
      nombre: "Chaquetas",
      slug: "chaquetas",
      descripcion: "Chaquetas de cuero, textile, impermeables y cortavientos para moto",
      imagen: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    },
  });

  const catGuantes = await prisma.categorias.create({
    data: {
      nombre: "Guantes",
      slug: "guantes",
      descripcion: "Guantes de verano, invierno, impermeables y deportivos",
      imagen: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80",
    },
  });

  const catBotas = await prisma.categorias.create({
    data: {
      nombre: "Botas",
      slug: "botas",
      descripcion: "Botas de moto para touring, ciudad, pista y off-road",
      imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    },
  });

  const catImpermeables = await prisma.categorias.create({
    data: {
      nombre: "Impermeables",
      slug: "impermeables",
      descripcion: "Conjuntos impermeables chaqueta + pantalón para lluvia",
      imagen: "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?w=800&q=80",
    },
  });

  const catAccesorios = await prisma.categorias.create({
    data: {
      nombre: "Accesorios",
      slug: "accesorios",
      descripcion: "Maleteros, soportes celulares, visores, fundas y más",
      imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    },
  });

  const catElectronica = await prisma.categorias.create({
    data: {
      nombre: "Intercomunicadores",
      slug: "intercomunicadores",
      descripcion: "Bluetooth, Mesh, para llamadas y música en moto",
      imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    },
  });

  const catRepuestos = await prisma.categorias.create({
    data: {
      nombre: "Repuestos y Mantenimiento",
      slug: "repuestos-mantenimiento",
      descripcion: "Aceites, frenos, cadenas, baterías y más",
      imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    },
  });

  console.log("✅ Categorías creadas");

  const marcaMt = await prisma.marcas.create({ data: { nombre: "MT HELMETS", website: "https://mthelmets.com" } });
  const marcaSpartan = await prisma.marcas.create({ data: { nombre: "SPARTAN", website: "https://spartanhelmets.com" } });
  const marcaEdge = await prisma.marcas.create({ data: { nombre: "EDGE", website: "https://edgehelmets.com.co" } });
  const marcaScorpion = await prisma.marcas.create({ data: { nombre: "SCORPION", website: "https://scorpionusa.com" } });
  const marcaHjc = await prisma.marcas.create({ data: { nombre: "HJC", website: "https://helmets.hjc.com" } });
  const marcaAlpinestars = await prisma.marcas.create({ data: { nombre: "ALPINESTARS", website: "https://alpinestars.com" } });
  const marcaDainese = await prisma.marcas.create({ data: { nombre: "DAINESE", website: "https://dainese.com" } });
  const marcaRevit = await prisma.marcas.create({ data: { nombre: "REV'IT!", website: "https://revitsport.com" } });
  const marcaFive = await prisma.marcas.create({ data: { nombre: "FIVE", website: "https://five-gloves.com" } });
  const marcaAcerbis = await prisma.marcas.create({ data: { nombre: "ACERBIS", website: "https://acerbis.com" } });
  const marcaCardo = await prisma.marcas.create({ data: { nombre: "CARDO", website: "https://cardosystems.com" } });
  const marcaSena = await prisma.marcas.create({ data: { nombre: "SENA", website: "https://sena.com" } });
  const marcaParani = await prisma.marcas.create({ data: { nombre: "PARANI", website: "https://parani.com" } });
  const marcaGivi = await prisma.marcas.create({ data: { nombre: "GIVI", website: "https://givi.com" } });
  const marcaVetrox = await prisma.marcas.create({ data: { nombre: "VETROX", website: "https://vetrox.co" } });
  const marcaShaft = await prisma.marcas.create({ data: { nombre: "SHAFT", website: "https://shaft.com.co" } });
  const marcaMotul = await prisma.marcas.create({ data: { nombre: "MOTUL", website: "https://motul.com" } });
  const marcaBrembo = await prisma.marcas.create({ data: { nombre: "BREMBO", website: "https://brembo.com" } });
  const marcaLs2 = await prisma.marcas.create({ data: { nombre: "LS2", website: "https://ls2helmets.com" } });
  const marcaPigmalion = await prisma.marcas.create({ data: { nombre: "PIGMALION", website: "https://pigmalion.com.co" } });
  const marcaCalibre = await prisma.marcas.create({ data: { nombre: "CALIBRE 18", website: "https://selladosdecolombia.com" } });

  console.log("✅ Marcas creadas");

  const productos = [
    // ========== CASCOS ==========
    {
      nombre: "Casco MT Thunder 4 SV Negro Mate",
      slug: "casco-mt-thunder-4-sv-negro-mate",
      descripcion: "Casco integral MT Helmets certificado ECE 22.06 y DOT. Carcasa de fibra de vidrio, doble visor (transparente y oscuro), sistema de ventilación ajustable. Incluye tula. Marca española con alta presencia en Colombia.",
      descripcion_corta: "Casco integral certificado ECE 22.06 con doble visor",
      precio: 749000,
      stock: 12,
      sku: "MT-THUNDER4-BK",
      imagen_principal: "/images/products/cascos/casco-mt-thunder-4-sv.jpg",
      destacado: true,
      categoriaId: catCascos.id,
      marcaId: marcaMt.id,
    },
    {
      nombre: "Casco MT Braker SV Negro Mate",
      slug: "casco-mt-braker-sv-negro-mate",
      descripcion: "Casco integral con certificación ECE 22.06 y 5 estrellas SHARP. Visor solar integrado, doble certificación DOT/ECE. Carcasa ligera de composite. Ideal para touring y ciudad.",
      descripcion_corta: "Casco integral 5 estrellas SHARP con visor solar",
      precio: 619000,
      stock: 15,
      sku: "MT-BRAKER-BK",
      imagen_principal: "/images/products/cascos/casco-mt-braker-sv.jpg",
      destacado: true,
      categoriaId: catCascos.id,
      marcaId: marcaMt.id,
    },
    {
      nombre: "Casco Spartan Draken ECE2206 Solid",
      slug: "casco-spartan-draken-ece2206-solid",
      descripcion: "Casco integral certificado ECE 22.06 con doble visor. Carcasa de policarbonato, sistema de ventilación canalizado, forro interior desmontable y lavable. Incluye visor adicional.",
      descripcion_corta: "Casco integral ECE 22.06 con doble visor incluido",
      precio: 339900,
      stock: 20,
      sku: "SPARTAN-DRAKEN-BK",
      imagen_principal: "/images/products/cascos/casco-spartan-draken.jpg",
      destacado: false,
      categoriaId: catCascos.id,
      marcaId: marcaSpartan.id,
    },
    {
      nombre: "Casco Spartan Panther ECE2206 Doble Visor",
      slug: "casco-spartan-panther-ece2206-doble-visor",
      descripcion: "Casco integral con certificación ECE 22.06, doble visor (interno solar + externo transparente). Diseño aerodinámico, ventilación ajustable. Excelente relación calidad-precio.",
      descripcion_corta: "Casco integral ECE 22.06 con doble visor y diseño aerodinámico",
      precio: 409900,
      stock: 18,
      sku: "SPARTAN-PANTHER-BK",
      imagen_principal: "/images/products/cascos/casco-spartan-panther.jpg",
      destacado: true,
      categoriaId: catCascos.id,
      marcaId: marcaSpartan.id,
    },
    {
      nombre: "Casco Scorpion EXO 391 Solid Negro Mate",
      slug: "casco-scorpion-exo-391-solid-negro-mate",
      descripcion: "Casco integral Scorpion con certificación ECE 22.06. Carcasa TCT composite, visor anti-rayones con sistema Ellip-Tec, ventilación Multi-Channel. Forro antibacteriano KwikWick.",
      descripcion_corta: "Casco integral Scorpion con carcasa TCT composite",
      precio: 650000,
      stock: 8,
      sku: "SCORPION-EXO391-BK",
      imagen_principal: "/images/products/cascos/casco-scorpion-exo-391.jpg",
      destacado: false,
      categoriaId: catCascos.id,
      marcaId: marcaScorpion.id,
    },
    {
      nombre: "Casco HJC C10 Solid Negro Mate",
      slug: "casco-hjc-c10-solid-negro-mate",
      descripcion: "Casco integral HJC con certificación DOT. Carcasa de policarbonato ligero, visor PCS (Pull-down Sun Shield), ventilación Super Channel. Marca coreana de alta calidad.",
      descripcion_corta: "Casco integral HJC con visor solar integrado",
      precio: 620000,
      stock: 10,
      sku: "HJC-C10-BK",
      imagen_principal: "/images/products/cascos/casco-hjc-c10.jpg",
      destacado: false,
      categoriaId: catCascos.id,
      marcaId: marcaHjc.id,
    },
    {
      nombre: "Casco Edge Abatible Boston Negro",
      slug: "casco-edge-abatible-boston-negro",
      descripcion: "Casco abatible (modular) EDGE con certificación DOT y ECE. Sistema de visera fácil cambio, ventilación ajustable, forro removible. Marca con presencia en 15 países de Latinoamérica.",
      descripcion_corta: "Casco abatible EDGE certificado DOT/ECE",
      precio: 375000,
      stock: 14,
      sku: "EDGE-BOSTON-BK",
      imagen_principal: "/images/products/cascos/casco-edge-boston.jpg",
      destacado: false,
      categoriaId: catCascos.id,
      marcaId: marcaEdge.id,
    },
    {
      nombre: "Casco MT Stinger 2 ECE2206 5 Estrellas SHARP",
      slug: "casco-mt-stinger-2-ece2206",
      descripcion: "Casco integral MT con certificación ECE 22.06 y 5 estrellas SHARP. Carcasa de policarbonato, doble visor, sistema de ventilación canalizado. Excelente protección homologada.",
      descripcion_corta: "Casco integral 5 estrellas SHARP certificado ECE 22.06",
      precio: 429900,
      stock: 16,
      sku: "MT-STINGER2-BK",
      imagen_principal: "/images/products/cascos/casco-mt-stinger-2.jpg",
      destacado: true,
      categoriaId: catCascos.id,
      marcaId: marcaMt.id,
    },

    // ========== CHAQUETAS ==========
    {
      nombre: "Chaqueta Alpinestars Mogress Negro",
      slug: "chaqueta-alpinestars-mogress-negro",
      descripcion: "Chaqueta deportiva textil con malla de ventilación, protecciones CE nivel 2 en hombros y codos. Paneles stretch, sistema de ventilación climática, diseño ergonómico para máxima movilidad.",
      descripcion_corta: "Chaqueta deportiva ventilada con protecciones CE nivel 2",
      precio: 1500000,
      stock: 6,
      sku: "ALP-MOGRESS-BK",
      imagen_principal: "/images/products/chaquetas/chaqueta-alpinestars-mogress.jpg",
      destacado: true,
      categoriaId: catChaquetas.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Chaqueta Rev'It! Flare 3 H2O Gris",
      slug: "chaqueta-revit-flare-3-h2o-gris",
      descripcion: "Chaqueta textil touring impermeable con membrana Hydratex. Protecciones CE nivel 2 en hombros y codos, múltiples bolsillos, ajustes ergonómicos. Para clima variable colombiano.",
      descripcion_corta: "Chaqueta touring impermeable con membrana Hydratex",
      precio: 1300000,
      stock: 5,
      sku: "REV-FLARE3-GR",
      imagen_principal: "/images/products/chaquetas/chaqueta-revit-flare-3.jpg",
      destacado: false,
      categoriaId: catChaquetas.id,
      marcaId: marcaRevit.id,
    },
    {
      nombre: "Chaqueta Dainese Air Frame 3 Tex Negro",
      slug: "chaqueta-dainese-air-maze-negro",
      descripcion: "Chaqueta textil deportiva con malla de ventilación completa Dainese Air Frame. Protecciones CE nivel 1 en hombros y codos, diseño aerodinámico, sistema de ajuste microelástico. Ideal para clima cálido.",
      descripcion_corta: "Chaqueta textil ventilada para clima cálido",
      precio: 1100000,
      stock: 8,
      sku: "DAI-AIRMAZE-BK",
      imagen_principal: "/images/products/chaquetas/chaqueta-dainese-air-maze.jpg",
      destacado: false,
      categoriaId: catChaquetas.id,
      marcaId: marcaDainese.id,
    },
    {
      nombre: "Chaqueta LS2 Commuter Man Impermeable",
      slug: "chaqueta-ls2-commuter-man-impermeable",
      descripcion: "Chaqueta impermeable para ciudad con protecciones incorporadas en hombros y codos. Material resistente al agua y al viento, diseño moderno y discreto. Ideal para motociclista urbano.",
      descripcion_corta: "Chaqueta impermeable urbana con protecciones",
      precio: 149900,
      stock: 25,
      sku: "LS2-COMMUTER-BK",
      imagen_principal: "/images/products/chaquetas/chaqueta-ls2-commuter.jpg",
      destacado: true,
      categoriaId: catChaquetas.id,
      marcaId: marcaLs2.id,
    },
    {
      nombre: "Chaqueta Pigmalion Genesis Pro Invierno Mujer",
      slug: "chaqueta-pigmalion-genesis-pro-mujer",
      descripcion: "Chaqueta térmica para mujer con forro polar, protecciones CE en hombros y codos, sistema de ventilación y diseño ergonómico. Especial para clima frío de montaña.",
      descripcion_corta: "Chaqueta térmica mujer con forro polar y protecciones CE",
      precio: 439000,
      stock: 10,
      sku: "PIGM-GENESIS-MUJ",
      imagen_principal: "/images/products/chaquetas/chaqueta-pigmalion-genesis.jpg",
      destacado: false,
      categoriaId: catChaquetas.id,
      marcaId: marcaPigmalion.id,
    },

    // ========== GUANTES ==========
    {
      nombre: "Guantes Alpinestars Reef V2 Negro Rojo",
      slug: "guantes-alpinestars-reef-v2-negro-rojo",
      descripcion: "Guantes urbanos con palma de gamuza sintética, nudillo rígido protector, dedo índice táctil. Construcción elástica para transpirabilidad. Ideales para ciudad.",
      descripcion_corta: "Guantes urbanos con protección de nudillos y tactil",
      precio: 250000,
      stock: 30,
      sku: "ALP-REEFV2-BKR",
      imagen_principal: "/images/products/guantes/guantes-alpinestars-reef-v2.jpg",
      destacado: true,
      categoriaId: catGuantes.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Guantes Alpinestars SP-3 Negro Blanco",
      slug: "guantes-alpinestars-sp-3-negro-blanco",
      descripcion: "Guantes deportivos de puño largo con cuero de cabra completo, nudillo compuesto protector, paneles acordeón. Construcción precurvada ergonómica.",
      descripcion_corta: "Guantes deportivos de cuero con nudillo compuesto",
      precio: 450000,
      stock: 15,
      sku: "ALP-SP3-BKW",
      imagen_principal: "/images/products/guantes/guantes-alpinestars-sp3.jpg",
      destacado: false,
      categoriaId: catGuantes.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Guantes Dainese Air Maze Negro",
      slug: "guantes-dainese-air-maze-negro",
      descripcion: "Guantes deportivos con malla de ventilación, protección de nudillos rígida, palma de cuero. Para conducción en clima cálido con máxima transpirabilidad.",
      descripcion_corta: "Guantes deportivos ventilados para clima cálido",
      precio: 350000,
      stock: 12,
      sku: "DAI-AIRMAZE-GLV",
      imagen_principal: "/images/products/guantes/guantes-dainese-air-maze.jpg",
      destacado: false,
      categoriaId: catGuantes.id,
      marcaId: marcaDainese.id,
    },
    {
      nombre: "Guantes Spartan Treviso Negro Amarillo",
      slug: "guantes-spartan-treviso-negro-amarillo",
      descripcion: "Guantes deportivos con protección de nudillos reforzada, palma antideslizante, sistema de ventilación. Dedo táctil compatible con pantallas.",
      descripcion_corta: "Guantes deportivos con nudillos reforzados y táctil",
      precio: 140000,
      stock: 25,
      sku: "SPARTAN-TREVISO-BK",
      imagen_principal: "/images/products/guantes/guantes-spartan-treviso.jpg",
      destacado: true,
      categoriaId: catGuantes.id,
      marcaId: marcaSpartan.id,
    },
    {
      nombre: "Guantes Alpinestars Bogotá Drystar XF",
      slug: "guantes-alpinestars-bogota-drystar-xf",
      descripcion: "Guantes de invierno impermeables con membrana Drystar XF, aislamiento PrimaLoft Silver de 80g, nudillo CE nivel 1. Diseñados específicamente para el frío bogotano.",
      descripcion_corta: "Guantes impermeables de invierno con aislamiento térmico",
      precio: 610000,
      stock: 8,
      sku: "ALP-BOGOTA-BK",
      imagen_principal: "/images/products/guantes/guantes-alpinestars-bogota.jpg",
      destacado: false,
      categoriaId: catGuantes.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Guantes Alpinestars Cooper Negro",
      slug: "guantes-alpinestars-cooper-negro",
      descripcion: "Guantes cortos urbanos con protector rígido en nudillos, palma de cuero, dedos compatibles con pantalla táctil. Ideales para uso diario en ciudad.",
      descripcion_corta: "Guantes urbanos cortos con táctil y nudillo rígido",
      precio: 360000,
      stock: 18,
      sku: "ALP-COOPER-BK",
      imagen_principal: "/images/products/guantes/guantes-alpinestars-cooper.jpg",
      destacado: false,
      categoriaId: catGuantes.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Guantes Scorpion EXO Klaw II Negro",
      slug: "guantes-scorpion-exo-klaw-ii-negro",
      descripcion: "Guantes deportivos con nudillo de carbono, palma de cuero cabrillo, paneles stretch. Certificación CE nivel 1. Para pista y carretera.",
      descripcion_corta: "Guantes deportivos con nudillo de carbono CE nivel 1",
      precio: 295000,
      stock: 14,
      sku: "SCORPION-KLAW2-BK",
      imagen_principal: "/images/products/guantes/guantes-scorpion-klaw2.jpg",
      destacado: false,
      categoriaId: catGuantes.id,
      marcaId: marcaScorpion.id,
    },

    // ========== BOTAS ==========
    {
      nombre: "Botas Alpinestars CR-X Drystar Negro",
      slug: "botas-alpinestars-cr-x-drystar-negro",
      descripcion: "Botas de touring impermeables con membrana Drystar, protecciones en tobillo y espinilla, sistema de cierre rápido. Suela antideslizante MC Flex.",
      descripcion_corta: "Botas touring impermeables con protecciones integradas",
      precio: 1000000,
      stock: 6,
      sku: "ALP-CRX-BK",
      imagen_principal: "/images/products/botas/botas-alpinestars-cr-x.jpg",
      destacado: true,
      categoriaId: catBotas.id,
      marcaId: marcaAlpinestars.id,
    },
    {
      nombre: "Botas Dainese York WP Negro",
      slug: "botas-dainese-york-wp-negro",
      descripcion: "Botas urbanas impermeables con protecciones en tobillo y talón, sistema de cierre zipper, suela con grip. Diseño discreto para uso diario.",
      descripcion_corta: "Botas urbanas impermeables con protecciones discretas",
      precio: 1100000,
      stock: 5,
      sku: "DAI-YORKWP-BK",
      imagen_principal: "/images/products/botas/botas-dainese-york-wp.jpg",
      destacado: false,
      categoriaId: catBotas.id,
      marcaId: marcaDainese.id,
    },
    {
      nombre: "Botas Alpinestars SMX-6 DS Negro",
      slug: "botas-alpinestars-smx-6-ds-negro",
      descripcion: "Botas deportivas con protecciones en tobillo D-Core, sistema de cierre rápido, suela composite. Para pista y carretera con máxima transferencia de potencia.",
      descripcion_corta: "Botas deportivas con protección D-Core para pista",
      precio: 1700000,
      stock: 4,
      sku: "ALP-SMX6DS-BK",
      imagen_principal: "/images/products/botas/botas-alpinestars-smx6.jpg",
      destacado: false,
      categoriaId: catBotas.id,
      marcaId: marcaAlpinestars.id,
    },

    // ========== IMPERMEABLES ==========
    {
      nombre: "Impermeable Vetrox Premium Azul Hombre",
      slug: "impermeable-vetrox-premium-azul",
      descripcion: "Conjunto impermeable chaqueta + pantalón en tela poliéster recubierta PVC con costuras termo selladas. Reflectivos de alta luminosidad, bolsillos con cremallera. Garantía 3 meses.",
      descripcion_corta: "Impermeable chaqueta + pantalón con costuras termo selladas",
      precio: 281900,
      stock: 20,
      sku: "VETROX-PREM-AZ",
      imagen_principal: "/images/products/impermeables/impermeable-vetrox-premium.jpg",
      destacado: true,
      categoriaId: catImpermeables.id,
      marcaId: marcaVetrox.id,
    },
    {
      nombre: "Impermeable Vetrox EVO Gris 2026",
      slug: "impermeable-vetrox-evo-gris-2026",
      descripcion: "Impermeable de alto rendimiento con fibra sintética drill recubierta PVC, costuras termo selladas. Incluye chaqueta, pantalón y botas. Reflectivos de mayor tamaño. Solo 1050g.",
      descripcion_corta: "Impermeable completo chaqueta + pantalón + botas 1050g",
      precio: 419900,
      stock: 15,
      sku: "VETROX-EVO-GR",
      imagen_principal: "/images/products/impermeables/impermeable-vetrox-evo.jpg",
      destacado: false,
      categoriaId: catImpermeables.id,
      marcaId: marcaVetrox.id,
    },
    {
      nombre: "Impermeable Shaft SH-410 Gris",
      slug: "impermeable-shaft-sh-410-gris",
      descripcion: "Conjunto chaqueta + pantalón impermeable Shaft con capucha integrada. Material resistente ligero, cremalleras reforzadas y velcro. Para lluvias intensas.",
      descripcion_corta: "Impermeable Shaft con capucha integrada",
      precio: 169900,
      stock: 22,
      sku: "SHAFT-SH410-GR",
      imagen_principal: "/images/products/impermeables/impermeable-shaft-sh410.jpg",
      destacado: false,
      categoriaId: catImpermeables.id,
      marcaId: marcaShaft.id,
    },

    // ========== INTERCOMUNICADORES ==========
    {
      nombre: "Cardo Packtalk Edge Individual",
      slug: "cardo-packtalk-edge-individual",
      descripcion: "Intercomunicador Bluetooth con tecnología Mesh 2.0 para hasta 15 riders. Sonido JBL de alta fidelidad, resistencia IP67, diseño sin antena más delgado. El más vendido del mercado.",
      descripcion_corta: "Intercomunicador Mesh JBL para 15 riders sin antena",
      precio: 1745000,
      stock: 8,
      sku: "CARDO-PTE-IND",
      imagen_principal: "/images/products/intercomunicadores/cardo-packtalk-edge.jpg",
      destacado: true,
      categoriaId: catElectronica.id,
      marcaId: marcaCardo.id,
    },
    {
      nombre: "Sena 50S Kit Sound by Harman Kardon",
      slug: "sena-50s-kit-harman-kardon",
      descripcion: "Intercomunicador premium con Mesh Intercom, sonido Harman Kardon, Bluetooth 5.1, asistente de voz. Alcance hasta 2km, batería 12h en Mesh. Actualización WiFi automática.",
      descripcion_corta: "Intercomunicador premium Mesh con sonido Harman Kardon",
      precio: 1525000,
      stock: 6,
      sku: "SENA-50S-HK",
      imagen_principal: "/images/products/intercomunicadores/sena-50s.jpg",
      destacado: false,
      categoriaId: catElectronica.id,
      marcaId: marcaSena.id,
    },
    {
      nombre: "Cardo Freecom 2x Duo",
      slug: "cardo-freecom-2x-duo",
      descripcion: "Intercomunicador Bluetooth de banda ancha para 2 motociclistas. Alcance hasta 800m, radio FM, impermeable. Memoria de 6 estaciones preestablecidas.",
      descripcion_corta: "Intercomunicador Bluetooth banda ancha para 2 riders",
      precio: 2023000,
      stock: 10,
      sku: "CARDO-FRC2X-DUO",
      imagen_principal: "/images/products/intercomunicadores/cardo-freecom-2x.jpg",
      destacado: false,
      categoriaId: catElectronica.id,
      marcaId: marcaCardo.id,
    },
    {
      nombre: "Cardo Spirit Individual",
      slug: "cardo-spirit-individual",
      descripcion: "Intercomunicador Bluetooth de 2 vías para 2 motociclistas. Alcance hasta 400m, impermeable, volumen automático. Conexión universal con cualquier marca.",
      descripcion_corta: "Intercomunicador Bluetooth 2 vías universal e impermeable",
      precio: 547000,
      stock: 15,
      sku: "CARDO-SPIRIT-IND",
      imagen_principal: "/images/products/intercomunicadores/cardo-spirit.jpg",
      destacado: true,
      categoriaId: catElectronica.id,
      marcaId: marcaCardo.id,
    },
    {
      nombre: "Parani A10 Sistema Comunicación Bluetooth",
      slug: "parani-a10-bluetooth",
      descripcion: "Intercomunicador Bluetooth económico para 2 motociclistas. Alcance hasta 500m, resistente al agua, fácil instalación. Buena opción para presupuestos ajustados.",
      descripcion_corta: "Intercomunicador Bluetooth económico 2 riders 500m",
      precio: 308000,
      stock: 20,
      sku: "PARANI-A10",
      imagen_principal: "/images/products/intercomunicadores/parani-a10.jpg",
      destacado: false,
      categoriaId: catElectronica.id,
      marcaId: marcaParani.id,
    },
    {
      nombre: "Sena 5S Bluetooth Intercomunicador",
      slug: "sena-5s-bluetooth",
      descripcion: "Intercomunicador Bluetooth de bajo perfil para 2 riders. Alcance hasta 700m, audio HD, batería de larga duración. Diseño compacto y fácil de usar.",
      descripcion_corta: "Intercomunicador Bluetooth compacto 2 riders 700m",
      precio: 680000,
      stock: 12,
      sku: "SENA-5S",
      imagen_principal: "/images/products/intercomunicadores/sena-5s.jpg",
      destacado: false,
      categoriaId: catElectronica.id,
      marcaId: marcaSena.id,
    },

    // ========== ACCESORIOS ==========
    {
      nombre: "Maletero Givi 33LT Traffic II Monolock",
      slug: "maletero-givi-e450-prima-45l",
      descripcion: "Maletero trasero de 33 litros con sistema Monolock, diseño Traffic II resistente y duradero. Capacidad para guardar casco y accesorios esenciales. Marca italiana líder en accesorios.",
      descripcion_corta: "Maletero trasero 33L sistema Monolock",
      precio: 399000,
      stock: 12,
      sku: "GIVI-T33NBR",
      imagen_principal: "/images/products/accesorios/maletero-givi-e450.jpg",
      destacado: true,
      categoriaId: catAccesorios.id,
      marcaId: marcaGivi.id,
    },
    {
      nombre: "Maletero Spartan 45LT Gris Negro",
      slug: "maletero-spartan-45lt-gris-negro",
      descripcion: "Maletero trasero de 45 litros con cierre de doble lock, resistente a impactos. Sistema de apertura rápida y plataforma universal.",
      descripcion_corta: "Maletero trasero 45L con doble lock antirrobo",
      precio: 429900,
      stock: 10,
      sku: "SPARTAN-45LT-GR",
      imagen_principal: "/images/products/accesorios/maletero-spartan-45lt.jpg",
      destacado: false,
      categoriaId: catAccesorios.id,
      marcaId: marcaSpartan.id,
    },
    {
      nombre: "Soporte Celular Universal Moto M",
      slug: "soporte-celular-universal-moto-m",
      descripcion: "Soporte para celular con sistema de amortiguación anti-vibración, compatible con smartphones hasta 7 pulgadas. Montaje en manillar o espejo. Impermeable.",
      descripcion_corta: "Soporte celular amortiguado anti-vibración impermeable",
      precio: 85000,
      stock: 40,
      sku: "SOP-MOTOM-BK",
      imagen_principal: "/images/products/accesorios/soporte-celular.jpg",
      destacado: false,
      categoriaId: catAccesorios.id,
      marcaId: marcaGivi.id,
    },
    {
      nombre: "Kit Pastillas de Freno Brembo",
      slug: "kit-pastillas-freno-brembo",
      descripcion: "Kit de pastillas de freno Brembo compounds de alto rendimiento. Compatible con múltiples modelos de motos deportivas. Máxima potencia de frenado.",
      descripcion_corta: "Pastillas de freno Brembo alto rendimiento",
      precio: 95000,
      stock: 30,
      sku: "BREMBO-PAD-SET",
      imagen_principal: "/images/products/repuestos/pastillas-brembo.jpg",
      destacado: false,
      categoriaId: catRepuestos.id,
      marcaId: marcaBrembo.id,
    },
    {
      nombre: "Aceite Motul 5100 10W40 1 Litro",
      slug: "aceite-motul-5100-10w40-1l",
      descripcion: "Aceite semisintético 10W40 para motores 4 tiempos. Protección superior del motor, cambio de marcha suave. Para motos de alta y baja cilindrada.",
      descripcion_corta: "Aceite semisintético 10W40 para moto 4T",
      precio: 38000,
      stock: 50,
      sku: "MOTUL-5100-1L",
      imagen_principal: "/images/products/repuestos/aceite-motul-5100.jpg",
      destacado: false,
      categoriaId: catRepuestos.id,
      marcaId: marcaMotul.id,
    },
    {
      nombre: "Impermeable Calibre 18 Negro",
      slug: "impermeable-calibre-18-negro",
      descripcion: "Chaqueta impermeable 100% vinílica calibre 18. Cierre velcro y cremallera, sin costuras, reforzado en axilas. Reflectivos en mangas y espalda. Incluye cuellero.",
      descripcion_corta: "Chaqueta impermeable vinílica calibre 18 con reflectivos",
      precio: 49900,
      stock: 35,
      sku: "CAL18-IMP-BK",
      imagen_principal: "/images/products/impermeables/impermeable-calibre18.jpg",
      destacado: true,
      categoriaId: catImpermeables.id,
      marcaId: marcaCalibre.id,
    },
  ];

  for (const prod of productos) {
    await prisma.productos.create({ data: prod });
  }

  console.log(`✅ ${productos.length} productos creados con precios reales colombianos`);
  console.log("🎉 Base de datos semillada exitosamente!");
}

main()
  .catch((e) => {
    console.error("❌ Error al semillar:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
