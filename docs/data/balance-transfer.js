// 反应原理与结构 · 延迟迁移
transfer('C09', '反应热与能量图', [
  String.raw`气相反应 $\ce{N2 + 3H2 -> 2NH3}$ 的 $\Delta H$ 为 $-92\ \mathrm{kJ/mol}$。$\ce{N#N}$、$\ce{H-H}$ 键能分别取 $946$、$436\ \mathrm{kJ/mol}$，以平均键能估算 $\ce{N-H}$ 的键能（$\mathrm{kJ/mol}$）。`,
  391,
  String.raw`把已知的焓变放在等号一侧，注意产物共含几个 $\ce{N-H}$ 键。`,
  String.raw`设 $\ce{N-H}$ 平均键能为 $E$，断开反应物的键需 $946+3\times436=2254\ \mathrm{kJ/mol}$。$2\ \mathrm{mol}$ $\ce{NH3}$ 中有 $6\ \mathrm{mol}$ $\ce{N-H}$ 键，故 $-92=2254-6E$，解得 $E=391\ \mathrm{kJ/mol}$。`,
])
transfer('C09', '盖斯定律与物态', [
  String.raw`同温下，$\ce{C(石墨) + O2(g) -> CO2(g)}$ 的 $\Delta H$ 为 $-393.5\ \mathrm{kJ/mol}$，$\ce{C(金刚石) + O2(g) -> CO2(g)}$ 的 $\Delta H$ 为 $-395.4\ \mathrm{kJ/mol}$。求 $2\ \mathrm{mol}$ 石墨完全转化成金刚石的焓变（$\mathrm{kJ}$，保留一位小数）。`,
  3.8,
  '两种单质的燃烧终态相同。保留原料的燃烧式。',
  String.raw`石墨燃烧式减去金刚石燃烧式，所得反应为石墨转化为金刚石。每摩尔焓变 $-393.5-(-395.4)=+1.9\ \mathrm{kJ}$，$2\ \mathrm{mol}$ 对应 $+3.8\ \mathrm{kJ}$。`,
])
transfer('C09', '量热实验与误差', [
  String.raw`恒压下在同一个绝热杯中做两次实验，杯子起初均与水同温。第一次给 $100\ \mathrm{g}$ 水和杯合计输入 $940\ \mathrm{J}$，温升 $2.0\ ^\circ\mathrm{C}$。第二次在 $100\ \mathrm{g}$ 水中溶解 $5.0\ \mathrm{g}$ 与水初温相同的某盐，温度降低 $4.0\ ^\circ\mathrm{C}$。盐的摩尔质量为 $100\ \mathrm{g/mol}$，水与溶液比热容都取 $4.2\ \mathrm{J/(g\cdot{}^\circ C)}$。求杯的热容及该条件下每摩尔盐溶解的焓变。`,
  {
    points: [
      String.raw`杯的热容为 $50\ \mathrm{J/{}^\circ C}$`,
      String.raw`第二次溶液质量为 $105\ \mathrm{g}$，溶解吸热 $1964\ \mathrm{J}$`,
      String.raw`盐为 $0.050\ \mathrm{mol}$，焓变为 $+39.28\ \mathrm{kJ/mol}$`,
    ],
  },
  '先用第一次实验标定杯子，再看第二次测量中谁在失去热量。',
  String.raw`总热容 $\dfrac{940}{2.0}=470\ \mathrm{J/{}^\circ C}$，减去水的 $420\ \mathrm{J/{}^\circ C}$ 得杯热容 $50\ \mathrm{J/{}^\circ C}$。第二次盐溶解吸收 $(105\times4.2+50)\times4.0=1964\ \mathrm{J}$。盐为 $0.050\ \mathrm{mol}$，故 $\Delta H=\dfrac{+1.964}{0.050}=+39.28\ \mathrm{kJ/mol}$。`,
])

