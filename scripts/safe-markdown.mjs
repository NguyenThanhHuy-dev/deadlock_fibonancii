// Remark plugin: posts can arrive by pull request. Raw HTML is shown as text and non-web links are cut.
// Throwing would not help: Astro logs it, publishes an empty post and the build still passes.
export default function safeMarkdown() {
  const clean = (node) => {
    if (node.type === 'html' && !/^<!--(?:(?!-->)[\s\S])*-->$/.test(node.value.trim())) node.type = 'text';
    // Browsers ignore whitespace and control characters inside a scheme.
    const scheme = node.url?.replace(/[\u0000-\u0020]/g, '').match(/^([a-z][a-z0-9+.-]*):/i)?.[1].toLowerCase();
    if (scheme && !['http', 'https', 'mailto'].includes(scheme)) node.url = '#';
    node.children?.forEach(clean);
  };
  return clean;
}
