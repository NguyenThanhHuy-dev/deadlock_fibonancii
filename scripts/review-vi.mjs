// Writes docs/NGHIEM_THU_VI.md: every Vietnamese string next to its English one, for the owner's review.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const out = ['# Nghiệm thu tiếng Việt', '', 'Sửa trực tiếp cột "Tiếng Việt" hoặc ghi chú vào cột cuối, rồi gửi lại file này. `{n}` hoặc `(...)` là chỗ trang tự điền số/tên.', ''];
const table = (title, file, rows) => {
  out.push(`## ${title}`, '', `Nguồn: \`${file}\``, '', '| Khoá | English | Tiếng Việt | Ghi chú |', '|---|---|---|---|',
    ...rows.map(([k, en, vi]) => `| ${cell(k)} | ${cell(en)} | ${cell(vi)} | |`), '');
};
// Functions (formatted strings) are shown with their source so the wording stays visible.
const walk = (en, vi, key, rows) => {
  if (typeof vi === 'string' || typeof vi === 'function') rows.push([key, en, vi]);
  else for (const k of Object.keys(vi ?? {})) walk(en?.[k], vi[k], key ? `${key}.${k}` : k, rows);
  return rows;
};

const modules = ['i18n.ts', ...readdirSync('src/i18n').sort().map((f) => `i18n/${f}`)];
for (const file of modules) {
  const mod = await import(`../src/${file}`);
  for (const [name, value] of Object.entries(mod)) {
    if (value?.vi && value?.en) table(`Giao diện: ${name}`, `src/${file}`, walk(value.en, value.vi, '', []));
    if (name === 'entries') table('Chú thích bản đồ', `src/${file}`, value.flatMap((e) => [[e.name, e.en, e.vi], ...(e.time ? [[`${e.name} (thời gian)`, e.time.en, e.time.vi]] : [])]));
  }
}

table('Mô tả chiêu, tướng, trang bị', 'src/translations/vi.json',
  Object.entries(JSON.parse(readFileSync('src/translations/vi.json', 'utf8'))).map(([en, vi], n) => [n + 1, en, vi]));

// Markdown is prose: the Vietnamese file is copied in full, headings demoted so the outline stays readable.
out.push('# Bài viết', '', 'Sửa thẳng vào đoạn văn bên dưới. Bản English cùng tên nằm trong thư mục `en` nếu cần đối chiếu.', '');
for (const dir of ['src/content/vi', 'src/content/posts/vi']) {
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const [, front, body] = readFileSync(`${dir}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const meta = front.split('\n').filter((l) => /^(title|summary):/.test(l));
    out.push(`## ${dir}/${f}`, '', ...meta.map((l) => `- ${l}`), '', body.trim().replace(/^(#{1,4}) /gm, '##$1 '), '');
  }
}
writeFileSync('docs/NGHIEM_THU_VI.md', out.join('\n'));
