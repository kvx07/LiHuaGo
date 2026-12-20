# 理化岛的教学插图

一幅图要能回答一个具体问题。平抛球和自由落体球为什么同时落地？盐桥取走后哪条通路断了？晶胞边界上的一个离子由几格共用？读图的先后顺序由这道题决定。

## 设计约定

- **画准已知量。** 先确定坐标系、正向、边界、量纲、比例和可见范围，再绘制物体。轨迹、曲线和刻度由同一组数值生成。速度、位移、力按图中约定区分。若图示意连接关系或仅标球心，在图注中说清楚。
- **像素画表现实体。** 车轮、轨道、玻璃器皿、金属夹具、液面和原子球用轮廓、明暗和局部高光区分。背景用低对比度海岸或留白，避开读数区。小球半径是标记尺寸，不能用来判断原子半径。
- **精确线条表达关系。** 刻度、坐标轴、物理矢量和光线保留亚像素坐标。所有标注都是 SVG 文字，有可访问的图名。化学现象的颜色有实际含义，禁止通过颜色表统一替换溶液和沉淀。几何圆不自动加仪表刻度。
- **改一个条件，对照前后。** 例如 [平抛](https://kvx07.github.io/LiHuaGo/#/lesson/P05-2) 变初速度，[滴定](https://kvx07.github.io/LiHuaGo/#/lesson/C11-4) 换被滴定物，[晶胞](https://kvx07.github.io/LiHuaGo/#/lesson/C15-2) 分位置查看相邻晶胞。在对应关卡的「变式」里可以继续试算。
- **作答前只给条件。** 手册题图与图解单独生成。带图解的题目在提交或跳过后才挂载答案层，支持随时返回题图。盲测、放大图、重做与打印使用相同条件。原卷入口、本站读图辅助和改编题各有说明。

## 原卷题图与分步推导

[逐题清单](../data/illustration-coverage.csv)中，真题解析的 3,343 个题号对应 10,302 个图解状态。首批 51 道随课程启动，另 3,292 道分成 13 组，网页只解析当前需要的一组或几组。离线下载仍核对并保存所有组。在原题旁载入失败时可单独重试，不清空输入框。

1. 先用题号和题干核定已知、所求和图的用途。保留必要的坐标、图例、结构、限定词和单位。资料中确实缺数时说明缺失，只演示可验证的部分。
2. 单独打开题图，确认标题、读屏文字、被放大的图和标签都没有给出所求的数值或正确选项。提示、分步核对和完整解法各有独立入口。
3. 逐步核对时，一次只增加本步需要的条件或关系。譬如[绳球与圆锥摆](https://kvx07.github.io/LiHuaGo/#/item/P/P2026-北京-18)要分清竖直平面内的摆动与水平面内的圆周运动。对[碱基环加成](https://kvx07.github.io/LiHuaGo/#/item/C/C2025-黑吉辽蒙-10)，先对齐发生变化的四个碳，再补上两条新键。
4. 分步推导的游标只记录读到哪里。重写、返回、切换视图不能误算成一次独立解题。对读与跨章题共用的原卷索引不能代替它们各自的专属图检查。

## 代码入口

| 位置 | 职责 |
| --- | --- |
| `illustration.js` | 统一图幅、调色板、像素笔刷、标注、箭头、角弧、曲线、对照视图注册与切换 |
| `ink-machines.js`、`ink-lab.js`、`ink-crystal.js` | 机械、器皿、晶胞等可复用图元。晶胞按三维坐标去重、分类投影 |
| `field-*.js` | 每个课程的图解数据、各状态的绘制方法和对应题注。行内公式与正文共用离线 KaTeX |
| `guide-art.js`、`guide-sketch-*.js` | 501 条手册题图。`guideSteps` 接收题图、解析各自的说明和一个按作答状态绘制的函数 |
| `solution-figures.js`、`work-*.js` | 闯关题的条件图和解题分步图。答前、限时卷和打印题单只调用第 0 幅，提交后可以对照各步 |
| `exam-*.js`、`ink-sky.js` | `examFigure` 按原卷题号登记题设和分步解析。保留原图索引，手工绘制受力图、轨道、读数与图线 |
| `paper-*.js`、`paper-atlas-*.js` | 按真题编号绘制分步图。首图只呈现情境和题面条件，后续图按本题的需要加入推导、数据处理或反例 |
| `answer-library.js`、`paper-study.js` | 根据题号载入对应图组。切换题目、重试、隐藏答案、继续分步核对均保留当前草稿 |
| `hands.js`、`hands-physics.js`、`hands-chemistry.js` | 课程中的动手建模，保留画线、调参或搭结构的状态，单独记录尝试和反馈 |
| `bench-ink.js`、`bench-physics-*.js`、`bench-chemistry-*.js` | 39 个实验的仪器图。测量模型在 `practicals-*.js` 内，操作、读数、绘图和记录共用同一组变量 |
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
python3 tools/exam_figures.py
python3 tools/figure_audit.py
python3 tools/handbook.py
python3 tools/voyage.py
python3 tools/pairs.py
python3 tools/cases.py
python3 tools/archive.py
node tools/check_benches.mjs
python3 tools/check_lab_art.py
python3 tools/bench_evidence.py
python3 tools/check_probes.py
```

- `read_figures.py` 遍历课程对照视图和手册答后切换，检查键盘焦点、当前图放大、公式、遮挡和答案锁。另从实际输出读取晶胞位置、共享格数、平抛时刻与位移、滴定计量点 pH 等数值。
- `exam_figures.py` 要求全部题号逐一对应。分别在 320、410 和 1160 像素检查题设与解析分离、分步核对、速练和交卷复盘。可用 `FIGURE_SHARD=1/2` 和 `FIGURE_SHARD=2/2` 分两批完成。先构建，再设 `LIHUAGO_RELEASE=1` 检查发布包。`plate_stream.py` 专测延迟载入、失败重试与切题。
- `figure_audit.py` 在 300 和 480 像素容器中检查原始视图、答后图及对照状态，覆盖文本相交、图形越界、无效颜色与重复渲染。静态图源包括手册、课程、闯关、真题对读、综合题各步与真题示意图。另以夜航主题和 540 像素容器对真题解析全部状态做更严格的标注相交检查。
- 启动 `python3 -m http.server --bind 127.0.0.1 --directory docs 3123` 后，可另运行 `CHROMIUM=/usr/bin/chromium python3 tools/check_pixel_figures.py`、`check_pixel_render.py` 和 `check_pixel_perf.py` 复核原图标签、尺寸与转换开销。
- `check_lab_art.py` 检查全部 39 项实验，包含参数端点、操作序列、反应速率的全部 324 种对照组合和油膜计数的全部设置。`bench_evidence.py` 从绘图刻度和表针反读容量瓶、滴定、气泡误差与电流方向，并检查分子模型的拖动、轻点放大和进度恢复。
- 实验与交互探针另做逐状态检查。草稿叠加层、首页动景、传送带实时模拟和界面图标各自渲染。

版式和程序检查不能证明每个科学结论或原题转绘都正确。改动读数、装置、角度和符号时应回看对应题干、原卷及解答，并复核小屏截图。

## 原题和本站图解如何区分

「在这里看原题」读取 [高考物理真题档案固定版本](https://github.com/YLXDXX/gaokao-physics-archive/tree/212a753852ebf4ea02a70f8b2f1d6c7c6d511197) 或化学题源清单列出的题图。原题保持资料里的线条、配色和文字。本站教学图以辨析条件和解题步骤为主，图注写明用途。点击前不向资料站请求文件，收起或离开页面释放浏览器临时图像，原题不会随个人记录导出。

物理从已核对 SHA-256 的 TeX 取该题学生版题面，删除答案字段，填空处留白。多道实验题合用一个题号时分段保留。1,538 道中有 1,254 道带图，1,985 处图示包括题干、选项与嵌入行内的元件符号。2026 湖北第 4 题的图在资料中为 TikZ 源码，按四个坐标顶点和辅助线重绘，图下单独注明。五幅四联选项图在窄屏沿中间空隙分行，点击可看整图。核对文字、题号、表格、选项与图示可用以下命令，其中最后一条需固定版本资料的本地目录。

```bash
node tools/check_typeset.mjs /tmp/lihuago-tex
python3 tools/physics_reader.py
python3 tools/physics_reader.py --archive /path/to/gaokao-physics-archive/试卷 --all --width 320
```

## 插图覆盖与验收

[按编号查看本站插图](../data/illustration-coverage.csv)。路径列是 `#/` 之后的站内地址。练习从该课分阶训练进入，末尾 `_4` 是一周后出现的迁移题。实验按清单顺序从 01 编号，路由下标从 0 开始。

- **原图排版** 使用原有绘制方法。**局部图元** 只替换了其中的器件、分子或其他部分。两者都保留在待重绘清单中。
- **整图重绘** 由对应内容的专门场景生成。各视图需有独立的表现和用途。原题页保留原卷入口，同时另计本站图解，缺图项也保留单独一行。
- 视图数按默认图、对照图和答后解题图计。实验清单只列该项装置的入口图，操作态另跑实验检查。手册中的答后图数单列，单张整图并不代表已有两层。
- `python3 tools/art_inventory.py --write` 重建清单，`--check` 复核清单是否与实际渲染匹配，`--full` 标出全库是否仍有待重绘内容。脚本不读取海岛关卡、导航图标或剧情图。
- 交付每批图解前，对照课文或题干核查每个量、论据和作答前后的边界，检查视觉焦点和窄屏排版，再运行对应的程序检查。图源登记、布局检查和学科审校分别记录。不能仅凭清单上已有整图便推定正确无误。
