/**
 * loop-dark conversation theme for DSH.
 *
 * 移植自 Typora 自定义主题 loop-dark.css，只作用于会话区：
 * 每条规则都以 [data-conversation-scroll]（DSH 会话滚动容器，见
 * @deepseek-ai/dsh-client-ui-conversation 文档）为锚点，不碰侧边栏、
 * 输入框、菜单等应用外壳。
 *
 * 不设 font-size：DSH 的字号阶梯由 --dsh-content-font-size 驱动，
 * 这里只改颜色与装饰，保证「设置 → 通用 → 字号」仍然有效。
 * 不加标题自动编号：DSH 回复的标题层级与 Typora 笔记不一致。
 */
const CSS = `
/* 会话区代码字体族：一次覆盖行内代码、文件引用 chip、代码块。
   背景色保持 DSH 默认，不覆盖。 */
[data-conversation-scroll] {
  --ds-font-family-code: "FiraCode Nerd Font Mono", var(--dsh-font-family-code-default);
  /* 正文：英文走 Noto Sans，中文落微软雅黑 */
  --dsw-font-family: "Noto Sans", "Microsoft YaHei", sans-serif;
}

/* 正文 */
[data-conversation-scroll] :is(p, li, dd, dt, figcaption) {
  color: #baccd9 !important;
  /* 英文用 Noto Sans 真斜体；font-synthesis-style: none 阻止浏览器把
     没有斜体字形的中文合成倾斜，所以中文仍是正体。 */
  font-style: italic;
  font-synthesis-style: none;
}

/* 标题：只改颜色，字号交给 DSH */
[data-conversation-scroll] :is(h1, h2, h3, h4, h5, h6) {
  font-weight: 700;
}

[data-conversation-scroll] h1 {
  color: #45b787 !important;
}

[data-conversation-scroll] h2 {
  color: rgba(0, 190, 32, 0.9) !important;
  border-bottom: 2px solid hsl(0, 0%, 20%);
  padding-bottom: 0.5em;
}

[data-conversation-scroll] h3 {
  color: rgba(18, 170, 156, 0.8) !important;
}

[data-conversation-scroll] h4 {
  color: rgba(18, 170, 156, 0.74) !important;
}

[data-conversation-scroll] h5 {
  color: rgba(18, 170, 156, 0.68) !important;
}

[data-conversation-scroll] h6 {
  color: rgba(18, 170, 156, 0.62) !important;
}

/* 引用：左侧绿边 + 圆角 + 左上大引号 */
[data-conversation-scroll] blockquote {
  position: relative;
  margin: 1.3em 0;
  padding: 0.8em 1.05em 0.8em 2.6em !important;
  color: #b9c4cd !important;
  background-color: rgba(66, 185, 131, 0.07) !important;
  border: 0 !important;
  border-left: 3px solid #42b983 !important;
  border-radius: 3px 8px 8px 3px;
}

[data-conversation-scroll] blockquote::before {
  content: "\\201C";
  position: absolute;
  top: 0.02em;
  left: 0.34em;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.4em;
  line-height: 1;
  color: rgba(66, 185, 131, 0.32);
  pointer-events: none;
}

[data-conversation-scroll] blockquote :is(p, li) {
  color: #b9c4cd !important;
}

[data-conversation-scroll] blockquote blockquote {
  background-color: rgba(66, 185, 131, 0.04) !important;
  border-left-color: rgba(66, 185, 131, 0.45) !important;
  color: #a9b4bd !important;
}

[data-conversation-scroll] blockquote blockquote::before {
  content: none;
}

/* 链接 */
[data-conversation-scroll] a {
  color: #2d8ad6 !important;
  font-weight: 600;
}

[data-conversation-scroll] blockquote a {
  color: #4aa8e8 !important;
}

/* 链接着的行内代码：用链接色而不是代码橙（对齐 Typora 的
   #write > ... > a > span > code { color: #2d8ad6 } 规则） */
[data-conversation-scroll] a code {
  color: #2d8ad6 !important;
}

[data-conversation-scroll] blockquote a code {
  color: #4aa8e8 !important;
}

/* 行内强调 */
[data-conversation-scroll] strong {
  color: #dfec2b !important;
  font-weight: 700;
  font-size: inherit !important;
}

/* 行内代码里的强调：一律继承代码字体度量，避免字号/字重突变把行盒挤扁 */
[data-conversation-scroll] em {
  color: #41b349 !important;
  font-style: normal;
}

[data-conversation-scroll] del {
  color: #ee3f4d !important;
}

[data-conversation-scroll] mark {
  background-color: #dfec2b !important;
  color: #000 !important;
  border-radius: 9px;
  padding: 1px 3px;
}

[data-conversation-scroll] hr {
  height: 2px;
  padding: 0;
  margin: 16px 0;
  background-color: hsl(0, 0%, 18%) !important;
  border: 0 !important;
}

/* 行内代码：只命中正文流里的 code，不碰代码块内部 */
[data-conversation-scroll] :is(p, li, td, th, h1, h2, h3, h4, h5, h6) code {
  /* 上下内边距不等：FiraCode 的 ascent 偏大，等距 padding 会让文字在框内偏上。
     上多下少，把文字在框内往下推，框自身位置由基线决定、不再整体位移。
     —— 这是正文流的基准值，表格另有覆盖规则见下。 */
  padding: 0.15em 0.4em 0.09em;
  border-radius: 0.4em;
  border: 1px solid #4b4545 !important;
  background: #2c2727 !important;
  color: #ff9041 !important;
  font-family: "FiraCode Nerd Font Mono", var(--ds-font-family-code) !important;
  font-weight: 700;
  font-size: 0.85em !important;
  line-height: 1.2;
  vertical-align: middle;
}

/* 表格单元格内的行内代码：行盒比段落矮，单独给一组上下内边距。
   只覆盖上下，左右沿用上面的 0.4em。 */
[data-conversation-scroll] :is(td, th) code {
  padding-top: 0.2em;
  padding-bottom: 0.04em;
}

/* 行内代码里再出现强调：沿用代码的度量，不二次缩放 */
[data-conversation-scroll] code :is(strong, em, b, i, del, mark) {
  font-size: inherit !important;
  font-style: inherit !important;
  letter-spacing: inherit !important;
  line-height: inherit !important;
  color: inherit !important;
}

/* 代码块：DSH 自带语言标签与复制按钮，只改材质，不加三色圆点 */
[data-conversation-scroll] pre {
  position: relative;
  background: #1c1f26 !important;
  border: 1px solid #2b2f38 !important;
  border-radius: 10px;
  color: #d7dae0 !important;
  font-family: "FiraCode Nerd Font Mono", var(--ds-font-family-code) !important;
  /* DSH 代码块默认字号偏小（11px），这里按正文字号比例放大 */
  font-size: 0.85em !important;
  line-height: 1.6;
  /* 顶部留出圆点栏，其余三边对称 */
  padding: 2.4em 1em 0.85em !important;
}

/* 左上角 macOS 三色圆点（loop-dark 同款） */
[data-conversation-scroll] pre::before {
  content: "";
  position: absolute;
  top: 0.9em;
  left: 1em;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ff5f57;
  box-shadow: 19px 0 0 #febc2e, 38px 0 0 #28c840;
  pointer-events: none;
}

/* 圆点栏下方的分隔线 */
[data-conversation-scroll] pre::after {
  content: "";
  position: absolute;
  top: 2.15em;
  left: 0;
  right: 0;
  height: 1px;
  background: #2b2f38;
  pointer-events: none;
}

/* 代码块类型标签移到右侧，与右上工具按钮同侧。
   用 :has(> pre) 定位直接包住 pre 的容器，取其 banner（第一个子元素）。
   DSH 的类名是哈希，只能这样反查；若结构变化此条会失效，不影响其他规则。 */
[data-conversation-scroll] div:has(> pre) > div:first-child {
  justify-content: flex-end !important;
}

[data-conversation-scroll] pre code {
  color: #d7dae0 !important;
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
  font-weight: 400;
}

/* 表格 */
[data-conversation-scroll] table {
  border-collapse: collapse;
  margin-inline: 0 !important;
}

[data-conversation-scroll] thead th {
  background-color: rgba(66, 185, 131, 0.2) !important;
  color: #baccd9 !important;
  border-bottom: 0 !important;
  /* 表头放大并加粗，与表体区分 */
  font-size: 1.08em !important;
  font-weight: 700 !important;
}

[data-conversation-scroll] tbody tr:nth-child(2n) {
  background-color: rgba(66, 185, 131, 0.1) !important;
}

[data-conversation-scroll] :is(th, td) {
  padding: 6px 13px !important;
  border-color: hsl(0, 0%, 20%) !important;
  /* 单元格内容垂直居中：否则行内代码的 middle 会以基线为锚点而偏上 */
  vertical-align: middle !important;
}

/* 第一列左侧留白，抵消表格容器的负向对齐 */
[data-conversation-scroll] :is(th, td):first-child {
  padding-inline-start: 13px !important;
}
`

window.__ModuleLoader__.load({
  id: 'dsh-theme-loopdark',
  factory() {
    return {
      apply(ctx) {
        const install = () => {
          const style = document.createElement('style')
          style.setAttribute('data-dsh-theme-package', 'loop-dark')
          style.textContent = CSS
          document.head.append(style)
          return () => style.remove()
        }
        if (typeof ctx.effect === 'function') ctx.effect(install)
        else install()
      },
    }
  },
})
