import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const ROOT = process.cwd()
const QUARTZ_DIR = path.join(ROOT, "_quartz")
const SITE_DIR = path.join(ROOT, "_site")

const CONTENT_DIRS = [
  "00-Meta",
  "10-Atoms",
  "20-Sources",
  "30-History-and-Lineages",
  "40-Case-Studies-and-Analysis",
  "50-Synthesis-and-My-Lenses",
  "70-My-Opinion",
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

// 5. Generate vault-data.json for Knowledge-Dashboard (with per-file git commit timestamps)
function buildGitModifiedMap() {
  const map = new Map()
  try {
    const out = execSync('git -c core.quotepath=false log --format="::COMMIT::%ct::%s" --name-only', {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    })
    let curTs = 0
    let skipCommit = false
    for (const rawLine of out.split(/\r?\n/)) {
      const line = rawLine.trim()
      if (!line) continue
      if (line.startsWith("::COMMIT::")) {
        const rest = line.slice(10)
        const sep = rest.indexOf("::")
        curTs = Number(sep >= 0 ? rest.slice(0, sep) : rest) * 1000
        const subject = sep >= 0 ? rest.slice(sep + 2) : ""
        skipCommit = /\[skip-mtime\]/i.test(subject)
        continue
      }
      if (!skipCommit && curTs > 0) {
        const norm = line.replace(/\\/g, "/")
        if (!map.has(norm)) map.set(norm, curTs)
      }
    }
  } catch (err) {
    console.warn("[WARN] Could not read git commit timestamps, falling back to filesystem mtime:", err.message)
  }
  return map
}
const gitModMap = buildGitModifiedMap()

const skip = new Set(["99-Files", "_quartz", "_site", "_staging", "node_modules", "scripts"])
const files = []
function walk(dir, pre) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || skip.has(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, `${pre}${e.name}/`)
    else if (/\.md$/i.test(e.name)) {
      const rel = `${pre}${e.name}`
      files.push({
        path: rel,
        text: fs.readFileSync(full, "utf8"),
        modified: gitModMap.get(rel) || fs.statSync(full).mtimeMs,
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

// 6. Auto-generate lightweight static deep-link entrypoints for EVERY note (/review/<slug> & /note/<slug>)
function slugifyRoutePart(s) {
  return String(s || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}
function computeBaseRoute(noteId) {
  const clean = String(noteId || "").replace(/\.md$/i, "").replace(/\\/g, "/")
  const reviewMatch = clean.match(/(?:^|\/)case-study-([^/]+)$/i)
  if (reviewMatch) return "/review/" + slugifyRoutePart(reviewMatch[1])
  const parts = clean.split("/").filter(Boolean)
  const last = parts[parts.length - 1] || ""
  if (/^\{?index\}?$/i.test(last)) {
    const parent = parts[parts.length - 2] || "home"
    return "/note/" + slugifyRoutePart(parent)
  }
  return "/note/" + slugifyRoutePart(last)
}
function extractTitle(md, fallback) {
  const fm = md.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---/)
  if (fm) {
    const tm = fm[1].match(/^title\s*:\s*(.+)$/m)
    if (tm) return tm[1].trim().replace(/^["']|["']$/g, "")
  }
  const h1 = md.match(/^#\s+(.+)$/m)
  return h1 ? h1[1].trim() : fallback
}
const escHtml = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))

const routeMap = new Map()
const sortedFiles = [...files].sort((a, b) => a.path.localeCompare(b.path))
for (const f of sortedFiles) {
  const id = f.path.replace(/\.md$/i, "")
  let route = computeBaseRoute(id)
  if (routeMap.has(route) && routeMap.get(route) !== id) {
    const parts = id.split("/").filter(Boolean)
    const parent = slugifyRoutePart(parts[parts.length - 2] || "doc")
    const base = route.replace(/^\/(note|review)\//, "")
    route = `/${route.startsWith("/review/") ? "review" : "note"}/${parent}-${base}`
  }
  routeMap.set(route, id)
  const title = extractTitle(f.text, id.split("/").pop())
  const relDir = route.replace(/^\/+/, "")
  const outDir = path.join(SITE_DIR, ...relDir.split("/"))
  fs.mkdirSync(outDir, { recursive: true })
  const stubHtml = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8">
<title>${escHtml(title)} · Knowledge System</title>
<meta property="og:title" content="${escHtml(title)} · Knowledge System">
<script>(function(){var q=location.search?location.search.replace(/^\\?/,"&"):"";location.replace("../../?r="+encodeURIComponent(${JSON.stringify(route)})+q);})();</script>
</head><body><p>Đang mở <a href="../../?r=${encodeURIComponent(route)}">${escHtml(title)}</a>...</p></body></html>\n`
  fs.writeFileSync(path.join(outDir, "index.html"), stubHtml, "utf8")
}

// GitHub Pages SPA 404 fallback for any /note/* or /review/* deep link
fs.writeFileSync(
  path.join(SITE_DIR, "404.html"),
  `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Knowledge System</title>
<script>(function(){var m=location.pathname.match(/^(.*?)(\\/(?:review|note)\\/[^/]+)\\/?$/i);if(m){var root=(m[1]||"")+"/";var q=location.search?location.search.replace(/^\\?/,"&"):"";location.replace(root+"?r="+encodeURIComponent(m[2].toLowerCase())+q);}})();</script>
</head><body><p>Không tìm thấy trang. <a href="/">Về trang chủ Knowledge System</a></p></body></html>\n`,
  "utf8",
)

console.log(`Assembled _site/ successfully with ${files.length} markdown files and ${routeMap.size} static sublink routes.`)
