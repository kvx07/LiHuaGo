# 公式书写与渲染

站内教学内容的公式用原生 LaTeX 书写，由随站点分发的 KaTeX 排版。运行时不需要 CDN 或联网，Service Worker 会连同字体一起缓存。

## 写法

- 行内公式：`$...$`（也接受 `\(...\)`）。
- 独立成块的长公式：`$$...$$`（也接受 `\[...\]`）。
- 数据文件里的 TeX 字符串使用 `String.raw` 模板，反斜杠不用写两遍：

  ```js
  String.raw`真空中两点电荷 $F=k\dfrac{|q_1q_2|}{r^2}$，方向沿连线。`
  ```

- 变量用数学斜体；中文说明和中文下标用 `\text{}`：`$v_{\text{甲对乙}}$`、`$F_{\text{弹}}$`、`$\Delta x_{\text{相邻}}$`。
- 单位用直立体，并与数值之间留空：`$3.0\times10^{3}\ \mathrm{N/C}$`、`$g=10\ \mathrm{m/s^2}$`。
- 化学式、离子和反应方程式用 mhchem：`$\ce{Fe^3+}$`、`$\ce{SO4^2-}$`、`$\ce{H2SO4}$`、`$\ce{2Na + 2H2O -> 2NaOH + H2 ^}$`、`$\ce{N2 + 3H2 <=> 2NH3}$`。
- 普通叙述、题号、选项字母和代码标识符不加公式定界符。不要用 LaTeX 修改题意、数值或选项顺序。

## 渲染与兼容

- `math.js` 负责 DOM 中的公式替换。它监听 `document.body`，初次渲染、答案反馈、弹窗、笔记本、打印稿和动画参数更新里的公式都会自动排版；`hidden` 属性移除后会立即重新适配宽度。`svg` 中的图形标注不进入正文公式管线，题目的 `unit` 字段也保留纯文本供判分解析。
- `math.js` 的 `islandMath.source(element)` 供界面测试和调试还原带定界符的原始字符串；只有成功生成 KaTeX 的节点才会重建源码，渲染报错时返回错误文本，避免测试掩盖坏公式。站内读屏使用 KaTeX 自带的 MathML，页面标题和搜索使用 `plainMath`。
- 窄屏下过长的行内公式会先按可用宽度等比缩小（最多缩到约 0.72 倍），极长的公式则在公式自身内部横向滚动，不撑宽页面；`islandMath.fit()` 可手动触发重新适配。
- `islandMath.plain(text)`／`plainMath(text)` 把 TeX 转成普通文本，供检索、页面标题和 `aria-label` 使用。搜索「q1q2」「Fe3+」「k|q|/r2」都能命中对应公式。
- 未闭合或无法解析的公式不会被静默改写；KaTeX 解析错误会带上 `.katex-error` 样式，并记录在 `islandMath.errors` 中。`node tools/check_math.mjs` 是发布前的手动校验步骤（`release.mjs` 不会自动调用它）。KaTeX 未载入时页面保留原始文本。
- `vendor/katex/` 固定存放 KaTeX、mhchem、样式、字体和许可证。更新版本时同步替换整套文件，再运行 `node tools/release.mjs`。

## 校验

```sh
node tools/check_math.mjs      # 用同一份 KaTeX 解析全部已迁移公式
node tools/release.mjs         # 重建 dist-site 与离线清单
node tools/release.mjs --check
python3 tools/math_ui.py       # 真实浏览器检查公式与离线资源
```
