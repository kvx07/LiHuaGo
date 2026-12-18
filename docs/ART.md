# 像素插图：统一绘制层与边界

从内容插图重构起，网站内所有**静态内容插图与实验仪器图**由同一套像素绘制层输出。它不改变原图的尺寸、宽高比、SVG `viewBox`、外层容器和原图已有文字，只把图内的几何基元按理化岛的像素语言重绘。

> 复核回退说明（2026-12-18）：此前分批接入的独立手绘覆写（`pixel-showpieces.js`、`vendor/showpieces/*.png`、`data-pxf-showpiece` 图片替换，以及 C22/C23 实验台的手绘 SVG）在复核中发现细节错误，已全部移除。当前生产版本恢复为**只做统一像素风格转换**：所有插图都由原始生成器输出后经 `pixel-art.js` 重绘，不存在任何手绘图片替换或手绘覆写注册表；`check_pixel_figures.py` 会断言 `0` 个手绘覆写。

## 它做什么

`pixel-art.js`（随站点离线分发）在原图生成器交出 SVG 后、插入页面前执行一次转换，并缓存结果：

- **同尺寸同比例**：只处理既有 `<svg>` 的内部，`viewBox`、`width` / `height` / `max-width`、外层 `.island-fig` / `.physics-fig` / `.chem-figure` / `.fig-*` 容器及原有边框、圆角、题注全部原样保留。
- **不新增边框、编号、标题或水印**：不生成外框、学科编号、底栏、徽章、系列印记或新的文字节点。原图已有的 `<title>`、`aria-label`、`<text>` 内容与顺序逐项保持；只在原 SVG 内部增加一块同尺寸的暖纸底（`data-pxf-ground`，无描边）。
- **像素语言**：坐标与尺寸取整，去掉圆角矩形与圆头线帽，曲线与斜线由 `shape-rendering="crispEdges"` 输出为像素阶梯；线宽归并为 1–4 个整数单位。
- **配色**：把 225 种原图颜色归并到站内 sprite 色板（墨青 `#19393f`、海绿 `#1b8b7e`、薄荷 `#5ec7a4`、金 `#efad3e`、珊瑚 `#cf5636`、海蓝 `#3585ae`、暖纸 `#f9f0de` 等）。文字用各色系的深色版本保证对比度。
- **像素材质**：各色系有独立的 8×8 抖动图案（玻璃的斜向高光点、海蓝的水纹点、暖纸纤维、金属闪点等），经内联 `style.fill` 应用到矩形、大圆/椭圆及较大的闭合路径，`fill` 属性仍保留为合法纯色；有描边的矩形加 1–2 单位高光/暗边，薄条极板与长条加亮暗棱，较大玻璃/液面加高光条；较大的实心圆/椭圆叠加错位暗色圆与高光像素变成像素球，白色/浅色圆形仪表加刻度、内阴影与玻璃亮点；暖纸底纹带淡等高线、点与十字记号。
- **字体**：图内 `<text>` 统一为 `Fusion Pixel`，按原字号映射到 12px（原 13.5–23.9 用 14px，原 ≥24 保留 24px），通过清晰的像素字形显示。字体文件 `vendor/fusion-pixel/fusion-pixel-12px-proportional-zh_hans.otf.woff2` 为 SIL OFL 1.1；许可证同目录 `OFL.txt`。正文、按钮与页面 UI 仍用原系统无衬线字体。

## 接入点（全部静态图）

| 图源 | 接入函数 | 数量 |
| --- | --- | ---: |
| 知识手册配图 | `guide-art.js` `guideIllustration` | 501 |
| 知识讲解概念图 | `lesson.js` `teachingVisual` | 161 |
| 原创练习题图 | `practice.js` `diagram` | 805 |
| 真题对读图 | `comparison-art.js` 经 `figureFrame`（`notepad.js`）与 `pairedFigure` | 322 |
| 跨章综合题图（含分步高亮状态） | `case-art.js` `caseImage` | 200 |
| 真题示意图 | `exams.js` `paperDiagram` | 50 |
| 实验数据拟合图（含打印态） | `graph-paper.js` / 统一 `figureFrame` | 1 个组件 |
| 物化实验台仪器图（交互状态） | `practicals-chemistry.js`、`practicals-physics.js` | 39 个实验 · 2948 个状态 |
| 课程交互探针的场景/关系图 | `probes.js` `redraw` | 161 个探针 · 13071 个场景帧 |

`figureFrame` 本身也调用同一转换函数，因此其他经它渲染的原图（如打印预览、错题本、草稿纸入口）同样覆盖；转换带 `data-pxf="1"` 标记，重复调用直接跳过。

`pixel-art.css` 只定义 `@font-face`。发布构建（`tools/release.mjs`）把所有非 vendor 样式合成 `dist-site/layout.css`，因此会将该 CSS 中的 `url('vendor/…')` 重写为 `url('../vendor/…')`；字体文件与 `OFL.txt` 随 `docs/vendor/fusion-pixel/` 一起进入离线预缓存。开发页直接加载原 CSS，相对路径同样成立。

## 范围与不在本层的内容

- 已覆盖：全站 **2039 处静态插图输出**（501 + 161 + 805 + 322 + 200 + 50）、**39 个必做实验的仪器/图表视图**与 **161 个交互探针的 13071 个场景帧**（`scenes*.js` 生成，经 `probes.js` 重绘）。
- 不在此层：`conveyor.js` 的实时输送带 Canvas 模拟、页面导航图标与 24px 像素场景贴图（`pixels.js` 早已是像素图）。它们是 Canvas 模拟或 UI 图标，不是 SVG 插图；如需继续统一，可按同一色板与字体另立 Canvas 渲染层。
- 本层是**统一像素重绘**（同一几何骨架换成像素材质、字体、色板与纹理），不是逐张重新构图的手绘插画。原图内容、标注坐标与页面占位因此完全不变；如果以后要为某一类图（例如装置剖面）制作与样张同等级的手绘场景，可在该图源上单独覆写，而不影响本层与其余图。

## 校验

```bash
# 2039 个输出：同 viewBox、同标签文本、同外层包装、带像素标记、无新增框/图/非色值填充
CHROMIUM=/path/to/chrome vendor/venv/bin/python tools/check_pixel_figures.py

# 全量标签边界/重叠（已接入像素字体后）
python tools/handbook.py        # 501 本手册配图
python tools/voyage.py          # 966 张题目/课程图（322px）
python tools/pairs.py           # 322 张对读图
python tools/cases.py           # 40 组跨章综合题各步高亮
python tools/check_lab_art.py   # 39 个实验、2948 个仪器/图表状态
python tools/archive.py         # 3343 个真题研读页（含 50 张示意图）
```

需要浏览器指向开发页时使用 `LIHUAGO_TEST_URL=http://127.0.0.1:3123/dev.html`。

## 已知取舍

- 文字统一到 12px 像素字后，部分图中标签比原 13–14px 系统字略小；这是保证 2039 个原布局不溢出不重叠的必要折中，所有图内 `aria-label` / `<title>` / 原始文字未改。
- 抖动、倒角、像素球为自动生成的像素材质；个别极细的原图（少于 3 单位的短线/小点）可能被量化吞掉，已在全量标签/边界测试中覆盖。
- 原图中已有的外层边框/圆角/题注（例如部分导入题卡的白色圆角框、知识讲解的“知识图解 · 标题”条）是原站结构，不改；本层没有添加任何新的边框、编号或底栏。