transfer('C10', '速率与对照实验', [
  String.raw`某恒温恒容容器起初只有 $\ce{N2O5(g)}$，起始浓度 $0.80\ \mathrm{mol/L}$。反应为 $\ce{2N2O5(g) -> 4NO2(g) + O2(g)}$。$20\ \mathrm{s}$ 后总压为起始值的 1.30 倍，忽略其他反应，按理想气体计算。以 $\ce{N2O5}$ 表示的平均速率为多少 $\mathrm{mol/(L\cdot s)}$？`,
  0.008,
  '压强变化对应的是气体总量的净变化，不是某一种气体的变化。',
  String.raw`总浓度增加 $0.80\times0.30=0.24\ \mathrm{mol/L}$。每消耗 $2\ \mathrm{mol}$ $\ce{N2O5}$，气体净增 $3\ \mathrm{mol}$，故 $\ce{N2O5}$ 浓度下降 $0.24\times\dfrac{2}{3}=0.16\ \mathrm{mol/L}$，平均速率为 $\dfrac{0.16}{20}=0.008\ \mathrm{mol/(L\cdot s)}$。`,
])
transfer('C10', '平衡三段式与转化率', [
  String.raw`反应 $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$ 的 $K=1$。恒温恒容条件下，起初有 $\ce{CO}$、$\ce{H2O}$、$\ce{CO2}$ 各 $1\ \mathrm{mol}$，另有 $5\ \mathrm{mol}$ $\ce{H2}$。平衡时有多少 $\mathrm{mol}$ $\ce{CO}$？`,
  1.5,
  '先用初态的浓度商判断该往哪边列变化量。',
  String.raw`体积因子相消。初态 $Q=5>1$，反应逆向进行。设消耗 $x\ \mathrm{mol}$ $\ce{CO2}$，平衡时 $(1-x)(5-x)=(1+x)^2$，展开得 $5-6x=1+2x$，解得 $x=0.50$。故 $\ce{CO}$ 有 $1.50\ \mathrm{mol}$。`,
])
transfer('C10', '分压与平衡移动', [
  String.raw`理想气体反应 $\ce{2SO2 + O2 <=> 2SO3}$ 达平衡后，恒温瞬间将容器体积减半。在该瞬间又注入 $\ce{SO3}$，使其物质的量为原平衡时的 2 倍。反应尚未进行，求此时 $Q_p/K_p$，判断随后的移动方向。`,
  { points: [String.raw`$\ce{SO2}$、$\ce{O2}$ 分压均为原来 2 倍，$\ce{SO3}$ 为 4 倍`, String.raw`$Q_p/K_p=\dfrac{4^2}{2^3}=2$`, String.raw`$Q_p>K_p$，平衡逆移`] },
  '同一种气体可同时受到压缩与加料两种影响。',
  String.raw`温度固定时，分压与 $n/V$ 成正比。$\ce{SO2}$、$\ce{O2}$ 均为原分压的 2 倍，$\ce{SO3}$ 为 4 倍。$K_p$ 不变，$Q_p/K_p=\dfrac{4^2}{2^2\times2}=2$，因此随后逆向进行。`,
])
transfer('C10', '温度、限度与方向', [
  String.raw`反应 $\ce{A(g) <=> B(g)}$ 在相同压力下的平衡常数在 $400\ \mathrm{K}$ 和 $500\ \mathrm{K}$ 时分别为 $6$ 和 $2$。若正反应的焓变在此范围内基本不变，哪一项可以确定？`,
  ['正反应放热', String.raw`$500\ \mathrm{K}$ 时正反应速率一定更小`, String.raw`催化剂能使 $500\ \mathrm{K}$ 的 $K$ 恢复为 $6$`, '正反应焓变等于零'],
  String.raw`$K$ 反映平衡位置，不给出抵达平衡所需的时间。`,
  String.raw`升温后 $K$ 减小，平衡向逆反应方向移动，说明逆反应吸热，正反应放热。仅由 $K$ 无法比较速率，催化剂不改变 $K$。`,
])

