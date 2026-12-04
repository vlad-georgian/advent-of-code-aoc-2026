import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const entry = fileURLToPath(new URL('../src/index.ts', import.meta.url))

// spawnSync reports status null if `bun` isn't on PATH, so this is false then
const hasBun = spawnSync('bun', ['--version'], { stdio: 'ignore' }).status === 0
const runtime = hasBun ? 'bun' : process.execPath

console.log(`Automatically selected the following runtime: ${hasBun ? 'Bun' : 'Node'}`)

const result = spawnSync(runtime, [entry, ...process.argv.slice(2)], { stdio: 'inherit' })
process.exit(result.status ?? 1)
