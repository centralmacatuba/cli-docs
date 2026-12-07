import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const manifest = JSON.parse(readFileSync(resolve(root, 'docs/commands/manifest.json'), 'utf8'))
const check = process.argv.includes('--check')
const tick = String.fromCharCode(96)

function render(language) {
  const english = language === 'en'
  const repository = String(manifest.source.repository).replace(/\.git$/, '').replace(/\/$/, '')
  const snapshotUrl = repository + '/tree/' + manifest.source.commit
  const lines = [
    english ? '# Complete command map' : '# Mapa completo de comandos',
    '',
    english ? 'This page is generated from the checked-in CLI command manifest.' : 'Esta página é gerada a partir do manifesto de comandos versionado neste repositório.',
    '',
    (english ? 'CLI package version: ' : 'Versão do pacote CLI: ') + manifest.packageVersion + ' (' + manifest.releaseStatus + ')',
    '',
    (english ? 'Source snapshot: ' : 'Snapshot de origem: ') + '[' + manifest.source.branch + '](' + snapshotUrl + ') at commit ' + tick + manifest.source.commit + tick + '.',
    '',
    english ? 'The ' + tick + 'centralmacatuba' + tick + ' executable and its ' + tick + 'cm' + tick + ' alias expose the same commands.' : 'O executável ' + tick + 'centralmacatuba' + tick + ' e seu alias ' + tick + 'cm' + tick + ' expõem os mesmos comandos.',
    '',
    '## ' + (english ? 'Command groups' : 'Grupos de comandos'),
    ''
  ]
  for (const group of manifest.groups) {
    const commands = group.commands.length ? group.commands : ['']
    const description = english ? (group.descriptionEn ?? group.description) : group.description
    lines.push('### ' + group.name, '', description, '',
      commands.map((command) => '- ' + tick + 'cm ' + group.path + (command ? ' ' + command : '') + tick).join('\n'), '')
  }
  lines.push('## ' + (english ? 'Global options' : 'Opções globais'), '', manifest.globalOptions.map((option) => '- ' + tick + option + tick).join('\n'), '')
  lines.push(english ? 'For exact flags and argument details, run ' + tick + 'cm <group> --help' + tick + ' in the installed version.' : 'Para conferir flags e argumentos exatos, execute ' + tick + 'cm <grupo> --help' + tick + ' na versão instalada.')
  lines.push('')
  lines.push(english ? 'Manifest refresh note: ' + (manifest.source.noteEn ?? manifest.source.note) : 'Nota de atualização do manifesto: ' + manifest.source.note)
  return lines.join('\n')
}

const outputs = [['docs/commands/generated.md', render('pt')], ['docs/en/commands/generated.md', render('en')]]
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