transfer('C11', '弱酸电离与稀释', [
  String.raw`某一元弱酸 $\ce{HA}$ 进行恒温稀释。体积变为原来 55 倍后，测得 $\mathrm{pH}$ 从 $3.00$ 上升到 $4.00$。忽略水的电离，稀释后的电离度变为原来的多少倍？`,
  5.5,
  String.raw`酸的总量不变。用 $\ce{H+}$ 的浓度和体积求出游离 $\ce{H+}$ 总量变化。`,
  String.raw`$\mathrm{pH}$ 增加 $1$，$c(\ce{H+})$ 变为原来的 $\dfrac{1}{10}$，体积增至 55 倍，$n(\ce{H+})$ 增至 5.5 倍。酸总量不变，电离度也增至 5.5 倍。`,
])
transfer('C11', '水的电离与盐类水解', [
  String.raw`$25\ ^\circ\mathrm{C}$ 时，$0.100\ \mathrm{mol/L}$ 一元弱酸钠盐 $\ce{NaA}$ 溶液的 $\mathrm{pH}=9.00$。已知 $K_{\mathrm{w}}=10^{-14}$，忽略水解对 $\ce{A-}$ 初始浓度的影响。$K_{\mathrm{a}}(\ce{HA})$ 最接近哪一项？`,
  [String.raw`$10^{-5}$`, String.raw`$10^{-9}$`, String.raw`$10^{-4}$`, String.raw`$10^{-10}$`],
  String.raw`先求 $\ce{OH-}$ 浓度，再算水解常数。`,
  String.raw`$c(\ce{OH-})=10^{-5}\ \mathrm{mol/L}$，水解生成的 $\ce{HA}$ 也约为 $10^{-5}\ \mathrm{mol/L}$。$K_{\mathrm{h}}\approx\dfrac{(10^{-5})^2}{0.100}=10^{-9}$，故 $K_{\mathrm{a}}=\dfrac{K_{\mathrm{w}}}{K_{\mathrm{h}}}\approx10^{-5}$。`,
])
transfer('C11', '守恒式与浓度比较', [
  String.raw`向 $20.00\ \mathrm{mL}$ $0.10\ \mathrm{mol/L}$ 二元弱酸 $\ce{H2A}$ 中加入 $30.00\ \mathrm{mL}$ $0.10\ \mathrm{mol/L}$ $\ce{NaOH}$。若所得溶液中 $c(\ce{H2A})=0.002\ \mathrm{mol/L}$，$c(\ce{A^2-})=0.021\ \mathrm{mol/L}$，求 $c(\ce{HA-})$ 并仅凭守恒式判断溶液酸碱性。体积可加和。`,
  {
    points: [
      String.raw`总 $\ce{A}$ 浓度 $0.040\ \mathrm{mol/L}$，故 $c(\ce{HA-})=0.017\ \mathrm{mol/L}$`,
      String.raw`$c(\ce{Na+})=0.060\ \mathrm{mol/L}$`,
      String.raw`$c(\ce{OH-})-c(\ce{H+})=0.001\ \mathrm{mol/L}$，溶液显碱性`,
    ],
  },
  '先用物料守恒把缺失的微粒补全，再比较已知正负电荷总浓度。',
  String.raw`总 $\ce{A}$ 浓度为 $\dfrac{2.00\ \mathrm{mmol}}{50.00\ \mathrm{mL}}=0.040\ \mathrm{mol/L}$，故 $c(\ce{HA-})=0.040-0.002-0.021=0.017\ \mathrm{mol/L}$。电荷守恒给出 $c(\ce{OH-})-c(\ce{H+})=0.060-0.017-2\times0.021=0.001\ \mathrm{mol/L}$，溶液显碱性。`,
])
transfer('C11', '滴定曲线与终点', [
  String.raw`$20.00\ \mathrm{mL}$ $\ce{H2A}$ 溶液用 $0.1000\ \mathrm{mol/L}$ $\ce{NaOH}$ 滴定，测得两次明显 $\mathrm{pH}$ 突跃，两个计量点之间恰好又消耗碱液 $12.40\ \mathrm{mL}$。假设 $\ce{H2A}$ 可逐级定量中和，原酸浓度为多少 $\mathrm{mol/L}$？`,
  0.062,
  '从第一个计量点到第二个计量点，每份原酸尚需几份碱？',
  String.raw`两个计量点间发生 $\ce{HA- + OH- -> A^2- + H2O}$。两点间消耗碱的量等于原酸总量 $1.240\ \mathrm{mmol}$，原酸浓度 $=\dfrac{1.240}{20.00}=0.06200\ \mathrm{mol/L}$。`,
])
transfer('C11', '沉淀与除杂窗口', [
  String.raw`混合液中 $\ce{Cl-}$、$\ce{Br-}$ 初浓度均为 $0.010\ \mathrm{mol/L}$。逐滴加入 $\ce{AgNO3}$ 溶液，忽略体积变化及络合。$K_{\mathrm{sp}}(\ce{AgCl})=2.0\times10^{-10}$，$K_{\mathrm{sp}}(\ce{AgBr})=5.0\times10^{-13}$。$\ce{AgCl}$ 刚好饱和时，$\ce{Br-}$ 的残余浓度为多少 $\mu\mathrm{mol/L}$？`,
  25,
  String.raw`先找先沉淀的离子，再用两种沉淀共用的 $\ce{Ag+}$ 浓度衔接。`,
  String.raw`初浓度相同，$\ce{AgBr}$ 先沉淀。$\ce{AgCl}$ 刚饱和时 $c(\ce{Ag+})=\dfrac{2.0\times10^{-10}}{0.010}=2.0\times10^{-8}\ \mathrm{mol/L}$，故 $c(\ce{Br-})=\dfrac{5.0\times10^{-13}}{2.0\times10^{-8}}=2.5\times10^{-5}\ \mathrm{mol/L}$，即 $25\ \mu\mathrm{mol/L}$。`,
])

