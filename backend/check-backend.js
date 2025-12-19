import fs from "fs";
import path from "path";
import url from "url";

// Ruta raíz del backend
const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const base = path.join(__dirname);

// Utilidad para leer archivos .js
function readJS(file) {
  return fs.readFileSync(file, "utf8");
}

function exists(file) {
  return fs.existsSync(file);
}

// --- COLORES ---
const ok = (msg) => console.log(`\x1b[32m✔ ${msg}\x1b[0m`);
const warn = (msg) => console.log(`\x1b[33m⚠ ${msg}\x1b[0m`);
const err = (msg) => console.log(`\x1b[31m✘ ${msg}\x1b[0m`);

console.log("\n=== 🔍 CHECKING BACKEND FILE STRUCTURE ===\n");

// --- 1. Verificar que db.js exista ---
const dbPath = path.join(base, "db.js");

if (!exists(dbPath)) {
  err("db.js NO EXISTE — El backend NO funcionará.");
  process.exit();
}

ok("db.js encontrado");

// --- 2. Verificar controllers y sus imports ---
const controllersDir = path.join(base, "controllers");
const controllerFiles = fs.readdirSync(controllersDir).filter(f => f.endsWith(".js"));

console.log("\n📂 Revisando controllers...\n");

controllerFiles.forEach(file => {
  const filePath = path.join(controllersDir, file);
  const content = readJS(filePath);

  // Verificar import correcto de db
  if (!content.includes(`from "../db.js"`) &&
      !content.includes(`from "../../db.js"`)) {
    warn(`${file} no importa db correctamente`);
  }

  // Buscar syntax errors básicos
  if (!content.includes("export")) {
    warn(`${file} no exporta funciones (puede estar roto)`);
  }

  ok(`${file} ✓`);
});

// --- 3. Verificar rutas ---
console.log("\n📂 Revisando routes...\n");

const routesDir = path.join(base, "routes");
const routeFiles = fs.readdirSync(routesDir).filter(f => f.endsWith(".js"));

routeFiles.forEach(file => {
  const filePath = path.join(routesDir, file);
  const content = readJS(filePath);

  // Verificar que use Router
  if (!content.includes("Router(")) {
    warn(`${file} — No usa Router()`);
  }

  // Detectar rutas mal importadas
  if (content.includes(`import { db }`)) {
    warn(`${file} — NO debe importar db directamente`);
  }

  ok(`${file} ✓`);
});

// --- 4. Verificar middleware auth ---
console.log("\n📂 Revisando middleware...\n");

const authPath = path.join(base, "middleware", "auth.js");
if (!exists(authPath)) {
  err("auth.js no existe");
} else {
  ok("auth.js encontrado");
  const authContent = readJS(authPath);

  if (!authContent.includes("jwt.verify")) {
    warn("⚠ auth.js no está verificando JWT");
  }
}

// --- 5. Verificar server.js monta todas las rutas ---
console.log("\n📂 Verificando server.js\n");

const serverPath = path.join(base, "server.js");
const serverContent = readJS(serverPath);

const requiredRoutes = [
  "/api/auth",
  "/api/usuario",
  "/api/ticket",
  "/api/admin",
  "/api/regional",
  "/api/regiones",
];

requiredRoutes.forEach(r => {
  if (!serverContent.includes(r)) {
    err(`server.js NO monta la ruta ${r}`);
  } else {
    ok(`Ruta ${r} montada`);
  }
});

// --- FINAL ---
console.log("\n=== ✔ CHECK COMPLETADO ===\n");
