import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const manifestPath = resolve(root, 'docs/commands/manifest.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const check = process.argv.includes('--check')

function render(language) {
  const english = language === 'en'
  const lines = [
    english ? '# Complete command map' : '# Mapa completo de comandos',
    '',
    english ? 'This page is generated from the checked-in CLI command manifest.' : 'Esta página é gerada a partir do manifesto de comandos versionado neste repositório.',
    '',
    (english ? 'CLI package version: ' : 'Versão do pacote CLI: ') + manifest.packageVersion + ' (' + manifest.releaseStatus + ')',
    '',
    (english ? 'Source snapshot: ' : 'Snapshot de origem: ') + '[' + manifest.source.branch + '](https://github.com/centralmacatuba/cli/tree/' + manifest.source.branch + ') at commit `' + manifest.source.commit + '`.',
    '',
    english ? 'The `centralmacatuba` executable and its `cm` alias expose the same commands.' : 'O executável `centralmacatuba` e seu alias `cm` expõem os mesmos comandos.',
    '',
    '## ' + (english ? 'Command groups' : 'Grupos de comandos'),
    ''
  ]
  for (const group of manifest.groups) {
    const commands = group.commands.length ? group.commands : ['']
    lines.push('### ' + group.name, '', group.description, '', commands.map((command) => '- `cm ' + group.name + (command ? ' ' + command : '') + '`').join('\n'), '')
  }
  lines.push('## ' + (english ? 'Global options' : 'Opções globais'), '', manifest.globalOptions.map((option) => '- `' + option + '`').join('\n'), '')
  lines.push(english ? 'For exact flags and argument details, run `cm <group> --help` in the installed version.' : 'Para conferir flags e argumentos exatos, execute `cm <grupo> --help` na versão instalada.')
  lines.push('')
  lines.push(english ? 'Manifest refresh note: ' + manifest.source.note : 'Nota de atualização do manifesto: ' + manifest.source.note)
  return lines.join('\n')
}

const outputs = [
  ['docs/commands/generated.md', render('pt')],
  ['docs/en/commands/generated.md', render('en')]
]
let failed = false
for (const [path, expected] of outputs) {
  const absolute = resolve(root, path)
  if (check) {
    let actual = ''
    try { actual = readFileSync(absolute, 'utf8') } catch {}
    if (actual !== expected) { console.error('Generated command reference is stale: ' + path); failed = true }
  } else {
    writeFileSync(absolute, expected)
    console.log('Generated ' + path)
  }
}
if (failed) process.exitCode = 1