transfer('C12', '原电池与电极反应', [
  String.raw`某酸性液流电池放电总反应为 $\ce{Ce^4+ + Fe^2+ -> Ce^3+ + Fe^3+}$。两极均使用惰性导体。判断正负极反应，并说明若外电路转移 $0.25\ \mathrm{mol}$ 电子，正极室中的铈元素总物质的量和 $\ce{Ce^4+}$ 的物质的量如何变化。忽略金属离子跨膜。`,
  { points: [String.raw`正极 $\ce{Ce^4+ + e- -> Ce^3+}$`, String.raw`负极 $\ce{Fe^2+ -> Fe^3+ + e-}$`, String.raw`铈总量不变，$\ce{Ce^4+}$ 减少 $0.25\ \mathrm{mol}$`] },
  '从金属的化合价入手。惰性电极不参加反应。',
  String.raw`$\ce{Ce^4+}$ 在正极得电子生成 $\ce{Ce^3+}$，$\ce{Fe^2+}$ 在负极失电子生成 $\ce{Fe^3+}$。每转移 $1\ \mathrm{mol}$ 电子对应 $1\ \mathrm{mol}$ $\ce{Ce^4+}$ 被还原。$\ce{Ce^4+}$ 减少 $0.25\ \mathrm{mol}$，$\ce{Ce^3+}$ 同量增加，铈总量不变。`,
])
transfer('C12', '二次电池与离子膜', [
  String.raw`某电池放电时负极反应为 $\ce{Zn -> Zn^2+ + 2e-}$。两室由仅允许 $\ce{SO4^2-}$ 通过的膜隔开，负极室无其他化学反应。消耗锌 $6.50\ \mathrm{g}$ 后，负极室溶液质量增加多少 $\mathrm{g}$？$\ce{Zn}$、$\ce{SO4^2-}$ 分别按 $65$、$96\ \mathrm{g/mol}$ 计，忽略水迁移。`,
  16.1,
  '负极室增加的质量包含进入溶液的金属与跨膜迁入的离子。',
  String.raw`锌溶解 $0.100\ \mathrm{mol}$，在负极室形成 $0.100\ \mathrm{mol}$ $\ce{Zn^2+}$。为维持电中性，必须迁入 $0.100\ \mathrm{mol}$ $\ce{SO4^2-}$，质量为 $9.60\ \mathrm{g}$。溶液总增重 $6.50+9.60=16.10\ \mathrm{g}$。`,
])
transfer('C12', '电解与电流效率', [
  String.raw`以 $5.00\ \mathrm{A}$ 恒定电流电解某含 $\ce{Ni^2+}$ 的溶液，阴极析出镍的电流效率为 $80.0\%$。镀上 $2.95\ \mathrm{g}$ 镍需连续通电多少秒？保留一位小数。$\ce{Ni}$ 为 $59\ \mathrm{g/mol}$，$F=96500\ \mathrm{C/mol}$。`,
  2412.5,
  '先算有效电量，再倒推实际输入的总电量。',
  String.raw`需析出 $\dfrac{2.95}{59}=0.050\ \mathrm{mol}$ $\ce{Ni}$，消耗 $0.10\ \mathrm{mol}$ 电子。总电量为 $\dfrac{0.10\times96500}{0.80}=12062.5\ \mathrm{C}$，$t=\dfrac{12062.5}{5.00}=2412.5\ \mathrm{s}$。`,
])
transfer('C12', '金属腐蚀与防护', [
  '在一块纯铁表面放置中性盐水薄液滴。边缘氧气充足，中心氧气不足，构成氧浓差电池。已知氧气主要在边缘被还原，且忽略扩散与后续沉淀。下列说法正确的是哪项？',
  [
    String.raw`中心区域铁失电子，边缘区域 $\mathrm{pH}$ 升高`,
    '电子经盐水从中心移向边缘',
    String.raw`边缘区域铁失电子，中心区域 $\mathrm{pH}$ 升高`,
    '中心和边缘都只发生氧化反应',
  ],
  '先写出含氧充足区域的还原反应。',
  String.raw`边缘 $\ce{O2 + 2H2O + 4e- -> 4OH-}$，局部 $\mathrm{pH}$ 升高。中心区域 $\ce{Fe -> Fe^2+ + 2e-}$，电子通过金属铁流向边缘。`,
])

