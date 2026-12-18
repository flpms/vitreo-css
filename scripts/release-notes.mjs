/**
 * Monta as notas de uma release do GitHub:
 *   1. a introdução em docs/releases/vX.Y.Z.md, se existir;
 *   2. a seção da versão no CHANGELOG.md;
 *   3. o link para o histórico completo.
 *
 * Uso: node scripts/release-notes.mjs 0.0.10 > release-notes.md
 * Falha se a versão não estiver no CHANGELOG ou não bater com o package.json.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const REPO = 'https://github.com/flpms/vitreo-css';
const PAGES = 'https://flpms.github.io/vitreo-css/';

const read = path => readFileSync(new URL(path, `file://${ROOT}`), 'utf8');

/** @param {string} message */
const fail = message => {
  console.error(message);
  process.exit(1);
};

/**
 * Seção `## [versão]` do CHANGELOG, sem o título, até a próxima seção ou os links do rodapé.
 * @param {string} changelog
 * @param {string} version
 * @returns {string | null}
 */
const changelogSection = (changelog, version) => {
  const lines = changelog.split('\n');
  const start = lines.findIndex(line => line.startsWith(`## [${version}]`));
  if (start === -1) return null;

  const rest = lines.slice(start + 1);
  const end = rest.findIndex(line => line.startsWith('## [') || /^\[[^\]]+\]: /.test(line));
  return rest.slice(0, end === -1 ? undefined : end).join('\n').trim();
};

const version = process.argv[2];
if (!version) fail('Informe a versão: node scripts/release-notes.mjs 0.0.10');

const { version: packageVersion } = JSON.parse(read('package.json'));
if (packageVersion !== version) fail(`A tag v${version} não bate com o package.json (${packageVersion}).`);

const section = changelogSection(read('CHANGELOG.md'), version);
if (section === null) fail(`A versão ${version} não está no CHANGELOG.md.`);

const introPath = `docs/releases/v${version}.md`;
const intro = existsSync(new URL(introPath, `file://${ROOT}`)) ? read(introPath).trim() : `**Demo:** ${PAGES}`;

console.log(`${intro}

## Mudanças da v${version}

${section}

---

Esta é uma versão \`0.0.x\`, então a API ainda pode mudar a cada iteração. Histórico completo no [CHANGELOG](${REPO}/blob/v${version}/CHANGELOG.md).
`);
