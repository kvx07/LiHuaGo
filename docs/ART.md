# 理化岛的教学插图

一幅图要能回答一个具体问题。平抛球和自由落体球为什么同时落地？盐桥取走后哪条通路断了？晶胞边界上的一个离子由几格共用？读图的先后顺序由这道题决定。

## 设计约定

- **画准已知量。** 先确定坐标系、正向、边界、量纲、比例和可见范围，再绘制物体。轨迹、曲线和刻度由同一组数值生成。速度、位移、力按图中约定区分。若图示意连接关系或仅标球心，在图注中说清楚。
- **像素画表现实体。** 车轮、轨道、玻璃器皿、金属夹具、液面和原子球用轮廓、明暗和局部高光区分。背景用低对比度海岸或留白，避开读数区。小球半径是标记尺寸，不能用来判断原子半径。
- **精确线条表达关系。** 刻度、坐标轴、物理矢量和光线保留亚像素坐标。所有标注都是 SVG 文字，有可访问的图名。化学现象的颜色有实际含义，禁止通过颜色表统一替换溶液和沉淀。几何圆不自动加仪表刻度。
- **改一个条件，对照前后。** 例如 [平抛](https://kvx07.github.io/LiHuaGo/#/lesson/P05-2) 变初速度，[滴定](https://kvx07.github.io/LiHuaGo/#/lesson/C11-4) 换被滴定物，[晶胞](https://kvx07.github.io/LiHuaGo/#/lesson/C15-2) 分位置查看相邻晶胞。在对应关卡的「变式」里可以继续试算。
- **作答前只给条件。** 手册题图与图解单独生成。带图解的题目在提交或跳过后才挂载答案层，支持随时返回题图。盲测、放大图、重做与打印使用相同条件。原卷入口、本站读图辅助和改编题各有说明。

## 代码入口

| 位置 | 职责 |
| --- | --- |
| `illustration.js` | 统一图幅、调色板、像素笔刷、标注、箭头、角弧、曲线、对照视图注册与切换 |
| `ink-machines.js`、`ink-lab.js`、`ink-crystal.js` | 机械、器皿、晶胞等可复用图元。晶胞按三维坐标去重、分类投影 |
| `field-*.js` | 每个课程的图解数据、各状态的绘制方法和对应题注。行内公式与正文共用离线 KaTeX |
| `guide-art.js`、`guide-sketch-*.js` | 501 条手册题图。`guideSteps` 接收题图、解析各自的说明和一个按作答状态绘制的函数 |
| `solution-figures.js`、`work-*.js` | 闯关题的条件图和解题分步图。答前、限时卷和打印题单只调用第 0 幅，提交后可以对照各步 |
| `notepad.js` | 放大、标注、草稿和晶胞位点分层。位置按钮只突出显示该类粒子 |
| `pixel-art.js`、`pixel-art.css` | 保持原图的视口、包装、文字、标注顺序。给通用图设置浅底、局部棱边和短标签字体 |

绘制层使用 `data-pxf="1"` 保证重复调用不重绘。`data-ink` 标记已完成整图设计的场景，`data-material` 标记已处理好内部细节的组件。手册和题目使用源代码内的 SVG，不依赖外置覆写图片。图元没有外链、全局渐变 ID 或字体图标依赖。短标签可用随站分发的 Fusion Pixel，字体授权在 `vendor/fusion-pixel/OFL.txt`。公式、长标签及新场景用可辨认上标和下标的系统字体。正文排版见 [MATH.md](MATH.md)。

## 校验

运行下列命令需 Node、Python、Playwright 和 Chromium。设置 `LIHUAGO_RELEASE=1` 可让使用本地文件的浏览器测试检查打包页面。

```bash
node tools/check_handbook.mjs
node tools/check_math.mjs
python3 tools/read_figures.py
python3 tools/worked_figures.py
python3 tools/figure_audit.py
python3 tools/handbook.py
python3 tools/voyage.py
python3 tools/pairs.py
python3 tools/cases.py
python3 tools/archive.py
python3 tools/check_lab_art.py
python3 tools/check_probes.py
```

- `read_figures.py` 遍历课程对照视图和手册答后切换，检查键盘焦点、当前图放大、公式、遮挡和答案锁。另从实际输出读取晶胞位置、共享格数、平抛时刻与位移、滴定计量点 pH 等数值。
- `figure_audit.py` 在 300 和 480 像素容器中检查原始视图、答后图及对照状态，覆盖文本相交、图形越界、无效颜色与重复渲染。静态图源包括手册、课程、闯关、真题对读、综合题各步与真题示意图。
- 启动 `python3 -m http.server --bind 127.0.0.1 --directory docs 3123` 后，可另运行 `CHROMIUM=/usr/bin/chromium python3 tools/check_pixel_figures.py`、`check_pixel_render.py` 和 `check_pixel_perf.py` 复核原图标签、尺寸与转换开销。
- 实验与交互探针另做逐状态检查。草稿叠加层、首页动景、传送带实时模拟和界面图标各自渲染。

版式和程序检查不能证明每个科学结论或原题转绘都正确。改动读数、装置、角度和符号时应回看对应题干、原卷及解答，并复核小屏截图。
