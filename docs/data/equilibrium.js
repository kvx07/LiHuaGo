// 选择性必修一 · 化学反应原理
skill(
  'C09',
  '反应热与能量图',
  1,
  '先把反应物、过渡态、生成物放在同一能量标尺上。',
  '断键吸收能量，成键释放能量。焓变比较终态与始态，活化能比较过渡态与出发态。',
  String.raw`$\Delta H=H(\text{产物})-H(\text{反应物})\approx\text{气态断键总键能}-\text{成键总键能}$`,
  '催化剂可改变路径，不能改变同一始末态的焓变。',
  [
    [
      '某放热反应使用催化剂后，保持反应物、产物及其状态不变。下列哪项不变？',
      ['反应焓变', '反应路径', '正反应活化能', '逆反应活化能'],
      '比较两端与最高点。',
      '焓只由状态决定。催化剂提供新的路径，通常同时降低正逆反应的活化能，始末态焓差不变。',
    ],
    [
      String.raw`某基元反应正、逆反应活化能分别为 $75$、$115\ \mathrm{kJ/mol}$，求正反应 $\Delta H$（$\mathrm{kJ/mol}$）。`,
      -40,
      '将两个活化能都写为过渡态与出发态的能量之差。',
      String.raw`正向活化能减去逆向活化能时，过渡态能量抵消。$\Delta H=75-115=-40\ \mathrm{kJ/mol}$。`,
    ],
    [
      String.raw`已知 $\ce{H-H}$、$\ce{Cl-Cl}$、$\ce{H-Cl}$ 的键能依次为 $436$、$243$、$431\ \mathrm{kJ/mol}$。估算气态 $\ce{H2}$ 与 $\ce{Cl2}$ 化合生成 $1\ \mathrm{mol}$ $\ce{HCl(g)}$ 的焓变（$\mathrm{kJ/mol}$，保留一位小数）。`,
      -91.5,
      '配平后再核对题目指定的产物量。',
      String.raw`$\ce{H2 + Cl2 -> 2HCl}$。断键需 $679\ \mathrm{kJ}$，成键放出 $862\ \mathrm{kJ}$。生成 $2\ \mathrm{mol}$ $\ce{HCl}$ 共放出 $183\ \mathrm{kJ}$，折合每摩尔 $-91.5\ \mathrm{kJ}$。`,
    ],
    [
      String.raw`气态反应 $\ce{A -> I -> B}$ 有两个过渡态。反应物 $\ce{A}$、第一过渡态、中间体 $\ce{I}$、第二过渡态、产物 $\ce{B}$ 的相对焓依次为 $0$、$54$、$-30$、$42$、$-80\ \mathrm{kJ/mol}$。求两步正向活化能和总焓变。若仅降低第一过渡态的焓 $10\ \mathrm{kJ/mol}$，上述三个量中哪一项改变，变为多少？`,
      {
        points: [
          String.raw`分别以 $\ce{A}$ 和 $\ce{I}$ 为起点`,
          String.raw`两步为 $54$ 和 $72\ \mathrm{kJ/mol}$`,
          String.raw`总焓变 $-80\ \mathrm{kJ/mol}$，仅第一步正向活化能变为 $44\ \mathrm{kJ/mol}$`,
        ],
      },
      '每一步都从左边紧邻的稳定态起算。',
      String.raw`第一步 $54-0=54$，第二步 $42-(-30)=72$，总焓变 $-80-0=-80$，单位均为 $\mathrm{kJ/mol}$。三项中仅第一步正向活化能降至 $44\ \mathrm{kJ/mol}$。不能直接比较两个峰的高度。`,
    ],
  ]
)
skill(
  'C09',
  '盖斯定律与物态',
  1,
  '找只在一条已知反应中出现的目标物，先确定那条式子的倍数与方向。',
  '同温同压下，从相同始态到相同终态，焓变与路径无关。反应式相加，焓变也代数相加。',
  '倒转变号，倍乘同比，消去中间物，核对物态',
  '水蒸气和液态水不能直接约去，必须补相变。',
  [
    [
      String.raw`$\ce{2CO(g) + O2(g) -> 2CO2(g)}$ 的 $\Delta H=-566\ \mathrm{kJ/mol}$。反向分解 $1\ \mathrm{mol}$ $\ce{CO2(g)}$ 需要吸收多少 $\mathrm{kJ}$ 热量？`,
      283,
      '同时处理方向与系数。',
      String.raw`原反应倒转，焓变改为正值。$1\ \mathrm{mol}$ 是 $2\ \mathrm{mol}$ 的一半，故吸热 $566\div2=283\ \mathrm{kJ}$。`,
    ],
    [
      String.raw`同温下 $\ce{H2(g) + 1/2O2(g) -> H2O(l)}$ 的 $\Delta H=-286\ \mathrm{kJ/mol}$，$\ce{H2O(l) -> H2O(g)}$ 的 $\Delta H=+44\ \mathrm{kJ/mol}$。生成 $1\ \mathrm{mol}$ 水蒸气的 $\Delta H$ 为多少 $\mathrm{kJ/mol}$？`,
      -242,
      '先生成液态水，再把它变成气体。',
      String.raw`两式相加消去液态水，$\Delta H=-286+44=-242\ \mathrm{kJ/mol}$。生成水蒸气时放热更少。`,
    ],
    [
      String.raw`已知石墨、$\ce{CO(g)}$ 完全燃烧生成 $\ce{CO2(g)}$ 时，每摩尔分别放热 $394$、$283\ \mathrm{kJ}$。求 $\ce{C(石墨) + CO2(g) -> 2CO(g)}$ 的 $\Delta H$（$\mathrm{kJ/mol}$）。`,
      172,
      String.raw`从目标式中 $\ce{CO}$ 的位置和系数入手。`,
      String.raw`保留石墨的燃烧式，反向叠加两次 $\ce{CO}$ 的燃烧式，消去 $\ce{O2}$ 和部分 $\ce{CO2}$。$\Delta H=-394+2\times283=+172\ \mathrm{kJ/mol}$。`,
    ],
    [
      String.raw`同温下，$1\ \mathrm{mol}$ $\ce{CH4(g)}$、$\ce{CO(g)}$、$\ce{H2(g)}$ 分别完全燃烧生成 $\ce{CO2(g)}$ 或 $\ce{H2O(l)}$ 时放热 $890$、$283$、$286\ \mathrm{kJ}$，水的汽化焓为 $44\ \mathrm{kJ/mol}$。求 $\ce{CH4(g) + H2O(g) -> CO(g) + 3H2(g)}$ 的 $\Delta H$，写出组合依据。`,
      {
        points: [
          String.raw`甲烷燃烧减去 $\ce{CO}$ 与 $\ce{3H2}$ 的燃烧`,
          String.raw`液态水作原料时得 $+251\ \mathrm{kJ/mol}$`,
          String.raw`补水蒸气液化，得 $+207\ \mathrm{kJ/mol}$`,
        ],
      },
      '先统一燃烧终态，再处理目标反应所用水的物态。',
      String.raw`甲烷燃烧式减去 $\ce{CO}$ 燃烧式和 3 倍 $\ce{H2}$ 燃烧式，剩余 $1\ \mathrm{mol}$ $\ce{H2O(l)}$ 在左边。$\Delta H=-890+283+3\times286=+251\ \mathrm{kJ/mol}$。再加 $\ce{H2O(g) -> H2O(l)}$，得 $\Delta H=251-44=+207\ \mathrm{kJ/mol}$。`,
    ],
  ]
)
skill(
  'C09',
  '量热实验与误差',
  2,
  '先确定热量被谁吸收，再找实际反应的物质的量。',
  String.raw`恒压、绝热近似下，反应放出的热由溶液和量热器吸收。中和焓要折算到生成 $1\ \mathrm{mol}$ 水。`,
  String.raw`$q_{\text{吸}}=(mc+C_{\text{器}})\Delta T$，$\Delta H=-q_{\text{吸}}/n(\text{水})$`,
  String.raw`$m$ 取混合后的总质量。弱酸电离或浓酸稀释会带来额外热效应。`,
  [
    [
      String.raw`测稀盐酸与稀 $\ce{NaOH}$ 溶液的中和焓时，量热杯明显向外散热。其余均正确，测得的 $\Delta H$ 如何变化？`,
      ['偏大，负值更接近零', '偏小，负值更小', '不变', '一定变为正值'],
      '区分放热量和带符号的焓变。',
      String.raw`热损失使温升偏低，计算出的放热量偏小。$\Delta H$ 带负号，因此数值偏大。`,
    ],
    [
      String.raw`两份同温溶液混合后总质量 $100\ \mathrm{g}$，比热容取 $4.2\ \mathrm{J/(g\cdot{}^\circ C)}$，升温 $6\ ^\circ\mathrm{C}$。容器吸热忽略，溶液共吸热多少 $\mathrm{kJ}$？`,
      2.52,
      '先按给定单位求热量。',
      String.raw`$q=100\times4.2\times6=2520\ \mathrm{J}=2.52\ \mathrm{kJ}$。`,
    ],
    [
      String.raw`各取 $50\ \mathrm{mL}$ 同温稀盐酸和 $\ce{NaOH}$ 溶液混合，浓度依次为 $0.50$、$0.60\ \mathrm{mol/L}$。溶液密度均为 $1.0\ \mathrm{g/mL}$，比热容 $4.2\ \mathrm{J/(g\cdot{}^\circ C)}$，温升 $3.4\ ^\circ\mathrm{C}$。忽略其他热效应，求实测中和焓（$\mathrm{kJ/mol}$，保留一位小数）。`,
      -57.1,
      '用恰好耗尽的试剂计算水量。',
      String.raw`盐酸 $0.025\ \mathrm{mol}$，碱 $0.030\ \mathrm{mol}$，生成水 $0.025\ \mathrm{mol}$。$\Delta H=-100\times4.2\times3.4\div1000\div0.025\approx-57.1\ \mathrm{kJ/mol}$。`,
    ],
    [
      String.raw`在恒压绝热的量热杯中混合同温强酸和强碱，生成 $0.050\ \mathrm{mol}$ 水，溶液总质量 $100\ \mathrm{g}$，比热容 $4.2\ \mathrm{J/(g\cdot{}^\circ C)}$，量热杯热容 $30\ \mathrm{J/{}^\circ C}$，温升 $6.3\ ^\circ\mathrm{C}$。求中和焓，并解释忽略量热杯吸热会对焓变绝对值造成什么影响。`,
      { points: ['把溶液与杯的热容相加', String.raw`算得 $-56.7\ \mathrm{kJ/mol}$`, '漏算杯的吸热会使绝对值偏小'] },
      String.raw`杯子的热容单位已经是 $\mathrm{J/{}^\circ C}$。`,
      String.raw`总热容为 $100\times4.2+30=450\ \mathrm{J/{}^\circ C}$。放热 $450\times6.3=2835\ \mathrm{J}$，$\Delta H=-2.835\div0.050=-56.7\ \mathrm{kJ/mol}$。忽略杯子会低估吸热总量，故焓变绝对值偏小。`,
    ],
  ]
)

