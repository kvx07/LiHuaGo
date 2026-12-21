'use strict'
caseSet(
  10,
  (alt) => {
    const [ion, c, K, a, b, lo, hi, test] = alt
      ? ['Ni²⁺', '0.010', '1.0\\times10^{-14}', '1.0\\times10^{-35}', 10, 4, 8, 7]
      : ['Cu²⁺', '0.10', '1.0\\times10^{-19}', '1.0\\times10^{-38}', 11, 3, 5, 4]
    const el = ion.slice(0, 2)
    return [
      alt ? '镍盐净化的酸度范围' : '硫酸铜溶液除铁',
      String.raw`$25\ \mathrm{^\circ C}$，酸性硫酸盐溶液含 $${c}\ \mathrm{mol/L}$ 的 $\ce{${alt ? 'Ni^2+' : 'Cu^2+'}}$ 和 $0.020\ \mathrm{mol/L}$ 的 $\ce{Fe^3+}$。缓慢加入 $\ce{NaOH}$ 溶液调 $\mathrm{pH}$，充分搅拌至平衡。$K_{\mathrm{sp}}[\ce{Fe(OH)3}]=${a}$，$K_{\mathrm{sp}}[\ce{${el}(OH)2}]=${K}$，$K_{\mathrm{w}}=1.0\times10^{-14}$。$\ce{Fe^3+}$ 浓度不高于 $1.0\times10^{-5}\ \mathrm{mol/L}$ 算除净。忽略体积变化、络合与其他沉淀。常数为本题模型值。`,
      { ion, c },
      [
        [
          'C01-2',
          '写出铁离子沉淀这一步的净离子反应，哪项正确？',
          [String.raw`$\ce{Fe^3+ + 3OH- -> Fe(OH)3 v}$`, String.raw`$\ce{Fe^3+ + 2OH- -> Fe(OH)2 v}$`, String.raw`$\ce{Fe^3+ + OH- -> FeO v + H+}$`],
          '',
          '核对铁的化合价、原子个数和左右电荷总数。',
          String.raw`$\ce{Fe^3+}$ 与 3 个 $\ce{OH-}$ 结合生成难溶的 $\ce{Fe(OH)3}$。此处没有还原剂，铁仍为 $+3$ 价。`,
        ],
        [
          'C11-5',
          String.raw`达到除铁要求所需的最低 $\mathrm{pH}$ 为多少？`,
          lo,
          '',
          String.raw`把允许残留的最大 $\ce{Fe^3+}$ 浓度代入溶度积。`,
          String.raw`$c^3(\ce{OH-})=\dfrac{K_{\mathrm{sp}}}{c(\ce{Fe^3+})}=10^{${alt ? '-30' : '-33'}}$，故 $c(\ce{OH-})=10^{${alt ? '-10' : '-11'}}\ \mathrm{mol/L}$。$\mathrm{pOH}=${b}$，最低 $\mathrm{pH}=14-${b}=${lo}$。`,
        ],
        [
          'C11-5',
          String.raw`当 $\ce{${el}(OH)2}$ 恰好达到饱和时，$\mathrm{pH}$ 为多少？`,
          hi,
          '',
          '目标离子刚要沉淀时，溶液中的浓度仍可取原值。',
          String.raw`用 $c(\ce{${alt ? 'Ni^2+' : 'Cu^2+'}})c^2(\ce{OH-})=K_{\mathrm{sp}}$，得 $c(\ce{OH-})=10^{${alt ? '-6' : '-9'}}\ \mathrm{mol/L}$。临界 $\mathrm{pH}$ 为 ${hi}，要留出余量，应控制在它以下。`,
        ],
        [
          'C24-2',
          String.raw`在 $\mathrm{pH}=${test}$ 和 $\mathrm{pH}=${hi + 1}$ 两种方案中选一个，求所选条件下 $\ce{Fe^3+}$ 的平衡浓度，说明如何分离并尽量回收目标离子。`,
          [
            String.raw`选择 $\mathrm{pH}=${test}$，兼顾除铁和不损失${alt ? '镍' : '铜'}离子`,
            String.raw`此时 $c(\ce{Fe^3+})=1.0\times10^{${alt ? '-14' : '-8'}}\ \mathrm{mol/L}$`,
            '充分沉淀后过滤，目标离子在滤液中',
            '用少量合适洗液分次洗涤沉淀，合并洗液与滤液',
          ],
          '',
          String.raw`先把两个临界 $\mathrm{pH}$ 写在一条数轴上。过滤时要分清保留固体还是液体。`,
          String.raw`$\mathrm{pH}=${hi + 1}$ 时已超过目标氢氧化物的沉淀界限。取 ${test} 时 $c(\ce{OH-})=10^{${alt ? '-7' : '-10'}}\ \mathrm{mol/L}$，回代铁的溶度积得 $c(\ce{Fe^3+})=10^{${alt ? '-14' : '-8'}}\ \mathrm{mol/L}$。过滤后洗涤滤渣并合并洗液，可减少滤渣夹带的 $\ce{${alt ? 'Ni^2+' : 'Cu^2+'}}$。`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`$\ce{Fe^3+}$ 和 $\ce{OH-}$ 恰好形成中性氢氧化物时，二者的物质的量之比是多少？`,
      '$1:3$',
      '$1:2$',
      '$3:1$',
      '一个三价铁离子需三个氢氧根平衡电荷。',
    ],
    [
      String.raw`$\ce{Fe(OH)3}$ 固体始终存在，$c(\ce{OH-})$ 增大至十倍，平衡 $c(\ce{Fe^3+})$ 变为几分之一？`,
      String.raw`$\dfrac{1}{1000}$`,
      String.raw`$\dfrac{1}{100}$`,
      String.raw`$\dfrac{1}{10}$`,
      String.raw`温度不变，$c(\ce{Fe^3+})$ 与 $c^3(\ce{OH-})$ 的乘积不变。`,
    ],
    [
      String.raw`二价目标离子浓度不变，当 $c(\ce{OH-})$ 从临界值增至两倍，沉淀前瞬时离子积如何？`,
      String.raw`等于 $4K_{\mathrm{sp}}$`,
      String.raw`等于 $2K_{\mathrm{sp}}$`,
      String.raw`等于 $\dfrac{K_{\mathrm{sp}}}{4}$`,
      String.raw`对 $\ce{M(OH)2}$，离子积中氢氧根浓度有平方。离子积大于 $K_{\mathrm{sp}}$ 会发生沉淀。`,
    ],
    [
      '某湿滤渣夹带了含目标离子的母液。要回收溶液中的目标离子应怎样做？',
      '洗涤滤渣，把洗液并入滤液',
      '弃去全部洗液',
      '直接把滤渣烘干',
      '目标离子可溶，夹带的母液是损失来源。选择不引入杂质且不溶解滤渣的洗液。',
    ],
  ]
)
caseSet(
  11,
  (alt) => {
    const [ion, product, d, V, n, ratio] = alt
      ? ['Cr₂O₇²⁻', 'Cr³⁺', 6, '25.00', 1.5, 30]
      : ['MnO₄⁻', 'Mn²⁺', 5, '20.00', 1, 20]
    return [
      alt ? '分取铁样与重铬酸根滴定' : '亚铁盐样品含铁量',
      String.raw`将 $2.800\ \mathrm{g}$ 样品全部溶解，定容至 $250.0\ \mathrm{mL}$。样品中的铁均为 $\ce{Fe^2+}$，其余成分不参与反应。移取 $25.00\ \mathrm{mL}$，在足量稀硫酸中，用 $0.01000\ \mathrm{mol/L}$ 的${alt ? '重铬酸钾' : '高锰酸钾'}标准液滴定，恰好消耗 $${V}\ \mathrm{mL}$。$\ce{Fe^2+}$ 变为 $\ce{Fe^3+}$，$\ce{${alt ? 'Cr2O7^2-' : 'MnO4-'}}$ 变为 $\ce{${alt ? 'Cr^3+' : 'Mn^2+'}}$，取 $\ce{Fe}$ 的摩尔质量为 $56.0\ \mathrm{g/mol}$。`,
      { ion, V },
      [
        [
          'C01-4',
          String.raw`反应中每 $1\ \mathrm{mol}$ $\ce{${alt ? 'Cr2O7^2-' : 'MnO4-'}}$ 接受多少摩尔电子？`,
          [String.raw`$${d}\ \mathrm{mol}$`, alt ? String.raw`$3\ \mathrm{mol}$` : String.raw`$7\ \mathrm{mol}$`, alt ? String.raw`$12\ \mathrm{mol}$` : String.raw`$1\ \mathrm{mol}$`],
          '',
          '先算一个变价原子转移的电子，再乘每个离子中的变价原子数。',
          alt
            ? String.raw`两个 $\ce{Cr}$ 分别由 $+6$ 降到 $+3$，各得 3 个电子，共得 6 个。`
            : String.raw`$\ce{Mn}$ 由 $+7$ 降到 $+2$，$1\ \mathrm{mol}$ $\ce{MnO4-}$ 得 $5\ \mathrm{mol}$ 电子。`,
        ],
        [
          'C03-1',
          String.raw`被移取的那一份中，原有 $\ce{Fe^2+}$ 的物质的量为多少？`,
          n,
          'mmol',
          String.raw`$\ce{Fe^2+}$ 每摩尔失去 $1\ \mathrm{mol}$ 电子。用 $\mathrm{mol/L}$ 乘 $\mathrm{mL}$，结果数值即为 $\mathrm{mmol}$。`,
          String.raw`被消耗的氧化剂为 $0.01000\times${V}=${alt ? '0.2500' : '0.2000'}\ \mathrm{mmol}$。电子守恒得 $n(\ce{Fe^2+})=${d}\times${alt ? '0.2500' : '0.2000'}=${n.toFixed(3)}\ \mathrm{mmol}$。`,
        ],
        [
          'C25-2',
          '求原样品中铁元素的质量分数。',
          ratio,
          '%',
          '把分取液折回全部样品，再由铁的物质的量求铁的质量。',
          String.raw`总铁 $${n}\times250.0/25.00=${n * 10}\ \mathrm{mmol}$，即 $${alt ? '0.840' : '0.560'}\ \mathrm{g}$。除以 $2.800\ \mathrm{g}$ 得质量分数 $${ratio}\%$。`,
        ],
        [
          'C02-5',
          alt
            ? '另一次测定中，移液管用蒸馏水洗后未用样液润洗，而滴定管开始时尖嘴有气泡、结束时消失。分别判断这两项对结果的影响，并说明总偏差能否确定。'
            : String.raw`另一次测定中，部分 $\ce{Fe^2+}$ 在滴定前已被空气氧化，读数时又把终点后的半滴过量标准液算入。分别判断两项对结果的影响，并说明总偏差能否确定。`,
          [
            alt ? String.raw`残留水稀释移取的样液，相同体积所含 $\ce{Fe^2+}$ 减少` : String.raw`预先被氧化的 $\ce{Fe^2+}$ 不再消耗标准液`,
            '第一项使消耗标准液体积变小，测得含铁量偏低',
            alt ? '气泡消失，读数差包括填入尖嘴的液体，结果偏高' : '终点后多计标准液体积，结果偏高',
            '两项相反，未给大小，不能确定总偏差',
          ],
          '',
          '用质量分数与滴定体积成正比这条关系，逐一追踪每项操作改变了什么。',
          alt
            ? '移液管中的水使转入锥形瓶的亚铁离子减少，消耗体积偏小。尖嘴补液使读数差大于真正流入瓶内的体积。两种偏差未必恰好抵消。'
            : '已被氧化的铁仍在瓶中，但不再还原高锰酸根，使读数偏小。过量标准液使读数偏大。必须知道两项各自对应的体积，才能判断净影响。',
        ],
      ],
    ]
  },
  [
    [
      String.raw`一个离子中含两个 $+5$ 价原子，反应后均降为 $+3$。每摩尔该离子得多少电子？`,
      String.raw`$4\ \mathrm{mol}$`,
      String.raw`$2\ \mathrm{mol}$`,
      String.raw`$8\ \mathrm{mol}$`,
      '每个原子降 2 价，共两个原子。',
    ],
    [
      String.raw`$\ce{Fe^2+}$ 被氧化为 $\ce{Fe^3+}$ 时，$0.020\ \mathrm{mol}$ $\ce{Fe^2+}$ 共转移多少电子？`,
      String.raw`$0.020\ \mathrm{mol}$`,
      String.raw`$0.040\ \mathrm{mol}$`,
      String.raw`$0.060\ \mathrm{mol}$`,
      '变价差是 1，不能直接拿离子总电荷数当转移数。',
    ],
    [
      String.raw`$100\ \mathrm{mL}$ 样液中取 $20\ \mathrm{mL}$ 测得 $0.50\ \mathrm{mmol}$ 铁，全量含多少？`,
      String.raw`$2.50\ \mathrm{mmol}$`,
      String.raw`$0.10\ \mathrm{mmol}$`,
      String.raw`$10\ \mathrm{mmol}$`,
      '相同浓度下的物质的量与体积成正比，全量是分取量的 5 倍。',
    ],
    [
      '只在滴定前向锥形瓶中加少量蒸馏水，反应完全，终点误差忽略。消耗标准液体积怎样变？',
      '不变',
      '变小',
      '变大',
      '锥形瓶内待测物质的量没有减少，不能把锥形瓶和移液管的残水混为一谈。',
    ],
  ]
)
caseSet(
  12,
  (alt) => {
    const [eq, h, feed, final, expr, k] = alt
      ? ['2SO₂(g)＋O₂(g) ⇌ 2SO₃(g)', 198, '$2.00\\ \\mathrm{mol}$ $\\ce{SO2}$ 和 $1.00\\ \\mathrm{mol}$ $\\ce{O2}$', '$\\ce{SO3}$', '\\dfrac{1^2}{1^2\\times0.5}', 2]
      : ['N₂(g)＋3H₂(g) ⇌ 2NH₃(g)', 92, '$1.00\\ \\mathrm{mol}$ $\\ce{N2}$ 和 $3.00\\ \\mathrm{mol}$ $\\ce{H2}$', '$\\ce{NH3}$', '\\dfrac{1^2}{0.5\\times1.5^3}', 0.593]
    return [
      alt ? '二氧化硫氧化的条件选择' : '合成氨的温压选择',
      String.raw`某温度下，$1.00\ \mathrm{L}$ 密闭容器中只发生 $\ce{${alt ? '2SO2(g) + O2(g) <=> 2SO3(g)' : 'N2(g) + 3H2(g) <=> 2NH3(g)'}}$。起初加入 ${feed}，恒温恒容达到平衡，测得 ${final} 为 $1.00\ \mathrm{mol}$。各物质均保持气态且近似理想气体。该温度下各物质的标准摩尔生成焓见表，单位 $\mathrm{kJ/mol}$，忽略焓随压强的变化。`,
      { eq, h },
      [
        [
          'C09-2',
          String.raw`按题给方程式的计量数，正反应的 $\Delta H$ 为多少？`,
          [String.raw`$-${h}\ \mathrm{kJ/mol}$`, String.raw`$-${h / 2}\ \mathrm{kJ/mol}$`, String.raw`$+${h}\ \mathrm{kJ/mol}$`],
          '',
          '用生成物生成焓的计量和减反应物生成焓的计量和。',
          alt
            ? String.raw`$2\times(-396)-[2\times(-297)+0]=-198\ \mathrm{kJ/mol}$。这里指整条方程式进行 $1\ \mathrm{mol}$。`
            : String.raw`$2\times(-46)-[0+3\times0]=-92\ \mathrm{kJ/mol}$。$\Delta H$ 对应生成 $2\ \mathrm{mol}$ 氨。`,
        ],
        [
          'C10-2',
          String.raw`到本次平衡为止，由净生成 ${final} 引起的反应焓变的绝对值是多少？`,
          h / 2,
          'kJ',
          '写清生成物的化学计量数。题目问的是反应焓变，无须把它等同于恒容热。',
          String.raw`每净生成 $2\ \mathrm{mol}$ ${final}，反应焓变为 $-${h}\ \mathrm{kJ}$。本次反应进度为 $0.50\ \mathrm{mol}$，焓变为 $-${h / 2}\ \mathrm{kJ}$。`,
        ],
        [
          'C10-2',
          String.raw`以各物质的浓度数值（单位 $\mathrm{mol/L}$）按方程式写浓度平衡常数，求 $K_{\mathrm{c}}$ 的数值。`,
          k,
          '',
          '由生成物的量反推各反应物的消耗量。浓度的幂次等于各自的计量数。',
          String.raw`按方程式从左到右，平衡浓度依次为 ${alt ? '1.00、0.50、1.00' : '0.50、1.50、1.00'} $\mathrm{mol/L}$。$K_{\mathrm{c}}=${expr}${alt ? '=2' : '\\approx0.593'}$。`,
          alt ? undefined : 3,
        ],
        [
          'C10-3',
          String.raw`在原平衡基础上，分别考察恒温压缩到一半体积、恒容升温和只加催化剂。求压缩后瞬间 $Q_{\mathrm{c}}/K_{\mathrm{c}}$，并判断这三项各自对 ${final} 平衡物质的量的影响。`,
          [
            String.raw`压缩后浓度同时加倍，$Q_{\mathrm{c}}/K_{\mathrm{c}}=2^2/2^{${alt ? '3' : '4'}}=${alt ? '\\dfrac{1}{2}' : '\\dfrac{1}{4}'}$`,
            String.raw`压缩后 $Q_{\mathrm{c}}<K_{\mathrm{c}}$，反应正向进行，生成物增多`,
            '正反应放热，升温使平衡逆向移动，生成物减少',
            '催化剂只加快速率，平衡组成不变',
          ],
          '',
          String.raw`三次改变都从原平衡单独出发，先判断哪些操作改变 $K$。`,
          String.raw`压缩瞬间 $Q_{\mathrm{c}}$ 变为原来的 ${alt ? '$\\dfrac{1}{2}$' : '$\\dfrac{1}{4}$'}，恒温 $K_{\mathrm{c}}$ 不变，故生成物增加。升温不改变瞬时浓度，却使放热反应的 $K_{\mathrm{c}}$ 减小，生成物减少。催化剂降低活化能，缩短达到平衡的时间，不改变平衡量。`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`把热化学方程式反向并将全部系数减半，原 $\Delta H=-160\ \mathrm{kJ/mol}$。新 $\Delta H$ 是多少？`,
      String.raw`$+80\ \mathrm{kJ/mol}$`,
      String.raw`$-80\ \mathrm{kJ/mol}$`,
      String.raw`$+320\ \mathrm{kJ/mol}$`,
      '逆反应改变符号，系数减半再把数值减半。',
    ],
    [
      String.raw`$\ce{2A + B <=> 2C}$，最初没有 $\ce{C}$，平衡生成 $0.40\ \mathrm{mol}$ $\ce{C}$，消耗 $\ce{B}$ 多少？`,
      String.raw`$0.20\ \mathrm{mol}$`,
      String.raw`$0.40\ \mathrm{mol}$`,
      String.raw`$0.80\ \mathrm{mol}$`,
      String.raw`$\ce{B}$ 与 $\ce{C}$ 的变化量之比为 $1:2$。`,
    ],
    [
      String.raw`$\ce{A(g) <=> 2B(g)}$，平衡时 $c(\ce{A})=2$、$c(\ce{B})=4$，均以 $\mathrm{mol/L}$ 计。$K_{\mathrm{c}}$ 的数值？`,
      '8',
      '2',
      '4',
      String.raw`$K_{\mathrm{c}}=\dfrac{c^2(\ce{B})}{c(\ce{A})}=\dfrac{16}{2}=8$。计量数在指数位置。`,
    ],
    [
      '恒温恒容往已平衡的理想气体混合物加入不反应的氦气，组成会怎样？',
      '各反应物和生成物的量不变',
      '向气体分子减少方向移动',
      '向气体分子增加方向移动',
      String.raw`总压升高，各参与反应气体的分压不变，$Q$ 与 $K$ 都不变。`,
    ],
  ]
)
caseSet(
  13,
  (alt) => {
    const [V, c, react, titrant, ion, other, pH, ratio] = alt
      ? ['25.00', '0.08000', '一元弱碱 $B$', '盐酸', 'Cl-', 'BH+', 9, 0.0286]
      : ['20.00', '0.1000', '一元弱酸 $HA$', '$\\ce{NaOH}$ 溶液', 'Na+', 'A-', 5, 0.0333]
    return [
      alt ? '弱碱滴定与盐水解' : '弱酸的半滴定点',
      String.raw`$25\ \mathrm{^\circ C}$，用 $0.1000\ \mathrm{mol/L}$ ${titrant}滴定 $${V}\ \mathrm{mL}$、$${c}\ \mathrm{mol/L}$ 的${react}。$\ce{${alt ? 'B + H2O <=> BH+ + OH-' : 'HA <=> H+ + A-'}}$，$K_{${alt ? 'b' : 'a'}}=1.0\times10^{-5}$，$K_{\mathrm{w}}=1.0\times10^{-14}$，忽略体积收缩。图中 $V$ 表示加入的滴定剂体积。`,
      { V, c, pH },
      [
        [
          'C11-3',
          '在加入了部分滴定剂且未到等当点时，电荷守恒式是哪一项？',
          alt
            ? [String.raw`$c(\ce{H+})+c(\ce{BH+})=c(\ce{Cl-})+c(\ce{OH-})$`, String.raw`$c(\ce{BH+})=c(\ce{Cl-})$`, String.raw`$c(\ce{H+})+c(\ce{B})=c(\ce{Cl-})+c(\ce{OH-})$`]
            : [String.raw`$c(\ce{H+})+c(\ce{Na+})=c(\ce{A-})+c(\ce{OH-})$`, String.raw`$c(\ce{A-})=c(\ce{Na+})$`, String.raw`$c(\ce{H+})+c(\ce{Na+})=c(\ce{HA})+c(\ce{OH-})$`],
          '',
          String.raw`把带电粒子分成正负两侧，别漏水中的 $\ce{H+}$ 和 $\ce{OH-}$。`,
          String.raw`带电的溶质微粒为 $\ce{${ion}}$、$\ce{${other}}$。$\ce{${alt ? 'B' : 'HA'}}$ 是中性分子，出现在物料守恒式中，不出现在电荷守恒式中。`,
        ],
        [
          'C11-4',
          '化学计量上恰好完全反应，需要加入多少毫升滴定剂？',
          20,
          'mL',
          '弱电解质按分析浓度计算总量，不只取最初电离的部分。',
          String.raw`总量为 $${V}\times${c}=2.000\ \mathrm{mmol}$，一元酸碱按 $1:1$ 反应。$V=2.000/0.1000=20.00\ \mathrm{mL}$。`,
        ],
        [
          'C02-5',
          String.raw`加入 $10.00\ \mathrm{mL}$ 滴定剂时，溶液中 $\ce{${ion}}$ 浓度为多少？`,
          ratio,
          'mol/L',
          '先算随滴定剂带入的旁观离子总量，再除以混合后的体积。',
          String.raw`$n(\ce{${ion}})=1.000\ \mathrm{mmol}$，不被反应消耗。总体积 $${Number(V) + 10}.00\ \mathrm{mL}$，故浓度为 $\dfrac{1}{${alt ? '35' : '30'}}\approx${alt ? '0.0286' : '0.0333'}\ \mathrm{mol/L}$。`,
          4,
        ],
        [
          'C11-1',
          String.raw`半滴定点可近似认为未反应的${alt ? '弱碱' : '弱酸'}与其共轭微粒浓度相等。求该点 $\mathrm{pH}$，再说明等当点溶液的酸碱性以及为什么此时 $\mathrm{pH}$ 不是 7。`,
          [
            String.raw`从 ${alt ? '$K_{\\mathrm{b}}=\\dfrac{c(\\ce{BH+})c(\\ce{OH-})}{c(\\ce{B})}$' : '$K_{\\mathrm{a}}=\\dfrac{c(\\ce{H+})c(\\ce{A-})}{c(\\ce{HA})}$'} 出发`,
            String.raw`约去浓度比得 ${alt ? '$\\mathrm{pOH}\\approx5$，$\\mathrm{pH}\\approx9$' : '$\\mathrm{pH}\\approx5$'}`,
            alt
              ? String.raw`等当点主要溶质为强酸弱碱盐，$\ce{BH+ + H2O <=> B + H3O+}$`
              : String.raw`等当点主要溶质为强碱弱酸盐，$\ce{A- + H2O <=> HA + OH-}$`,
            String.raw`故等当点呈${alt ? '酸' : '碱'}性，$\mathrm{pH}${alt ? '<' : '>'}7$`,
          ],
          '',
          '半滴定点用电离常数。等当点另起一行，先写盐的水解反应。',
          String.raw`半滴定时 $c(\ce{${alt ? 'OH-' : 'H+'}})\approx10^{-5}\ \mathrm{mol/L}$，故 $\mathrm{pH}\approx${pH}$。等当点指酸和碱按计量数恰好反应，此时 $\ce{${other}}$ 水解，使 $c(\ce{${alt ? 'H+' : 'OH-'}})$ 大于 $10^{-7}\ \mathrm{mol/L}$。`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`酸碱溶液中只有 $\ce{H+}$、$\ce{Na+}$、$\ce{OH-}$ 和 $\ce{CO3^2-}$、$\ce{HCO3-}$ 带电。电荷守恒中碳酸根浓度前系数？`,
      '2',
      '1',
      String.raw`$\dfrac{1}{2}$`,
      '一个碳酸根带两个单位负电荷。',
    ],
    [
      String.raw`$10.00\ \mathrm{mL}$、$0.1000\ \mathrm{mol/L}$ 一元弱酸，恰好中和需多少 $0.2000\ \mathrm{mol/L}$ 的 $\ce{NaOH}$？`,
      String.raw`$5.00\ \mathrm{mL}$`,
      String.raw`$10.00\ \mathrm{mL}$`,
      String.raw`小于 $5.00\ \mathrm{mL}$`,
      String.raw`最初未电离的酸会继续电离，总共 $1.000\ \mathrm{mmol}$，等当体积为 $5.00\ \mathrm{mL}$。`,
    ],
    [
      String.raw`向 $40\ \mathrm{mL}$ 无氯离子的碱溶液加入 $10\ \mathrm{mL}$ $0.10\ \mathrm{mol/L}$ $\ce{HCl}$。氯离子浓度为多少？`,
      String.raw`$0.020\ \mathrm{mol/L}$`,
      String.raw`$0.10\ \mathrm{mol/L}$`,
      String.raw`$0.025\ \mathrm{mol/L}$`,
      String.raw`没有氯离子损失时，$1.0\ \mathrm{mmol}$ 除以总体积 $50\ \mathrm{mL}$。`,
    ],
    [
      String.raw`$25\ \mathrm{^\circ C}$，$\ce{HA}$ 与 $\ce{A-}$ 浓度相等，$K_{\mathrm{a}}=10^{-4}$，溶液 $\mathrm{pH}$ 为多少？`,
      '4',
      '7',
      '10',
      String.raw`由电离平衡式 $c(\ce{H+})=K_{\mathrm{a}}\cdot\dfrac{c(\ce{HA})}{c(\ce{A-})}$，浓度比为 1。`,
    ],
  ]
)
caseSet(
  14,
  (alt) => {
    const [Q, eff, V, n, m, net, O, H] = alt
      ? [38600, 90, '1.00', 0.4, 11.52, 0.36, 0.1, 0.02]
      : [19300, 80, '0.500', 0.2, 5.12, 0.16, 0.05, 0.02]
    return [
      alt ? '增大电量后的铜回收' : '隔膜电解回收铜',
      String.raw`用直流电源电解。左室为酸性硫酸铜溶液（$\ce{Cu^2+}$ 足量），右室为稀硫酸，两室均用惰性电极，仅允许 $\ce{H+}$ 通过的理想交换膜将两室隔开。左极接负极，发生析铜和 $\ce{2H+ + 2e- -> H2}$，析铜电流效率 $${eff}\%$。右极仅生成 $\ce{O2}$ 和 $\ce{H+}$。总电量 $${Q}\ \mathrm{C}$，左室体积恒为 $${V}\ \mathrm{L}$。取 $F=96500\ \mathrm{C/mol}$，$M(\ce{Cu})=64.0\ \mathrm{g/mol}$。`,
      { eff, Q },
      [
        [
          'C06-2',
          String.raw`电解过程中，电子和膜中 $\ce{H+}$ 的移动方向如何？`,
          [
            String.raw`电子由负极经导线到左极，$\ce{H+}$ 从右室向左室迁移`,
            String.raw`电子由负极到左极，$\ce{H+}$ 从左室到右室`,
            '电子经交换膜从右室到左室',
          ],
          '',
          '把两极的反应分开看。哪一室失去正电荷，需要靠离子迁移补充？',
          String.raw`左极是阴极，电子由电源负极送来。阴极消耗 $\ce{Cu^2+}$ 或 $\ce{H+}$ 后，$\ce{H+}$ 通过膜自右向左补偿电荷。电子不穿过电解液和离子膜。`,
        ],
        [
          'C12-3',
          '阴极上析出铜的质量是多少？',
          m,
          'g',
          '先把总电量换成电子的物质的量，再抽出用于析铜的部分。',
          String.raw`$n(\ce{e-})=${Q}/96500=${n}\ \mathrm{mol}$。$\ce{Cu^2+ + 2e- -> Cu}$，析铜质量 $=${n}\times${eff}\%\div2\times64=${m}\ \mathrm{g}$。`,
        ],
        [
          'C12-2',
          String.raw`本次电解中，有多少摩尔 $\ce{H+}$ 通过交换膜？`,
          n,
          'mol',
          '膜要补偿的是全部电流对应的电荷。',
          String.raw`$\ce{H+}$ 是唯一能过膜的离子，带一个单位正电荷。每传递 $1\ \mathrm{mol}$ 电子就有 $1\ \mathrm{mol}$ $\ce{H+}$ 迁移，故为 $${n}\ \mathrm{mol}$。此处不再乘析铜效率。`,
        ],
        [
          'C12-3',
          String.raw`求两极各自产生气体的物质的量。按强电解质完全电离的简化模型，忽略酸根质子化等平衡，求左室 $\ce{H+}$ 浓度的变化量（末态减初态）。`,
          [
            String.raw`由 $\ce{2H2O -> O2 + 4H+ + 4e-}$ 得 $n(\ce{O2})=${O.toFixed(2)}\ \mathrm{mol}$`,
            String.raw`析氢电量占 $${100 - eff}\%$，得 $n(\ce{H2})=${H.toFixed(2)}\ \mathrm{mol}$`,
            String.raw`左室净增加 $\ce{H+}$ 为 $${n}-0.040=${net}\ \mathrm{mol}$`,
            String.raw`除以 $${V}\ \mathrm{L}$ 得浓度增加 $${alt ? '0.36' : '0.32'}\ \mathrm{mol/L}$`,
          ],
          '',
          String.raw`分别记录穿膜和析氢对左室 $\ce{H+}$ 数量的影响，再按第一问判断的方向合并。`,
          String.raw`阳极只析氧，故 $\ce{O2}$ 为 $${n}/4=${O.toFixed(2)}\ \mathrm{mol}$。阴极过剩电量对应 $0.040\ \mathrm{mol}$ 电子，生成 $0.020\ \mathrm{mol}$ $\ce{H2}$，消耗了 $0.040\ \mathrm{mol}$ $\ce{H+}$。净增加 $${net}\ \mathrm{mol}$，浓度升高 $${alt ? '0.36' : '0.32'}\ \mathrm{mol/L}$。`,
        ],
      ],
    ]
  },
  [
    [
      '电解池中铜离子在哪一极得到电子？',
      '接电源负极的阴极',
      '阳极',
      '离子交换膜上',
      '电解池阴极接电源负极，发生还原。',
    ],
    [
      String.raw`通过 $0.50\ \mathrm{mol}$ 电子，其中 $60\%$ 用来还原二价铜，析出几摩尔铜？`,
      String.raw`$0.15\ \mathrm{mol}$`,
      String.raw`$0.30\ \mathrm{mol}$`,
      String.raw`$0.25\ \mathrm{mol}$`,
      String.raw`真正用于析铜的电子为 $0.30\ \mathrm{mol}$，每个铜离子需 2 个电子。`,
    ],
    [
      String.raw`某电解池中膜只允许二价阳离子通过。外电路共转移 $0.40\ \mathrm{mol}$ 电子，过膜离子多少摩尔？`,
      String.raw`$0.20\ \mathrm{mol}$`,
      String.raw`$0.40\ \mathrm{mol}$`,
      String.raw`$0.80\ \mathrm{mol}$`,
      String.raw`过膜离子携带的总正电荷对应 $0.40\ \mathrm{mol}$ 单位电荷，每个离子带两个。`,
    ],
    [
      String.raw`酸性溶液中阴极生成 $0.030\ \mathrm{mol}$ $\ce{H2}$，消耗多少摩尔 $\ce{H+}$？`,
      String.raw`$0.060\ \mathrm{mol}$`,
      String.raw`$0.015\ \mathrm{mol}$`,
      String.raw`$0.030\ \mathrm{mol}$`,
      String.raw`电极反应为 $\ce{2H+ + 2e- -> H2}$，按 $2:1$ 换算。`,
    ],
  ]
)
caseSet(
  15,
  (alt) => {
    const [atom, n, k, p, formula, d, other] = alt
      ? ['$\\ce{S}$', 16, 6, 4, '$\\ce{SO2}$', 2, '$\\ce{CO2}$']
      : ['$\\ce{P}$', 15, 5, 3, '$\\ce{PCl3}$', 3, '$\\ce{BF3}$']
    return [
      alt ? '相同分子式类型为何极性不同' : '中心原子的孤电子对',
      String.raw`主族元素 $\ce{X}$ 的基态原子有三个占据电子的电子层，最外层有 ${k} 个电子。取其${alt ? '二氧化物 $\\ce{XO2}$（气态小分子）' : '三氯化物 $\\ce{XCl3}$'}，$\ce{X}$ 为中心原子，分子中无其他连接方式。用价层电子对互斥模型分析，双键按一个成键电子域计。`,
      { k, d },
      [
        [
          'C04-2',
          String.raw`$\ce{X}$ 是哪种元素？`,
          [atom, alt ? String.raw`$\ce{P}$` : String.raw`$\ce{S}$`, alt ? String.raw`$\ce{O}$` : String.raw`$\ce{N}$`],
          '',
          '电子层数先定周期，再用主族元素最外层电子数定位。',
          String.raw`$\ce{X}$ 属于第三周期第 ${alt ? '16（ⅥA）' : '15（ⅤA）'} 族，故为 ${atom}。`,
        ],
        [
          'C13-1',
          String.raw`基态 $\ce{X}$ 原子的 $3p$ 亚层有多少个电子？`,
          p,
          '个',
          String.raw`前两层填满后，最外层先填 $3s$，剩下的进入 $3p$。`,
          String.raw`${atom} 是 ${n} 号元素。价层排布为 $3s^2 3p^{${alt ? '4' : '3'}}$，因此 $3p$ 亚层有 ${p} 个电子。`,
        ],
        [
          'C14-1',
          String.raw`在 $\ce{${alt ? 'XO2' : 'XCl3'}}$ 分子中，中心原子上有几对孤电子？`,
          1,
          '对',
          '用中心原子价电子数减去满足端原子通常成键需求的电子数，再除以二。',
          alt
            ? String.raw`$\ce{S}$ 的价电子为 6，两个 $\ce{O}$ 的总成键需求按 4 个电子计，孤电子对数 $\dfrac{6-4}{2}=1$。中心有 2 个成键电子域。`
            : String.raw`$\ce{P}$ 有 5 个价电子，分别与三个 $\ce{Cl}$ 形成单键，余下 2 个电子构成 1 对孤电子。`,
        ],
        [
          'C14-3',
          String.raw`比较 $\ce{${alt ? 'XO2' : 'XCl3'}}$ 与 ${other} 的空间结构和分子极性。把电子域数、原子构型和键偶极能否抵消联系起来。`,
          [
            `${formula} 的中心有 ${d} 个成键电子域和 1 对孤电子`,
            String.raw`${formula} 呈${alt ? '$\\mathrm{V}$ 形' : '三角锥形'}，键偶极不能完全抵消，是极性分子`,
            `${other} 中心无孤电子对，分子为${alt ? '直线形' : '平面三角形'}`,
            `${other} 结构对称，键偶极矢量和为零，是非极性分子`,
          ],
          '',
          '先数电子域，再把孤电子对从原子构型中去掉。判断极性时把键偶极当成有方向的量。',
          String.raw`${formula} 的电子域构型为${alt ? '平面三角形' : '四面体'}，去掉一对孤电子所占的位置，原子构型为${alt ? '$\\mathrm{V}$ 形' : '三角锥形'}。${other} 的边缘原子相同且对称，虽有极性键，净偶极矩为零。`,
        ],
      ],
    ]
  },
  [
    [
      '某第三周期主族元素最外层有 7 个电子，该元素是哪种？',
      String.raw`$\ce{Cl}$`,
      String.raw`$\ce{F}$`,
      String.raw`$\ce{Ar}$`,
      '先定位第三周期，再找第 17 族。氟在第二周期。',
    ],
    [
      String.raw`基态原子的价层排布为 $3s^2 3p^4$，未成对电子有几个？`,
      '2 个',
      '4 个',
      '1 个',
      String.raw`三个 $p$ 轨道先各占一个电子，第 4 个再与其中一个配对。`,
    ],
    [
      String.raw`$\ce{CO2}$ 中两个 $\ce{C=O}$ 双键在中心碳周围共算几个成键电子域？`,
      '2 个',
      '4 个',
      '1 个',
      '每个双键在价层电子对互斥模型中只算一个方向。',
    ],
    [
      '下列哪一项足以说明所有键偶极相互抵消？',
      '两个等大的键偶极方向相反',
      '所有键都是极性键',
      '分子的所有键一样长',
      '偶极是矢量。大小相同还要看空间方向。',
    ],
  ]
)
caseSet(
  16,
  (alt) => {
    return [
      alt ? '氧空位怎样改变钛的价态' : '铁空位怎样改变铁的价态',
      String.raw`理想立方晶胞棱长 $a=4.00\times10^{-8}\ \mathrm{cm}$。${alt ? '$\\ce{Ca^2+}$ 在八个顶点，$\\ce{Ti^4+}$ 在体心，$\\ce{O^2-}$ 在六个面心。取 $\\ce{Ca}$、$\\ce{Ti}$、$\\ce{O}$ 的相对原子质量分别为 40、48、16。' : '$\\ce{O^2-}$ 位于八个顶点和六个面心，$\\ce{Fe^2+}$ 位于十二条棱的中点和体心。取 $\\ce{Fe}$、$\\ce{O}$ 的相对原子质量分别为 56、16。'}取 $N_{\mathrm{A}}=6.00\times10^{23}\ \mathrm{mol}^{-1}$。晶胞示意图分层标记，理想结构不含空位。`,
      {},
      [
        [
          'C15-2',
          alt ? String.raw`每个理想晶胞均摊到几个 $\ce{Ca^2+}$？` : String.raw`每个理想晶胞均摊到几个 $\ce{Fe^2+}$？`,
          alt ? ['1 个', '8 个', '4 个'] : ['4 个', '13 个', '7 个'],
          '',
          '顶点、棱心、面心、体心分别由几个相邻晶胞共有？',
          alt
            ? String.raw`八个顶点各贡献 $\dfrac{1}{8}$ 个，合计 1 个 $\ce{Ca^2+}$。`
            : String.raw`十二个棱心各贡献 $\dfrac{1}{4}$ 个，体心全计，合计 $\dfrac{12}{4}+1=4$ 个 $\ce{Fe^2+}$。`,
        ],
        [
          'C02-3',
          String.raw`$1\ \mathrm{mol}$ 理想晶胞中含有多少摩尔 $\ce{O^2-}$？`,
          alt ? 3 : 4,
          'mol',
          String.raw`先求出一个晶胞均摊后的氧离子个数，再按比例放大到 $1\ \mathrm{mol}$ 晶胞。`,
          alt
            ? String.raw`每个面心由两个晶胞共有，氧离子数为 $\dfrac{6}{2}=3$，每晶胞还含 1 个钙离子与 1 个钛离子。`
            : String.raw`$\ce{O^2-}$ 数为 $\dfrac{8}{8}+\dfrac{6}{2}=4$。每晶胞由 4 个 $\ce{FeO}$ 化学式单元构成。`,
        ],
        [
          'C15-3',
          '计算无空位时的理论密度。',
          alt ? 3.54 : 7.5,
          'g/cm³',
          String.raw`单个晶胞的质量用每摩尔晶胞质量除以 $N_{\mathrm{A}}$，单个晶胞的体积用 $a^3$。`,
          String.raw`$1\ \mathrm{mol}$ 晶胞的质量为 ${alt ? '$40+48+3\\times16=136$' : '$4\\times(56+16)=288$'} $\mathrm{g}$。$a^3=6.40\times10^{-23}\ \mathrm{cm^3}$。$\rho=\dfrac{${alt ? 136 : 288}}{6.00\times6.40}\approx${alt ? '3.54' : '7.50'}\ \mathrm{g/cm^3}$。`,
          2,
        ],
        [
          'C26-1',
          alt
            ? String.raw`现在每 100 个晶胞共失去 5 个 $\ce{O^2-}$，仅靠部分 $\ce{Ti^4+}$ 变为 $\ce{Ti^3+}$ 维持电中性。求这 100 个晶胞中变价的钛离子数、$\ce{Ti^3+}$ 占钛的比例和平均组成式。`
            : String.raw`现在每 100 个氧离子对应 5 个铁空位，其余铁只含 $\ce{Fe^2+}$ 和 $\ce{Fe^3+}$。求两种铁离子的数目，给出平均组成式，说明为何能维持电中性。`,
          alt
            ? [
                String.raw`100 个理想晶胞含 100 个 $\ce{Ti}$、300 个 $\ce{O}$`,
                String.raw`失去 5 个 $\ce{O^2-}$，需减少 10 个单位正电荷`,
                String.raw`10 个 $\ce{Ti^4+}$ 变为 $\ce{Ti^3+}$，占全部钛的 $10\%$`,
                String.raw`平均组成式为 $\ce{CaTiO_{2.95}}$（$\ce{Ca100Ti100O295}$）`,
              ]
            : [
                String.raw`以 100 个 $\ce{O^2-}$ 为基准，实际铁离子共 95 个`,
                String.raw`设三价铁 $x$ 个，列 $3x+2(95-x)=200$`,
                String.raw`求得 $\ce{Fe^3+}$ 10 个、$\ce{Fe^2+}$ 85 个`,
                String.raw`平均组成式为 $\ce{Fe_{0.95}O}$（$\ce{Fe95O100}$）`,
              ],
          '',
          '丢失负离子需要减少正电荷，丢失正离子需要增加其余正离子的平均价态。',
          alt
            ? String.raw`100 个 $\ce{Ca}$、100 个 $\ce{Ti}$、295 个 $\ce{O}$。设 $y$ 个 $\ce{Ti^3+}$，$200+3y+4(100-y)=590$，得 $y=10$。按一个钙归一得 $\ce{CaTiO_{2.95}}$。`
            : String.raw`若 95 个铁全是二价，只提供 190 个单位正电荷，缺 10 个。把 10 个铁改成三价就恰好补足。铁、氧原子个数比为 $95:100$。`,
        ],
      ],
    ]
  },
  [
    [
      '一个立方晶胞的十二个棱心各有一个相同原子。只数这些原子，每晶胞均摊多少？',
      '3 个',
      '6 个',
      '12 个',
      String.raw`一条棱由四个晶胞共有，每个棱心只贡献 $\dfrac{1}{4}$。`,
    ],
    [
      String.raw`每晶胞有两个 $\ce{AB2}$ 化学式单元，$0.50\ \mathrm{mol}$ 晶胞含多少摩尔 $\ce{B}$ 原子？`,
      String.raw`$2\ \mathrm{mol}$`,
      String.raw`$1\ \mathrm{mol}$`,
      String.raw`$0.50\ \mathrm{mol}$`,
      String.raw`每晶胞有 4 个 $\ce{B}$ 原子，$0.50\times4=2\ \mathrm{mol}$。`,
    ],
    [
      '晶胞质量不变，立方晶胞棱长扩大为原来的 2 倍，密度如何变？',
      String.raw`变为 $\dfrac{1}{8}$`,
      String.raw`变为 $\dfrac{1}{4}$`,
      String.raw`变为 $\dfrac{1}{2}$`,
      '体积随棱长的三次方变化，质量不变时密度与体积成反比。',
    ],
    [
      String.raw`少一个 $\ce{O^2-}$，只靠三价金属还原为二价补偿，需几个金属离子变价？`,
      '2 个',
      '1 个',
      '4 个',
      '负电荷少两个单位，需把正电荷也减少两个单位。每个金属离子只降一价。',
    ],
  ]
)
caseSet(
  17,
  (alt) => {
    const [m, M, c, h, a, b] = alt
      ? ['0.580', 58, '1.320', '0.540', 3, 6]
      : ['0.460', 46, '0.880', '0.540', 2, 6]
    return [
      alt ? '一组氢谱峰的含氧化合物' : '三组氢谱峰的含氧化合物',
      String.raw`纯有机物 $\ce{X}$ 只含 $\ce{C}$、$\ce{H}$、$\ce{O}$，摩尔质量 $${M}\ \mathrm{g/mol}$。$${m}\ \mathrm{g}$ $\ce{X}$ 完全燃烧生成 $\ce{CO2}$ $${c}\ \mathrm{g}$、$\ce{H2O}$ $${h}\ \mathrm{g}$。$\ce{^1H}$ 核磁共振谱如图，忽略裂分和交换，按不同化学环境计峰。${alt ? '红外光谱还显示 $\\ce{X}$ 含羰基。' : ''}取 $\ce{C}$、$\ce{H}$、$\ce{O}$ 的相对原子质量为 12、1、16。`,
      { m },
      [
        [
          'C16-2',
          alt
            ? '图中甲基区只有一组峰，面积对应全部氢原子。可直接推出什么？'
            : String.raw`谱图中有三组峰，积分面积之比为 $3:2:1$。能直接推出什么？`,
          alt
            ? ['氢原子处于同一种化学环境', '分子中只有一个氢原子', String.raw`$\ce{X}$ 一定有苯环`]
            : ['三类氢的个数之比为 $3:2:1$', '分子中一定恰好有三个碳原子', '三个峰分别代表三种元素'],
          '',
          '先区分峰组数与峰面积，不要从峰组数直接猜碳数。',
          alt
            ? '忽略裂分与交换时，一组氢谱峰对应一种化学环境。等效的多个氢可以共用一组峰。'
            : '峰组数反映不同的氢环境，积分面积比反映对应的氢原子个数比。',
        ],
        [
          'C16-1',
          String.raw`每个 $\ce{X}$ 分子中含几个碳原子？`,
          a,
          '个',
          String.raw`由摩尔质量求出样品物质的量，用生成的 $\ce{CO2}$ 的物质的量除以它。`,
          String.raw`$n(\ce{X})=\dfrac{${m}}{${M}}=0.0100\ \mathrm{mol}$。$n(\ce{C})=\dfrac{${c}}{44}=0.0${a}0\ \mathrm{mol}$，二者比为 $${a}:1$。`,
        ],
        [
          'C16-1',
          String.raw`每个 $\ce{X}$ 分子中含几个氢原子？`,
          b,
          '个',
          String.raw`$1\ \mathrm{mol}$ 水对应 $2\ \mathrm{mol}$ 氢原子，氧元素不宜从二氧化碳和水直接相加。`,
          String.raw`$n(\ce{H})=2\times\dfrac{0.540}{18}=0.0600\ \mathrm{mol}$，所以 $\ce{H}$ 原子数为 6。剩余相对质量 $${M}-12\times${a}-6=16$，对应一个 $\ce{O}$。`,
        ],
        [
          'C18-5',
          alt
            ? String.raw`确定 $\ce{X}$ 的分子式与结构简式。$\ce{X}$ 与 $\ce{H2}$ 催化加成得到 $\ce{Y}$，再由 $\ce{Y}$ 消去得到 $\ce{Z}$。写出 $\ce{Y}$、$\ce{Z}$ 的结构简式，说明为什么排除丙醛。`
            : String.raw`确定 $\ce{X}$ 的分子式和结构简式。$\ce{X}$ 依次发生催化氧化和进一步氧化得到 $\ce{Y}$ 和 $\ce{Z}$，再由 $\ce{Z}$ 与 $\ce{X}$ 酯化。写出 $\ce{Y}$、$\ce{Z}$ 和酯的结构简式。`,
          alt
            ? [
                String.raw`分子式 $\ce{C3H6O}$，能与 $\ce{H2}$ 加成且氢等效，结构为 $\ce{CH3COCH3}$`,
                String.raw`丙醛有醛基氢等不同环境，与单一氢谱峰不符`,
                String.raw`$\ce{Y}$ 为 $\ce{CH3CH(OH)CH3}$`,
                String.raw`$\ce{Z}$ 为 $\ce{CH2=CHCH3}$`,
              ]
            : [
                String.raw`分子式 $\ce{C2H6O}$，三组峰排除二甲醚，$\ce{X}$ 为 $\ce{CH3CH2OH}$`,
                String.raw`$\ce{Y}$ 为 $\ce{CH3CHO}$`,
                String.raw`$\ce{Z}$ 为 $\ce{CH3COOH}$`,
                String.raw`酯为 $\ce{CH3COOCH2CH3}$`,
              ],
          '',
          '每一步保留碳骨架，只有两个分子结合时才把碳数相加。',
          alt
            ? String.raw`$\ce{X}$ 为丙酮，两个甲基等效。羰基加氢生成 2-丙醇，再脱水消去得到丙烯。三步中碳数均为 3。`
            : String.raw`乙醇的甲基、亚甲基和羟基氢正好符合 $3:2:1$。乙醇氧化为乙醛，再氧化为乙酸。乙酸与乙醇酯化得到四个碳的乙酸乙酯。`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`忽略裂分与交换，$\ce{CH3OCH3}$ 有几种化学环境的氢？`,
      '1 种',
      '2 种',
      '6 种',
      '两个甲基关于氧对称，六个氢等效。',
    ],
    [
      String.raw`$0.020\ \mathrm{mol}$ 有机物完全燃烧产生 $0.080\ \mathrm{mol}$ $\ce{CO2}$，每个分子含多少个碳？`,
      '4 个',
      '2 个',
      '8 个',
      String.raw`全部碳都进了 $\ce{CO2}$，系数比为 $4:1$。`,
    ],
    [
      String.raw`完全燃烧生成 $1.80\ \mathrm{g}$ $\ce{H2O}$，原样品含多少摩尔氢原子？`,
      String.raw`$0.20\ \mathrm{mol}$`,
      String.raw`$0.10\ \mathrm{mol}$`,
      String.raw`$1.80\ \mathrm{mol}$`,
      String.raw`$1.80\ \mathrm{g}$ 水为 $0.10\ \mathrm{mol}$，氢原子数还要乘 2。`,
    ],
    [
      String.raw`$\ce{CH3CHO}$ 与 $\ce{H2}$ 在适当条件下加成，产物是什么？`,
      '乙醇',
      '乙酸',
      '甲醇',
      String.raw`羰基加氢形成羟基，碳数不变，得到 $\ce{CH3CH2OH}$。`,
    ],
  ]
)
caseSet(
  18,
  (alt) => {
    const [n, acid, M, e, poly] = alt ? [50, 'HOCH₂COOH', 76, 49, 2918] : [100, 'CH₃CH(OH)COOH', 90, 99, 7218]
    return [
      alt ? '环形聚酯会多耗碱吗' : '聚乳酸链末端的一分之差',
      String.raw`由 ${n} 个 $\ce{${alt ? 'HOCH2COOH' : 'CH3CH(OH)COOH'}}$ 分子缩合得到一条无支链的直链聚酯。单体摩尔质量 $${M}\ \mathrm{g/mol}$。规定每条链都含 ${n} 个单体残基，未封端，无副反应。相对原子质量取 H 为 1、C 为 12、O 为 16。用足量 $\ce{NaOH}$ 水溶液加热至完全水解，普通醇羟基不计耗碱。`,
      { n, acid },
      [
        [
          'C07-2',
          '形成一个新的酯键时，净脱去什么？',
          [String.raw`1 分子 $\ce{H2O}$`, String.raw`1 分子 $\ce{H2}$`, String.raw`1 分子 $\ce{CO2}$`],
          '',
          String.raw`对照羧基和羟基生成酯的反应，核对前后 $\ce{H}$、$\ce{O}$ 数量。`,
          String.raw`羧基与醇羟基酯化形成 $\ce{-COO-}$。两个分子变成一个相连的分子和一分子水。`,
        ],
        [
          'C20-2',
          '这条直链分子含多少个酯键？',
          e,
          '个',
          '先用 2 个、3 个单体画短链，数相邻连接位置。',
          `${n} 个单体依次相连需 ${e} 次连接，留下一个醇羟基与一个羧基。`,
        ],
        [
          'C20-2',
          '求这种直链聚酯的摩尔质量。',
          poly,
          'g/mol',
          '用所有单体的质量减去缩合时真正脱去的水。',
          String.raw`$M=${n}\times${M}-${e}\times18=${poly}\ \mathrm{g/mol}$。若只乘重复单元的质量，会漏掉链端合计 $18\ \mathrm{g/mol}$。`,
        ],
        [
          'C18-4',
          alt
            ? String.raw`求 $1\ \mathrm{mol}$ 该直链分子完全碱解并中和端基所耗 $\ce{NaOH}$。若首尾再缩合成环，比较同样物质的量的环形分子与直链的耗碱量及摩尔质量。`
            : String.raw`求 $1\ \mathrm{mol}$ 该直链分子完全碱解并中和端基所耗 $\ce{NaOH}$。若仅把末端羧基用甲醇完全酯化，比较同样物质的量的封端分子与原链的耗碱量及摩尔质量。`,
          [
            String.raw`原链 $${e}\ \mathrm{mol}$ 酯键消耗 $${e}\ \mathrm{mol}$ $\ce{NaOH}$`,
            String.raw`端羧基另耗 $1\ \mathrm{mol}$，共 $${n}\ \mathrm{mol}$ $\ce{NaOH}$`,
            `改变后每分子有 ${n} 个酯键且无游离羧基，耗碱量不变`,
            alt
              ? String.raw`再脱一分子水，摩尔质量减少 $18\ \mathrm{g/mol}$，为 $2900\ \mathrm{g/mol}$`
              : String.raw`引入甲醇脱水，摩尔质量增加 $14\ \mathrm{g/mol}$，为 $7232\ \mathrm{g/mol}$`,
          ],
          '',
          '把酯键和未反应的羧基分两列计数，改变端基后再做一次。',
          String.raw`每个酯键消耗一个 $\ce{OH-}$，每个游离羧基也消耗一个 $\ce{OH-}$。新酯键增加 1 个，游离羧基减少 1 个，总耗碱不变。${alt ? '分子内闭环再脱水，质量减少 $18\\ \\mathrm{g/mol}$。' : '以 $32\\ \\mathrm{g/mol}$ 的甲醇酯化后脱去 $18\\ \\mathrm{g/mol}$ 水，净增 $14\\ \\mathrm{g/mol}$。'}`,
        ],
      ],
    ]
  },
  [
    [
      '羧基与醇羟基缩合成酯，两个分子的摩尔质量之和减多少才是产物摩尔质量？',
      String.raw`$18\ \mathrm{g/mol}$`,
      String.raw`$16\ \mathrm{g/mol}$`,
      String.raw`$2\ \mathrm{g/mol}$`,
      String.raw`每生成一分子酯，净脱去一分子水。水的摩尔质量为 $18\ \mathrm{g/mol}$。`,
    ],
    [
      '六个双官能团单体首尾依次相连成开链，不闭环，共有几处相邻连接？',
      '5 处',
      '6 处',
      '12 处',
      '从第一个单体开始，每增加一个单体只多出一处连接。',
    ],
    [
      '与同样残基数的环形聚酯相比，末端为羟基和羧基的直链摩尔质量有何不同？',
      String.raw`多 $18\ \mathrm{g/mol}$`,
      String.raw`少 $18\ \mathrm{g/mol}$`,
      '完全相等',
      '由直链闭环需再脱去一分子水。',
    ],
    [
      String.raw`某分子有两个普通醇形成的羧酸酯基、一个游离羧基，无其他耗碱基团。$1\ \mathrm{mol}$ 完全反应耗 $\ce{NaOH}$ 多少？`,
      String.raw`$3\ \mathrm{mol}$`,
      String.raw`$2\ \mathrm{mol}$`,
      String.raw`$1\ \mathrm{mol}$`,
      '两个酯基皂化耗两份，羧基中和另耗一份。',
    ],
  ]
)
caseSet(
  19,
  (alt) => {
    const [v, w, m, z] = alt ? ['448.0', '0.440', 10, 60] : ['358.4', '0.352', 8, 48]
    return [
      alt ? '两种测法会一起偏高吗' : '用两条气路核对尿素含量',
      String.raw`取 $1.000\ \mathrm{g}$ 含惰性杂质的尿素样品，反应为 $\ce{CO(NH2)2 + 2HNO2 -> CO2 ^ + 2N2 ^ + 3H2O}$。样品中尿素完全反应，进入后续装置的气体只含 $\ce{CO2}$、$\ce{N2}$ 和水蒸气。先用不吸收 $\ce{CO2}$、$\ce{N2}$ 的干燥剂除水，再用已称量的干燥固体碱性吸收剂定量吸收 $\ce{CO2}$，增重 $${w}\ \mathrm{g}$。剩余干燥气体折算到标准状况为 $${v}\ \mathrm{mL}$。忽略溶解和气路原有空气，取 $V_{\mathrm{m}}=22.4\ \mathrm{L/mol}$，$M(\ce{CO2})=44$、$M(\text{尿素})=60$，单位 $\mathrm{g/mol}$。`,
      { w, v },
      [
        [
          'C05-2',
          String.raw`只按题给反应，生成的 $\ce{N2}$ 中氮原子的来源如何？`,
          [String.raw`尿素和 $\ce{HNO2}$ 各提供一半`, '全部来自尿素', String.raw`全部来自 $\ce{HNO2}$`],
          '',
          '把反应前两种含氮物质的氮原子个数分别写在分子式下。',
          String.raw`每个尿素分子提供两个氮原子，两个亚硝酸分子合计也提供两个。此处只统计总体来源，不推断每一个 $\ce{N2}$ 的成键路径。`,
        ],
        [
          'C02-4',
          String.raw`由剩余干气体积求反应生成 $\ce{N2}$ 的物质的量。`,
          2 * m,
          'mmol',
          String.raw`先看哪种气体被吸收，标准状况下每毫摩尔气体占 $22.4\ \mathrm{mL}$。`,
          String.raw`除水和 $\ce{CO2}$ 后只剩 $\ce{N2}$，$n=${v}/22.4=${m * 2}\ \mathrm{mmol}$。`,
        ],
        [
          'C25-1',
          '仅用固体吸收剂增重，求样品中尿素的质量分数。',
          z,
          '%',
          String.raw`对应关系为 $1\ \mathrm{mol}$ 尿素产生 $1\ \mathrm{mol}$ $\ce{CO2}$。`,
          String.raw`$n(\ce{CO2})=${w}/44=${m}\ \mathrm{mmol}$，尿素质量为 $${m}\times60\ \mathrm{mg}=${m * 60}\ \mathrm{mg}$，质量分数为 $${z}\%$。`,
        ],
        [
          'C25-1',
          alt
            ? String.raw`先由 $\ce{N2}$ 体积核对上述结果。若另一次实验中干燥剂失效，多余水蒸气被称量吸收管全部截留，末端仍测干气，分别判断两种测法的偏差。`
            : String.raw`先由 $\ce{N2}$ 体积核对上述结果。若另一次实验中 $\ce{CO2}$ 只有一部分被吸收，未吸收的 $\ce{CO2}$ 全进入末端量气装置，分别判断两种测法的偏差。`,
          [
            String.raw`$n(\text{尿素})=n(\ce{N2})/2=${m}\ \mathrm{mmol}$`,
            String.raw`体积法得质量分数 $${z}\%$，两法相符`,
            alt ? '吸收管额外吸水，称量法偏高' : String.raw`吸收管少吸收 $\ce{CO2}$，称量法偏低`,
            alt ? String.raw`末端 $\ce{N2}$ 量不受影响，体积法不变` : String.raw`残余 $\ce{CO2}$ 被误计成氮气，体积法偏高`,
          ],
          '',
          '分开写下吸收管和量气装置实际测到的物质，再比较各自与理想值的差。',
          String.raw`体积法求得质量分数为 $${m}\times60/1000=${z}\%$。${alt ? '同一份样品中额外的水使增重比 $\\ce{CO2}$ 实际质量大，但没有到达量气端，所以两种结果不会一起偏高。' : '吸收不完全时，少掉的 $\\ce{CO2}$ 留在待测气体中。因此增重不足，量气读数却变大，两个结果向相反方向偏移。'}`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`$\ce{2NH3 + 3CuO -> N2 + 3Cu + 3H2O}$ 中，氮元素化合价如何改变？`,
      String.raw`$-3$ 升至 0`,
      String.raw`0 降至 $-3$`,
      String.raw`$+3$ 降至 0`,
      String.raw`氨中氮是 $-3$ 价，氮气中为 0 价，氮元素被氧化。`,
    ],
    [
      String.raw`标准状况下，$112\ \mathrm{mL}$ 干燥氮气约为多少毫摩尔？`,
      String.raw`$5.0\ \mathrm{mmol}$`,
      String.raw`$0.005\ \mathrm{mmol}$`,
      String.raw`$50\ \mathrm{mmol}$`,
      String.raw`用 $112\ \mathrm{mL}$ 除以 $22.4\ \mathrm{mL/mmol}$。`,
    ],
    [
      String.raw`只吸收 $\ce{CO2}$ 的管增重 $0.220\ \mathrm{g}$，对应多少摩尔 $\ce{CO2}$？`,
      String.raw`$0.0050\ \mathrm{mol}$`,
      String.raw`$0.010\ \mathrm{mol}$`,
      String.raw`$0.220\ \mathrm{mol}$`,
      String.raw`用增重除以 $\ce{CO2}$ 的摩尔质量 $44\ \mathrm{g/mol}$。`,
    ],
    [
      String.raw`若吸收管已完全吸收 $\ce{CO2}$，但其后量气装置漏出部分 $\ce{N2}$，哪项正确？`,
      '称量法不受影响，体积法偏低',
      '两者都偏低',
      '称量法偏高，体积法偏低',
      String.raw`漏气发生在称量管之后。已被截留的 $\ce{CO2}$ 质量不变，$\ce{N2}$ 收集量减少。`,
    ],
  ]
)
