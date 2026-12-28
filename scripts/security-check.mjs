import { readdir, readFile } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'

const root = process.cwd()
const sourceRoots = ['src', 'supabase']
const allowedExtensions = new Set(['.js', '.ts', '.vue', '.sql', '.json', '.md'])
const ignoredDirectories = new Set(['node_modules', 'dist', '.git'])

const forbiddenPatterns = [
  [/SUPABASE_SERVICE_ROLE_KEY\s*[=:]/i, 'service-role key assignment'],
  [/service_role["']?\s*[:=]/i, 'service-role credential'],
  [/PAYMONGO_SECRET_KEY_(TEST|LIVE)\s*=/i, 'PayMongo secret assignment'],
  [/RESEND_API_KEY\s*=/i, 'email provider secret assignment'],
  [/VITE_.*(SERVICE|SECRET|PRIVATE)/i, 'secret/private value exposed through VITE_*']
]

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) files.push(...await walk(join(directory, entry.name)))
    } else if (allowedExtensions.has(extname(entry.name).toLowerCase())) {
      files.push(join(directory, entry.name))
    }
  }
  return files
}

const findings = []
for (const sourceRoot of sourceRoots) {
  let files
  try {
    files = await walk(join(root, sourceRoot))
  } catch {
    continue
  }
  for (const file of files) {
    const content = await readFile(file, 'utf8')
    for (const [pattern, label] of forbiddenPatterns) {
      if (pattern.test(content)) {
        findings.push(`${relative(root, file)}: ${label}`)
      }
    }
  }
}

if (findings.length) {
  console.error('Security check findings:')
  for (const finding of findings) console.error(`- ${finding}`)
  process.exit(1)
}

console.log('Security check passed: no likely frontend/service secrets found in src or supabase.')