skill(
  'C10',
  '速率与对照实验',
  1,
  '先认清图中纵轴和容器体积，再比较同一物质的速率。',
  '平均速率描述单位时间内浓度的变化量。恒容单一反应中，各物质速率之比等于化学计量数之比。',
  String.raw`$v=|\Delta c|/\Delta t$，平行实验只改一个待查因素`,
  '速率比可看系数，速率方程的指数通常要靠实验确定。',
  [
    [
      String.raw`恒容容器中 $\ce{N2 + 3H2 <=> 2NH3}$，某段 $v(\ce{H2})=0.12\ \mathrm{mol/(L\cdot min)}$。同期 $v(\ce{NH3})$ 是多少 $\mathrm{mol/(L\cdot min)}$？`,
      0.08,
      '按消耗量与生成量的比换算。',
      String.raw`3 份 $\ce{H2}$ 对应 2 份 $\ce{NH3}$，故 $v(\ce{NH3})=0.12\times\dfrac{2}{3}=0.08\ \mathrm{mol/(L\cdot min)}$。`,
    ],
    [
      String.raw`$2\ \mathrm{L}$ 恒容器中，$10\ \mathrm{s}$ 内 $\ce{SO2}$ 由 $0.80\ \mathrm{mol}$ 减至 $0.50\ \mathrm{mol}$。用 $\ce{SO2}$ 表示的平均速率为多少 $\mathrm{mol/(L\cdot s)}$？`,
      0.015,
      '先把物质的量换成浓度变化。',
      String.raw`$\Delta c$ 的绝对值为 $(0.80-0.50)/2=0.15\ \mathrm{mol/L}$，除以 $10\ \mathrm{s}$ 得 $0.015\ \mathrm{mol/(L\cdot s)}$。`,
    ],
    [
      String.raw`恒温下初速率 $v=kc^{m}(\ce{A})c^{n}(\ce{B})$。仅把 $\ce{A}$ 浓度加倍，速率为原来 4 倍。仅把 $\ce{B}$ 浓度加倍，速率为原来 2 倍。同时把 $\ce{A}$、$\ce{B}$ 浓度降至原来的一半，初速率是原来的几倍？`,
      0.125,
      String.raw`分别求 $m$、$n$ 后再同时代入。`,
      String.raw`$2^{m}=4$，$2^{n}=2$，得 $m=2$、$n=1$。速率之比为 $\left(\dfrac{1}{2}\right)^2\times\dfrac{1}{2}=\dfrac{1}{8}$。`,
    ],
    [
      String.raw`同温下用同一瓶过氧化氢原液研究催化剂用量对反应速率的影响。甲用原液 $20\ \mathrm{mL}$ 加水 $10\ \mathrm{mL}$ 和催化剂 $0.1\ \mathrm{g}$，乙用原液 $20\ \mathrm{mL}$ 加催化剂 $0.2\ \mathrm{g}$。乙收集相同少量氧气更快，能否据此确定催化剂用量的影响？如何改进并比较初速率？`,
      {
        points: [
          '指出溶液浓度也变了',
          String.raw`乙也加 $10\ \mathrm{mL}$ 水，控制颗粒大小等条件`,
          '比较同温同压下氧气体积对时间曲线的初始斜率',
        ],
      },
      '找出除催化剂质量外的另一个变量。',
      String.raw`不能。甲被稀释，乙未稀释。乙也加水 $10\ \mathrm{mL}$，统一温度、催化剂种类与粒径等，记录相同条件下氧气体积随时间的变化，初始斜率越大，初速率越大。`,
    ],
  ]
)
skill(
  'C10',
  '平衡三段式与转化率',
  1,
  '列出起始量、变化量、平衡量。变化量用一个未知数联结。',
  '平衡时正逆反应速率相等，各组分浓度保持稳定。平衡常数表达式中各项用平衡浓度。',
  String.raw`$\text{转化率}=\text{已反应量}/\text{初始量}$，$K$ 中浓度的指数等于计量数`,
  String.raw`初始物质的量不能直接当作平衡浓度。纯固体与纯液体不写进 $K$。`,
  [
    [
      String.raw`恒温密闭容器中 $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$，两固体共存。以浓度表示的平衡常数是哪一个？`,
      [String.raw`$c(\ce{CO2})$`, String.raw`$\dfrac{c(\ce{CaO})c(\ce{CO2})}{c(\ce{CaCO3})}$`, String.raw`$\dfrac{1}{c(\ce{CO2})}$`, String.raw`$c^{2}(\ce{CO2})$`],
      '看清物态。',
      String.raw`纯固体活度视为 $1$，故 $K=c(\ce{CO2})$。`,
    ],
    [
      String.raw`$2\ \mathrm{L}$ 恒容器中起始只有 $2\ \mathrm{mol}$ $\ce{A}$、$2\ \mathrm{mol}$ $\ce{B}$，$\ce{A(g) + B(g) <=> 2C(g)}$。平衡时有 $1\ \mathrm{mol}$ $\ce{C}$。求 $\ce{A}$ 的转化率（$\%$）。`,
      25,
      String.raw`每生成 $2\ \mathrm{mol}$ $\ce{C}$ 要消耗多少 $\ce{A}$？`,
      String.raw`消耗 $\ce{A}$ 为 $\dfrac{1}{2}\ \mathrm{mol}$，转化率为 $0.5/2=25\%$。本问体积可约去。`,
    ],
    [
      String.raw`某温度下 $2\ \mathrm{L}$ 恒容器中仅充入 $2\ \mathrm{mol}$ $\ce{N2O4}$，发生 $\ce{N2O4(g) <=> 2NO2(g)}$。平衡时 $\ce{N2O4}$ 的转化率为 $50\%$，求以 $\mathrm{mol/L}$ 为浓度单位的 $K$ 数值。`,
      2,
      '先列平衡物质的量，再分别除以体积。',
      String.raw`平衡时 $\ce{N2O4}$、$\ce{NO2}$ 依次为 $1$、$2\ \mathrm{mol}$，浓度依次为 $0.5$、$1\ \mathrm{mol/L}$。$K=1^2/0.5=2$。`,
    ],
    [
      String.raw`某温度下 $\ce{H2(g) + I2(g) <=> 2HI(g)}$ 的 $K=4$。恒容器中加入 $1\ \mathrm{mol}$ $\ce{H2}$、$2\ \mathrm{mol}$ $\ce{I2}$，无 $\ce{HI}$。求平衡时 $\ce{H2}$ 的转化率和 $\ce{HI}$ 的摩尔分数。`,
      {
        points: [
          String.raw`设消耗 $x\ \mathrm{mol}$ $\ce{H2}$，$\ce{HI}$ 为 $2x\ \mathrm{mol}$`,
          String.raw`写出 $(2x)^2=4(1-x)(2-x)$，得 $x=\dfrac{2}{3}$`,
          String.raw`$\ce{H2}$ 转化率 $\dfrac{2}{3}$，$\ce{HI}$ 摩尔分数 $\dfrac{4}{9}$`,
        ],
      },
      '反应前后气体总物质的量不变，浓度中的体积恰好消去。',
      String.raw`平衡量依次为 $1-x$、$2-x$、$2x$。代入 $K$ 得 $4x^2=4(1-x)(2-x)$，得 $x=\dfrac{2}{3}$。$\ce{H2}$ 转化率 $\dfrac{2}{3}$，$\ce{HI}$ 为 $\dfrac{4}{3}\ \mathrm{mol}$，总量 $3\ \mathrm{mol}$，故摩尔分数 $\dfrac{4}{9}$。`,
    ],
  ]
)
skill(
  'C10',
  '分压与平衡移动',
  1,
  String.raw`把总压换成各气体的分压，判断扰动瞬间 $Q$ 与 $K$ 的大小。`,
  '理想气体混合物中，分压正比于摩尔分数。同一反应的平衡常数只随温度改变。',
  String.raw`$p_i=x_i p_{\text{总}}$，$Q<K$ 时净反应向正向进行`,
  '恒容充入惰性气体与恒压充入惰性气体的结果可以不同。',
  [
    [
      String.raw`理想气体反应 $\ce{2A(g) <=> B(g)}$ 达平衡后，恒温恒容加入氩气。平衡如何变化？`,
      ['不移动', '正移', '逆移', String.raw`$K$ 增大`],
      '追踪每个反应气体的分压。',
      String.raw`温度和体积不变，$\ce{A}$、$\ce{B}$ 的物质的量瞬间不变，分压不变。即使总压变大，$Q$ 仍等于 $K$。`,
    ],
    [
      String.raw`恒温气体反应 $\ce{A(g) <=> 2B(g)}$ 达平衡，体系仅含 $\ce{A}$、$\ce{B}$，总压 $9\ \mathrm{bar}$，$\ce{B}$ 的摩尔分数为 $\dfrac{2}{3}$。用 $\mathrm{bar}$ 代入分压，求 $K_p$ 数值。`,
      12,
      '用两种气体的摩尔分数分别求分压。',
      String.raw`$p(\ce{B})=6\ \mathrm{bar}$，$p(\ce{A})=3\ \mathrm{bar}$，$K_p=6^2/3=12$。`,
    ],
    [
      String.raw`理想气体反应 $\ce{N2 + 3H2 <=> 2NH3}$ 达平衡，恒温恒压充入氩气使体积瞬间变为原来的 2 倍。此刻 $Q_p/K_p$ 的值为多少？`,
      4,
      '各反应气体的分压变成原来的几分之几？',
      String.raw`各分压均减半。$Q_p$ 的分子变为 $\dfrac{1}{4}$，分母变为 $\dfrac{1}{16}$，所以 $Q_p/K_p=4$，随后平衡逆移。`,
    ],
    [
      String.raw`某温度下只投入 $1\ \mathrm{mol}$ $\ce{A(g)}$，发生 $\ce{A(g) <=> 2B(g)}$。理想气体在总压 $3\ \mathrm{bar}$ 达平衡时 $\ce{A}$ 的转化率为 $\dfrac{1}{2}$。求 $K_p$，并求同温下使平衡转化率为 $\dfrac{1}{3}$ 所需的总压。分压均用 $\mathrm{bar}$ 代入。`,
      {
        points: [
          String.raw`平衡总量为 $1+\alpha\ \mathrm{mol}$`,
          String.raw`初次 $p(\ce{A})=1\ \mathrm{bar}$，$p(\ce{B})=2\ \mathrm{bar}$，$K_p=4$`,
          String.raw`第二次两气体等量，总压 $8\ \mathrm{bar}$`,
        ],
      },
      String.raw`算出两次平衡各自的摩尔分数，同温共用一个 $K_p$。`,
      String.raw`平衡时 $\ce{A}$、$\ce{B}$ 分别为 $1-\alpha$、$2\alpha\ \mathrm{mol}$。第一次分压为 $1$、$2\ \mathrm{bar}$，$K_p=2^2/1=4$。第二次均有 $\dfrac{2}{3}\ \mathrm{mol}$，分压均为 $p_{\text{总}}/2$，故 $K_p=p_{\text{总}}/2=4$，总压 $8\ \mathrm{bar}$。`,
    ],
  ]
)
skill(
  'C10',
  '温度、限度与方向',
  1,
  '先问数据对应固定时间还是充分平衡。',
  '升温有利于吸热方向。过程在恒温恒压下能否自发进行，需同时比较焓变与熵变。',
  String.raw`$\Delta G=\Delta H-T\Delta S$，$\Delta G<0$ 时可自发正向进行`,
  String.raw`自发性不能说明反应快慢。温度用 $\mathrm{K}$，焓变与熵变的能量单位要统一。`,
  [
    [
      '某放热可逆反应达到平衡后，升高温度，正反应平衡常数如何变化？',
      ['减小', '增大', '不变', '取决于催化剂'],
      '升温使平衡向哪个热效应方向移动？',
      String.raw`逆反应吸热，升温平衡逆移，正反应 $K$ 变小。`,
    ],
    [
      String.raw`某反应在指定状态下近似有 $\Delta H=60\ \mathrm{kJ/mol}$，$\Delta S=150\ \mathrm{J/(mol\cdot K)}$，两者随温度变化忽略。求 $\Delta G=0$ 对应的温度（$\mathrm{K}$）。`,
      400,
      String.raw`统一 $\mathrm{kJ}$ 与 $\mathrm{J}$。`,
      String.raw`令 $\Delta H=T\Delta S$，$T=60000/150=400\ \mathrm{K}$。高于此温度时按题设正向自发。`,
    ],
    [
      String.raw`同温同压、相同进料且初始转化率均为零，同一反应测得甲、乙两组在 $1\ \mathrm{min}$ 的转化率为 $30\%$、$46\%$，充分平衡时均为 $60\%$。仅据这些数据能推出什么？`,
      [
        String.raw`前 $1\ \mathrm{min}$ 乙的平均转化速率更大`,
        '乙的平衡常数更大',
        '乙一定加入了催化剂',
        '乙达到平衡所需时间一定更长',
      ],
      '区分数据直接支持的结论与可能的解释。',
      String.raw`相同进料与相同时间下，乙转化得更多。催化剂可能改变速率，但数据不能唯一确认原因。同温下 $K$ 相同。`,
    ],
    [
      String.raw`合成氨为放热反应。只用相同配比和用量的氮气与氢气进料，在相同压力下，在同一有限反应时间内，$350$、$450$、$550\ ^\circ\mathrm{C}$ 时氮气转化率分别为 $18\%$、$32\%$、$24\%$，对应平衡转化率为 $70\%$、$45\%$、$25\%$。从三种温度中选择此时转化率最高者，并解释先升后降。如果提高催化活性但不改变上述条件，$550\ ^\circ\mathrm{C}$ 时能否超过 $32\%$？`,
      {
        points: [
          String.raw`选 $450\ ^\circ\mathrm{C}$，比较有限时间数据`,
          '低温主要受速率限制，高温受平衡上限压制',
          String.raw`$550\ ^\circ\mathrm{C}$ 平衡仅 $25\%$，从反应物出发无法靠催化超过 $32\%$`,
        ],
      },
      '分别找出实际值与该温度的平衡上限。',
      String.raw`应选 $450\ ^\circ\mathrm{C}$。$350\ ^\circ\mathrm{C}$ 时反应慢，升温加快速率。继续升温使放热反应的平衡转化率下降，$550\ ^\circ\mathrm{C}$ 时已接近 $25\%$ 上限。提高催化活性只能加速趋近平衡，不能使该体系超过 $32\%$。`,
    ],
  ]
)

