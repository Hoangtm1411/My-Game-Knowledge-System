import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const ROOT = process.cwd()
const QUARTZ_DIR = path.join(ROOT, "_quartz")
const SITE_DIR = path.join(ROOT, "_site")

const CONTENT_DIRS = [
  "00-Meta",
  "10-Game-Design",
  "20-Psychology-Cognitive-Science",
  "30-Economics-Market-Systems",
  "40-Cybernetics-Systems-Theory",
  "50-Narratology-Dramaturgy",
  "60-Physics-Ergonomics-HCI",
  "70-Field-Notes-Reviews",
]

// Explicit public web theme whitelist (never copy dmc5*.css or 99-Files/Fonts)
const PUBLIC_CSS = ["Cyberpunk.css", "stanley-parable.css"]

function run(cmd, cwd = ROOT) {
  console.log(`> ${cmd}`)
  execSync(cmd, { cwd, stdio: "inherit" })
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  fs.cpSync(src, dest, { recursive: true, force: true })
}

// 1. Fresh Quartz v4 clone
fs.rmSync(QUARTZ_DIR, { recursive: true, force: true })
run("git clone --depth 1 --branch v4 https://github.com/jackyzha0/quartz.git _quartz")

// 2. Prepare Quartz content & config
const quartzContent = path.join(QUARTZ_DIR, "content")
fs.rmSync(quartzContent, { recursive: true, force: true })
fs.mkdirSync(quartzContent, { recursive: true })

for (const dir of CONTENT_DIRS) {
  const src = path.join(ROOT, dir)
  if (fs.existsSync(src)) {
    copyDir(src, path.join(quartzContent, dir))
  }
}

const imagesSrc = path.join(ROOT, "99-Files", "Images")
if (fs.existsSync(imagesSrc)) {
  copyDir(imagesSrc, path.join(quartzContent, "99-Files", "Images"))
}

const metaIndex = path.join(ROOT, "00-Meta", "{index}.md")
if (fs.existsSync(metaIndex)) {
  fs.copyFileSync(metaIndex, path.join(quartzContent, "index.md"))
}

for (const cfg of ["quartz.config.ts", "quartz.layout.ts"]) {
  const src = path.join(ROOT, cfg)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(QUARTZ_DIR, cfg))
  }
}

// 3. Install & Build Quartz
run("npm ci", QUARTZ_DIR)
run("npx quartz build", QUARTZ_DIR)

// 4. Assemble combined site (Dashboard at / + Quartz at /quartz/)
fs.rmSync(SITE_DIR, { recursive: true, force: true })
fs.mkdirSync(path.join(SITE_DIR, "quartz"), { recursive: true })
fs.mkdirSync(path.join(SITE_DIR, "garden"), { recursive: true })

fs.copyFileSync(path.join(ROOT, "Knowledge-Dashboard.html"), path.join(SITE_DIR, "index.html"))
// Deep-link static entrypoints (works on both Vercel & GitHub Pages with zero rewrite issues)
const STATIC_ROUTES = [
  "review/blazblue-entropy-effect",
]
for (const route of STATIC_ROUTES) {
  const dir = path.join(SITE_DIR, ...route.split("/"))
  fs.mkdirSync(dir, { recursive: true })
  fs.copyFileSync(path.join(ROOT, "Knowledge-Dashboard.html"), path.join(dir, "index.html"))
}
for (const css of PUBLIC_CSS) {
  const src = path.join(ROOT, css)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(SITE_DIR, css))
  }
}

if (fs.existsSync(imagesSrc)) {
  copyDir(imagesSrc, path.join(SITE_DIR, "99-Files", "Images"))
}

copyDir(path.join(QUARTZ_DIR, "public"), path.join(SITE_DIR, "quartz"))

// Legacy redirect /garden/ -> /quartz/
fs.writeFileSync(
  path.join(SITE_DIR, "garden", "index.html"),
  `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=../quartz/">
<link rel="canonical" href="../quartz/">
<script>location.replace("../quartz/" + location.hash);</script>
</head><body><a href="../quartz/">Chuyển tới Quartz</a></body></html>\n`,
  "utf8",
)

// 5. Generate vault-data.json for Knowledge-Dashboard
const skip = new Set(["99-Files", "_quartz", "_site", "_staging", "node_modules", "scripts"])
const files = []
function walk(dir, pre) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || skip.has(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, `${pre}${e.name}/`)
    else if (/\.md$/i.test(e.name)) {
      files.push({
        path: `${pre}${e.name}`,
        text: fs.readFileSync(full, "utf8"),
        modified: fs.statSync(full).mtimeMs,
      })
    }
  }
}
walk(ROOT, "")

// Validate Guided Tour step paths (00-Meta/Tours/*.md)
const fileSet = new Set(files.map(f => f.path.replace(/\.md$/i, "").toLowerCase()))
for (const f of files) {
  if (!/^00-Meta\/Tours\//i.test(f.path)) continue
  const fm = f.text.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---/)
  if (!fm) continue
  const stepsBlock = fm[1].match(/^steps\s*:\s*\r?\n((?:\s*-\s+.+\r?\n?)+)/m)
  if (!stepsBlock) continue
  for (const line of stepsBlock[1].split(/\r?\n/)) {
    const m = line.match(/^\s*-\s+(.+)$/)
    if (!m) continue
    const raw = m[1].trim().replace(/^["']|["']$/g, "").replace(/^\[\[|\]\]$/g, "").split("|")[0].trim()
    const key = raw.replace(/\\/g, "/").replace(/^\.?\//, "").replace(/\.md$/i, "").toLowerCase()
    if (key && !fileSet.has(key)) {
      console.warn(`[WARN] Tour "${f.path}" references missing note: ${raw}`)
    }
  }
}

fs.writeFileSync(
  path.join(SITE_DIR, "vault-data.json"),
  JSON.stringify({
    vault: "Knowledge System",
    generatedAt: Date.now(),
    files,
  }),
  "utf8",
)

console.log(`Assembled _site/ successfully with ${files.length} markdown files.`)
