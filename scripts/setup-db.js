import { neon } from '@neondatabase/serverless'; import fs from 'fs'
// Reads .env.local by itself, so it works on any Node version and on Windows.
for (const f of ['.env.local', '.env']) if (fs.existsSync(f)) for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '') }
const url = process.env.DATABASE_URL
if (!url || url.includes('user:pass@host')) {
  console.error(fs.existsSync('.env.local.txt') ? '\nYour file is named ".env.local.txt". Rename it to ".env.local" (remove the .txt), then run this again.\n'
    : `\nDATABASE_URL not found.\nMake sure a file named ".env.local" is in this folder:\n  ${process.cwd()}\nand that it contains a line like: DATABASE_URL=postgresql://...your Neon string...\n(The placeholder from .env.example does not count.)\n`)
  process.exit(1) }
const sql = neon(url)
for (const s of fs.readFileSync('schema.sql', 'utf8').split(/;\s*\n/).filter(x => x.trim())) await (sql.query ? sql.query(s) : sql(s))
console.log('Schema ready')
