'use strict'
// 选择性必修一 · 化学反应与能量
guideLeaf(
  'CA11a',
  'C09-1',
  '体系、环境和能量账',
  '把研究的物质看作体系，其余部分看作环境。体系的内能与物质的量、组成、温度、状态等有关，热和功是传递能量的方式。',
  String.raw`用体系吸热为正、外界对体系做功为正的约定，内能变化 $\Delta U=Q+W$。若只有两部分相互换热且无损失，一方放热量等于另一方吸热量。`,
  '温度相同不能推出内能相同。相变或反应期间即使温度不变，内能仍可能改变。',
  String.raw`一反应体系向环境放热 $60\ \mathrm{kJ}$，同时对外做功 $5\ \mathrm{kJ}$。若无其他能量交换，内能变化是多少？`,
  String.raw`$-65\ \mathrm{kJ}$`,
  String.raw`$-55\ \mathrm{kJ}$`,
  String.raw`$+65\ \mathrm{kJ}$`,
  String.raw`放热和对外做功都使体系失去能量，$Q=-60\ \mathrm{kJ}$，$W=-5\ \mathrm{kJ}$，故 $\Delta U=-65\ \mathrm{kJ}$。`
)
guideLeaf(
  'CA11b',
  'C09-2',
  '焓变与恒压反应热',
  String.raw`焓 $H=U+pV$。恒压、只做体积功时，体系吸收的热量等于焓变，放热的 $\Delta H$ 为负。`,
  String.raw`恒压膨胀时体系还会对外做功，吸收的热量一部分增加内能，一部分支付膨胀功，所以 $\Delta H=\Delta U+p\Delta V$。`,
  '体系有电功等其他形式的功时，不能直接把放出的热量当作全部焓变。',
  String.raw`恒压反应中体系内能减少 $30\ \mathrm{kJ}$，同时膨胀对外做功 $4\ \mathrm{kJ}$。只做体积功，反应的焓变是多少？`,
  String.raw`$-26\ \mathrm{kJ}$`,
  String.raw`$-34\ \mathrm{kJ}$`,
  String.raw`$+26\ \mathrm{kJ}$`,
  String.raw`$\Delta U=-30\ \mathrm{kJ}$，$p\Delta V=4\ \mathrm{kJ}$，$\Delta H=-26\ \mathrm{kJ}$。内能减少的 $30\ \mathrm{kJ}$ 分为 $4\ \mathrm{kJ}$ 的功和 $26\ \mathrm{kJ}$ 的放热。`
)
guideLeaf(
  'CA12a',
  'C09-1',
  '能量图的正逆活化能',
  String.raw`同一路径单步反应，正反应活化能为峰顶能量减反应物能量，逆反应活化能为峰顶减生成物能量。两者之差等于 $\Delta H$。`,
  '把能量统一到同一基准，两个能垒相减就消去峰顶。若反应放热，生成物能量更低，回到峰顶需要跨过更高的能垒。',
  '多步反应中间体对应谷底，过渡态对应峰顶。每一步能垒从它前面的谷底算。',
  String.raw`单步反应正向活化能 $80\ \mathrm{kJ/mol}$，逆向为 $125\ \mathrm{kJ/mol}$。正反应的焓变是多少？`,
  String.raw`$-45\ \mathrm{kJ/mol}$`,
  String.raw`$+45\ \mathrm{kJ/mol}$`,
  String.raw`$-205\ \mathrm{kJ/mol}$`,
  String.raw`$\Delta H=E_{\text{正}}-E_{\text{逆}}=80-125=-45\ \mathrm{kJ/mol}$，说明正反应放热。`
)
guideLeaf(
  'CA12b',
  'C09-2',
  '热化学方程式的状态和系数',
  String.raw`写热化学方程式需注明物态、计量数与对应 $\Delta H$。方程式反向时 $\Delta H$ 变号，系数整体乘 $k$ 时 $\Delta H$ 也乘 $k$。`,
  '物质的焓与状态有关。等量水蒸气凝结成液态水还会放热，所以相同燃料生成液态水的燃烧反应焓更负。',
  String.raw`注意比较“放热量大小”和“$\Delta H$ 数值大小”的方向相反，产物状态和反应进度必须一致。`,
  String.raw`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$ 的 $\Delta H=-572\ \mathrm{kJ/mol}$。把方程式改写为 $1\ \mathrm{mol}$ 液态水分解为氢气和氧气的反应，$\Delta H$ 为多少？`,
  String.raw`$+286\ \mathrm{kJ/mol}$`,
  String.raw`$-286\ \mathrm{kJ/mol}$`,
  String.raw`$+572\ \mathrm{kJ/mol}$`,
  String.raw`先反向使 $\Delta H$ 变为正，再将计量数和反应焓都除以 2，得 $+286\ \mathrm{kJ/mol}$。`
)
guideLeaf(
  'CA12c',
  'C09-2',
  '盖斯定律消去中间物',
  '在相同始末状态下，总焓变只由始态和终态决定。若目标方程式等于已知方程式的线性组合，焓变也按相同系数组合。',
  '先看目标反应中的物质只出现在哪一条已知方程式中，据此确定方向和倍率，再把各式相加，检查中间物能否完全消去。',
  '同一种物质的气态和液态不能直接抵消。未消去的物质或系数不符常提示有一步方向反了。',
  String.raw`已知 $\ce{A -> B}$ 的 $\Delta H_1=-50\ \mathrm{kJ/mol}$，$\ce{A -> C}$ 的 $\Delta H_2=-130\ \mathrm{kJ/mol}$。各物态固定，$\ce{B -> C}$ 的 $\Delta H$ 多少？`,
  String.raw`$-80\ \mathrm{kJ/mol}$`,
  String.raw`$+80\ \mathrm{kJ/mol}$`,
  String.raw`$-180\ \mathrm{kJ/mol}$`,
  String.raw`把 $\ce{A -> B}$ 反向后加上 $\ce{A -> C}$，净反应为 $\ce{B -> C}$。$\Delta H=+50-130=-80\ \mathrm{kJ/mol}$。`
)
guideLeaf(
  'CA12d',
  'C09-2',
  '标准燃烧焓的基准',
  String.raw`标准燃烧焓以 $1\ \mathrm{mol}$ 物质在指定温度、标准压力下完全燃烧生成规定稳定产物为基准，通常为负。`,
  String.raw`用燃烧反应组合目标反应时，让反应物和生成物分别完全燃烧到相同终态。目标 $\Delta H$ 等于反应物燃烧焓总和减生成物燃烧焓总和。`,
  String.raw`$25\ ^\circ\mathrm{C}$ 的常见含碳氢燃料燃烧焓通常以 $\ce{CO2(g)}$、$\ce{H2O(l)}$ 为对应产物。只生成 $\ce{CO}$ 或水蒸气的放热量不能直接代替。`,
  String.raw`按标准燃烧焓，$0.25\ \mathrm{mol}$ 甲烷完全燃烧放热 $222.5\ \mathrm{kJ}$。甲烷的标准摩尔燃烧焓为多少？`,
  String.raw`$-890\ \mathrm{kJ/mol}$`,
  String.raw`$+890\ \mathrm{kJ/mol}$`,
  String.raw`$-55.6\ \mathrm{kJ/mol}$`,
  String.raw`放热符号为负，换算到 $1\ \mathrm{mol}$ 应除以 $0.25$，即 $-222.5/0.25=-890\ \mathrm{kJ/mol}$。`
)
guideLeaf(
  'CA12e',
  'C09-3',
  '量热实验先找吸热方',
  String.raw`简易量热法中，溶液吸热 $q_{\text{液}}=mc\Delta T$，量热器吸热 $q_{\text{器}}=C_{\text{器}}\Delta T$。近似绝热时 $q_{\text{反应}}=-(q_{\text{液}}+q_{\text{器}})$。`,
  '体系中反应放出的热量进入溶液、容器等。求单位物质的量的焓变时再除以题目指定的反应量，如生成水的物质的量。',
  String.raw`$m$ 通常是混合溶液总质量。放热实验有散热或漏计量热器吸热，会低估放热量，使测得的负焓变偏大。`,
  String.raw`$100\ \mathrm{g}$ 混合液升温 $5.0\ ^\circ\mathrm{C}$，比热容为 $4.2\ \mathrm{J/(g\cdot{}^\circ C)}$，忽略其他吸热和损失。反应生成 $0.040\ \mathrm{mol}$ 水，每摩尔水对应焓变为多少？`,
  String.raw`$-52.5\ \mathrm{kJ/mol}$`,
  String.raw`$-2.1\ \mathrm{kJ/mol}$`,
  String.raw`$+52.5\ \mathrm{kJ/mol}$`,
  String.raw`溶液吸热 $100\times4.2\times5=2100\ \mathrm{J}$。反应放热 $2.1\ \mathrm{kJ}$，除以 $0.040\ \mathrm{mol}$ 得 $-52.5\ \mathrm{kJ/mol}$。`
)
guideLeaf(
  'CA12f',
  'C09-3',
  '中和热比较的基准',
  String.raw`稀强酸与稀强碱在适当条件下中和，实质为 $\ce{H+(aq) + OH-(aq) -> H2O(l)}$。通常以生成 $1\ \mathrm{mol}$ 水为基准比较放热。`,
  '若弱酸电离需要吸热，总热效应还要加上弱酸电离的焓变。浓溶液的稀释热和生成沉淀的热效应也可能参与。',
  '二元酸完全中和时一摩尔酸能生成两摩尔水。过量反应物的总量不能直接当作生成水的量。',
  String.raw`$0.050\ \mathrm{mol}$ $\ce{HCl}$ 与 $0.080\ \mathrm{mol}$ $\ce{NaOH}$ 在稀溶液中反应，每摩尔生成水放热 $57\ \mathrm{kJ}$，忽略混合热。共放热多少？`,
  String.raw`$2.85\ \mathrm{kJ}$`,
  String.raw`$4.56\ \mathrm{kJ}$`,
  String.raw`$7.41\ \mathrm{kJ}$`,
  String.raw`按 $1:1$ 中和，$\ce{HCl}$ 限量，生成水 $0.050\ \mathrm{mol}$。放热大小为 $57\times0.050=2.85\ \mathrm{kJ}$。`
)
// 原电池、电解池与腐蚀
guideLeaf(
  'CA13a',
  'C12-1',
  '正负极和阴阳极怎样对应',
  '无论原电池还是电解池，阳极总发生氧化，阴极总发生还原。原电池负极为阳极，电解池接电源正极的是阳极。',
  '“阴、阳”按电极反应类型命名，“正、负”按电势高低区分。原电池自发放电，电解池由外加电源驱动，正负对应关系随之改变。',
  '可充电电池同一电极充放电时反应方向相反，先认当前工作状态再写半反应。',
  '某装置用外部直流电源让金属离子在工件上还原成金属。工件是哪一极？',
  '接电源负极的阴极',
  '接电源正极的阳极',
  '接电源正极的阴极',
  '金属离子得电子，发生还原，所以工件是电解池阴极，电源负极为它提供电子。'
)
guideLeaf(
  'CA13b',
  'C12-1',
  '电极式随介质调整',
  String.raw`先写活性粒子变化与电子数，再按环境补 $\ce{H+}$、$\ce{OH-}$、$\ce{H2O}$ 或传导离子，最后检查元素与电荷。`,
  String.raw`氧气在酸性介质中四电子还原可写成 $\ce{O2 + 4H+ + 4e- -> 2H2O}$。在两侧加 $\ce{4OH-}$ 并约去水，可得碱性写法。`,
  String.raw`水溶液、熔融碳酸盐和固体氧化物电解质的载流粒子不同。不能在无水固态电解质内部随意补水或 $\ce{H+}$。`,
  '在碱性水溶液中，氧气按四电子路径在阴极还原，正确的电极式是哪一个？',
  String.raw`$\ce{O2 + 2H2O + 4e- -> 4OH-}$`,
  String.raw`$\ce{O2 + 4OH- + 4e- -> 2H2O}$`,
  String.raw`$\ce{O2 + 2H2O -> 4OH- + 4e-}$`,
  String.raw`阴极消耗电子，碱性条件下生成 $\ce{OH-}$。正确式左右各有 4 个氧、4 个氢，总电荷均为 $-4$。`
)
guideLeaf(
  'CA13c',
  'C12-1',
  '由总反应反推陌生电极',
  '电池总反应等于两个电极半反应按相同电子数相加。求未知半反应时，把已知半反应调整到相应倍率后反向相加。',
  '若已知总反应和负极式，把负极式反向加到总反应即可留下正极式。未知式中的电子在反应物一侧才与还原一致。',
  String.raw`反向时电子也要换边。总反应中已被约去的 $\ce{H+}$、$\ce{OH-}$ 等可能在两个电极反应中分别出现。`,
  String.raw`总反应 $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$，负极为 $\ce{Zn -> Zn^2+ + 2e-}$。每消耗 $1\ \mathrm{mol}$ $\ce{Zn}$，正极如何变化？`,
  String.raw`$2\ \mathrm{mol}$ $\ce{Ag+}$ 得 $2\ \mathrm{mol}$ 电子`,
  String.raw`$1\ \mathrm{mol}$ $\ce{Ag+}$ 得 $2\ \mathrm{mol}$ 电子`,
  String.raw`$2\ \mathrm{mol}$ $\ce{Ag}$ 失 $2\ \mathrm{mol}$ 电子`,
  String.raw`从总式中扣去锌的氧化，剩 $\ce{2Ag+ + 2e- -> 2Ag}$，每个银离子只需一个电子。`
)
guideLeaf(
  'CA13d',
  'C12-2',
  '离子交换膜的迁移方向',
  '膜允许哪些离子通过由膜类型决定，离子往哪边净迁移可结合电极反应造成的电荷变化判断。',
  String.raw`例如阳离子交换膜只允许某种单价阳离子通过，某室电极反应消耗 $1\ \mathrm{mol}$ 正电荷时，需有 $1\ \mathrm{mol}$ 正电荷迁入该室维持电中性。`,
  '电子通过外电路，离子通过电解质。多价离子的物质的量要除以电荷数，还要排除其他离子分担电流。',
  String.raw`某双室装置唯一跨膜离子为 $\ce{Mg^2+}$，外电路转移 $0.60\ \mathrm{mol}$ 电子。忽略副反应和电荷积累，跨膜 $\ce{Mg^2+}$ 为多少？`,
  String.raw`$0.30\ \mathrm{mol}$`,
  String.raw`$0.60\ \mathrm{mol}$`,
  String.raw`$1.20\ \mathrm{mol}$`,
  String.raw`通过的正电荷当量为 $0.60\ \mathrm{mol}$，$\ce{Mg^2+}$ 每摩尔携带两摩尔单位正电荷，故为 $0.30\ \mathrm{mol}$。`
)
guideLeaf(
  'CA13e',
  'C12-2',
  '锂离子电池充放电',
  String.raw`常见摇椅式锂离子电池放电时，负极材料释放 $\ce{Li+}$ 和电子，$\ce{Li+}$ 通过电解质迁向正极，电子通过外电路做功。充电时主要过程反向。`,
  String.raw`以 $\ce{LiC6}$ 为例，放电时的简化反应为 $\ce{LiC6 -> C6 + Li+ + e-}$。石墨层间锂的含量随放电下降，正极材料接受 $\ce{Li+}$ 与电子。`,
  '锂离子嵌入和脱出不同于正常工作时直接析出金属锂。电池容量还受可逆反应量限制。',
  String.raw`按 $\ce{LiC6 -> C6 + Li+ + e-}$，放电时有 $0.20\ \mathrm{mol}$ $\ce{Li+}$ 脱出。若无其他物质进出该电极，$M(\ce{Li})=7\ \mathrm{g/mol}$，其质量变化约为多少？`,
  String.raw`减少 $1.4\ \mathrm{g}$`,
  String.raw`增加 $1.4\ \mathrm{g}$`,
  String.raw`减少 $0.20\ \mathrm{g}$`,
  String.raw`每脱出 $1\ \mathrm{mol}$ 锂离子，该电极材料近似减重 $7\ \mathrm{g}$。$0.20\ \mathrm{mol}$ 对应 $1.4\ \mathrm{g}$，忽略电子质量。`
)
guideLeaf(
  'CA13f',
  'C12-2',
  '容量、电子与电能',
  String.raw`电量 $Q=It$，转移电子量 $n(\ce{e-})=Q/F$，法拉第常量 $F\approx96500\ \mathrm{C/mol}$。若平均电压为 $U$，电能约为 $UQ$。`,
  String.raw`$1\ \mathrm{A\cdot h}=3600\ \mathrm{C}$。先按电量计算可转移的电子总量，再按半反应中电荷和物质的比例换成电极消耗量。`,
  String.raw`$\mathrm{mA\cdot h}$ 表示电荷量。比较能量时还要考虑电池电压，实际放电还可能有损耗。`,
  String.raw`某电池按恒定 $2.0\ \mathrm{A}$ 放电 $30\ \mathrm{min}$。流过外电路的电荷量是多少？`,
  String.raw`$3600\ \mathrm{C}$`,
  String.raw`$60\ \mathrm{C}$`,
  String.raw`$7200\ \mathrm{C}$`,
  String.raw`$30\ \mathrm{min}=1800\ \mathrm{s}$，$Q=2.0\times1800=3600\ \mathrm{C}$，等于 $1\ \mathrm{A\cdot h}$。`
)
guideLeaf(
  'CA13g',
  'C12-3',
  '电解时优先看阳极材料',
  '电解液决定候选放电粒子，阳极若为可氧化的活性材料还可能自身失电子。阴极一般先找可得电子的物种。',
  String.raw`同样是 $\ce{CuSO4}$ 水溶液，在通常条件下用铜作阳极会有铜溶解，用惰性阳极则常由水放电产生氧气。`,
  '放电还受离子浓度、电极材料和过电位等影响。先按题设现象和指定产物建立反应，不要把经验顺序当作绝对规则。',
  String.raw`用铜作两极电解足量 $\ce{CuSO4}$ 溶液，只有铜的溶解和析出，体积不变。$\ce{Cu^2+}$ 浓度如何变化？`,
  '近似不变',
  '持续减小',
  '持续增大',
  String.raw`阳极每转移 $2\ \mathrm{mol}$ 电子溶出 $1\ \mathrm{mol}$ $\ce{Cu^2+}$，阴极恰好消耗 $1\ \mathrm{mol}$ $\ce{Cu^2+}$，物质的量相互抵消。`
)
guideLeaf(
  'CA13h',
  'C12-3',
  '电流效率算哪一部分电子',
  String.raw`$\text{电流效率}=\dfrac{\text{目标产物实际消耗的电子量}}{\text{总电子量}}$。目标产物的量为 $\eta It/(zF)$，$z$ 为每个目标粒子需要的电子数。`,
  '外电路电子可能由几个竞争反应共同消耗。先求总电量，乘目标反应所占比例，再除以每摩尔产物所需电量。',
  '若给实际产量反求总电量，需除以效率。串联电解池电量相同，但目标产物的量未必相同。',
  String.raw`电解时共通过 $0.50\ \mathrm{mol}$ 电子，$\ce{Cu^2+}$ 还原为 $\ce{Cu}$ 的电流效率为 $80\%$。析出铜多少摩尔？`,
  String.raw`$0.20\ \mathrm{mol}$`,
  String.raw`$0.40\ \mathrm{mol}$`,
  String.raw`$0.25\ \mathrm{mol}$`,
  String.raw`用于析铜的电子为 $0.50\times0.80=0.40\ \mathrm{mol}$，每摩尔铜需 $2\ \mathrm{mol}$ 电子，故得 $0.20\ \mathrm{mol}$。`
)
guideLeaf(
  'CA13i',
  'C12-3',
  '电解水溶液两极附近的 pH',
  String.raw`水或 $\ce{H+}$、$\ce{OH-}$ 参加电极反应时，电极附近的 $\mathrm{pH}$ 可明显改变。先写半反应，再考虑各室是否分隔、有无离子迁移和混合。`,
  String.raw`中性水溶液阴极若发生 $\ce{2H2O + 2e- -> H2 + 2OH-}$，局部逐渐变碱。阳极若是水氧化产生 $\ce{H+}$，局部逐渐变酸。`,
  String.raw`局部 $\mathrm{pH}$ 与充分混合后的整体 $\mathrm{pH}$ 可能不同。若有缓冲物质或膜迁移，不能只用电极式判断最终浓度。`,
  String.raw`用惰性电极电解稀 $\ce{Na2SO4}$ 水溶液，忽略副反应与两极间混合。刚开始时阴极附近 $\mathrm{pH}$ 如何？`,
  '升高',
  '降低',
  '始终不变',
  String.raw`阴极水得电子生成氢气和 $\ce{OH-}$，故局部碱性增强。$\ce{Na+}$ 在该水溶液条件下不优先析出金属。`
)
guideLeaf(
  'CA13j',
  'C12-4',
  '吸氧腐蚀与析氢腐蚀',
  String.raw`钢铁在含氧、中性或弱酸性的潮湿环境下常发生吸氧腐蚀，负极 $\ce{Fe -> Fe^2+ + 2e-}$，正极常写 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。`,
  String.raw`金属、杂质和表面电解质液膜可形成微小原电池。强酸条件下也可能主要由 $\ce{H+}$ 得电子形成氢气。`,
  '铁锈通常包含多种含铁氧化物或水合物，不能把铁锈中的最终铁价态直接当作初始负极失电子数。',
  String.raw`按铁先氧化为 $\ce{Fe^2+}$ 的吸氧腐蚀模型，正极消耗 $0.10\ \mathrm{mol}$ $\ce{O2}$，对应负极消耗 $\ce{Fe}$ 多少？`,
  String.raw`$0.20\ \mathrm{mol}$`,
  String.raw`$0.10\ \mathrm{mol}$`,
  String.raw`$0.40\ \mathrm{mol}$`,
  String.raw`$\ce{O2}$ 得到 $0.40\ \mathrm{mol}$ 电子，铁每摩尔失 $2\ \mathrm{mol}$ 电子，所以消耗 $0.20\ \mathrm{mol}$ 铁。`
)
guideLeaf(
  'CA13k',
  'C12-4',
  '保护铁要让铁处于哪一极',
  '牺牲阳极法用更易失电子的金属与铁连接，使铁成为原电池正极。外加电流阴极保护法则让铁接直流电源负极。',
  '两种方法共同点是让被保护金属处于还原反应一侧，抑制铁失电子。完整涂层还可以隔绝环境。',
  '镀锌铁和镀锡铁破损后的情况不同。若铁比相连金属更易氧化，破口处腐蚀可能加速。',
  '同一潮湿环境下，铁表面镀层都发生小面积破损。锌比铁活泼，锡比铁不活泼。哪种镀层仍可优先牺牲自己？',
  '锌层',
  '锡层',
  '二者完全相同',
  '锌和铁形成原电池时，锌作负极先氧化。铁和锡连接时，铁反而容易成为负极。'
)
guideLeaf(
  'CA14a',
  'C12-3',
  '电镀的质量变化',
  '用可溶性镀层金属作阳极、待镀工件作阴极，电解质提供相应金属离子。在理想条件下阳极溶解补充阴极消耗的离子。',
  String.raw`阴极反应 $\ce{M^{z+} + ze- -> M}$，阳极为逆过程。均匀镀层的质量还可写为密度乘总覆盖面积乘平均厚度。`,
  '面积要算实际镀到的各个表面，薄层厚度要统一单位。若有副反应，两极质量不一定等量变化。',
  String.raw`某模拟镀层质量为 $0.89\ \mathrm{g}$，密度 $8.9\ \mathrm{g/cm^3}$，实际覆盖面积共 $100\ \mathrm{cm^2}$。均匀层厚约为多少？`,
  String.raw`$10\ \mu\mathrm{m}$`,
  String.raw`$1\ \mu\mathrm{m}$`,
  String.raw`$100\ \mu\mathrm{m}$`,
  String.raw`体积为 $0.10\ \mathrm{cm^3}$，除以 $100\ \mathrm{cm^2}$ 得 $0.0010\ \mathrm{cm}$，$1\ \mathrm{cm}=10^{4}\ \mu\mathrm{m}$，所以厚 $10\ \mu\mathrm{m}$。`
)
guideLeaf(
  'CA14b',
  'C12-1',
  '燃料电池跟踪物料与电子',
  '氢氧燃料电池把不断供给的氢、氧转化为水并输出电能。氢气一侧发生氧化，氧气一侧发生还原。',
  String.raw`质子交换膜模型中，负极为 $\ce{H2 -> 2H+ + 2e-}$，正极为 $\ce{O2 + 4H+ + 4e- -> 2H2O}$，膜让质子通过。`,
  '换成碱性介质时电极式和离子迁移方向会改变，总反应和每摩尔氢气对应的电子数仍相同。',
  String.raw`质子交换膜氢氧燃料电池模拟中，负极理想消耗 $0.60\ \mathrm{mol}$ $\ce{H2}$，正极消耗 $\ce{O2}$ 多少？`,
  String.raw`$0.30\ \mathrm{mol}$`,
  String.raw`$0.60\ \mathrm{mol}$`,
  String.raw`$1.20\ \mathrm{mol}$`,
  String.raw`$0.60\ \mathrm{mol}$ $\ce{H2}$ 给出 $1.20\ \mathrm{mol}$ 电子，$\ce{O2}$ 每摩尔需要 $4\ \mathrm{mol}$ 电子，故消耗 $0.30\ \mathrm{mol}$。`
)
// 选择性必修一 · 化学反应的方向、限度和速率
guideLeaf(
  'CA21a',
  'C10-4',
  '自发方向由什么决定',
  String.raw`在恒温恒压且只做体积功时，反应按当前组成的 $\Delta G=\Delta H-T\Delta S$ 判断。$\Delta G<0$ 可正向自发，$\Delta G=0$ 处于平衡。`,
  String.raw`放热和熵增都利于降低 $\Delta G$。若 $\Delta H>0$、$\Delta S>0$，温度足够高时熵项可能占优。将 $\Delta H$、$\Delta S$ 近似看作常量可估算转折温度。`,
  String.raw`温度用 $\mathrm{K}$，焓和熵的能量单位要一致。自发性不保证反应很快，标准状态的判据也不能直接替代任意组成下的判据。`,
  String.raw`近似取 $\Delta H=+40\ \mathrm{kJ/mol}$、$\Delta S=+100\ \mathrm{J/(mol\cdot K)}$，忽略随温度变化。恒温恒压、只做体积功时，反应在哪个温度范围内可正向自发？`,
  String.raw`$T>400\ \mathrm{K}$`,
  String.raw`$T<400\ \mathrm{K}$`,
  '所有温度均可',
  String.raw`将 $\Delta H$ 写为 $40000\ \mathrm{J/mol}$，要求 $40000-100T<0$，解得 $T>400\ \mathrm{K}$。`
)
guideLeaf(
  'CA21b',
  'C10-4',
  '熵变先看物态和气体数',
  '熵描述能量和微观状态分布的性质。对同种物质，气态的摩尔熵通常比液态大，液态又比固态大。',
  '气体分子有更多可占位置。反应前后气态分子数显著增加时，常可预判熵增，再用题给数据核对。',
  '气体分子数只是经验线索，数目不变时尤其不能直接推出熵变为零。反应过程中还要看各物质具体状态。',
  '下列过程中哪一项通常有显著的体系熵增？',
  String.raw`$\ce{CaCO3(s) -> CaO(s) + CO2(g)}$`,
  String.raw`$\ce{H2O(g) -> H2O(l)}$`,
  String.raw`$\ce{N2(g) + 3H2(g) -> 2NH3(g)}$`,
  String.raw`固体 $\ce{CaCO3}$ 分解放出 $\ce{CO2}$，体系可能的微观状态明显增多。水蒸气凝结和合成氨通常熵减。`
)
guideLeaf(
  'CA21c',
  'C10-2',
  '平衡常数的幂次和省略项',
  String.raw`对 $\ce{aA + bB <=> cC + dD}$，若各物种都以浓度表示，$K_c=\dfrac{[\mathrm{C}]^{c}[\mathrm{D}]^{d}}{[\mathrm{A}]^{a}[\mathrm{B}]^{b}}$，取平衡浓度。纯固体、纯液体通常不列入。`,
  String.raw`反应逆写，平衡常数取倒数。计量数整体乘 $k$，表达式中每个指数都乘 $k$，因此新常数为 $K^{k}$。`,
  String.raw`给定反应式和温度时，改变初始浓度不会改变 $K$。$K$ 大表示平衡倾向产物侧，不能说明快慢。`,
  String.raw`一定温度下反应 $\ce{A <=> 2B}$ 的 $K=4$。按同一约定，反应 $\ce{4B <=> 2A}$ 的 $K$ 是多少？`,
  String.raw`$\dfrac{1}{16}$`,
  String.raw`$\dfrac{1}{4}$`,
  String.raw`$16$`,
  String.raw`先把原式反向得 $\dfrac{1}{4}$，再把计量数加倍，平衡常数变为 $\left(\dfrac{1}{4}\right)^2=\dfrac{1}{16}$。`
)
guideLeaf(
  'CA21d',
  'C10-3',
  '浓度商 Q 和 K 定方向',
  String.raw`把当前各组分浓度代入与 $K$ 相同的表达式得到 $Q$。$Q<K$ 时净正向进行，$Q>K$ 时净逆向进行，$Q=K$ 达到平衡。`,
  String.raw`正向反应会消耗反应物并增加产物，使浓度商倾向增大。比较 $Q$、$K$ 特别适合几种浓度同时改变的题。`,
  String.raw`比较瞬间的 $Q$ 时，须把新体积、新温度以及是否已经发生后续反应区分开，温度改变还会改变 $K$。`,
  String.raw`对 $\ce{A + B <=> C}$，给定 $K_c=5$。按同一单位约定，当前浓度 $\ce{A}$、$\ce{B}$、$\ce{C}$ 分别为 $0.20$、$0.50$、$0.30\ \mathrm{mol/L}$。反应向哪边净进行？`,
  '正向',
  '逆向',
  '已平衡',
  String.raw`$Q=0.30/(0.20\times0.50)=3$，小于 5，产物相对不足，反应净向右。`
)
guideLeaf(
  'CA21e',
  'C10-2',
  '三段式的变化行',
  String.raw`用同一个反应进度 $x$ 写初始量、变化量、平衡量。反应物减少、产物增加，各项变化量的绝对值之比等于计量数之比。`,
  String.raw`先用已知量解出 $x$，再检查各平衡量非负。求 $K_c$ 时将平衡物质的量除以平衡体积，最后代幂次。`,
  String.raw`若反应前后气体总物质的量改变，直接用 $\mathrm{mol}$ 数代浓度通常会少一个体积因子。`,
  String.raw`$2\ \mathrm{L}$ 容器初有 $\ce{A}$ $1.0\ \mathrm{mol}$、$\ce{B}$ $0\ \mathrm{mol}$，发生 $\ce{A(g) <=> 2B(g)}$。平衡 $\ce{B}$ 为 $0.80\ \mathrm{mol}$，按 $\mathrm{mol/L}$ 代入，$K_c$ 数值约多少？`,
  String.raw`$0.533$`,
  String.raw`$1.067$`,
  String.raw`$0.267$`,
  String.raw`$x=0.40\ \mathrm{mol}$，剩 $\ce{A}$ $0.60\ \mathrm{mol}$。平衡 $[\ce{B}]=0.40$、$[\ce{A}]=0.30$，$K_c=0.40^2/0.30\approx0.533$。`
)
guideLeaf(
  'CA21f',
  'C10-2',
  '转化率、产率和选择性',
  String.raw`$\text{某原料转化率}=\dfrac{\text{已消耗的量}}{\text{投入的量}}$。$\text{按同一原料计的目标选择性}=\dfrac{\text{用于目标反应的消耗量}}{\text{总消耗量}}$。`,
  String.raw`无后续分离损失且基准一致时，$\text{目标收率}=\text{转化率}\times\text{选择性}$。平行副反应会使高转化率与高目标产率分离。`,
  '先读题目对选择性的定义，有时按碳原子数或指定产品计。若计量系数不同，不能直接拿产品摩尔数作原料摩尔数。',
  String.raw`原料 $\ce{A}$ 投入 $100\ \mathrm{mol}$，反应后剩 $20\ \mathrm{mol}$，其中有 $60\ \mathrm{mol}$ $\ce{A}$ 用于目标反应。按消耗的 $\ce{A}$ 计选择性是多少？`,
  String.raw`$75\%$`,
  String.raw`$60\%$`,
  String.raw`$80\%$`,
  String.raw`转化的 $\ce{A}$ 为 $80\ \mathrm{mol}$，目标反应耗去 $60\ \mathrm{mol}$，选择性为 $60/80=75\%$。$60\%$ 是以总投入计的目标收率。`
)
guideLeaf(
  'CA21g',
  'C10-3',
  '分压和气体总物质的量',
  String.raw`理想气体混合物中 $p_i=y_i p_{\text{总}}$，$y_i=n_i/n_{\text{总}}$。$K_p$ 表达式使用各组分平衡分压，指数仍取计量数。`,
  String.raw`在同一容器中 $p_i=n_iRT/V$，总压由各分压相加。先用三段式得到每种气体的量，再把惰性气体也加进总量算分数。`,
  String.raw`纯固体等不列入 $K_p$，惰性气体虽不进反应式，却可能影响总压、体积分数或恒压体积。`,
  String.raw`容器中 $\ce{A}$、$\ce{B}$ 和惰性气体分别为 $2$、$1$、$3\ \mathrm{mol}$，总压 $300\ \mathrm{kPa}$，按理想气体计算，$\ce{A}$ 的分压为多少？`,
  String.raw`$100\ \mathrm{kPa}$`,
  String.raw`$200\ \mathrm{kPa}$`,
  String.raw`$150\ \mathrm{kPa}$`,
  String.raw`总量 $6\ \mathrm{mol}$，$\ce{A}$ 占 $2/6$，故分压为 $300\times2/6=100\ \mathrm{kPa}$。不能漏掉惰性气体。`
)
guideLeaf(
  'CA21h',
  'C10-3',
  '恒容加惰气和恒压加惰气',
  '在恒温理想气体模型中，恒容充入惰性气体不改变反应气体分压。恒压充入则使容器膨胀，反应气体分压减小。',
  String.raw`由 $p_i=n_iRT/V$ 判断。恒压稀释相当于扩大体积，平衡一般向气体计量数之和较大的一侧移动。`,
  String.raw`依据总压变化机械判断会出错。反应前后气体计量数之和相等时，恒温等比例稀释不会改变 $Q_p$。`,
  String.raw`$\ce{N2 + 3H2 <=> 2NH3}$ 已达平衡。恒温恒压充入氩气，按理想气体处理，平衡如何移动？`,
  '向反应物一侧移动',
  '向生成氨一侧移动',
  '一定不移动',
  '恒压加惰性气体使体积增大，反应物一侧气体计量数 4 大于生成物的 2，平衡向左。'
)
guideLeaf(
  'CA21i',
  'C10-4',
  '从平衡常数识别热效应',
  '在温度区间内，升高温度使某反应平衡常数增大，表明该方向为吸热方向。放热方向的平衡常数随温度升高通常减小。',
  String.raw`升温有利于吸热的反应方向。比较不同温度下 $K$ 的数值可以少受初始组成和反应时间的干扰。`,
  '同一时刻的产物含量较大，可能只是速率较快。必须确认给的是平衡数据，且方程式方向与倍率相同。',
  String.raw`同一反应式在 $400\ \mathrm{K}$ 时 $K=8.0$，在 $500\ \mathrm{K}$ 时 $K=2.0$。该区间内正反应热效应如何？`,
  '放热',
  '吸热',
  '无法由平衡常数随温度变化判断',
  String.raw`温度升高后 $K$ 减小，升温有利于逆反应，说明逆反应吸热、正反应放热。`
)
guideLeaf(
  'CA22a',
  'C10-1',
  '从数据求速率方程的级数',
  String.raw`若实验给出 $v=kc^{m}(\ce{A})c^{n}(\ce{B})$，可选温度等条件相同且只改变一个起始浓度的两组，按速率比求指数。`,
  String.raw`固定 $\ce{B}$，若 $\ce{A}$ 浓度变为 $k$ 倍，初速率之比为 $k^{m}$。先分别确定各指数，再用一组数据反求速率常数。`,
  String.raw`总反应方程式的计量数一般不能直接当作速率方程的指数。比较不同温度的数据时 $k$ 也可能改变。`,
  String.raw`某温度下 $v=kc^{m}(\ce{A})c(\ce{B})$，固定 $\ce{B}$ 浓度，把 $\ce{A}$ 的浓度增至 3 倍，初速率增至 9 倍。$m$ 等于多少？`,
  String.raw`$2$`,
  String.raw`$3$`,
  String.raw`$\dfrac{1}{2}$`,
  String.raw`$3^{m}=9$，所以 $m=2$。这里只用同温且其他量不变的两组实验。`
)
guideLeaf(
  'CA22b',
  'C10-1',
  '哪些碰撞能推动反应',
  '反应粒子碰撞时要具有足够能量和合适取向，才可能发生有效碰撞。提高温度通常会明显增加达到能量要求的粒子比例。',
  '增大浓度通常提高单位时间单位体积的碰撞次数。增大气体压强是否有效，要看反应组分的浓度是否改变。',
  '同种纯固体增加用量未必提高速率，影响固体表面反应的关键常是有效接触面积和表面状态。',
  '等质量同成分碳酸钙与相同过量盐酸在同温下反应。粉末比大块起始放气快，最直接原因是什么？',
  '有效接触面积更大',
  '粉末的摩尔质量变小',
  '同样质量粉末含有更多碳原子',
  '粉末暴露更多表面，单位时间有更多位置可供反应。粉碎没有改变摩尔质量和碳的总量。'
)
guideLeaf(
  'CA22c',
  'C09-1',
  '多步反应的能垒',
  '反应历程中的每个峰顶对应一个过渡态，两个峰之间的谷底可能对应中间体。每一步正向活化能应从该步起点算。',
  '同一能量基准下列出各谷、峰的值，用本步峰值减前一个谷值。相近条件下较高的局部能垒常提示可能较慢的步骤。',
  '不能只比较峰顶的绝对高度。判断真实决速步骤还可能需要速率常数、浓度或先行平衡信息。',
  String.raw`某两步能量历程依次为 $0$、$80$、$-40$、$60$、$-20\ \mathrm{kJ/mol}$。第二步正向活化能为多少？`,
  String.raw`$100\ \mathrm{kJ/mol}$`,
  String.raw`$60\ \mathrm{kJ/mol}$`,
  String.raw`$80\ \mathrm{kJ/mol}$`,
  String.raw`第二步从 $-40$ 的中间体到 $60$ 的峰顶，能垒为 $60-(-40)=100\ \mathrm{kJ/mol}$。`
)
guideLeaf(
  'CA22d',
  'C25-1',
  '用气体体积测速率的误差',
  '气体体积法要比较同温同压下、同一种气体的净增量。排出装置的气体体积与实际产生量可能因漏气、溶解和温度变化而不同。',
  '反应放热使装置内原有气体也会膨胀，造成额外读数。可设计相同装置做空白，或在相同温度下进行测量和校正。',
  '开始计时和装置封闭不同步会丢失最初的气体。读数先校正量气装置内外压差。',
  String.raw`恒温条件下产气反应开始 $5\ \mathrm{s}$ 后才密闭装置并收集，但计算时仍用从反应开始到读数的时间。气体此前已逸出，平均产气速率结果如何？`,
  '偏小',
  '偏大',
  '一定不变',
  String.raw`分母仍为完整反应时间，而分子漏掉最初 $5\ \mathrm{s}$ 已产生的气体，故比实际值小。`
)
guideLeaf(
  'CA23a',
  'C26-2',
  '平衡曲线与定时曲线为何相交',
  '同一装置不同温度下，固定反应时间测出的产率可能先随温度升高而增大，后因放热反应平衡限度降低而减小。',
  '低温段可能尚未达平衡，升温使反应更快。高温段若已接近平衡，继续升温反而让平衡产率下降。',
  '峰值温度与停留时间、催化剂和副反应有关。没有平衡判据时，不能把曲线上每一点直接用于计算平衡常数。',
  String.raw`某放热反应在 $1\ \mathrm{min}$ 时，$350\ \mathrm{K}$ 产率低于 $400\ \mathrm{K}$。已知两组均未达到平衡，这能否证明升温使平衡正移？`,
  '不能，定时产率还受速率影响',
  '能，产率越高平衡常数一定越大',
  '能，放热反应升温总正移',
  '升温可使接近平衡的过程更快。只有在可比的平衡状态下才能从产率变化讨论平衡移动。'
)
guideLeaf(
  'CA23b',
  'C26-2',
  '催化剂与竞争反应的选择性',
  '催化剂可改变反应途径，降低相应路径的活化能。若体系有竞争反应，催化剂对各条路径作用不同，可能改变产物比例。',
  '同一温度下，同一反应的平衡常数由热力学性质决定。有限时间内目标产物与副产物的生成速率可受路径影响。',
  '仅有总转化率还不能评价催化剂。需要比较相同条件下的选择性、稳定性、能耗和成本。',
  String.raw`同温同压下催化剂甲、乙分别使原料转化 $90\%$、$80\%$，按原料计目标选择性分别为 $60\%$、$80\%$。忽略分离损失，哪组目标收率更高？`,
  String.raw`乙，$64\%$`,
  String.raw`甲，$90\%$`,
  String.raw`甲，$54\%$`,
  String.raw`甲为 $0.9\times0.6=54\%$，乙为 $0.8\times0.8=64\%$。乙总转化率较低，目标收率却较高。`
)
guideLeaf(
  'CA24a',
  'C10-3',
  '颜色加深一定说明平衡正移吗',
  '有色平衡体系的颜色受有色粒子浓度和光程影响。压缩或稀释的瞬间颜色变化，要与随后反应导致的变化分开。',
  String.raw`$\ce{2NO2(g) <=> N2O4(g)}$ 中，$\ce{NO2}$ 呈红棕色，$\ce{N2O4}$ 近乎无色。恒温压缩的瞬间 $\ce{NO2}$ 浓度增大，随后平衡才向气体较少的一侧调整。`,
  '题目若比较颜色，要核对观察光程是否相同。某物质的物质的量减少时，浓度仍可能高于压缩前。',
  String.raw`在模拟中恒温压缩已平衡的 $\ce{2NO2 <=> N2O4}$ 体系，固定光程。相对刚压缩完尚未来得及反应的瞬间，此后颜色怎样变化？`,
  '逐渐变浅',
  '逐渐加深',
  '完全不变',
  String.raw`压缩后平衡向右调整，消耗 $\ce{NO2}$，体积已不再改变，所以相对刚压缩完的颜色变浅。`
)
guideLeaf(
  'CA24b',
  'C10-2',
  '加入反应物后转化率如何变',
  '平衡移动的方向回答净反应往哪走，转化率还要除以相应反应物的投入量。二者可能给出不同趋势。',
  String.raw`恒温恒容的 $\ce{A + B <=> C}$ 体系中，在同量 $\ce{B}$ 的基础上增投 $\ce{A}$，常可提高 $\ce{B}$ 的平衡转化率，$\ce{A}$ 自己的转化率却可能下降。`,
  '比较不同方案时每一组都要重算分母。平衡时产物增多不表示每种原料转化率都升高。',
  String.raw`两次 $\ce{A + B <=> C}$ 实验均无初始 $\ce{C}$。甲投 $\ce{A}$ $1\ \mathrm{mol}$，平衡 $\ce{C}$ $0.60\ \mathrm{mol}$。乙投 $\ce{A}$ $2\ \mathrm{mol}$，平衡 $\ce{C}$ $0.80\ \mathrm{mol}$。$\ce{A}$ 的平衡转化率由多少变为多少？`,
  String.raw`$60\%$ 变为 $40\%$`,
  String.raw`$60\%$ 变为 $80\%$`,
  String.raw`$30\%$ 变为 $40\%$`,
  String.raw`生成 $\ce{C}$ 与消耗 $\ce{A}$ 的量相同。甲为 $0.60/1$，乙为 $0.80/2$，尽管乙产物更多，$\ce{A}$ 的转化率仍降低。`
)
// 选择性必修一 · 水溶液中的离子反应与平衡
guideLeaf(
  'CA31a',
  'C11-3',
  '电荷守恒不能漏系数',
  '均匀电解质溶液中阳离子所带正电荷总量与阴离子所带负电荷总量相等。每种离子浓度要乘所带电荷数的绝对值。',
  String.raw`先列出溶液中所有显著和微量的离子，包括 $\ce{H+}$、$\ce{OH-}$。中性分子不写入电荷式，二价和三价离子相应乘 2、3。`,
  '电荷守恒式在平衡前后都适用。对同一溶液可以直接用浓度，不能把不同体积的溶液浓度直接相加。',
  String.raw`只考虑 $\ce{Na2CO3}$ 水溶液常见离子，电荷守恒式中若 $c(\ce{Na+})+c(\ce{H+})$ 在左边，右边 $c(\ce{CO3^2-})$ 的系数是多少？`,
  String.raw`$2$`,
  String.raw`$1$`,
  String.raw`$\dfrac{1}{2}$`,
  String.raw`每个 $\ce{CO3^2-}$ 携带两单位负电荷。右边应为 $c(\ce{OH-})+c(\ce{HCO3-})+2c(\ce{CO3^2-})$。`
)
guideLeaf(
  'CA31b',
  'C11-3',
  '物料守恒按元素清点',
  '同一溶液中，某元素可能分布在离子和分子等多种粒子中。把每种粒子中该元素的原子个数乘浓度后求和，得到该元素总浓度。',
  String.raw`例如密闭醋酸钠溶液中，乙酸基团主要以 $\ce{CH3COO-}$ 和 $\ce{CH3COOH}$ 存在。二者浓度之和等于由醋酸钠引入的总浓度。`,
  '若另有同元素来源、沉淀、挥发或跨膜迁移，原本的简单相等关系要按实际收支调整。',
  String.raw`$0.10\ \mathrm{mol/L}$ 的 $\ce{CH3COONa}$ 溶液中忽略其他含碳物种，若 $c(\ce{CH3COOH})=x$，则 $c(\ce{CH3COO-})$ 为多少？各浓度以 $\mathrm{mol/L}$ 计。`,
  String.raw`$0.10-x$`,
  String.raw`$0.10+x$`,
  String.raw`$0.10-2x$`,
  String.raw`每个乙酸分子或乙酸根都含一组乙酸基团，二者总量为 $0.10\ \mathrm{mol/L}$，减掉分子部分即得阴离子浓度。`
)
guideLeaf(
  'CA31c',
  'C11-3',
  '质子守恒可由两式相减',
  String.raw`只含一元弱酸盐 $\ce{NaA}$ 的溶液，忽略其他反应，$c(\ce{OH-})=c(\ce{HA})+c(\ce{H+})$。`,
  String.raw`电荷守恒给 $c(\ce{Na+})+c(\ce{H+})=c(\ce{A-})+c(\ce{OH-})$，物料守恒给 $c(\ce{Na+})=c(\ce{A-})+c(\ce{HA})$。代入消去共同项即可。`,
  String.raw`不能把 $c(\ce{OH-})$ 直接等同于 $c(\ce{HA})$，精确表达式还包含水产生的 $\ce{H+}$。换成多元酸或混合溶液要重新列式。`,
  String.raw`某 $\ce{NaA}$ 溶液中 $\ce{A-}$ 只水解为 $\ce{HA}$。若 $c(\ce{OH-})=b$、$c(\ce{H+})=a$，$c(\ce{HA})$ 等于多少？`,
  String.raw`$b-a$`,
  String.raw`$b+a$`,
  String.raw`$a-b$`,
  String.raw`由电荷与物料守恒相减得到 $c(\ce{HA})+c(\ce{H+})=c(\ce{OH-})$，所以分子浓度为 $b-a$。`
)
guideLeaf(
  'CA32a',
  'C11-1',
  '弱酸电离常数与近似',
  String.raw`一元弱酸 $\ce{HA <=> H+ + A-}$，稀溶液中 $K_{\mathrm{a}}=c(\ce{H+})c(\ce{A-})/c(\ce{HA})$。若水的电离可忽略且电离程度很小，$c(\ce{H+})\approx\sqrt{K_{\mathrm{a}}c_0}$。`,
  String.raw`设初浓度为 $c_0$，电离浓度 $x$，则 $K_{\mathrm{a}}\approx x^2/(c_0-x)$。若 $x$ 远小于 $c_0$，可把分母近似为 $c_0$，最后检验比例是否足够小。`,
  String.raw`$K_{\mathrm{a}}$ 由温度等决定，不能用酸的浓度直接代替。极稀溶液还要重新计入水的电离。`,
  String.raw`一元弱酸初浓度 $0.10\ \mathrm{mol/L}$，$K_{\mathrm{a}}=1.0\times10^{-5}$。忽略水的电离，用小电离近似估算 $\mathrm{pH}$ 为多少？`,
  String.raw`$3.0$`,
  String.raw`$5.0$`,
  String.raw`$1.0$`,
  String.raw`$c(\ce{H+})\approx\sqrt{0.10\times10^{-5}}=10^{-3}\ \mathrm{mol/L}$，电离约 $1\%$，$\mathrm{pH}\approx3.0$。`
)
guideLeaf(
  'CA32b',
  'C11-1',
  '稀释时别把电离程度当浓度',
  String.raw`恒温下向单一弱酸溶液加水，电离程度增大，电离产生的离子总量通常增加，但 $\ce{H+}$ 浓度下降，$\mathrm{pH}$ 向中性靠近。`,
  String.raw`稀释瞬间分子、离子浓度同倍减小，$Q$ 变小，平衡正移。新增电离通常只能部分抵消稀释造成的浓度下降。`,
  String.raw`加水不会改变同温下的 $K_{\mathrm{a}}$。离子总数增加和单位体积离子数增加不是同一件事。`,
  String.raw`一元弱酸在小电离近似始终成立时，浓度由 $0.10\ \mathrm{mol/L}$ 稀释到 $0.0010\ \mathrm{mol/L}$。$c(\ce{H+})$ 约降为原来的多少？`,
  String.raw`$\dfrac{1}{10}$`,
  String.raw`$\dfrac{1}{100}$`,
  String.raw`$\dfrac{1}{2}$`,
  String.raw`由 $c(\ce{H+})\approx\sqrt{K_{\mathrm{a}}c_0}$，$c_0$ 变为 $\dfrac{1}{100}$，$\ce{H+}$ 浓度约变为 $\dfrac{1}{10}$，电离程度约增为 10 倍。`
)
guideLeaf(
  'CA32c',
  'C11-1',
  '同离子效应和分布比例',
  String.raw`对一元弱酸 $\ce{HA}$，有 $\dfrac{c(\ce{A-})}{c(\ce{HA})}=\dfrac{K_{\mathrm{a}}}{c(\ce{H+})}$。若两种形态浓度相等，$\mathrm{pH}=\mathrm{p}K_{\mathrm{a}}$。`,
  String.raw`加入可溶性同离子盐会抑制弱酸的电离。弱酸和共轭碱都存在时，可以借助它们的比例判断主要形态和 $\mathrm{pH}$。`,
  '浓度相等时指平衡浓度。若强酸或强碱已消耗掉其中一种形态，不能直接用原来的投料比代替平衡比。',
  String.raw`给定 $\mathrm{p}K_{\mathrm{a}}=5$，溶液 $\mathrm{pH}=6$，按稀溶液处理，$\ce{A-}$ 与 $\ce{HA}$ 的平衡浓度比是多少？`,
  String.raw`$10:1$`,
  String.raw`$1:10$`,
  String.raw`$1:1$`,
  String.raw`$K_{\mathrm{a}}=10^{-5}$，$c(\ce{H+})=10^{-6}\ \mathrm{mol/L}$，二者之比为 10，说明此时 $\ce{A-}$ 占主导。`
)
guideLeaf(
  'CA32d',
  'C11-2',
  '水的离子积和中性点',
  String.raw`稀水溶液中水的离子积 $K_{\mathrm{w}}$ 等于 $c(\ce{H+})c(\ce{OH-})$。中性条件是两种浓度相等，即各为 $\sqrt{K_{\mathrm{w}}}$。`,
  String.raw`水的电离是吸热过程，常见范围内温度升高使 $K_{\mathrm{w}}$ 增大，中性水中的两种离子浓度同时上升，中性 $\mathrm{pH}$ 随之下降。`,
  String.raw`$\mathrm{pH}=7$ 只在 $K_{\mathrm{w}}=10^{-14}$ 的常用条件下对应中性。先阅读题目给的温度与离子积。`,
  String.raw`某温度下 $K_{\mathrm{w}}=1.0\times10^{-12}$，稀溶液 $\mathrm{pH}=6.5$。此溶液呈什么性？`,
  '碱性',
  '酸性',
  '中性',
  String.raw`中性 $\mathrm{pH}=6.0$，样品 $\mathrm{pH}=6.5$，$\ce{H+}$ 浓度比中性时小，$\ce{OH-}$ 浓度更大，故显碱性。`
)
guideLeaf(
  'CA32e',
  'C11-2',
  String.raw`水电离出的 $\ce{H+}$ 要找来源`,
  String.raw`只含强酸或强碱的稀溶液中，水电离给出的 $\ce{H+}$ 和 $\ce{OH-}$ 可按水电离的贡献成对计算。强酸中常由 $\ce{OH-}$ 浓度反推水的贡献。`,
  String.raw`强酸提供大量 $\ce{H+}$，抑制水电离，溶液中几乎所有 $\ce{OH-}$ 由水提供。强碱中则用 $\ce{H+}$ 的浓度判断水电离的贡献。`,
  '若溶液含能水解的盐，水电离产生的一种离子可能被进一步消耗，需根据反应重新分析。',
  String.raw`$25\ ^\circ\mathrm{C}$、$K_{\mathrm{w}}=10^{-14}$，某盐酸 $\mathrm{pH}=2$。按中学模型，水电离贡献的 $\ce{H+}$ 浓度为多少？`,
  String.raw`$10^{-12}\ \mathrm{mol/L}$`,
  String.raw`$10^{-2}\ \mathrm{mol/L}$`,
  String.raw`$10^{-7}\ \mathrm{mol/L}$`,
  String.raw`由 $K_{\mathrm{w}}$ 得 $c(\ce{OH-})=10^{-12}\ \mathrm{mol/L}$，这些 $\ce{OH-}$ 来自水，因此对应水电离贡献的 $\ce{H+}$ 也为 $10^{-12}\ \mathrm{mol/L}$。`
)
guideLeaf(
  'CA32f',
  'C11-4',
  '强酸强碱混合先算剩余',
  String.raw`先分别求 $\ce{H+}$ 和 $\ce{OH-}$ 的物质的量，扣去相互中和的部分，再用剩余物质的量除以混合后的总体积求浓度。`,
  String.raw`若 $\ce{OH-}$ 过量，先求 $\mathrm{pOH}$，再由 $\mathrm{pH}+\mathrm{pOH}=\mathrm{p}K_{\mathrm{w}}$ 换算。若近乎恰好中和，水电离可能不可忽略。`,
  String.raw`$\mathrm{pH}$ 是对数，不能直接按体积加权取平均值。多元酸碱还要检查每个化学式对应多少个反应当量。`,
  String.raw`$25\ ^\circ\mathrm{C}$ 下 $10\ \mathrm{mL}$ $0.30\ \mathrm{mol/L}$ 盐酸与 $20\ \mathrm{mL}$ $0.30\ \mathrm{mol/L}$ $\ce{NaOH}$ 混合，体积可加，$K_{\mathrm{w}}=10^{-14}$。$\mathrm{pH}$ 为多少？`,
  String.raw`$13$`,
  String.raw`$1$`,
  String.raw`$7$`,
  String.raw`酸提供 $3\ \mathrm{mmol}$ $\ce{H+}$，碱提供 $6\ \mathrm{mmol}$ $\ce{OH-}$，剩余 $3\ \mathrm{mmol}$ $\ce{OH-}$ 分布在 $30\ \mathrm{mL}$ 溶液中，浓度 $0.10\ \mathrm{mol/L}$，$\mathrm{pH}=13$。`
)
guideLeaf(
  'CA32g',
  'C11-4',
  'pH 试纸与 pH 计的选择',
  String.raw`常规 $\mathrm{pH}$ 试纸用于粗略判断，通常取少量待测液点在干燥试纸上并按要求比色。需要连续测量或较高精度时可选经校准的 $\mathrm{pH}$ 计。`,
  '试纸预先润湿会稀释试样，可能使读数向中性靠近。精密测量还要注意温度、标准缓冲液和电极状态。',
  String.raw`深色或有强漂白性的溶液会干扰目视比色。普通广泛 $\mathrm{pH}$ 试纸不能支持任意小数位的报告。`,
  String.raw`要记录滴定过程中 $\mathrm{pH}$ 从 $5.40$ 变化到 $5.65$ 的细节，哪种方法最合适？`,
  String.raw`使用校准且精度合适的 $\mathrm{pH}$ 计`,
  String.raw`用普通广泛 $\mathrm{pH}$ 试纸读到两位小数`,
  '只用石蕊判断红蓝',
  String.raw`分辨 $0.25$ 个 $\mathrm{pH}$ 单位需要足够精度的仪器和校准，粗略比色难以支持这样的有效数字。`
)
guideLeaf(
  'CA33a',
  'C11-2',
  '盐类水解从共轭酸碱入手',
  String.raw`弱酸根可与水反应生成弱酸和 $\ce{OH-}$，弱碱的共轭酸可与水反应生成弱碱和 $\ce{H+}$。强酸强碱盐通常忽略水解。`,
  String.raw`对 $\ce{A- + H2O <=> HA + OH-}$，$K_{\mathrm{h}}=K_{\mathrm{w}}/K_{\mathrm{a}}$。弱酸越弱，其共轭碱结合质子的倾向通常越强。`,
  '弱酸弱碱盐要比较双方能力。酸式盐还可能继续电离，不能只看化学式中有没有氢。',
  String.raw`$25\ ^\circ\mathrm{C}$、$K_{\mathrm{w}}=10^{-14}$，$\ce{HA}$ 的 $K_{\mathrm{a}}=10^{-5}$。$\ce{A-}$ 的水解常数为多少？`,
  String.raw`$10^{-9}$`,
  String.raw`$10^{-19}$`,
  String.raw`$10^{9}$`,
  String.raw`将酸电离式和共轭碱水解式相乘，消去 $\ce{HA}$ 和 $\ce{A-}$，得到 $K_{\mathrm{a}}K_{\mathrm{h}}=K_{\mathrm{w}}$，所以 $K_{\mathrm{h}}=10^{-9}$。`
)
guideLeaf(
  'CA33b',
  'C11-2',
  '酸式盐到底显什么性',
  String.raw`两性粒子 $\ce{HA-}$ 既可以电离成 $\ce{H+}$ 与 $\ce{A^2-}$，也可以水解成 $\ce{H2A}$ 与 $\ce{OH-}$。比较 $K_{\mathrm{a2}}$ 与 $K_{\mathrm{w}}/K_{\mathrm{a1}}$ 可判断通常浓度下的主导方向。`,
  String.raw`若 $K_{\mathrm{a2}}$ 小于水解常数，粒子更倾向从水获取质子，溶液偏碱。若第二步电离占优，则偏酸。`,
  '不能把酸式盐名称中的酸理解成一定显酸性。对强酸的某些酸式盐要先看是否近乎完全电离。',
  String.raw`$25\ ^\circ\mathrm{C}$ 下某二元弱酸 $K_{\mathrm{a1}}=10^{-5}$，$K_{\mathrm{a2}}=10^{-11}$，$K_{\mathrm{w}}=10^{-14}$。其 $\ce{NaHA}$ 溶液在通常浓度下如何？`,
  '显碱性',
  '显酸性',
  '恰好中性',
  String.raw`$\ce{HA-}$ 的水解常数为 $10^{-9}$，大于电离常数 $10^{-11}$，水解占优，$\ce{OH-}$ 浓度较高。`
)
guideLeaf(
  'CA33c',
  'C11-3',
  '离子浓度排序先列再减',
  '强碱弱酸盐单独溶于水时，阳离子往往几乎全部游离，弱酸根有少量转为弱酸分子。结合电荷守恒可判断相邻离子的大小。',
  String.raw`以 $\ce{CH3COONa}$ 为例，$c(\ce{Na+})-c(\ce{CH3COO-})=c(\ce{OH-})-c(\ce{H+})$。水解后显碱性，右边为正。`,
  '浓度最接近的两个离子不要仅凭都来自同一种盐就写相等。混合溶液应重新列物料式。',
  '只有醋酸钠的稀溶液中，水解明显但程度很小。下列关系哪个成立？',
  String.raw`$c(\ce{Na+})>c(\ce{CH3COO-})$`,
  String.raw`$c(\ce{Na+})=c(\ce{CH3COO-})$`,
  String.raw`$c(\ce{Na+})<c(\ce{CH3COO-})$`,
  String.raw`一部分乙酸根水解为醋酸，钠离子仍留在溶液中，因此 $c(\ce{Na+})$ 比 $c(\ce{CH3COO-})$ 略大。`
)
guideLeaf(
  'CA33d',
  'C11-2',
  '水解程度和 pH 的不同趋势',
  String.raw`恒温稀释一般会提高单一弱酸根的水解程度，但若盐溶液原本显碱性，通常其 $\ce{OH-}$ 浓度下降，$\mathrm{pH}$ 靠近中性。`,
  String.raw`水解程度是水解的比例，$c(\ce{OH-})$ 是单位体积中的量。加水使水解平衡向产物调整，却不一定能抵消总体积增加。`,
  String.raw`若改变温度，$K_{\mathrm{w}}$ 和水解常数都可能改变，不能直接套用恒温稀释的结论。`,
  String.raw`$25\ ^\circ\mathrm{C}$ 下将适中浓度的 $\ce{Na2CO3}$ 溶液加水稀释，忽略空气中 $\ce{CO2}$ 的影响。主要趋势是什么？`,
  String.raw`水解程度增大，$\mathrm{pH}$ 降低`,
  String.raw`水解程度减小，$\mathrm{pH}$ 降低`,
  String.raw`水解程度增大，$\mathrm{pH}$ 升高`,
  String.raw`稀释促进水解，但总体碱性减弱。继续稀释时 $\mathrm{pH}$ 从高于 7 的一侧接近 7。`
)
guideLeaf(
  'CA34a',
  'C11-5',
  '溶度积与离子积',
  String.raw`难溶盐饱和溶液中，若一个化学式单元溶解出 $a$ 个 $\ce{M}$ 离子和 $b$ 个 $\ce{X}$ 离子，则 $K_{\mathrm{sp}}=c(\ce{M})^{a}c(\ce{X})^{b}$。用当前浓度得离子积 $Q$。`,
  String.raw`$Q>K_{\mathrm{sp}}$ 时有形成沉淀的趋势，$Q<K_{\mathrm{sp}}$ 时若有相应固体则可继续溶解。共存的其他离子会通过反应改变自由离子浓度。`,
  String.raw`溶度积只把溶液中自由离子的浓度列进去。不同计量类型的盐不能只用 $K_{\mathrm{sp}}$ 数值直接比较摩尔溶解度。`,
  String.raw`某温度 $\ce{CaF2}$ 的 $K_{\mathrm{sp}}=4.0\times10^{-12}$，忽略其他反应。纯水中摩尔溶解度为 $s$，$s$ 约为多少？`,
  String.raw`$1.0\times10^{-4}\ \mathrm{mol/L}$`,
  String.raw`$2.0\times10^{-6}\ \mathrm{mol/L}$`,
  String.raw`$4.0\times10^{-12}\ \mathrm{mol/L}$`,
  String.raw`$c(\ce{Ca^2+})=s$，$c(\ce{F-})=2s$，$K_{\mathrm{sp}}=s(2s)^2=4s^3$，故 $s=10^{-4}\ \mathrm{mol/L}$。`
)
guideLeaf(
  'CA34b',
  'C11-5',
  '混合后是否会沉淀',
  String.raw`先按混合体积换算反应发生前的假想瞬间浓度，再将它们代入离子积与 $K_{\mathrm{sp}}$ 比较。`,
  '若两溶液各只提供一种目标离子，等体积且体积近似可加时，每种离子的浓度都先减半。若有酸碱反应、配位等还需另行处理。',
  String.raw`不能直接用瓶上标注的两种原液浓度相乘。$Q$ 超过 $K_{\mathrm{sp}}$ 说明有析出倾向，析出后达到平衡时两者相等。`,
  String.raw`等体积混合 $2\times10^{-5}\ \mathrm{mol/L}$ 的 $\ce{AgNO3}$ 与 $\ce{NaCl}$ 溶液，两者原浓度相同。$K_{\mathrm{sp}}(\ce{AgCl})=1.8\times10^{-10}$，忽略其他反应。会析出 $\ce{AgCl}$ 吗？`,
  String.raw`不会，$Q=1.0\times10^{-10}$`,
  String.raw`会，$Q=4.0\times10^{-10}$`,
  String.raw`恰好饱和，$Q=1.8\times10^{-10}$`,
  String.raw`混合后两种离子各为 $1.0\times10^{-5}\ \mathrm{mol/L}$，乘积小于题给溶度积，不会形成沉淀。`
)
guideLeaf(
  'CA34c',
  'C11-5',
  '分步沉淀先比较临界浓度',
  String.raw`缓慢加入同一种沉淀剂，先对每种目标离子写“刚开始沉淀时 $Q=K_{\mathrm{sp}}$”，再比较所需的沉淀剂自由浓度。`,
  String.raw`对 $1:1$ 的盐，临界阴离子浓度为 $K_{\mathrm{sp}}/c(\text{金属离子})$。对于氢氧化物等其他计量类型，还需开相应次方。`,
  String.raw`起始浓度不同，$K_{\mathrm{sp}}$ 较小的盐未必首先沉淀。还要看滴加时的体积变化和其他反应。`,
  String.raw`两种一价阳离子 $\ce{A+}$、$\ce{B+}$ 分别为 $0.0010$、$0.10\ \mathrm{mol/L}$。$K_{\mathrm{sp}}(\ce{AX})=10^{-10}$，$K_{\mathrm{sp}}(\ce{BX})=10^{-9}$。忽略稀释，缓慢加 $\ce{X-}$ 哪个先沉淀？`,
  String.raw`$\ce{BX}$`,
  String.raw`$\ce{AX}$`,
  '同时沉淀',
  String.raw`$\ce{AX}$ 需要 $c(\ce{X-})$ 达到 $10^{-7}\ \mathrm{mol/L}$，$\ce{BX}$ 仅需 $10^{-8}\ \mathrm{mol/L}$。$\ce{BX}$ 的溶度积虽大，却先达到临界点。`
)
guideLeaf(
  'CA34d',
  'C11-5',
  '沉淀转化与平衡常数',
  String.raw`对同型难溶物 $\ce{AX(s)}$ 和 $\ce{AY(s)}$，反应 $\ce{AX(s) + Y- <=> AY(s) + X-}$ 的 $K=K_{\mathrm{sp}}(\ce{AX})/K_{\mathrm{sp}}(\ce{AY})$，$\ce{A}$ 为一价阳离子。`,
  String.raw`把 $\ce{AX}$ 的溶解与 $\ce{AY}$ 溶解的逆反应相加，$\ce{A+}$ 消去，平衡常数相除。还可通过增加 $\ce{Y-}$ 或移去 $\ce{X-}$ 推动转化。`,
  '方向需结合当前浓度商判断。两种盐的计量数不同时，必须先按消去共同离子所需的倍数处理溶度积。',
  String.raw`$K_{\mathrm{sp}}(\ce{AX})=10^{-8}$，$K_{\mathrm{sp}}(\ce{AY})=10^{-12}$，均为 $1:1$ 盐。$\ce{AX(s) + Y- <=> AY(s) + X-}$ 的 $K$ 为多少？`,
  String.raw`$10^{4}$`,
  String.raw`$10^{-4}$`,
  String.raw`$10^{-20}$`,
  String.raw`$\ce{AX}$ 溶解的常数为 $10^{-8}$，$\ce{AY}$ 生成的常数为 $10^{12}$，两步相乘得 $10^{4}$。`
)
guideLeaf(
  'CA35a',
  'C11-5',
  '调 pH 除杂要同时满足两端',
  '选择性沉淀时，下限常要求杂质离子浓度降到规定值，上限要求目标离子还没有开始沉淀。两项条件要有共同区间。',
  String.raw`先用杂质的剩余浓度求“足够除去”所需 $c(\ce{OH-})$，再用目标离子的初始浓度求其起沉点。按温度换算 $\mathrm{pH}$。`,
  '注意端点是否允许取等号。若沉淀有两性或配位行为，过碱还可能使沉淀重新溶解。',
  String.raw`$25\ ^\circ\mathrm{C}$、$K_{\mathrm{w}}=10^{-14}$。$\ce{M(OH)2}$ 的 $K_{\mathrm{sp}}=10^{-18}$，要使残余 $c(\ce{M^2+})\le10^{-6}\ \mathrm{mol/L}$，忽略其他反应，最低 $\mathrm{pH}$ 为多少？`,
  String.raw`$8$`,
  String.raw`$6$`,
  String.raw`$10$`,
  String.raw`临界 $c(\ce{OH-})=\sqrt{10^{-18}/10^{-6}}=10^{-6}\ \mathrm{mol/L}$，$\mathrm{pOH}=6$，$\mathrm{pH}=8$。再升 $\mathrm{pH}$ 可在本模型中进一步降低残余量。`
)
guideLeaf(
  'CA35b',
  'C11-4',
  '弱酸滴定的三个特殊位置',
  String.raw`强碱滴定一元弱酸，半中和点可近似用 $\mathrm{pH}=\mathrm{p}K_{\mathrm{a}}$，恰好中和点主要是弱酸盐而呈碱性，过量后主要由剩余强碱控制。`,
  String.raw`半中和时剩余 $\ce{HA}$ 与生成的 $\ce{A-}$ 物质的量近似相等，代入 $K_{\mathrm{a}}$ 得 $c(\ce{H+})\approx K_{\mathrm{a}}$。恰好中和时 $\ce{A-}$ 水解生成 $\ce{OH-}$。`,
  String.raw`指示剂看变色范围能否落在滴定突跃内，不能只看 $\mathrm{pH}=7$。等体积也不一定等物质的量。`,
  String.raw`用同浓度 $\ce{NaOH}$ 滴定 $20.00\ \mathrm{mL}$ 一元弱酸 $\ce{HA}$，$\mathrm{p}K_{\mathrm{a}}=4.8$。忽略体积非加和与次要电离修正，加 $10.00\ \mathrm{mL}$ 时 $\mathrm{pH}$ 约多少？`,
  String.raw`$4.8$`,
  String.raw`$7.0$`,
  String.raw`$9.2$`,
  String.raw`恰好中和需要 $20.00\ \mathrm{mL}$，$10.00\ \mathrm{mL}$ 为半中和，$\ce{A-}$ 和 $\ce{HA}$ 浓度近似相等，$\mathrm{pH}\approx4.8$。`
)
guideLeaf(
  'CA35c',
  'C25-2',
  '氧化还原滴定由电子换算',
  '写出待测物和标准液对应的变价数，先按电子守恒求滴定那一份的量，再按分取体积换算回原样。',
  String.raw`若总体积为 $V_{\text{总}}$，取样 $V_{\text{取}}$，且已充分混匀，样品总量等于该份测得量乘 $\dfrac{V_{\text{总}}}{V_{\text{取}}}$。多步转化中间物的计量比要逐级传递。`,
  '定容稀释不改变总量，分取只取出一部分。平行滴定的多个体积通常取合格结果的平均，不能直接相加。',
  String.raw`$250.0\ \mathrm{mL}$ $\ce{Fe^2+}$ 试液中取 $25.00\ \mathrm{mL}$，耗去 $0.0200\ \mathrm{mol/L}$ 酸性 $\ce{KMnO4}$ $20.00\ \mathrm{mL}$，每个 $\ce{Mn}$ 得 5 个电子。原试液共含 $\ce{Fe^2+}$ 多少？`,
  String.raw`$0.0200\ \mathrm{mol}$`,
  String.raw`$0.00200\ \mathrm{mol}$`,
  String.raw`$0.00400\ \mathrm{mol}$`,
  String.raw`高锰酸根中的锰按 $+7$ 价计，$0.000400\ \mathrm{mol}$ $\ce{MnO4-}$ 恰好氧化 $0.00200\ \mathrm{mol}$ $\ce{Fe^2+}$。分取 $\dfrac{1}{10}$，原液为 $0.0200\ \mathrm{mol}$。`
)
guideLeaf(
  'CA36a',
  'C11-4',
  '滴定读数与终点',
  '滴定管从上到下刻度增大，滴定所用体积是末读数减初读数。接近终点时逐滴加入并充分混合，按指示剂变色持续时间判终点。',
  '先由标准液浓度乘消耗体积得到物质的量，再按反应计量比换算。酸碱指示剂变色终点是对化学计量点的实验近似。',
  '初读数不必正好为零。读数精度要与仪器匹配，不能把刻度下方尖嘴体积另加一遍。',
  String.raw`用 $0.1000\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定 $20.00\ \mathrm{mL}$ 盐酸，初读数 $0.50\ \mathrm{mL}$，终点读数 $20.70\ \mathrm{mL}$。测得盐酸浓度多少？`,
  String.raw`$0.1010\ \mathrm{mol/L}$`,
  String.raw`$0.1035\ \mathrm{mol/L}$`,
  String.raw`$0.1060\ \mathrm{mol/L}$`,
  String.raw`消耗碱液 $20.20\ \mathrm{mL}$，$\ce{HCl}$ 与 $\ce{NaOH}$ 按 $1:1$ 反应，浓度为 $0.1000\times20.20/20.00=0.1010\ \mathrm{mol/L}$。`
)
guideLeaf(
  'CA36b',
  'C11-4',
  '滴定误差追踪读出体积',
  '在标准液浓度已知、待测液取样体积固定时，若读出的标准液消耗体积超过实际参与反应的体积，反算待测浓度会偏高。',
  '开始时尖嘴有气泡，结束时气泡消失，部分标准液只是填充了尖嘴，滴定管读数差却把它也算入。',
  '锥形瓶里原有少量蒸馏水通常不改变待测物的量，滴定管若未用标准液润洗则可能使实际标准液浓度偏低。',
  '用标准酸滴定未知浓度的碱。初读时尖嘴有气泡，终点时消失，其他操作正确。计算出的碱浓度如何？',
  '偏高',
  '偏低',
  '不受影响',
  '读数差包含填充尖嘴的那部分液体，标准酸用量被高估，进而把同一份碱的物质的量算大。'
)
guideLeaf(
  'CA36c',
  'C11-2',
  '盐类水解在净水和配液中的作用',
  String.raw`$\ce{Al^3+}$、$\ce{Fe^3+}$ 等离子水解可形成氢氧化物胶体或絮状物，帮助聚集水中的细小悬浮物。加入适当同类酸又能抑制金属离子水解。`,
  String.raw`以 $\ce{Fe^3+}$ 为例，水解可产生 $\ce{H+}$。适当提高 $\ce{H+}$ 浓度使平衡向金属离子一侧调整，降低出现浑浊的可能。`,
  '絮凝有助于去除悬浮物，不能单凭澄清就宣称水可饮用。用于配液的酸还要避免引入不允许的杂质。',
  String.raw`实验要保存澄清的 $\ce{FeCl3}$ 溶液，给定可少量加入一种酸且不引入新的阴离子。选择什么？`,
  '盐酸',
  '硫酸',
  '硝酸',
  String.raw`$\ce{H+}$ 抑制 $\ce{Fe^3+}$ 水解，盐酸提供的 $\ce{Cl-}$ 是原溶液已有阴离子，满足两项要求。`
)