skill(
  'C11',
  '弱酸电离与稀释',
  1,
  '把酸的分析浓度拆成未电离的分子和已经电离的阴离子。',
  String.raw`弱酸 $\ce{HA}$ 在水中部分电离。稀释使电离平衡正移，但溶液体积增长通常更快，$\ce{H+}$ 浓度仍减小。`,
  String.raw`$K_{\mathrm{a}}=c(\ce{H+})c(\ce{A-})/c(\ce{HA})$，$\text{电离度}=\text{已电离量}/\text{初始量}$`,
  String.raw`稀释时分清浓度、物质的量和电离度。$K_{\mathrm{a}}$ 在同温下不因稀释改变。`,
  [
    [
      String.raw`恒温下向 $0.1\ \mathrm{mol/L}$ 醋酸中加入少量水，哪项增大？`,
      ['醋酸电离度', String.raw`$c(\ce{H+})$`, String.raw`$c(\ce{CH3COOH})$`, String.raw`电离常数 $K_{\mathrm{a}}$`],
      '稀释后，离子相遇重新结合的机会如何改变？',
      String.raw`稀释促进弱酸电离，电离度增大。$c(\ce{H+})$ 和未电离分子浓度均减小，$K_{\mathrm{a}}$ 不变。`,
    ],
    [
      String.raw`某一元弱酸 $\ce{HA}$ 的分析浓度为 $0.010\ \mathrm{mol/L}$，$\mathrm{pH}=3$。忽略水的电离，求电离度（$\%$）。`,
      10,
      String.raw`每电离 1 个 $\ce{HA}$ 生成 1 个 $\ce{H+}$。`,
      String.raw`$c(\ce{H+})=10^{-3}\ \mathrm{mol/L}$，电离度为 $0.001/0.010=10\%$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$ 时 $\ce{HA}$ 与 $\ce{NaA}$ 的混合溶液中，平衡时 $c(\ce{A-})=10c(\ce{HA})$，$K_{\mathrm{a}}=10^{-5}$。求 $\mathrm{pH}$。`,
      6,
      '直接代电离平衡式，注意浓度比方向。',
      String.raw`$c(\ce{H+})=K_{\mathrm{a}}\times c(\ce{HA})/c(\ce{A-})=10^{-6}\ \mathrm{mol/L}$，$\mathrm{pH}=6$。`,
    ],
    [
      String.raw`等体积、$\mathrm{pH}$ 均为 $3$ 的盐酸和一元弱酸 $\ce{HA}$ 溶液，在同温下分别稀释到原体积的 10 倍。比较稀释后 $\mathrm{pH}$ 的大小，再比较用同一 $\ce{NaOH}$ 溶液分别将两份酸完全中和时所需碱液体积。忽略水的电离。`,
      { points: [String.raw`盐酸稀释后 $\mathrm{pH}=4$`, String.raw`$\ce{HA}$ 继续电离，稀释后 $\mathrm{pH}$ 小于 4`, String.raw`$\ce{HA}$ 的总酸量更大，耗碱更多`] },
      String.raw`分别比较游离 $\ce{H+}$ 和还可继续电离的酸。`,
      String.raw`盐酸完全电离，稀释后 $\mathrm{pH}=4$。$\ce{HA}$ 稀释后电离度增大，$c(\ce{H+})$ 高于 $10^{-4}\ \mathrm{mol/L}$，故 $\mathrm{pH}$ 小于 4。起始游离 $\ce{H+}$ 等量，$\ce{HA}$ 还含未电离分子，总酸量更大。加水不改变总酸量，故 $\ce{HA}$ 消耗碱液更多。`,
    ],
  ]
)
skill(
  'C11',
  '水的电离与盐类水解',
  1,
  String.raw`判盐的酸碱性，先找能结合 $\ce{H+}$ 或 $\ce{OH-}$ 的离子。`,
  String.raw`弱酸根夺取水的质子而生成 $\ce{OH-}$，弱碱的共轭酸可向水转移质子。中性的标准是 $c(\ce{H+})$ 与 $c(\ce{OH-})$ 相等。`,
  String.raw`$K_{\mathrm{a}}(\ce{HA})\times K_{\mathrm{h}}(\ce{A-})=K_{\mathrm{w}}$，$K_{\mathrm{w}}=c(\ce{H+})c(\ce{OH-})$`,
  String.raw`$\mathrm{pH}=7$ 只在 $K_{\mathrm{w}}=10^{-14}$ 时表示中性。酸式盐还要比较电离与水解。`,
  [
    [
      String.raw`某温度下 $K_{\mathrm{w}}=10^{-12}$，中性水溶液的 $\mathrm{pH}$ 是多少？`,
      6,
      '中性时两种离子浓度相等。',
      String.raw`$c(\ce{H+})=\sqrt{K_{\mathrm{w}}}=10^{-6}\ \mathrm{mol/L}$，所以 $\mathrm{pH}=6$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$ 时一元弱酸 $\ce{HA}$ 的 $K_{\mathrm{a}}=2\times10^{-5}$，$K_{\mathrm{w}}=10^{-14}$。$\ce{A-}$ 的水解常数为多少？`,
      [String.raw`$5\times10^{-10}$`, String.raw`$2\times10^{-19}$`, String.raw`$5\times10^{-9}$`, String.raw`$2\times10^{-5}$`],
      String.raw`把 $\ce{HA}$ 电离与 $\ce{A-}$ 水解两反应相加。`,
      String.raw`两式相加得水的电离，故 $K_{\mathrm{h}}=K_{\mathrm{w}}/K_{\mathrm{a}}=5\times10^{-10}$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$，等浓度 $\ce{NaA}$、$\ce{NaB}$ 均为一元弱酸的正盐，$K_{\mathrm{a}}(\ce{HA})=10^{-5}$，$K_{\mathrm{a}}(\ce{HB})=10^{-8}$。哪项正确？`,
      [String.raw`$\ce{NaB}$ 的 $\mathrm{pH}$ 较大`, String.raw`$\ce{NaA}$ 的 $\mathrm{pH}$ 较大`, String.raw`$\ce{NaA}$ 中 $\ce{A-}$ 的水解程度较大`, '两溶液中阴离子只含酸根'],
      '先比较两种酸失去质子的难易，再反推酸根。',
      String.raw`$\ce{HB}$ 更弱，$\ce{B-}$ 的水解常数更大，同浓度下 $\ce{NaB}$ 中 $\ce{OH-}$ 浓度较高。阴离子还包括 $\ce{OH-}$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$ 某二元弱酸 $\ce{H2A}$ 的 $K_{\mathrm{a1}}=10^{-3}$，$K_{\mathrm{a2}}=10^{-8}$，$K_{\mathrm{w}}=10^{-14}$。列出 $\ce{NaHA}$ 溶液中 $\ce{HA-}$ 的两种主要质子转移平衡，比较相应常数，判断 $0.1\ \mathrm{mol/L}$ $\ce{NaHA}$ 的酸碱性。`,
      {
        points: [
          String.raw`$\ce{HA-}$ 电离生成 $\ce{A^2-}$ 和 $\ce{H+}$，常数 $10^{-8}$`,
          String.raw`$\ce{HA-}$ 水解生成 $\ce{H2A}$ 和 $\ce{OH-}$，常数 $10^{-11}$`,
          '电离强于水解，呈酸性',
        ],
      },
      '水解的逆向对应哪一级电离？',
      String.raw`$\ce{HA- <=> H+ + A^2-}$，常数为 $K_{\mathrm{a2}}$。$\ce{HA- + H2O <=> H2A + OH-}$，常数 $K_{\mathrm{w}}/K_{\mathrm{a1}}=10^{-11}$。前者常数大，溶液显酸性。`,
    ],
  ]
)
skill(
  'C11',
  '守恒式与浓度比较',
  1,
  '先列所有带电粒子，再选一个守恒元素追踪总量。',
  '溶液整体电中性，每个离子要乘所带电荷数。元素总量由配料决定，与电离和水解程度无关。',
  '电荷守恒列左右，物料守恒看来源，两式相减得质子关系',
  String.raw`一个 $\ce{CO3^2-}$ 贡献两份负电荷，却只含一个碳。`,
  [
    [
      String.raw`$\ce{Na2CO3}$ 水溶液中，写电荷守恒式时下列哪一项属于负电荷总浓度的一部分？`,
      [String.raw`$2c(\ce{CO3^2-})$`, String.raw`$c(\ce{H2CO3})$`, String.raw`$2c(\ce{HCO3-})$`, String.raw`$c(\ce{Na+})$`],
      '看离子符号右上角。',
      String.raw`$\ce{CO3^2-}$ 带两个负电荷，系数为 2。$\ce{HCO3-}$ 系数为 1，$\ce{H2CO3}$ 不计电荷，$\ce{Na+}$ 计正电荷。`,
    ],
    [
      String.raw`密闭条件下只配制 $\ce{NaHCO3}$ 溶液，忽略气体逸出，溶解 $\ce{CO2}$ 并入 $\ce{H2CO3}$。$c(\ce{Na+})$ 等于哪一项？`,
      [String.raw`$c(\ce{H2CO3})+c(\ce{HCO3-})+c(\ce{CO3^2-})$`, String.raw`$c(\ce{HCO3-})+2c(\ce{CO3^2-})$`, String.raw`$c(\ce{HCO3-})$`, String.raw`$2c(\ce{H2CO3})+c(\ce{HCO3-})$`],
      '钠和碳在原溶质中是什么比例？',
      String.raw`$\ce{NaHCO3}$ 中 $\ce{Na}$ 与 $\ce{C}$ 数量之比为 $1:1$。每种含碳物质都含一个 $\ce{C}$，三者浓度之和等于钠离子浓度。`,
    ],
    [
      String.raw`仅含等分析浓度的 $\ce{HA}$ 与 $\ce{NaA}$ 的水溶液呈酸性，$\ce{HA}$ 是一元弱酸。比较平衡时 $c(\ce{A-})$ 与 $c(\ce{HA})$。`,
      [String.raw`$c(\ce{A-})>c(\ce{HA})$`, String.raw`$c(\ce{A-})=c(\ce{HA})$`, String.raw`$c(\ce{A-})<c(\ce{HA})$`, String.raw`必须知道 $K_{\mathrm{a}}$ 才能比较`],
      String.raw`先由电荷守恒比较 $\ce{A-}$ 和 $\ce{Na+}$，再用总 $\ce{A}$ 浓度衔接。`,
      String.raw`酸性说明 $c(\ce{H+})>c(\ce{OH-})$。电荷守恒给出 $c(\ce{A-})>c(\ce{Na+})$。物料守恒为 $c(\ce{A-})+c(\ce{HA})=2c(\ce{Na+})$，故 $c(\ce{A-})>c(\ce{HA})$。`,
    ],
    [
      String.raw`仅用 $\ce{Na2A}$ 和水配成溶液，$\ce{H2A}$ 是二元弱酸。写电荷守恒与物料守恒，并消去 $\ce{Na+}$ 得到 $c(\ce{OH-})$ 与其他粒子浓度的关系。`,
      {
        points: [
          String.raw`正负电荷浓度相等，$\ce{A^2-}$ 系数 2`,
          String.raw`总 $\ce{A}$ 浓度等于 $c(\ce{Na+})/2$`,
          String.raw`$c(\ce{OH-})=c(\ce{H+})+c(\ce{HA-})+2c(\ce{H2A})$`,
        ],
      },
      String.raw`从初始 $\ce{A^2-}$ 出发，看每种含 $\ce{A}$ 粒子接收了几个质子。`,
      String.raw`$c(\ce{Na+})+c(\ce{H+})=c(\ce{OH-})+c(\ce{HA-})+2c(\ce{A^2-})$。又 $c(\ce{Na+})=2[c(\ce{A^2-})+c(\ce{HA-})+c(\ce{H2A})]$。代入并消去 $\ce{A^2-}$，得 $c(\ce{OH-})=c(\ce{H+})+c(\ce{HA-})+2c(\ce{H2A})$。`,
    ],
  ]
)
skill(
  'C11',
  '滴定曲线与终点',
  1,
  '先算计量点的体积，圈出半计量、恰好反应、过量三个位置。',
  '先由计量判断剩余溶质，再处理电离或水解。指示剂在变色区间显色，终点应尽量接近计量点。',
  String.raw`一元酸与一元碱恰好中和时 $c_{\text{酸}}V_{\text{酸}}=c_{\text{碱}}V_{\text{碱}}$`,
  '计量点不一定中性。滴定管读数向下增大，误差要追到记录体积。',
  [
    [
      String.raw`$25\ ^\circ\mathrm{C}$ 用 $0.10\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定 $0.10\ \mathrm{mol/L}$ 醋酸，恰好完全反应时溶液为何显碱性？`,
      ['醋酸根水解', String.raw`$\ce{NaOH}$ 必有剩余`, '钠离子水解', '醋酸未参加反应'],
      '先找计量点对应的盐。',
      String.raw`生成醋酸钠，$\ce{CH3COO- + H2O <=> CH3COOH + OH-}$，所以呈碱性。`,
    ],
    [
      String.raw`取 $20.00\ \mathrm{mL}$ 一元酸，以 $0.1000\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定，三次消耗 $18.60$、$18.62$、$20.12\ \mathrm{mL}$。剔除明显离群值后求酸浓度（$\mathrm{mol/L}$，保留五位小数）。`,
      0.09305,
      '先取相近读数的平均值。',
      String.raw`有效体积平均值为 $18.61\ \mathrm{mL}$，$c_{\text{酸}}=0.1000\times18.61/20.00=0.09305\ \mathrm{mol/L}$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$，用 $0.10\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定 $20.00\ \mathrm{mL}$ $0.10\ \mathrm{mol/L}$ $\ce{HA}$，加入 $10.00\ \mathrm{mL}$ 时 $\mathrm{pH}=5$。忽略中和后少量电离和水解对 $\ce{HA}$、$\ce{A-}$ 浓度的影响，$K_{\mathrm{a}}$ 最接近哪一个？`,
      [String.raw`$10^{-5}$`, String.raw`$10^{-9}$`, String.raw`$10^{-7}$`, String.raw`$10^{-10}$`],
      '先比较剩余酸与生成盐的量。',
      String.raw`酸初始 $2\ \mathrm{mmol}$，消耗 $1\ \mathrm{mmol}$，生成 $\ce{A-}$ $1\ \mathrm{mmol}$，剩余 $\ce{HA}$ $1\ \mathrm{mmol}$。$K_{\mathrm{a}}\approx c(\ce{H+})=10^{-5}$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$ 用 $0.100\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定 $20.00\ \mathrm{mL}$ $0.100\ \mathrm{mol/L}$ 盐酸，$K_{\mathrm{w}}=10^{-14}$。求实际流入锥形瓶的碱液为 $30.00\ \mathrm{mL}$ 时的 $\mathrm{pH}$（$\lg 2=0.30$）。另一次测定未知盐酸浓度时，碱式滴定管尖嘴起初有气泡，终点时消失。按读数求得的酸浓度偏高还是偏低？`,
      {
        points: [
          String.raw`剩余 $1.00\ \mathrm{mmol}$ $\ce{OH-}$，总体积 $50.00\ \mathrm{mL}$`,
          String.raw`$c(\ce{OH-})=0.0200\ \mathrm{mol/L}$，$\mathrm{pH}=12.30$`,
          '一部分碱填充尖嘴，体积读数偏大，测值偏高',
        ],
      },
      '过量区只算净剩的强碱。检查读出的每滴碱是否都进了锥形瓶。',
      String.raw`过量碱 $3.00-2.00=1.00\ \mathrm{mmol}$，$c(\ce{OH-})=1.00/50.00=0.0200\ \mathrm{mol/L}$，$\mathrm{pH}=14+\lg(0.0200)=12.30$。气泡消失使读数差包含填尖嘴的碱，计算体积偏大，酸浓度偏高。`,
    ],
  ]
)
skill(
  'C11',
  '沉淀与除杂窗口',
  1,
  '保留的离子给出上限，要除去的杂质给出下限，最后取交集。',
  String.raw`离子积超过溶度积才有沉淀生成。固体与溶液达平衡后，可用 $K_{\mathrm{sp}}$ 反推残余离子浓度。`,
  String.raw`$\ce{M(OH)_n}$ 的 $K_{\mathrm{sp}}=c(\ce{M^{n+}})\times c^{n}(\ce{OH-})$`,
  String.raw`先换算混合后浓度。刚饱和与严格未饱和的边界不同，不能只比较 $K_{\mathrm{sp}}$ 大小。`,
  [
    [
      String.raw`$\ce{AgCl}$ 的 $K_{\mathrm{sp}}$ 为 $1.8\times10^{-10}$。无固体时，混合瞬间 $c(\ce{Ag+})$ 与 $c(\ce{Cl-})$ 都为 $10^{-5}\ \mathrm{mol/L}$。忽略其他反应，溶液状态如何？`,
      ['未饱和', '刚好饱和', String.raw`过饱和，会析出 $\ce{AgCl}$`],
      '先算离子积再比较。',
      String.raw`$Q=10^{-5}\times10^{-5}=10^{-10}$，小于 $K_{\mathrm{sp}}$，尚未饱和。`,
    ],
    [
      String.raw`$\ce{M(OH)2}$ 的 $K_{\mathrm{sp}}$ 为 $4\times10^{-12}$。设在纯水中的摩尔溶解度为 $s$，忽略水电离与副反应，求 $s$（$\mathrm{mmol/L}$）。`,
      0.1,
      String.raw`溶解 $1\ \mathrm{mol}$ 晶体会给出几摩尔 $\ce{OH-}$？`,
      String.raw`用 $\mathrm{mol/L}$ 计，$K_{\mathrm{sp}}=s(2s)^2=4s^3$，得到 $s=10^{-4}\ \mathrm{mol/L}=0.1\ \mathrm{mmol/L}$。`,
    ],
    [
      String.raw`将等体积的 $0.020\ \mathrm{mol/L}$ $\ce{AgNO3}$ 与 $0.040\ \mathrm{mol/L}$ $\ce{NaCl}$ 溶液混合。$K_{\mathrm{sp}}(\ce{AgCl})=1.8\times10^{-10}$。忽略络合，平衡时 $c(\ce{Ag+})$ 最接近多少 $\mathrm{mol/L}$？`,
      [String.raw`$1.8\times10^{-8}$`, String.raw`$9.0\times10^{-9}$`, String.raw`$4.5\times10^{-9}$`, String.raw`$1.3\times10^{-5}$`],
      '先扣除沉淀消耗的氯离子。',
      String.raw`混合后 $\ce{Ag+}$、$\ce{Cl-}$ 分别为 $0.010$、$0.020\ \mathrm{mol/L}$，反应后过量 $\ce{Cl-}$ 约 $0.010\ \mathrm{mol/L}$。$c(\ce{Ag+})\approx1.8\times10^{-10}/0.010=1.8\times10^{-8}\ \mathrm{mol/L}$。`,
    ],
    [
      String.raw`$25\ ^\circ\mathrm{C}$，$K_{\mathrm{w}}=10^{-14}$。含 $\ce{Fe^3+}$ $0.10\ \mathrm{mol/L}$、$\ce{Cu^2+}$ $0.010\ \mathrm{mol/L}$ 的溶液，要求 $\ce{Fe^3+}$ 降至 $10^{-5}\ \mathrm{mol/L}$ 或以下，且 $\ce{Cu(OH)2}$ 严格未饱和。给定两种氢氧化物的 $K_{\mathrm{sp}}$ 依次为 $10^{-38}$、$10^{-20}$。忽略体积变化及其他反应，求 $\mathrm{pH}$ 区间。若铜离子初始浓度增至 $0.10\ \mathrm{mol/L}$，上限如何变？`,
      {
        points: [
          String.raw`除铁要求 $c(\ce{OH-})\ge10^{-11}\ \mathrm{mol/L}$`,
          String.raw`保铜要求 $c(\ce{OH-})<10^{-9}\ \mathrm{mol/L}$，故 $3\le\mathrm{pH}<5$`,
          String.raw`铜浓度增大 10 倍，上限降至 $4.5$ 且不含端点`,
        ],
      },
      '分别对两种沉淀写出等式或不等式，检查幂次。',
      String.raw`除铁需 $c^{3}(\ce{OH-})\ge10^{-38}/10^{-5}=10^{-33}$，故 $\mathrm{pH}\ge3$。保铜需 $c^{2}(\ce{OH-})<10^{-20}/0.010=10^{-18}$，故 $\mathrm{pH}<5$。铜浓度增大 10 倍，$\ce{OH-}$ 上限变为 $10^{-9.5}\ \mathrm{mol/L}$，故 $3\le\mathrm{pH}<4.5$。`,
    ],
  ]
)

