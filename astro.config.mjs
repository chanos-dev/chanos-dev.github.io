import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { createCssVariablesTheme } from 'shiki';

const site = 'https://chanos-dev.github.io';

// 글에서 다른 사이트로 가는 링크는 새 탭으로 열고, drawio 파일은 내려받게 한다.
const postLinks = {
  name: 'post-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = String(node.properties.href ?? '');
      if (href.endsWith('.drawio')) ctx.setProperty(node, 'download', '');
      if (!/^https?:\/\//.test(href) || href.startsWith(`${site}/`)) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener');
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ hastPlugins: [postLinks] }),
    shikiConfig: {
      theme: createCssVariablesTheme({ name: 'blog', variablePrefix: '--code-' }),
      langAlias: { conf: 'ini' },
    },
  },
});
