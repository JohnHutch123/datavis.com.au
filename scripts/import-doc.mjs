// Turns a stand-alone HTML document (such as Vulkan_Package/Docs/Render_Process.html)
// into a documentation page in src/content/docs/<project>/<page>.md.
//
//   npm run import-doc -- <file.html> <project> <page> [--from Docs] [--order 10] [--description "One line"]
//
// The page keeps the document's text, tables and diagrams but uses the site's own styles, so the
// document's <style>, contents list and footer are dropped. Running it again replaces the page's text
// and keeps its front matter, except for any option you give.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { parseArgs } from 'node:util';

const fail = (msg) => {
  console.error(`import-doc: ${msg}`);
  process.exit(1);
};

const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    from: { type: 'string', default: 'Docs' }, // the document's folder in its repository
    order: { type: 'string' },
    description: { type: 'string' },
  },
});
const [file, project, page] = positionals;
if (!file || !project || !page) fail('usage: npm run import-doc -- <file.html> <project> <page> [--from Docs] [--order 10] [--description "One line"]');
if (!/^[a-z0-9-]+$/.test(page)) fail('the page name becomes the URL: use lower case letters, digits and hyphens');

const projectFile = `src/content/projects/${project}.md`;
if (!existsSync(projectFile)) fail(`there is no ${projectFile}`);
const projectText = readFileSync(projectFile, 'utf8');
const repo = projectText.match(/^visibility:\s*public\s*$/m) && projectText.match(/^repo:\s*(\S+)/m)?.[1];

const html = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
let body = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1];
if (!body) fail('no <main> or <body> found');

const text = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const title = unescape(text(body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? page));

// The site supplies the title, contents list and footer. Its security policy blocks scripts.
body = body
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<(h1|nav|footer|style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
if (/<img\b[^>]*\bsrc="(?!https?:|data:|\/)/i.test(body)) {
  fail('the document uses local images: put them in public/images/ and change each src to /images/<name>');
}

// Links to files in the repository go to GitHub. A link outside the repository, or into a private one,
// keeps its text only.
body = body.replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (all, href, label) => {
  if (/^(https?:|mailto:|#|\/)/i.test(href)) return all;
  const target = posix.normalize(posix.join(opt.from, href));
  if (!repo || target.startsWith('..')) {
    console.warn(`  link removed, text kept: ${href}`);
    return label;
  }
  return `<a href="${repo}/blob/main/${target}">${label}</a>`;
});

// Markdown headings give the page its "On this page" list and link targets. The rest stays HTML, with no
// blank lines inside a block, because a blank line would end it.
body = body
  .replace(/\n\s*\n/g, '\n')
  .replace(/\s*<h([2-6])\b[^>]*>([\s\S]*?)<\/h\1>\s*/gi, (_, level, h) => `\n\n${'#'.repeat(level)} ${h.replace(/\s+/g, ' ').trim()}\n\n`)
  .trim();

const out = `src/content/docs/${project}/${page}.md`;
const old = existsSync(out) ? readFileSync(out, 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n/)?.[1] : undefined;
let front = old ?? `title: ${JSON.stringify(title)}\nproject: ${project}\norder: 100`;
const set = (key, value) => {
  const line = `${key}: ${value}`;
  const re = new RegExp(`^${key}:.*$`, 'm');
  front = re.test(front) ? front.replace(re, () => line) : `${front}\n${line}`;
};
if (opt.order) set('order', opt.order);
if (opt.description) set('description', JSON.stringify(opt.description));

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `---\n${front}\n---\n\n${body}\n`);
console.log(`Wrote ${out}, published at /docs/${project}/${page}/`);
if (/\bPRO\b|_PRO\b/.test(body)) console.warn('  It mentions PRO: check that it gives away nothing private before you publish it.');