skill(
  'C12',
  '原电池与电极反应',
  1,
  '先从总反应找变价粒子，区分电极上的电子转移与溶液中的离子迁移。',
  '自发氧化还原反应分在两极进行。放电时负极氧化，正极还原，电子经外电路从负极移向正极。',
  String.raw`先配电子，再用介质中的 $\ce{H+}$、$\ce{OH-}$、$\ce{H2O}$ 配平电荷和原子`,
  '电极材料可以只导电。酸性与碱性介质的电极式不能直接混用。',
  [
    [
      String.raw`锌铜原电池放电时总反应 $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$，电子在外电路中的方向是什么？`,
      ['由锌极到铜极', '由铜极到锌极', '通过盐桥由锌极到铜极', '通过盐桥由铜极到锌极'],
      '看谁的化合价升高。',
      String.raw`$\ce{Zn}$ 失电子被氧化，是负极。电子经导线到正极，盐桥内移动的是离子。`,
    ],
    [
      '碱性氢氧燃料电池放电时，氢气一极的反应是哪一个？',
      [String.raw`$\ce{H2 + 2OH- -> 2H2O + 2e-}$`, String.raw`$\ce{H2 -> 2H+ + 2e-}$`, String.raw`$\ce{H2 + 2e- -> 2H-}$`, String.raw`$\ce{2H2O + 2e- -> H2 + 2OH-}$`],
      '先定氧化还原方向，再看介质。',
      String.raw`氢由 $0$ 价变为 $+1$ 价，$1\ \mathrm{mol}$ $\ce{H2}$ 失 $2\ \mathrm{mol}$ 电子。碱性环境用 $\ce{OH-}$ 配平，不能保留生成的 $\ce{H+}$。`,
    ],
    [
      String.raw`甲醇燃料电池放电时，甲醇完全氧化为 $\ce{CO2}$，氧气还原成水。消耗 $0.20\ \mathrm{mol}$ $\ce{CH3OH}$ 时理论消耗 $\ce{O2}$ 多少 $\mathrm{mol}$？`,
      0.3,
      '从碳的价态变化计算电子总量。',
      String.raw`$\ce{CH3OH}$ 中 $\ce{C}$ 为 $-2$ 价，升到 $+4$ 价，每摩尔转移 $6\ \mathrm{mol}$ 电子。$\ce{O2}$ 每摩尔得 $4\ \mathrm{mol}$ 电子，$n(\ce{O2})=0.20\times6/4=0.30\ \mathrm{mol}$。`,
    ],
    [
      String.raw`某碱性锌空气电池放电时锌转化为 $\ce{ZnO}$，空气中的 $\ce{O2}$ 参与反应，电解质为 $\ce{KOH}$。写出两极反应和总反应。若消耗 $13.0\ \mathrm{g}$ 锌，外电路转移电子多少 $\mathrm{mol}$？取 $\ce{Zn}$ 的摩尔质量为 $65\ \mathrm{g/mol}$，忽略副反应。`,
      {
        points: [
          String.raw`负极 $\ce{Zn + 2OH- -> ZnO + H2O + 2e-}$`,
          String.raw`正极 $\ce{O2 + 2H2O + 4e- -> 4OH-}$`,
          String.raw`总反应 $\ce{2Zn + O2 -> 2ZnO}$，转移 $0.40\ \mathrm{mol}$ 电子`,
        ],
      },
      '先独立写出氧还原，再用总反应扣去正极式。',
      String.raw`负极消耗 $\ce{OH-}$，$\ce{Zn + 2OH- -> ZnO + H2O + 2e-}$。正极 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。负极式乘 2 后相加，得 $\ce{2Zn + O2 -> 2ZnO}$。每摩尔 $\ce{Zn}$ 失 $2\ \mathrm{mol}$ 电子，共 $13.0/65\times2=0.40\ \mathrm{mol}$。`,
    ],
  ]
)
skill(
  'C12',
  '二次电池与离子膜',
  1,
  '对同一块电极分别标明充电和放电时的反应，再追踪两室电荷。',
  '充电由外电源驱动放电反应的逆反应。离子膜选择性放行离子，使两侧各自保持电中性。',
  '阳极氧化，阴极还原。跨膜总电荷量要与外电路转移电荷量匹配',
  '“正负”是电势高低，“阴阳”看反应类型。同一电极充放电时反应方向改变。',
  [
    [
      String.raw`某可充电电池放电时，$X$ 极发生还原反应。理想可逆充电时，$X$ 极如何连接并发生何种反应？`,
      ['接外电源正极，氧化', '接外电源负极，氧化', '接外电源正极，还原', '接外电源负极，还原'],
      '充电要把放电产物变回原料。',
      String.raw`$X$ 为放电正极。充电时它接电源正极，发生逆向的氧化反应，作阳极。`,
    ],
    [
      String.raw`两室电解槽仅允许 $\ce{Ca^2+}$ 跨膜，忽略其他载流方式。外电路转移 $0.60\ \mathrm{mol}$ 电子时，跨膜的 $\ce{Ca^2+}$ 为多少 $\mathrm{mol}$？`,
      0.3,
      '匹配的是电荷数。',
      String.raw`每 $1\ \mathrm{mol}$ $\ce{Ca^2+}$ 携带 $2\ \mathrm{mol}$ 单位正电荷，所以跨膜 $0.60/2=0.30\ \mathrm{mol}$。`,
    ],
    [
      String.raw`酸性氢氧燃料电池中，两室只通过质子交换膜连通。放电时氢气极消耗 $0.15\ \mathrm{mol}$ $\ce{H2}$。膜内 $\ce{H+}$ 的净迁移方向及物质的量是什么？`,
      [
        String.raw`氢气极至氧气极，$0.30\ \mathrm{mol}$`,
        String.raw`氧气极至氢气极，$0.30\ \mathrm{mol}$`,
        String.raw`氢气极至氧气极，$0.15\ \mathrm{mol}$`,
        String.raw`氧气极至氢气极，$0.15\ \mathrm{mol}$`,
      ],
      String.raw`写出氢气极反应，找出 $\ce{H+}$ 在哪一侧产生。`,
      String.raw`氢气极 $\ce{H2 -> 2H+ + 2e-}$，氧气极消耗 $\ce{H+}$。每消耗 $0.15\ \mathrm{mol}$ $\ce{H2}$，有 $0.30\ \mathrm{mol}$ $\ce{H+}$ 移向氧气极。`,
    ],
    [
      String.raw`某锂离子电池放电时，石墨侧 $\ce{LiC6}$ 转化为 $\ce{C6}$，另一侧 $\ce{FePO4}$ 转化为 $\ce{LiFePO4}$。仅 $\ce{Li+}$ 可跨膜。写放电时两极反应，判断充电时 $\ce{Li+}$ 迁移方向。若充电时通过 $9650\ \mathrm{C}$，求嵌入石墨的锂质量。$F=96500\ \mathrm{C/mol}$，$\ce{Li}$ 为 $7\ \mathrm{g/mol}$，效率 $100\%$。`,
      {
        points: [String.raw`$\ce{LiC6 -> C6 + Li+ + e-}$`, String.raw`$\ce{FePO4 + Li+ + e- -> LiFePO4}$`, String.raw`充电时 $\ce{Li+}$ 向石墨侧，嵌入 $0.70\ \mathrm{g}$ 锂`],
      },
      '先追踪放电时锂元素的去向，再将箭头反过来。',
      String.raw`放电负极 $\ce{LiC6 -> C6 + Li+ + e-}$，正极 $\ce{FePO4 + Li+ + e- -> LiFePO4}$。充电时 $\ce{Li+}$ 反向迁回石墨。$n(\ce{Li})=n(\ce{e-})=9650/96500=0.10\ \mathrm{mol}$，质量为 $0.70\ \mathrm{g}$。`,
    ],
  ]
)
skill(
  'C12',
  '电解与电流效率',
  1,
  '从电源判断阴阳极，分别列可能放电的粒子，再按电子数把两极串起来。',
  '电解时阴极得到电子，阳极失去电子。串联各槽通过的电量相同，各自的产物量还取决于电子转移数与电流效率。',
  String.raw`$n(\ce{e-})=It/F$，$n(\text{目标产物})=\eta It/(zF)$`,
  '活性阳极可能先溶解。电流效率按实际流向目标反应的电量计算。',
  [
    [
      String.raw`用铜作阳极、铁片作阴极，在 $\ce{CuSO4}$ 溶液中给铁片镀铜。忽略副反应，阳极发生什么？`,
      [String.raw`$\ce{Cu -> Cu^2+ + 2e-}$`, String.raw`$\ce{Cu^2+ + 2e- -> Cu}$`, String.raw`$\ce{Fe -> Fe^2+ + 2e-}$`, String.raw`$\ce{2H2O -> O2 + 4H+ + 4e-}$`],
      '先看阳极本身能否被氧化。',
      '铜阳极失电子进入溶液，在阴极上铜离子被还原，形成镀层。',
    ],
    [
      String.raw`电解足量 $\ce{CuSO4}$ 溶液，在阴极析出 $3.2\ \mathrm{g}$ 铜。电流效率 $100\%$，铜为 $64\ \mathrm{g/mol}$。通过外电路的电子为多少 $\mathrm{mol}$？`,
      0.1,
      '每个铜离子要得到几个电子？',
      String.raw`$n(\ce{Cu})=3.2/64=0.05\ \mathrm{mol}$，$\ce{Cu^2+}$ 得 $\ce{2e-}$，共转移 $0.10\ \mathrm{mol}$ 电子。`,
    ],
    [
      String.raw`两电解槽串联，甲阴极由 $\ce{Ag+}$ 析出 $10.8\ \mathrm{g}$ $\ce{Ag}$，乙阴极由 $\ce{Cu^2+}$ 析出 $\ce{Cu}$。甲、乙产生金属的电流效率分别为 $100\%$、$80\%$。$\ce{Ag}$、$\ce{Cu}$ 摩尔质量分别为 $108$、$64\ \mathrm{g/mol}$。乙析出 $\ce{Cu}$ 多少 $\mathrm{g}$？`,
      2.56,
      '甲的产物给出总电量，乙只有部分电量用于析铜。',
      String.raw`甲由 $\ce{Ag+}$ 析出 $0.10\ \mathrm{mol}$ $\ce{Ag}$，故总电子 $0.10\ \mathrm{mol}$。乙产生铜的电子为 $0.080\ \mathrm{mol}$，析铜 $0.040\ \mathrm{mol}$，质量 $2.56\ \mathrm{g}$。`,
    ],
    [
      String.raw`以惰性电极电解足量酸性 $\ce{CuSO4}$ 溶液，通入 $19300\ \mathrm{C}$ 电量。阳极只产生 $\ce{O2}$，阴极得到 $5.12\ \mathrm{g}$ 铜，其余电量用于生成 $\ce{H2}$。求析铜电流效率以及两极生成气体的物质的量。$F=96500\ \mathrm{C/mol}$，$\ce{Cu}$ 为 $64\ \mathrm{g/mol}$。`,
      {
        points: [
          String.raw`总电子 $0.20\ \mathrm{mol}$，析铜消耗 $0.16\ \mathrm{mol}$ 电子`,
          String.raw`效率 $80\%$，阴极生成 $\ce{H2}$ $0.020\ \mathrm{mol}$`,
          String.raw`阳极按全部电量生成 $\ce{O2}$ $0.050\ \mathrm{mol}$`,
        ],
      },
      '阳极与阴极都通过总电量，仅阴极有两条分支。',
      String.raw`总电子为 $19300/96500=0.20\ \mathrm{mol}$。铜 $5.12/64=0.080\ \mathrm{mol}$，消耗 $0.16\ \mathrm{mol}$ 电子，效率 $80\%$。阴极余下 $0.040\ \mathrm{mol}$ 电子，对应 $\ce{H2}$ $0.020\ \mathrm{mol}$。阳极 $\ce{2H2O -> O2 + 4H+ + 4e-}$，生成 $\ce{O2}$ $0.050\ \mathrm{mol}$。`,
    ],
  ]
)
skill(
  'C12',
  '金属腐蚀与防护',
  2,
  '先看有没有电源，再找谁失电子，最后由溶液环境决定正极产物。',
  '钢铁表面不同区域可形成微小原电池。要保护金属，就要抑制它的氧化，常用更活泼的金属供电子，或用外电源供电子。',
  String.raw`中性含氧水膜中，正极 $\ce{O2 + 2H2O + 4e- -> 4OH-}$`,
  '镀层未损坏时可隔绝环境，破损后要重新判断形成的原电池。',
  [
    [
      '铁片与铜片接触后浸入中性含氧盐水，忽略钝化。哪个过程发生在负极？',
      [String.raw`$\ce{Fe -> Fe^2+ + 2e-}$`, String.raw`$\ce{Fe^2+ + 2e- -> Fe}$`, String.raw`$\ce{O2 + 2H2O + 4e- -> 4OH-}$`, String.raw`$\ce{Cu^2+ + 2e- -> Cu}$`],
      '比较铁与铜的金属活动性。',
      '铁更容易失电子，作为负极被氧化，氧在铜表面被还原。',
    ],
    [
      '铁制管道采用外加电流阴极保护，应该怎样连接？',
      ['铁管接直流电源负极', '铁管接直流电源正极', '铁管与铜片短接即可', '将铁管与电解质完全脱离且不给回路'],
      '被保护的铁需要获得还是失去电子？',
      '电源负极向铁管提供电子，使铁管成为阴极，抑制铁的氧化。辅助阳极接电源正极，电解质形成回路。',
    ],
    [
      String.raw`吸氧腐蚀过程中，铁只被氧化成 $\ce{Fe^2+}$，正极只还原 $\ce{O2}$。若损耗 $1.12\ \mathrm{g}$ 铁，$\ce{Fe}$ 为 $56\ \mathrm{g/mol}$，则正极消耗多少 $\mathrm{mmol}$ $\ce{O2}$？`,
      10,
      '写出每个铁和氧分子对应的电子数。',
      String.raw`铁 $0.020\ \mathrm{mol}$，转移电子 $0.040\ \mathrm{mol}$。$\ce{O2}$ 每摩尔接受 $4\ \mathrm{mol}$ 电子，消耗 $0.010\ \mathrm{mol}$，即 $10\ \mathrm{mmol}$。`,
    ],
    [
      String.raw`镀锌铁和镀锡铁各有一处相同面积的划痕露出铁，分别置于相同中性含氧盐水中。已知活动性 $\ce{Zn}>\ce{Fe}>\ce{Sn}$，忽略钝化。比较划痕处铁的腐蚀趋势，写出镀锌铁中两极反应并指出长期保护的限制。`,
      {
        points: [
          '镀锡铁露出的铁作负极，更易腐蚀',
          String.raw`镀锌铁负极 $\ce{Zn -> Zn^2+ + 2e-}$，正极还原氧`,
          '锌消耗或失去电接触后保护减弱',
        ],
      },
      '对比两个局部原电池中铁的身份。',
      String.raw`镀锡铁划痕处 $\ce{Fe}$ 为负极，腐蚀更快。镀锌铁的 $\ce{Zn}$ 为负极，$\ce{Zn -> Zn^2+ + 2e-}$。铁表面 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。锌持续消耗，耗尽或断开电接触后失去这种保护。`,
    ],
  ]
)