transfer('C13', '电子排布与成离子', [
  String.raw`第四周期元素 $\ce{X}$ 的基态原子最外层有 2 个电子，次外层有 13 个电子。确定其元素符号，并求基态孤立 $\ce{X^2+}$ 的未成对电子数。`,
  {
    points: [
      String.raw`原子电子层分布 2、8、13、2，$\ce{X}$ 为 $\ce{Mn}$`,
      String.raw`$\ce{X^2+}$ 为 $[\mathrm{Ar}]\,3d^5$`,
      String.raw`5 个 $d$ 轨道各有 1 个电子，共 5 个未成对电子`,
    ],
  },
  String.raw`先确定次外层是哪一层，扣除其中的 $s$、$p$ 电子。`,
  String.raw`第三层为 $3s^2 3p^6 3d^5$，最外层为 $4s^2$，故原子序数 25，是 $\ce{Mn}$。失去 2 个 $4s$ 电子后为 $[\mathrm{Ar}]\,3d^5$，5 个 $d$ 轨道各占 1 个电子。`,
])
transfer('C13', '电离能与周期推断', [
  String.raw`第三周期某主族元素 $\ce{X}$ 的第一电离能比左右两个相邻元素都高，且其最高正化合价为 $+5$。$\ce{X}$ 形成的简单氢化物是哪一种？`,
  [String.raw`$\ce{PH3}$`, String.raw`$\ce{H2S}$`, String.raw`$\ce{SiH4}$`, String.raw`$\ce{NH3}$`],
  String.raw`检查哪种价电子排布具有 $p$ 能级半充满的特点。`,
  String.raw`$\ce{P}$ 的价电子排布为 $3s^2 3p^3$，$p$ 能级半充满，第一电离能高于 $\ce{Si}$ 和 $\ce{S}$，最高正化合价为 $+5$。简单氢化物为 $\ce{PH3}$。`,
])
transfer('C14', '价层电子对与构型', [
  String.raw`甲醛 $\ce{H2C=O}$ 与甲醇 $\ce{CH3OH}$ 的碳原子分别处于怎样的局部空间构型？从甲醛加氢得到甲醇时，碳原子的杂化怎样变化？`,
  { points: ['甲醛中碳有 3 个电子域，平面三角形', '甲醇中碳有 4 个电子域，四面体形', String.raw`$\mathrm{sp}^2$ 变为 $\mathrm{sp}^3$`] },
  '在中心碳周围按成键方向计电子域。',
  String.raw`甲醛中 $\ce{C=O}$ 只占 1 个方向，加上两个 $\ce{C-H}$ 共 3 个方向，碳为 $\mathrm{sp}^2$ 杂化，局部平面三角形。加氢后为三个 $\ce{C-H}$ 和一个 $\ce{C-O}$，碳为 $\mathrm{sp}^3$ 杂化，局部四面体形。`,
])
transfer('C14', 'σ 键、π 键与手性', [
  String.raw`$\ce{CH3COCH2CH3}$ 中的羰基加氢转化成醇，碳骨架保持不变。每个分子的 $\sigma$ 键数、$\pi$ 键数和手性碳原子数依次如何变化？`,
  ['增加 2、减少 1、增加 1', '增加 1、减少 1、增加 1', '增加 2、减少 2、不变', '增加 2、减少 1、不变'],
  String.raw`画出加氢后的 $\ce{C-H}$ 和 $\ce{O-H}$，再检查羰基碳原先连接的两侧基团。`,
  String.raw`羰基转为 $\ce{CH(OH)}$ 后增加 $\ce{C-H}$、$\ce{O-H}$ 各一条 $\sigma$ 键，原羰基少一条 $\pi$ 键。原羰基碳现连接甲基、乙基、羟基和氢，形成 1 个手性碳。`,
])
transfer('C14', '分子极性与氢键', [
  '顺式与反式 1,2-二氯乙烯均为平面分子。若每个分子内同类键的偶极大小相等，判断两种分子极性并解释依据。',
  { points: ['顺式为极性分子', '反式为非极性分子', '反式中同类键偶极成对抵消，顺式中不能完全抵消'] },
  String.raw`沿碳碳双键画出两侧 $\ce{Cl}$ 的位置，再标出键偶极方向。`,
  String.raw`反式分子具有对称中心，两个 $\ce{C-Cl}$ 键偶极反向抵消，两个 $\ce{C-H}$ 也抵消，总偶极为零。顺式两个 $\ce{Cl}$ 位于双键同侧，垂直双键的偶极分量不能抵消，分子有极性。`,
])

