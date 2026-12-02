# dsh-theme-loopdark

把 Typora 的 [loop-dark](https://github.com/OrcheInk/typora-theme-loop) 主题移植到 DeepSeek Harness 的**会话区**，让 DSH 里读长回复的观感和 Typora 里读笔记一致。

只作用于会话区（`[data-conversation-scroll]`），不碰侧边栏、输入框、菜单等应用外壳。

## 效果

- 正文：英文 Noto Sans 斜体，中文微软雅黑正体
- 标题：loop-dark 的绿阶配色（h1 `#45b787` → h6 半透明青绿）
- 引用：左侧绿边 + 圆角 + 左上大引号
- 代码：FiraCode，行内代码橙色圆角块，代码块带 macOS 三色圆点与分隔线
- 表格：表头放大加粗、绿调底色、斑马纹，第一列有左侧留白
- 链接、粗体、斜体、高亮、删除线均按 loop-dark 取色

## 安装

本插件通过 DSH 的 `plugin_manager` 安装，安装后**必须重启 DSH** 才会加载客户端部分。

1. 把本目录放到一个固定路径（不要用临时目录）。
2. 在 DSH 会话里执行 `plugin_manager install_bundle`，`target` 填本目录的绝对路径。
   - 也可在 DSH 的「插件」页选择「从本地目录添加」。
3. 完全退出 DSH，再重新打开。

安装后 `plugin_manager` 会用 pnpm 把它 link 进 profile 的 `node_modules`，因此**源目录不要删除或移动**，否则插件失效。

## 卸载

1. 在 DSH 里执行 `plugin_manager remove_bundle`，`target` 填 `dsh-theme-loopdark`。
2. 重启 DSH。

## 依赖

| 依赖 | 用途 | 缺失时 |
|---|---|---|
| FiraCode Nerd Font Mono | 行内代码与代码块字体 | 回退到 DSH 自带的代码字体栈 |
| Noto Sans | 正文英文斜体 | 回退到微软雅黑，英文也变正体 |
| Microsoft YaHei | 正文中文 | Windows 自带 |

两款字体都需要**系统已安装**，本插件不打包字体文件。

## 定制的配置项

所有可调值都在 `client.js` 的 `CSS` 模板字符串里，改完需要重新启用插件并重启 DSH。

| 位置 | 选择器 | 说明 |
|---|---|---|
| 正文内边距 | `:is(p, li, …) code` 的 `padding` | 三段值依次为上、左右、下；上下差值控制文字在框内的垂直位置 |
| 表格内边距 | `:is(td, th) code` 的 `padding-top/bottom` | 表格行盒比段落矮，单独补偿 |
| 表格列宽留白 | `:is(th, td)` 的 `padding` | 配合 `table { margin-inline: 0 }` 抵消负向对齐 |
| 代码块 | `pre` 的 `padding` | 顶部 `2.4em` 为三色圆点留位 |
| 表头 | `thead th` 的 `font-size` / `font-weight` | 默认 `1.08em` / `700` |

## 兼容性

- 面向 DSH `0.2.2-rc.5` 开发（桌面版 desktop profile）。
- 用到的 CSS 与 DOM 钩子：
  - `[data-conversation-scroll]`：DSH 会话滚动容器属性，见 `@deepseek-ai/dsh-client-ui-conversation` 文档
  - `div:has(> pre) > div:first-child`：定位代码块 banner，把语言标签推到右侧
  - `--ds-font-family-code`、`--dsw-font-family`：DSH 主题变量
- DSH 升级后若改动上述属性或层级，相关规则会静默失效（不会报错，只是样式不生效）。失效时按上表定位替换选择器。

## 许可

本插件代码使用 MIT。

配色与排版参考 Typora 主题 [typora-theme-loop](https://github.com/OrcheInk/typora-theme-loop)（另见该仓库的许可声明）。