// 选择性必修二 · 物质结构与性质
skill(
  'C13',
  '电子排布与成离子',
  1,
  '先按电荷数算电子总数，再逐层写基态排布，最后检查未成对电子。',
  '每个原子轨道最多容纳两个自旋相反的电子。等能轨道中电子优先分占不同轨道且自旋平行。',
  String.raw`$s$、$p$、$d$ 能级的轨道数分别是 1、3、5。铁原子失电子先从 $4s$ 开始`,
  String.raw`过渡金属的价电子不一定都在最外层。注意 $\ce{Cr}$、$\ce{Cu}$ 的基态特殊排布。`,
  [
    [
      String.raw`基态氮原子 $1s^{2}2s^{2}2p^{3}$ 的未成对电子有几个？`,
      3,
      String.raw`$2p$ 能级有几个等能轨道？`,
      String.raw`$2p$ 的三个轨道各占一个电子，$1s$、$2s$ 的电子均成对，故共有 3 个未成对电子。`,
    ],
    [
      String.raw`铁原子序数 26。基态孤立 $\ce{Fe^2+}$ 的简化电子排布是哪一个？`,
      [String.raw`$[\mathrm{Ar}]\,3d^{6}$`, String.raw`$[\mathrm{Ar}]\,3d^{4}4s^{2}$`, String.raw`$[\mathrm{Ar}]\,3d^{5}4s^{1}$`, String.raw`$[\mathrm{Ar}]\,3d^{8}$`],
      String.raw`从中性铁原子的 $4s$ 能级开始移走电子。`,
      String.raw`$\ce{Fe}$ 基态为 $[\mathrm{Ar}]\,3d^{6}4s^{2}$，先失去两个 $4s$ 电子，$\ce{Fe^2+}$ 为 $[\mathrm{Ar}]\,3d^{6}$。`,
    ],
    [
      String.raw`基态 $\ce{Cr}$ 原子（原子序数 24）与基态 $\ce{Cu}$ 原子（原子序数 29）的未成对电子数相差多少？`,
      5,
      String.raw`两者的 $4s$ 上各有一个电子，再看 $3d$。`,
      String.raw`$\ce{Cr}$ 为 $[\mathrm{Ar}]\,3d^{5}4s^{1}$，未成对电子 6 个。$\ce{Cu}$ 为 $[\mathrm{Ar}]\,3d^{10}4s^{1}$，未成对电子 1 个，相差 5 个。`,
    ],
    [
      String.raw`某第四周期元素 $\ce{X}$ 的基态孤立 $\ce{X^3+}$ 电子排布为 $[\mathrm{Ar}]\,3d^{5}$。推断元素，写出基态原子与基态孤立 $\ce{X^2+}$ 的简化电子排布，并比较 $\ce{X^2+}$、$\ce{X^3+}$ 的未成对电子数。`,
      {
        points: [
          String.raw`$\ce{X^3+}$ 含 23 个电子，$\ce{X}$ 为 $\ce{Fe}$`,
          String.raw`$\ce{Fe}$ 为 $[\mathrm{Ar}]\,3d^{6}4s^{2}$，$\ce{Fe^2+}$ 为 $[\mathrm{Ar}]\,3d^{6}$`,
          String.raw`$\ce{Fe^2+}$ 有 4 个，$\ce{Fe^3+}$ 有 5 个`,
        ],
      },
      String.raw`先由离子推回原子序数，再逐个填 $d$ 轨道。`,
      String.raw`$\ce{X^3+}$ 有 $18+5=23$ 个电子，$\ce{X}$ 的原子序数 26，是 $\ce{Fe}$。中性原子 $[\mathrm{Ar}]\,3d^{6}4s^{2}$，$\ce{Fe^2+}$ 为 $[\mathrm{Ar}]\,3d^{6}$。孤立 $\ce{Fe^2+}$ 的 $d$ 轨道有一对和四个单电子，孤立 $\ce{Fe^3+}$ 则有五个单电子。`,
    ],
  ]
)
skill(
  'C13',
  '电离能与周期推断',
  1,
  '逐级电离能看突跃，同周期第一电离能先看大势再看轨道。',
  '原子半径和有效核电荷共同影响核对外层电子的束缚。进入较高能级或开始成对会产生局部反常。',
  '主族原子连续失去价电子后，再取内层电子通常需要显著更高能量',
  '同周期第一电离能并非单调上升。电负性描述成键时吸引电子的能力。',
  [
    [
      '同一主族自上而下，主族金属的第一电离能总体怎样变化？',
      ['减小', '增大', '保持相同', '仅由原子序数奇偶决定'],
      '比较电子层数与屏蔽。',
      '电子层数增加，半径增大，内层电子屏蔽增强，通常更易移走最外层电子。',
    ],
    [
      String.raw`某第三周期主族元素的前四级电离能依次约为 $738$、$1451$、$7733$、$10543\ \mathrm{kJ/mol}$。该元素是哪个？`,
      [String.raw`$\ce{Mg}$`, String.raw`$\ce{Na}$`, String.raw`$\ce{Al}$`, String.raw`$\ce{Si}$`],
      '最大的突然增幅出现在哪两个相邻级次之间？',
      String.raw`第二级到第三级突跃。失去 2 个电子后出现稳定内层排布，所以是第三周期第ⅡA族的 $\ce{Mg}$。`,
    ],
    [
      String.raw`比较 $\ce{Mg}$、$\ce{Al}$、$\ce{Si}$ 三种基态原子的第一电离能，由大到小的顺序是哪一个？`,
      [String.raw`$\ce{Si}>\ce{Mg}>\ce{Al}$`, String.raw`$\ce{Si}>\ce{Al}>\ce{Mg}$`, String.raw`$\ce{Mg}>\ce{Si}>\ce{Al}$`, String.raw`$\ce{Al}>\ce{Mg}>\ce{Si}$`],
      String.raw`对照 $\ce{Mg}$ 的 $3s^{2}$ 与 $\ce{Al}$ 的 $3s^{2}3p^{1}$。`,
      String.raw`$\ce{Al}$ 移走较高能量的 $3p$ 电子，比 $\ce{Mg}$ 更容易。$\ce{Si}$ 的 $3p$ 电子受到更强核束缚，三者中第一电离能最大。`,
    ],
    [
      String.raw`第二周期的 $\ce{X}$、$\ce{Y}$、$\ce{Z}$ 三元素原子序数连续递增。基态 $\ce{X}$ 原子的 $2p$ 能级半充满。写三者元素符号，分别按第一电离能、电负性由大到小排序，并解释第一电离能排序中的局部反常。`,
      {
        points: [
          String.raw`$\ce{X}$、$\ce{Y}$、$\ce{Z}$ 依次为 $\ce{N}$、$\ce{O}$、$\ce{F}$`,
          String.raw`第一电离能 $\ce{F}>\ce{N}>\ce{O}$，电负性 $\ce{F}>\ce{O}>\ce{N}$`,
          String.raw`$\ce{N}$ 的 $2p$ 半充满，$\ce{O}$ 有同轨道成对电子排斥`,
        ],
      },
      String.raw`$2p$ 半充满表示有 3 个 $p$ 电子。分别考虑移走电子和成键吸引电子。`,
      String.raw`基态 $2p^{3}$、$2p^{4}$、$2p^{5}$ 对应 $\ce{N}$、$\ce{O}$、$\ce{F}$。$\ce{N}$ 为半充满，$\ce{O}$ 有一对同轨道电子，移走其中一个较容易，第一电离能 $\ce{F}>\ce{N}>\ce{O}$。电负性则按 $\ce{F}>\ce{O}>\ce{N}$ 排列。`,
    ],
  ]
)
skill(
  'C14',
  '价层电子对与构型',
  1,
  '先确定中心原子周围电子域数，再去掉孤电子对看分子的空间结构。',
  '中心原子周围的电子域趋向互相远离。单、双、三键各算一个成键电子域，孤电子对也占空间。',
  String.raw`$\text{电子域数}=\sigma\text{键数}+\text{中心原子孤电子对数}$。常见 2、3、4 域对应 $\mathrm{sp}$、$\mathrm{sp}^2$、$\mathrm{sp}^3$`,
  '电子域排布和分子空间结构要分开回答。带电微粒要先修正价电子总数。',
  [
    [
      String.raw`$\ce{CO2}$ 中心碳有两个双键且没有孤电子对。其周围有多少个成键电子域？`,
      2,
      '双键在空间排布时算几个方向？',
      String.raw`两个 $\ce{C=O}$ 各沿一个方向，等于两个成键电子域，分子呈直线形。`,
    ],
    [
      String.raw`$\ce{NH3}$ 和 $\ce{H2O}$ 的中心原子均有 4 个电子域，它们的空间结构依次为哪一组？`,
      [String.raw`三角锥形、$V$ 形`, '正四面体形、正四面体形', '平面三角形、直线形', '三角锥形、直线形'],
      '只保留成键原子的位置。',
      String.raw`$\ce{N}$ 有 1 对孤电子、3 个 $\ce{N-H}$ 键，呈三角锥形。$\ce{O}$ 有 2 对孤电子、2 个 $\ce{O-H}$ 键，呈 $V$ 形。`,
    ],
    [
      String.raw`$\ce{SO3^2-}$ 与 $\ce{SO3}$ 的中心硫原子均连接三个氧。按价层电子对互斥模型，两者的空间结构依次为哪一组？`,
      ['三角锥形、平面三角形', '平面三角形、三角锥形', '均为平面三角形', '均为三角锥形'],
      '先算在中心原子上未用于成键的电子对。',
      String.raw`$\ce{SO3^2-}$ 比 $\ce{SO3}$ 多 2 个电子，中心 $\ce{S}$ 有 1 对孤电子，故呈三角锥形。$\ce{SO3}$ 中心 $\ce{S}$ 无孤电子对，3 个成键电子域排成平面三角形。`,
    ],
    [
      String.raw`比较 $\ce{NH3}$、$\ce{NH4+}$ 的中心原子杂化、空间结构及 $\ce{H-N-H}$ 键角大小，再解释 $\ce{NH3}$ 与 $\ce{H+}$ 如何生成 $\ce{NH4+}$。`,
      {
        points: [
          String.raw`$\ce{N}$ 均为 $\mathrm{sp}^3$，$\ce{NH3}$ 三角锥形，$\ce{NH4+}$ 正四面体形`,
          String.raw`$\ce{NH3}$ 中孤电子对排斥使键角较小`,
          String.raw`$\ce{N}$ 提供孤电子对，$\ce{H+}$ 提供空轨道，形成配位键`,
        ],
      },
      '从氮的一对孤电子变成一对成键电子来看。',
      String.raw`$\ce{NH3}$ 为 3 键加 1 对孤电子，$\ce{NH4+}$ 为 4 键，$\ce{N}$ 均为 $\mathrm{sp}^3$。前者呈三角锥形，孤电子对排斥较强，键角小于正四面体形 $\ce{NH4+}$ 的约 $109.5^\circ$。$\ce{N}$ 提供孤电子对与 $\ce{H+}$ 的空轨道形成配位键，产物中四个 $\ce{N-H}$ 键等价。`,
    ],
  ]
)
skill(
  'C14',
  'σ 键、π 键与手性',
  2,
  '画完整结构式，补出省略的氢。数键按原子连接，判手性按四个取代基比较。',
  String.raw`头碰头重叠形成 $\sigma$ 键，平行轨道侧向重叠形成 $\pi$ 键。饱和碳连接四种不同基团时通常是手性碳。`,
  String.raw`单键含 $1\sigma$，双键含 $1\sigma+1\pi$，三键含 $1\sigma+2\pi$`,
  '判断取代基是否相同需继续沿碳链比较，不能只看直接相连的原子。',
  [
    [
      String.raw`乙炔 $\ce{H-C#C-H}$ 中共有多少个 $\sigma$ 键？`,
      3,
      '先数彼此直接相连的原子对。',
      String.raw`两个 $\ce{C-H}$ 各 1 个 $\sigma$ 键，碳碳三键中另有 1 个 $\sigma$ 键，共 3 个。`,
    ],
    [
      String.raw`$\ce{CH2=CH-C#N}$ 中有多少个 $\pi$ 键？`,
      3,
      '把碳碳双键和碳氮三键分别拆开。',
      String.raw`$\ce{C=C}$ 含 1 个 $\pi$ 键，$\ce{C#N}$ 含 2 个 $\pi$ 键，共 3 个。`,
    ],
    [
      '下列各物质中，哪一种含手性碳原子？',
      [String.raw`$\ce{CH3CH(OH)CH2CH3}$`, String.raw`$\ce{CH3CH(OH)CH3}$`, String.raw`$\ce{CH2=CHCH2OH}$`, String.raw`$\ce{(CH3)3COH}$`],
      '先排除含两个相同取代基的四面体碳。',
      String.raw`2-丁醇中连接 $\ce{OH}$ 的碳还连接 $\ce{H}$、$\ce{CH3}$ 和 $\ce{CH2CH3}$，四个基团不同。其余各结构均无这样的饱和碳。`,
    ],
    [
      String.raw`乳酸的结构简式为 $\ce{CH3CH(OH)C(=O)OH}$。写出三个碳原子从左至右的杂化类型，指出手性碳，并求每个分子中 $\sigma$ 键与 $\pi$ 键的数目。`,
      { points: [String.raw`三个碳依次为 $\mathrm{sp}^3$、$\mathrm{sp}^3$、$\mathrm{sp}^2$`, '中间碳连接四种不同基团', String.raw`11 个 $\sigma$ 键和 1 个 $\pi$ 键`] },
      '先数与氢相连的键，再数非氢原子间的连接。',
      String.raw`前两个碳均有四个成键方向，羧基碳有三个，故依次为 $\mathrm{sp}^3$、$\mathrm{sp}^3$、$\mathrm{sp}^2$。中间碳连接 $\ce{H}$、$\ce{OH}$、$\ce{CH3}$、$\ce{COOH}$，具手性。6 个与氢相连的 $\sigma$ 键、2 个碳碳 $\sigma$ 键、3 个碳氧 $\sigma$ 键共 11 个，羰基另有 1 个 $\pi$ 键。`,
    ],
  ]
)
skill(
  'C14',
  '分子极性与氢键',
  1,
  '先判断键偶极能否在空间中抵消，再看分子间相互作用。',
  '极性键具有方向，分子极性由全部键和电子分布决定。沸腾主要克服分子间作用力。',
  String.raw`判断氢键先找供体 $\ce{X-H}$，再找带孤电子对的受体，常见 $\ce{X}$ 为 $\ce{N}$、$\ce{O}$、$\ce{F}$`,
  '分子中有极性键不保证整个分子有极性。分子内氢键不等同于分子间氢键。',
  [
    [
      '哪种分子含极性键但整体为非极性分子？',
      [String.raw`$\ce{CO2}$`, String.raw`$\ce{H2O}$`, String.raw`$\ce{NH3}$`, String.raw`$\ce{HCl}$`],
      '结合分子构型比较各方向。',
      String.raw`$\ce{CO2}$ 为直线形，两个 $\ce{C=O}$ 键的偶极大小相等、方向相反，互相抵消。`,
    ],
    [
      String.raw`$\ce{H2O}$ 的沸点远高于 $\ce{H2S}$。主要原因是什么？`,
      ['水分子间能形成较强的氢键', String.raw`沸腾时需要断开 $\ce{O-H}$ 共价键`, String.raw`$\ce{H2O}$ 相对分子质量更大`, String.raw`$\ce{H2O}$ 为非极性分子`],
      '沸腾时分子本身是否被拆散？',
      '水分子间存在氢键，汽化需要克服更强的分子间作用力。通常沸腾并不破坏分子内的共价键。',
    ],
    [
      '乙醇与二甲醚互为同分异构体。哪项判断正确？',
      [
        '乙醇分子间可形成氢键，沸点较高',
        String.raw`二甲醚分子间因有 $\ce{O}$ 就能形成常规氢键`,
        '二甲醚的氧不能与水形成氢键',
        '两者分子式相同故沸点相同',
      ],
      String.raw`分别找 $\ce{O-H}$ 供体和氧的孤电子对。`,
      String.raw`乙醇既有 $\ce{O-H}$ 又有氧的孤电子对，可以形成分子间氢键。二甲醚自身缺少 $\ce{O-H}$，但其氧能接受来自水的氢键。`,
    ],
    [
      '已知邻硝基苯酚易形成分子内氢键，对硝基苯酚主要形成分子间氢键。假定两者均为液态，其他作用差异忽略。推测同温下谁更易挥发，并解释分子内氢键为何可能降低与水形成氢键的能力。',
      { points: ['邻硝基苯酚更易挥发', '分子内氢键削弱分子间缔合', '羟基等成键位点已在分子内参与氢键'] },
      '区分使两个分子聚在一起的作用与分子内部的作用。',
      '邻位异构体更易挥发。其羟基氢与同一分子的硝基氧形成氢键，减少了分子间缔合，汽化需要克服的作用较弱。部分供体与受体已被分子内氢键占用，与水形成氢键的机会也相应减少。',
    ],
  ]
)