transfer('C15', '晶体类型与性质', [
  '相同条件下，石墨沿层面方向导电性好，金刚石几乎不导电。两者都是碳单质，哪一项最能解释这种差别？',
  [
    '石墨层内有可移动的离域电子，金刚石中价电子主要形成定域共价键',
    '石墨中含大量游离碳离子',
    String.raw`金刚石是由独立 $\ce{C4}$ 分子组成的分子晶体`,
    '石墨层间作用较弱，所以层内必然导电',
  ],
  '导电要求有能够定向移动的载流子。',
  String.raw`石墨中每个 $\ce{C}$ 形成 3 个 $\sigma$ 键，剩余 $p$ 电子参与层内离域，可沿层面导电。金刚石中每个 $\ce{C}$ 形成 4 个 $\sigma$ 键，通常缺少可自由移动的电子。`,
])
transfer('C15', '晶胞均摊与化学式', [
  String.raw`某立方晶胞顶点全由 $\ce{A}$ 占据，6 个面心只有其中 4 个被 $\ce{B}$ 占据，体内有 8 个等价 $\ce{C}$ 位点。已知最简式为 $\ce{AB2C3}$，求 $\ce{C}$ 位点的平均占有率（$\%$）。`,
  37.5,
  String.raw`先以顶点元素 $\ce{A}$ 的个数为基准，确定本晶胞含几份化学式单元。`,
  String.raw`$\ce{A}$ 的个数为 $\dfrac{8}{8}=1$，$\ce{B}$ 的个数为 $\dfrac{4}{2}=2$，故晶胞含 1 个 $\ce{AB2C3}$ 单元。实际需要 3 个 $\ce{C}$，8 个位点的平均占有率为 $\dfrac{3}{8}=37.5\%$。`,
])
transfer('C15', '晶胞密度与空位', [
  String.raw`某金属有两种立方晶型，甲为体心立方，每胞 2 个原子，乙为面心立方，每胞 4 个原子。实测甲、乙晶胞边长之比为 $4:5$。求乙的密度与甲的密度之比，保留三位小数。`,
  1.024,
  '同一元素的单个原子质量相同，用比值可消去摩尔质量与阿伏加德罗常数。',
  String.raw`$\dfrac{\rho_{\text{乙}}}{\rho_{\text{甲}}}=\dfrac{4}{2}\times\left(\dfrac{4}{5}\right)^3=\dfrac{128}{125}=1.024$。晶胞体积比是边长比的三次方。`,
])
transfer('C15', '近邻距离与空间利用率', [
  String.raw`某简单立方晶体的 8 个顶点被等径 $\ce{A}$ 球占据，相邻顶点的球恰好相切。若体心最多放入一个与 8 个顶点球都相切的 $\ce{B}$ 球，求 $\ce{B}$ 与 $\ce{A}$ 的半径比。`,
  [String.raw`$\sqrt{3}-1$`, String.raw`$\sqrt{2}-1$`, String.raw`$\dfrac{\sqrt{3}}{2}$`, String.raw`$\dfrac{1}{\sqrt{3}}$`],
  '把顶点到体心的距离分别写成半径之和与体对角线的一半。',
  String.raw`棱长 $a=2r(\ce{A})$，顶点至体心距离为 $\dfrac{\sqrt{3}a}{2}=r(\ce{A})+r(\ce{B})$，故 $\dfrac{r(\ce{B})}{r(\ce{A})}=\sqrt{3}-1$。`,
])
transfer('C15', '配位数与配体识别', [
  String.raw`某八面体配合物 $\ce{K[M(C2O4)_{x}(H2O)_{y}]}$ 的中心金属为 $+3$ 价。每个草酸根 $\ce{C2O4^2-}$ 均用两个氧原子与同一中心金属配位，水为单齿配体。求 $x$、$y$，并解释 $1\ \mathrm{mol}$ 该物质完全电离产生多少 $\mathrm{mol}$ 离子。忽略配离子的解离和水解。`,
  {
    points: [
      String.raw`内界带一个单位负电荷，$3-2x=-1$，故 $x=2$`,
      String.raw`配位数 6，$2x+y=6$，故 $y=2$`,
      String.raw`生成 $1\ \mathrm{mol}$ $\ce{K+}$ 和 $1\ \mathrm{mol}$ 配阴离子，共 $2\ \mathrm{mol}$ 离子`,
    ],
  },
  '分别写出电荷约束和配位数约束。电离时注意哪些原子仍连接在一起。',
  String.raw`外界有 1 个 $\ce{K+}$，故配阴离子为 $-1$ 价，$3-2x=-1$，得 $x=2$。内界需 6 个配位原子，$2\times2+y=6$，得 $y=2$。每摩尔配合物电离成 $1\ \mathrm{mol}$ $\ce{K+}$ 和 $1\ \mathrm{mol}$ $\ce{[M(C2O4)2(H2O)2]-}$，共 $2\ \mathrm{mol}$ 离子。`,
])
