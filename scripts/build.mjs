import { mkdir, rm, writeFile } from 'node:fs/promises'
import { readAsset, staticPaths } from '../server.mjs'

// Never publish the template directory as a static site. Rebuild the CDN
// output from the same allowlist and licensed bytes as the local server.
const output = new URL('../dist/', import.meta.url)
await rm(output, { recursive: true, force: true })
await mkdir(new URL('assets/', output), { recursive: true })
let count = 0
for (const path of staticPaths) {
  const data = await readAsset(path)
  await writeFile(new URL(path.slice(1), output), data)
  count++
}
console.log(`Built ${count} static files for Shortlist.`)