skill(
  'C15',
  '晶体类型与性质',
  2,
  '先找晶体中实际存在的结构单元，再判断熔化和导电涉及的微粒。',
  '熔化要削弱维持晶格的作用。导电还要求存在可自由移动的带电粒子，仅有离子并不够。',
  '分子晶体看分子间作用，离子晶体看静电作用，共价晶体看共价网络，金属看离域电子',
  '化学式有时只表示原子或离子的最简比。石墨等结构需分层讨论。',
  [
    [
      '干冰升华主要克服什么作用？',
      [String.raw`$\ce{CO2}$ 分子间的作用力`, String.raw`$\ce{C=O}$ 共价键`, '离子键', '金属键'],
      '升华后气体的微粒是什么？',
      String.raw`干冰由 $\ce{CO2}$ 分子构成，升华后仍是 $\ce{CO2}$ 分子，主要克服分子间作用力。`,
    ],
    [
      '固态时几乎不导电，熔融后靠离子移动而导电的纯净物是哪一种？',
      [String.raw`$\ce{NaCl}$`, String.raw`$\ce{Cu}$`, String.raw`$\ce{SiO2}$`, '蔗糖'],
      '看熔融前后是否有带电微粒获得自由移动能力。',
      String.raw`$\ce{NaCl}$ 中正负离子在晶格中位置相对固定，熔融后可自由移动。铜在固态就能靠电子导电。`,
    ],
    [
      String.raw`$\ce{MgO}$ 和 $\ce{NaCl}$ 都是岩盐型晶体，$\ce{MgO}$ 中相邻正负离子间距更小。按静电作用判断，哪项正确？`,
      [
        String.raw`$\ce{MgO}$ 离子电荷更高、距离更近，晶格能绝对值更大`,
        String.raw`$\ce{NaCl}$ 结晶中含独立分子`,
        String.raw`$\ce{MgO}$ 的离子间作用更弱`,
        '两者结构类型相同，晶格能相等',
      ],
      '比较电荷乘积和距离。',
      String.raw`$\ce{Mg^2+}$、$\ce{O^2-}$ 的电荷乘积绝对值为 $\ce{Na+}$、$\ce{Cl-}$ 的 4 倍，距离也更小，故 $\ce{MgO}$ 的静电结合更强。`,
    ],
    [
      String.raw`已知石英中每个 $\ce{Si}$ 与 4 个 $\ce{O}$ 相连，每个 $\ce{O}$ 桥连两个 $\ce{Si}$。解释化学式为何写作 $\ce{SiO2}$，并从微观结构比较石英和干冰的熔化或升华难易。`,
      {
        points: [
          String.raw`$4n(\ce{Si})=2n(\ce{O})$，最简比 $1:2$`,
          String.raw`石英为共价网络，无独立 $\ce{SiO2}$ 分子`,
          '干冰升华主要克服较弱的分子间作用，容易得多',
        ],
      },
      String.raw`从 $\ce{Si}$ 端和 $\ce{O}$ 端分别数同一批 $\ce{Si-O}$ 键。`,
      String.raw`$\ce{Si-O}$ 键总数既是 $\ce{Si}$ 数目的 4 倍，也是 $\ce{O}$ 数目的 2 倍，故 $\ce{Si}:\ce{O}$ 为 $1:2$。石英熔化要破坏部分共价网络，干冰升华主要克服分子间作用，后者容易得多。`,
    ],
  ]
)
skill(
  'C15',
  '晶胞均摊与化学式',
  1,
  '先对不同元素分栏，逐一写位置、个数和占有率。',
  '晶胞沿空间重复铺满晶体，边界粒子由相邻晶胞共有。平均占有数还要乘该位置的实际占有率。',
  String.raw`平行六面体晶胞中，顶点算 $\dfrac{1}{8}$、棱心 $\dfrac{1}{4}$、面心 $\dfrac{1}{2}$、内部 $1$`,
  '化学式要约成最简整数比，算密度必须用一整个晶胞内的实际原子数。',
  [
    [
      '立方晶胞中同种原子占满 8 个顶点和 6 个面心，无其他原子。每个晶胞平均含这种原子多少个？',
      4,
      '先数哪些晶胞共享同一面心。',
      String.raw`顶点合计 $8/8=1$，面心合计 $6/2=3$，共 4 个。`,
    ],
    [
      String.raw`某立方晶胞 $\ce{A}$ 占据 8 个顶点，$\ce{B}$ 占据体心，$\ce{O}$ 占据全部 6 个面心，无其他粒子。该晶体的最简式是什么？`,
      [String.raw`$\ce{ABO3}$`, String.raw`$\ce{A8BO6}$`, String.raw`$\ce{ABO6}$`, String.raw`$\ce{A2BO3}$`],
      '按三种元素分别求平均个数。',
      String.raw`$\ce{A}$ 为 $8\times1/8=1$，$\ce{B}$ 为 $1$，$\ce{O}$ 为 $6\times1/2=3$，故为 $\ce{ABO3}$。`,
    ],
    [
      String.raw`某立方晶胞中 $\ce{X}$ 占满顶点和面心，$\ce{Y}$ 占满全部棱心和体心，另有 8 个内部 $\ce{Z}$ 位点，平均占有率为 $25\%$。$\ce{X}$、$\ce{Y}$、$\ce{Z}$ 的最简个数比是多少？`,
      [String.raw`$2:2:1$`, String.raw`$4:4:1$`, String.raw`$1:1:2$`, String.raw`$1:2:1$`],
      '立方体有 12 条棱，内部位点还要乘占有率。',
      String.raw`$\ce{X}=8/8+6/2=4$，$\ce{Y}=12/4+1=4$，$\ce{Z}=8\times25\%=2$，约成 $2:2:1$。`,
    ],
    [
      String.raw`某氧化物的立方晶胞中 $\ce{O^2-}$ 占满顶点和面心，内部 8 个等价金属位点的平均占有率为 $\dfrac{3}{8}$。若金属 $\ce{M}$ 只有 $+2$ 和 $+3$ 两种价态，求最简化学式及两种金属离子的个数比。`,
      {
        points: [
          String.raw`晶胞含 4 个 $\ce{O}$ 和 3 个 $\ce{M}$`,
          String.raw`最简式 $\ce{M3O4}$`,
          String.raw`设 $\ce{M^3+}$ 个数为 $x$，$3x+2(3-x)=8$，得 $\ce{M^2+}:\ce{M^3+}=1:2$`,
        ],
      },
      '先用占有率定总数，再用电中性拆分两种价态。',
      String.raw`每个晶胞平均有 $8/8+6/2=4$ 个 $\ce{O}$，$8\times3/8=3$ 个 $\ce{M}$，得 $\ce{M3O4}$。氧共带 8 个单位负电荷，若 3 个 $\ce{M}$ 全为 $+2$ 价共差 2 个单位正电荷，故其中 2 个为 $\ce{M^3+}$，$\ce{M^2+}:\ce{M^3+}=1:2$。`,
    ],
  ]
)
skill(
  'C15',
  '晶胞密度与空位',
  1,
  String.raw`先把边长换成 $\mathrm{cm}$，求体积，再按每个晶胞所含粒子算质量。`,
  '同种晶体中大量晶胞重复排列，单个晶胞的平均质量与体积之比等于宏观密度。',
  String.raw`$\rho=ZM/(N_{\mathrm{A}}V_{\text{胞}})$，$1\ \mathrm{nm}=10^{-7}\ \mathrm{cm}$，$1\ \mathrm{pm}=10^{-10}\ \mathrm{cm}$`,
  String.raw`$Z$ 是每个晶胞内化学式单元数。长度换算因子要一起立方。`,
  [
    [
      String.raw`立方晶胞边长为 $400\ \mathrm{pm}$，体积为多少 $\mathrm{cm^3}$？`,
      [String.raw`$6.4\times10^{-23}$`, String.raw`$6.4\times10^{-20}$`, String.raw`$4.0\times10^{-8}$`, String.raw`$6.4\times10^{-26}$`],
      String.raw`先把 $400\ \mathrm{pm}$ 完整换算为 $\mathrm{cm}$。`,
      String.raw`$400\ \mathrm{pm}=4.0\times10^{-8}\ \mathrm{cm}$，立方后为 $64\times10^{-24}=6.4\times10^{-23}\ \mathrm{cm^3}$。`,
    ],
    [
      String.raw`某单质晶胞含 4 个原子，摩尔质量 $60\ \mathrm{g/mol}$，$N_{\mathrm{A}}$ 取 $6.0\times10^{23}\ \mathrm{mol}^{-1}$。一个晶胞的质量是多少个 $10^{-22}\ \mathrm{g}$？`,
      4,
      '单个原子的质量等于摩尔质量除以阿伏加德罗常数。',
      String.raw`$4\times60/(6.0\times10^{23})=4.0\times10^{-22}\ \mathrm{g}$，故填 4。`,
    ],
    [
      String.raw`某化合物摩尔质量为 $75\ \mathrm{g/mol}$，立方晶胞边长为 $0.50\ \mathrm{nm}$，每个晶胞有 4 个化学式单元。$N_{\mathrm{A}}$ 取 $6.0\times10^{23}\ \mathrm{mol}^{-1}$，求密度（$\mathrm{g/cm^3}$）。`,
      4,
      '把质量和体积分别写成科学计数法。',
      String.raw`晶胞质量为 $4\times75/(6.0\times10^{23})=5.0\times10^{-22}\ \mathrm{g}$，体积为 $(5.0\times10^{-8})^3=1.25\times10^{-22}\ \mathrm{cm^3}$，密度为 $4\ \mathrm{g/cm^3}$。`,
    ],
    [
      String.raw`理想 $\ce{MO}$ 晶体中 $\ce{M}$、$\ce{O}$ 的摩尔质量分别为 $64$、$16\ \mathrm{g/mol}$。实际晶体仅存在 $\ce{M}$ 位空缺，部分 $\ce{M^2+}$ 变为 $\ce{M^3+}$ 维持电中性，氧保持 $\ce{O^2-}$。若晶胞体积不变，实测密度为理想值的 $96\%$，求 $\ce{M}$ 位空缺率和 $\ce{M^3+}$ 占实际金属离子的比例。`,
      {
        points: [
          String.raw`以 $1\ \mathrm{mol}$ $\ce{O}$ 为基准，损失质量 $3.2\ \mathrm{g}$`,
          String.raw`空缺率 $3.2/64=5\%$`,
          String.raw`每摩尔氧含 $0.10\ \mathrm{mol}$ $\ce{M^3+}$，占实际金属离子的 $\dfrac{2}{19}$，约 $10.53\%$`,
        ],
      },
      '密度损失来自缺失的金属原子。最后一步注意分母是实际金属总量。',
      String.raw`按 $1\ \mathrm{mol}$ $\ce{O}$ 计，理想晶体质量 $80\ \mathrm{g}$，少 $80\times4\%=3.2\ \mathrm{g}$，即缺 $0.05\ \mathrm{mol}$ $\ce{M}$，空缺率 $5\%$。若有 $x\ \mathrm{mol}$ $\ce{M^3+}$，则 $2\times0.95+x=2$，$x=0.10$。比例为 $0.10/0.95=\dfrac{2}{19}$。`,
    ],
  ]
)
skill(
  'C15',
  '近邻距离与空间利用率',
  2,
  '找出原子真正接触的线段，在同一直线上数半径。',
  '等径硬球近似中，最近邻球心距等于直径。求配位数必须向相邻晶胞延伸。',
  String.raw`体心立方沿体对角线接触，面心立方沿面对角线接触，$\text{空间利用率}=\text{球体积总和}/\text{晶胞体积}$`,
  String.raw`只有同种等径球且题设相切才可直接用 $4r$。异种离子相切要用两半径之和。`,
  [
    [
      '体心立方金属中，位于正中心的原子有多少个最近邻原子？',
      8,
      '中心到哪一组点的距离最小？',
      String.raw`体心到 8 个顶点的距离均为 $\dfrac{\sqrt{3}a}{2}$，小于相邻体心之间的 $a$，故有 8 个。`,
    ],
    [
      String.raw`面心立方金属的边长为 $a$，等径原子球沿面对角线相切。半径 $r$ 为多少？`,
      [String.raw`$\dfrac{\sqrt{2}a}{4}$`, String.raw`$\dfrac{\sqrt{3}a}{4}$`, String.raw`$\dfrac{a}{2}$`, String.raw`$\dfrac{\sqrt{2}a}{2}$`],
      '画出一个面的顶点、面心、对面顶点。',
      String.raw`面对角线长 $\sqrt{2}a$，被两个相邻球心距填满，所以 $\sqrt{2}a=4r$。`,
    ],
    [
      String.raw`岩盐型 $\ce{NaCl}$ 晶胞边长 $564\ \mathrm{pm}$，$\ce{Cl-}$ 在顶点和面心，$\ce{Na+}$ 在棱心和体心。以一个顶点 $\ce{Cl-}$ 为中心，最近的 $\ce{Na+}$ 个数和距离依次是多少？`,
      [String.raw`6 个，$282\ \mathrm{pm}$`, String.raw`3 个，$282\ \mathrm{pm}$`, String.raw`8 个，$282\ \mathrm{pm}$`, String.raw`6 个，$564\ \mathrm{pm}$`],
      '沿三条坐标轴同时向正负方向寻找。',
      String.raw`从顶点沿六个轴向到最近棱心，各遇一个 $\ce{Na+}$，距离 $a/2=282\ \mathrm{pm}$。只数图中同一个晶胞会漏掉三个。`,
    ],
    [
      String.raw`用等径硬球模型描述体心立方金属，立方体边长 $a$。推导原子半径与 $a$ 的关系，再给出空间利用率的含 $\pi$ 表达式。`,
      { points: [String.raw`体对角线相切，$4r=\sqrt{3}a$`, '晶胞平均含 2 个球', String.raw`体积比 $\dfrac{\pi\sqrt{3}}{8}$，约 $68\%$`] },
      '体心与顶点相切，晶胞中的顶点原子需要均摊。',
      String.raw`体对角线由两个直径组成，故 $r=\dfrac{\sqrt{3}a}{4}$。晶胞内平均有 $8/8+1=2$ 个球。利用率 $=2\times\left(\dfrac{4\pi r^3}{3}\right)/a^3=\dfrac{\pi\sqrt{3}}{8}$，约为 $68\%$。`,
    ],
  ]
)
skill(
  'C15',
  '配位数与配体识别',
  2,
  '先分内界、外界，再数直接连到中心原子的配位原子。',
  '配体用孤电子对与中心原子或离子的空轨道成键。多齿配体可同时用多个原子配位。超分子识别则可借助多处非共价作用。',
  String.raw`$\text{中心价态}+\text{配体总电荷}=\text{配离子电荷}$，配位数按直接相连原子计`,
  String.raw`内界氯与外界氯不能一并按游离 $\ce{Cl-}$ 计。配体个数未必等于配位数。`,
  [
    [
      String.raw`在 $\ce{[Cu(NH3)4]^2+}$ 的 $\ce{Cu-N}$ 配位键中，谁提供共用电子对？`,
      [String.raw`$\ce{NH3}$ 中的 $\ce{N}$`, String.raw`$\ce{Cu^2+}$`, String.raw`$\ce{NH3}$ 中的 $\ce{H}$`, '外界阴离子'],
      '找出带孤电子对的配位原子。',
      String.raw`$\ce{NH3}$ 中 $\ce{N}$ 提供孤电子对，$\ce{Cu^2+}$ 提供空轨道。`,
    ],
    [
      String.raw`配合物 $\ce{[Co(NH3)5Cl]Cl2}$ 中 $\ce{Co}$ 的化合价是多少？请填带符号的数值。`,
      3,
      '先由外界离子确定配离子总电荷。',
      String.raw`两个外界 $\ce{Cl-}$ 说明配离子带 2 个单位正电荷。$\ce{NH3}$ 为中性，内界 $\ce{Cl-}$ 为 $-1$ 价，故 $\ce{Co}$ 为 $+3$ 价。`,
    ],
    [
      String.raw`中性配体 $\mathrm{en}$ 每个均以两个 $\ce{N}$ 与同一中心离子配位。在 $\ce{[Co(en)2Cl2]Cl}$ 中，$\ce{Co}$ 的配位数及每摩尔该盐可立即电离的 $\ce{Cl-}$ 的物质的量分别是多少？`,
      [String.raw`6、$1\ \mathrm{mol}$`, String.raw`4、$1\ \mathrm{mol}$`, String.raw`6、$3\ \mathrm{mol}$`, String.raw`4、$3\ \mathrm{mol}$`],
      '先数内界的配位原子，再找方括号外的氯。',
      String.raw`两个 $\mathrm{en}$ 提供 4 个 $\ce{N}$，内界再有 2 个 $\ce{Cl}$，总配位数为 6。仅外界 1 个 $\ce{Cl-}$ 可立即电离，故为 $1\ \mathrm{mol}$。`,
    ],
    [
      String.raw`某配合物组成为 $\ce{CoCl3*4NH3}$，中心 $\ce{Co}$ 的配位数为 6，$\ce{NH3}$ 和 $\ce{Cl-}$ 均为单齿配体，所有 $\ce{NH3}$ 均配位。$1.00\ \mathrm{mmol}$ 样品溶于水后，立即加入过量 $\ce{AgNO3}$，仅外界 $\ce{Cl-}$ 生成 $\ce{AgCl}$。写配合物内外界、计算沉淀质量，并指出内界中两个氯在正八面体中可能的相对位置。$\ce{AgCl}$ 为 $143.5\ \mathrm{g/mol}$。`,
      {
        points: [
          String.raw`结构写作 $\ce{[Co(NH3)4Cl2]Cl}$`,
          String.raw`$1.00\ \mathrm{mmol}$ $\ce{AgCl}$，质量 $143.5\ \mathrm{mg}$`,
          String.raw`两个配位 $\ce{Cl}$ 可相邻或相对，即顺式或反式`,
        ],
      },
      '以 6 个配位位置为总量，先扣掉被氨占据的位置。',
      String.raw`尚有 2 个位置由 $\ce{Cl-}$ 占据，余下 1 个 $\ce{Cl-}$ 在外界，式为 $\ce{[Co(NH3)4Cl2]Cl}$。立即生成 $1.00\ \mathrm{mmol}$ $\ce{AgCl}$，质量 $0.1435\ \mathrm{g}$。两个配位氯相邻时夹角 $90^\circ$，相对时夹角 $180^\circ$，对应顺、反两种构型。`,
    ],
  ]
)
