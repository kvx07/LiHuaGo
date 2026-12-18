'use strict'
caseSet(
  0,
  (alt) => {
    const [v, u, L, d] = alt ? [7, 3, 6, 10] : [0, 4, 8, 4]
    return [
      alt ? '滑块会在同速前离开吗' : '货箱能跟上传送带吗',
      String.raw`长 $${L}\ \mathrm{m}$ 的水平传送带上表面以 $${u}\ \mathrm{m/s}$ 向右匀速运动。把质量为 $2\ \mathrm{kg}$ 的小物块从左端${alt ? String.raw`以向右 $7\ \mathrm{m/s}$ 的速度滑上传送带` : '轻放在带面上'}。动摩擦因数为 $0.20$，取 $g=10\ \mathrm{m/s^2}$。物块到达右端就脱离，忽略尺寸。`,
      { v, u, L },
      [
        [
          'P03-2',
          '刚接触带面时，物块所受摩擦力如何？',
          [
            String.raw`向${alt ? '左' : '右'}，大小 $4\ \mathrm{N}$`,
            String.raw`向${alt ? '右' : '左'}，大小 $4\ \mathrm{N}$`,
            '相对地面有无速度决定摩擦力是否存在',
          ],
          '',
          '在带面参考系里看物块往哪边滑。',
          String.raw`相对速度 $v_0-u=${v - u}\ \mathrm{m/s}$，物块相对带面向${alt ? '右' : '左'}滑。滑动摩擦力反向，大小 $\mu mg=4\ \mathrm{N}$。`,
        ],
        [
          'P04-3',
          '假设带足够长，从接触到首次同速需多长时间？',
          2,
          's',
          '先把速度差消去，注意加速度方向。',
          String.raw`取向右为正，$a=${alt ? '-' : ''}2\ \mathrm{m/s^2}$。令 $${v}\ ${alt ? '-' : '+'}\ 2t=${u}$，得 $t=2\ \mathrm{s}$。此时还没有判断带长是否足够。`,
        ],
        [
          'P04-4',
          '要使物块在离开前或刚离开时与带同速，传送带至少要多长？',
          d,
          'm',
          '带的两端固定在地面上，比较物块对地位移。',
          String.raw`匀变速段首尾速度的平均值为 $${d / 2}\ \mathrm{m/s}$，临界长度 $x=(${v}+${u})\times2/2=${d}\ \mathrm{m}$。${alt ? '这超过实际带长，须提前截断。' : '实际带更长，剩余路段匀速。'}`,
        ],
        [
          'P08-4',
          '按实际带长，求物块离开时的速率、在带上运动的总时间及这段过程的摩擦生热。',
          alt
            ? [
                '判断物块尚未同速就离开',
                String.raw`用 $v^2=49-4\times6$ 求得离开速率 $5\ \mathrm{m/s}$`,
                String.raw`由 $7-2t=5$ 得 $t=1\ \mathrm{s}$`,
                String.raw`相对滑动 $6-3\times1=3\ \mathrm{m}$，生热 $12\ \mathrm{J}$`,
              ]
            : [
                String.raw`同速后无相对滑动，离开速率 $4\ \mathrm{m/s}$`,
                String.raw`匀加速 $2\ \mathrm{s}$、匀速 $1\ \mathrm{s}$，共 $3\ \mathrm{s}$`,
                String.raw`相对滑动距离 $4\times2-4=4\ \mathrm{m}$`,
                String.raw`$Q=4\times4=16\ \mathrm{J}$`,
              ],
          '',
          '把同一时间内带面经过的长度与物块对地位移相减，取绝对值。',
          alt
            ? String.raw`实际 $6\ \mathrm{m}$ 小于临界 $10\ \mathrm{m}$。先用速度位移公式求出 $v=5\ \mathrm{m/s}$，再由速度差得到 $t=1\ \mathrm{s}$。物块比带面多走 $3\ \mathrm{m}$，故 $Q=12\ \mathrm{J}$。`
            : String.raw`前 $4\ \mathrm{m}$ 用时 $2\ \mathrm{s}$，后 $4\ \mathrm{m}$ 用时 $1\ \mathrm{s}$。前段带面走了 $8\ \mathrm{m}$，物块走了 $4\ \mathrm{m}$，故 $Q=4\times4=16\ \mathrm{J}$。后段摩擦力为零。`,
        ],
      ],
    ]
  },
  [
    [
      '皮带向西运动，木块对地也向西，但比带慢。木块所受滑动摩擦力向哪？',
      '向西',
      '向东',
      '没有摩擦力',
      '在带面看来木块向东滑。摩擦力阻碍相对滑动。',
    ],
    [
      String.raw`物块在匀速水平带上从 $2\ \mathrm{m/s}$ 加速到 $5\ \mathrm{m/s}$，加速度为 $1.5\ \mathrm{m/s^2}$。加速持续多久？`,
      String.raw`$2\ \mathrm{s}$`,
      String.raw`$\dfrac{10}{3}\ \mathrm{s}$`,
      String.raw`$3\ \mathrm{s}$`,
      String.raw`需要补上 $3\ \mathrm{m/s}$ 的速度差，用速度差除以加速度。`,
    ],
    [
      '从固定入口到固定出口，应该把哪段长度与带长比较？',
      '物块对地位移',
      '带面经过的长度',
      '相对滑动距离',
      '入口和出口相对地面静止。判断到达事件要在同一参考系中比较坐标。',
    ],
    [
      String.raw`物体和带同向，滑动期间对地分别走 $5\ \mathrm{m}$ 与 $9\ \mathrm{m}$，摩擦力 $3\ \mathrm{N}$。生热多少？`,
      String.raw`$12\ \mathrm{J}$`,
      String.raw`$15\ \mathrm{J}$`,
      String.raw`$27\ \mathrm{J}$`,
      String.raw`摩擦生热用相对滑动路程。两者单向且滑动方向没变，取位移差的绝对值 $4\ \mathrm{m}$。`,
    ],
  ]
)
caseSet(
  1,
  (alt) => {
    const [m, M, a, d, u, v, w, j, mu] = alt
      ? [3, 1, 4, 8, -2, 6, 4, 6, 0.2]
      : [2, 3, 3, 6, 0, 8, 3.2, 9.6, 0.16]
    return [
      alt ? '迎面相撞后滑行' : '刹车后黏住货车',
      String.raw`向右为正。质量 $${m}\ \mathrm{kg}$ 的小车 $A$ 从 $10\ \mathrm{m/s}$ 开始，以 $${a}\ \mathrm{m/s^2}$ 的加速度大小匀减速刹车。向右运动 $${d}\ \mathrm{m}$ 后，与质量 $${M}\ \mathrm{kg}$、${alt ? String.raw`向左运动的 $B$（速率 $2\ \mathrm{m/s}$）` : '静止的 $B$'} 瞬间碰撞并黏在一起。碰后两车作为整体在水平面滑行，动摩擦因数 $${mu}$。碰撞时忽略外力冲量，$g=10\ \mathrm{m/s^2}$。`,
      { m, M, d, u },
      [
        [
          'P14-2',
          '下列做法哪一项有充分依据？',
          [
            '仅对碰撞这段用两车水平方向动量守恒',
            '从开始刹车到相撞结束对两车用动量守恒',
            '碰撞前后两车总动能相等',
          ],
          '',
          '区分总时间很短与外力一直为零。',
          '碰撞时内力的冲量远大于外力冲量，水平总动量近似不变。刹车有外力冲量，黏合碰撞还会损失机械能。',
        ],
        [
          'P02-2',
          String.raw`碰撞前一瞬 $A$ 的速率是多少？`,
          v,
          'm/s',
          '先检查停车距离，再用不含时间的运动学公式。',
          String.raw`停车距离为 $100/(2\times${a})\ \mathrm{m}$，大于 $${d}\ \mathrm{m}$。碰前 $v^2=100-2\times${a}\times${d}=${v * v}$，$A$ 仍向右。`,
        ],
        [
          'P14-1',
          String.raw`碰撞过程中 $A$ 对 $B$ 的冲量大小为多少？`,
          j,
          'N·s',
          String.raw`先求两车的共同速度，再只看 $B$ 的动量变化。`,
          String.raw`共同速度 $w=(${m}\times${v}${alt ? String.raw`-1\times2` : ''})/(${m + M})=${w}\ \mathrm{m/s}$。对 $B$，$J=${M}\times(${w}${alt ? '+2' : '-0'})=${j}\ \mathrm{N}\cdot\mathrm{s}$，方向向右。`,
        ],
        [
          'P31-1',
          '求碰撞过程损失的机械能，以及从碰撞结束到共同停下的距离。分别交代两段的能量去向。',
          alt
            ? [
                String.raw`碰撞前两车总动能为 $56\ \mathrm{J}$`,
                String.raw`黏合后总动能为 $32\ \mathrm{J}$，碰撞损失 $24\ \mathrm{J}$`,
                String.raw`滑行用 $0.20\times4\times10\times x=32$`,
                String.raw`求得 $4\ \mathrm{m}$，区分形变发热与滑动生热`,
              ]
            : [
                String.raw`碰撞前总动能为 $64\ \mathrm{J}$`,
                String.raw`黏合后总动能为 $25.6\ \mathrm{J}$，碰撞损失 $38.4\ \mathrm{J}$`,
                String.raw`滑行用 $0.16\times5\times10\times x=25.6$`,
                String.raw`求得 $3.2\ \mathrm{m}$，区分形变发热与滑动生热`,
              ],
          '',
          '把黏合后的动能标在两段之间，它也是下一段的初动能。',
          String.raw`碰撞损失 $=\tfrac{1}{2}mv^2+\tfrac{1}{2}Mu^2-\tfrac{1}{2}(m+M)w^2=${alt ? String.raw`56-32=24` : String.raw`64-25.6=38.4`}\ \mathrm{J}$，主要转为内能和形变能等。滑行至停下时，动能经摩擦转化为内能。令 $\mu(m+M)gx=\tfrac{1}{2}(m+M)w^2$，得 $x=${alt ? '4' : '3.2'}\ \mathrm{m}$。`,
        ],
      ],
    ]
  },
  [
    [
      '水平面上两车相撞，哪项能直接支持碰撞时系统动量近似守恒？',
      '外力总冲量可忽略',
      '两车质量相等',
      '两车碰后分开',
      '系统动量的变化等于外力总冲量，质量和是否黏合不是判据。',
    ],
    [
      String.raw`车速 $6\ \mathrm{m/s}$，刹车加速度大小 $3\ \mathrm{m/s^2}$，前方 $7\ \mathrm{m}$ 处有静止物。能撞到吗？`,
      String.raw`不能，$6\ \mathrm{m}$ 就停了`,
      String.raw`能，以 $1\ \mathrm{m/s}$ 撞上`,
      '恰好停在物体处',
      String.raw`停车后不能继续沿原加速度外推。停车距离为 $36/6=6\ \mathrm{m}$。`,
    ],
    [
      String.raw`向右为正。质量 $2\ \mathrm{kg}$ 的球速度由 $-3$ 变为 $1\ \mathrm{m/s}$。合冲量是多少？`,
      String.raw`$+8\ \mathrm{N}\cdot\mathrm{s}$`,
      String.raw`$-4\ \mathrm{N}\cdot\mathrm{s}$`,
      String.raw`$+4\ \mathrm{N}\cdot\mathrm{s}$`,
      String.raw`速度变化量要带方向。$\Delta p=2\times[1-(-3)]=8\ \mathrm{N}\cdot\mathrm{s}$。`,
    ],
    [
      String.raw`碰前两车共有 $50\ \mathrm{J}$ 动能，黏合后滑动生热 $18\ \mathrm{J}$ 才停下，无其他损失。碰撞损失多少？`,
      String.raw`$32\ \mathrm{J}$`,
      String.raw`$18\ \mathrm{J}$`,
      String.raw`$50\ \mathrm{J}$`,
      String.raw`黏合瞬间只剩 $18\ \mathrm{J}$ 动能，故碰撞本身已损失 $32\ \mathrm{J}$。`,
    ],
  ]
)
caseSet(
  2,
  (alt) => {
    const [r, h, v, a, n, x, dist, low] = alt
      ? [1.6, 5, 6, 22.5, 2.5, 3.2, 4.8, 4]
      : [1, 2.8, 4, 16, 1.2, 5, 4, 2.4]
    return [
      alt ? '轨道顶端恰好无压力' : '滑道末端能否平抛',
      String.raw`质量 $0.20\ \mathrm{kg}$ 的小球从比最低点 $B$ 高 $${h}\ \mathrm{m}$ 的 $A$ 点静止滑下，沿光滑轨道从 $B$ 进入右半侧竖直半圆的内侧。半径 $${r}\ \mathrm{m}$，顶点 $C$ 为轨道终点，离地 $${x}\ \mathrm{m}$。小球视为质点，忽略空气阻力，离开后的空间无障碍。$g=10\ \mathrm{m/s^2}$。`,
      { r, h, x },
      [
        [
          'P06-2',
          String.raw`若小球能沿轨道到达 $C$，恰到 $C$ 尚未飞出时的径向方程是什么？`,
          [String.raw`$mg+N=mv^2/R$`, String.raw`$N-mg=mv^2/R$`, String.raw`$mg+N+mv^2/R=0$`],
          '',
          String.raw`先在图上标出 $C$ 点指向圆心的方向。`,
          String.raw`$C$ 点指向圆心为竖直向下，重力和轨道支持力均指向圆心。向心力是合力在径向的分量，不能再额外画一个力。`,
        ],
        [
          'P08-3',
          String.raw`先假设全程贴轨，求到达 $C$ 的速率。`,
          v,
          'm/s',
          '用起点与顶点的高度差，不要把顶点离地高度算进来。',
          String.raw`净下降 $${h}-2\times${r}=${alt ? 1.8 : 0.8}\ \mathrm{m}$，支持力不做功。$v^2=2g(h-2R)=${v * v}$，故 $v=${v}\ \mathrm{m/s}$。`,
        ],
        [
          'P06-2',
          String.raw`在 $C$ 点轨道对球的支持力大小为多少？`,
          n,
          'N',
          '代入刚才的速度并检查单侧轨道能否提供这个力。',
          String.raw`$N=m(v^2/R-g)=0.20\times(${a}-10)=${n}\ \mathrm{N}$。沿半圆上升时速率减小，重力沿向内方向的分量增大，支持力在顶点最小，故能贴轨。`,
        ],
        [
          'P31-3',
          String.raw`先求原条件下落点到 $C$ 正下方的水平距离。再把释放高度改为距 $B$ $${low}\ \mathrm{m}$，判断还能否从 $C$ 水平飞出，说明理由。`,
          [
            String.raw`由 $${x}=gt^2/2$ 得平抛时间 $${alt ? 0.8 : 1}\ \mathrm{s}$`,
            String.raw`水平位移大小 $vt=${dist}\ \mathrm{m}$`,
            String.raw`以 $N\ge0$ 得 $v^2\ge gR$，结合机械能守恒得到 $h\ge2.5R$`,
            alt ? String.raw`新高度等于临界值 $4\ \mathrm{m}$，恰好能从 $C$ 飞出` : String.raw`新高度小于 $2.5\ \mathrm{m}$，将提前离轨，不能从 $C$ 飞出`,
          ],
          '',
          String.raw`分开两个情境。平抛从 $C$ 算起，检验能否平抛则要回看 $C$ 以前。`,
          String.raw`原落点在 $C$ 正下方左侧 $${dist}\ \mathrm{m}$。改变高度后，恰能贴轨到达 $C$ 的条件是 $mg=mv^2/R$，联立 $mg(h-2R)=mv^2/2$ 得临界高度 $2.5R=${alt ? 4 : 2.5}\ \mathrm{m}$。${alt ? '等号也满足，此时 $C$ 点的支持力为零。' : '即使能量足以升到同样的高度，也不代表始终有足够的向心加速度。'}`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`轨道对球只能推不能拉，列方程得到 $N<0$，说明什么？`,
      '原来的贴轨假设不成立',
      '轨道在拉球',
      '球速一定为零',
      String.raw`单侧接触要求 $N\ge0$。计算出负值要重新判断离轨时刻。`,
    ],
    [
      String.raw`小球从高于圆弧底部 $3R$ 的位置滑至顶点。重力做功多少？`,
      String.raw`$mgR$`,
      String.raw`$2mgR$`,
      String.raw`$3mgR$`,
      String.raw`顶点比底部高 $2R$，重力做功只取决于首尾高度差。`,
    ],
    [String.raw`内轨顶点速度为 $\sqrt{2gR}$，支持力多大？`, String.raw`$mg$`, String.raw`$2mg$`, String.raw`$0$`, String.raw`合力向下为 $2mg$，其中重力已提供 $mg$。`],
    [
      '两个球从同一高度以不同的水平初速度平抛，无阻力。哪个先落地？',
      '同时落地',
      '速度大的先落地',
      '速度小的先落地',
      '竖直方向初速度相同，落差相同，飞行时间相同。',
    ],
  ]
)
caseSet(
  3,
  (alt) => {
    const [r, v, k, m, gmu, ratio, energy] = alt
      ? [9, 6, 9, 100, 3.24, 27, 1.6]
      : [10, 6, 4, 200, 3.6, 8, 2.7]
    return [
      alt ? '远地点再点火' : '两次点火送入高轨道',
      String.raw`探测器质量 $${m}\ \mathrm{kg}$，起初沿半径 $r=${r}\times10^{6}\ \mathrm{m}$ 的圆轨道以 $${v}\ \mathrm{km/s}$ 运行。第一次沿速度方向瞬时加速，进入近点半径 $r$、远点半径 $${k}r$ 的椭圆轨道，在远点再点火变为半径 $${k}r$ 的圆轨道。忽略质量变化与其他天体影响。圆轨道的机械能 $E=-GMm/(2r)$，以无穷远为势能零点。`,
      { r, v, k },
      [
        [
          'P06-1',
          '第一次点火后瞬间，探测器的运动有何变化？',
          [
            '引力不变，速率大于该半径的圆轨道速率',
            '引力增大，仍做原来的匀速圆周运动',
            '引力不变，速率小于原速率',
          ],
          '',
          '瞬间只改变速度，先看万有引力表达式里有没有速率。',
          String.raw`点火不改变位置，万有引力仍为 $GMm/r^2$。速率变大后，引力小于维持原圆周所需的力，轨迹向外偏离原圆。`,
        ],
        [
          'P07-1',
          String.raw`由初始观测求中心天体的 $GM$。`,
          gmu,
          '×10¹⁴ m³/s²',
          String.raw`用圆轨道的向心力关系消去探测器质量，速度先转为 $\mathrm{m/s}$。`,
          String.raw`$GM/r^2=v^2/r$，故 $GM=(6\times10^{3})^2\times${r}\times10^{6}=${gmu}\times10^{14}\ \mathrm{m^3/s^2}$。`,
        ],
        [
          'P07-2',
          '高圆轨道的周期是低圆轨道的多少倍？',
          ratio,
          '倍',
          String.raw`圆轨道也满足 $T^2$ 与轨道半径的三次方成正比。`,
          String.raw`引力提供向心力，$T=2\pi\sqrt{r^3/(GM)}$。周期比为 $${k}\sqrt{${k}}=${ratio}$，与探测器质量无关。`,
        ],
        [
          'P08-2',
          '求高圆轨道的速率、两次点火对探测器做的总功，并说明在远地点第二次点火应加速还是减速。',
          [
            String.raw`由圆轨道 $v\propto1/\sqrt{r}$ 得高轨道速率 $${alt ? 2 : 3}\ \mathrm{km/s}$`,
            '点火总功等于末、初两个圆轨道机械能之差',
            String.raw`$W=${energy}\times10^{9}\ \mathrm{J}$，为正`,
            '在远点沿运动方向加速，补足圆轨道所需的速率',
          ],
          '',
          '比较速率时要分清两个圆轨道与同一远点处的两条轨道。',
          String.raw`高轨道速率为 $${v}/\sqrt{${k}}=${alt ? 2 : 3}\ \mathrm{km/s}$。引力做功已计入势能，只需算 $W=\tfrac{1}{2}m(v_{\text{低}}^2-v_{\text{高}}^2)=${energy}\times10^{9}\ \mathrm{J}$。椭圆远点若不点火会转向内侧，说明此处速率低于当地圆轨道速率，故应加速。`,
        ],
      ],
    ]
  },
  [
    [
      '探测器绕同一天体的圆轨道半径加倍，向心加速度变为多少？',
      String.raw`原来的 $\dfrac{1}{4}$`,
      String.raw`原来的 $\dfrac{1}{2}$`,
      '原来的 2 倍',
      String.raw`圆轨道上 $a=GM/r^2$，先看速度是否真的可以固定。`,
    ],
    [
      String.raw`只测到卫星的圆轨道半径 $r$ 与周期 $T$，能直接求哪一量？`,
      String.raw`中心天体的 $GM$`,
      '卫星质量',
      '中心天体表面重力加速度',
      String.raw`$GM=4\pi^2r^3/T^2$。求表面重力加速度还需要中心天体的半径。`,
    ],
    [
      String.raw`同一中心天体，圆轨道周期比为 $8:1$。半径比是多少？`,
      String.raw`$4:1$`,
      String.raw`$8:1$`,
      String.raw`$2:1$`,
      String.raw`$T^2$ 比为 $64:1$，半径比要取立方根。`,
    ],
    [
      '抬高圆轨道时动能减少，为什么还要净输入能量？',
      '势能增加量更大',
      '势能也在减少',
      '引力不做功',
      String.raw`圆轨道动能为 $GMm/(2r)$，势能为 $-GMm/r$。由低到高势能的增加量是动能减少量的两倍。`,
    ],
  ]
)
caseSet(
  4,
  (alt) => {
    const [U, B, d, v, side] = alt ? [4000, 0.2, 12, 4, '下'] : [1000, 0.1, 8, 2, '上']
    return [
      alt ? '粒子会回到入口一侧吗' : '偏转后从哪条边射出',
      String.raw`带正电的粒子比荷 $q/m=2.0\times10^{7}\ \mathrm{C/kg}$，从静止经 $${U}\ \mathrm{V}$ 电压加速后，沿水平向右方向，从 $O$ 点垂直左边界进入宽 $d=${d}\ \mathrm{cm}$ 的条形匀强磁场。磁场向上、下无限延伸，$B=${B}\ \mathrm{T}$，方向垂直纸面向${alt ? '外' : '里'}。不计重力，边界外无场。`,
      { U, B, d },
      [
        [
          'P10-1',
          '电场与磁场先后作用，哪项正确？',
          ['电场对粒子做正功，进入磁场后动能不变', '转弯时磁场对粒子做负功', '粒子加速时其电势能增加'],
          '',
          '看每一段作用力在速度方向是否有分量。',
          '正电荷加速时电场力做正功，电势能减少。磁场中洛伦兹力始终垂直速度，只改变运动方向。',
        ],
        [
          'P10-3',
          '进入磁场的速率是多少？',
          v,
          '×10⁵ m/s',
          String.raw`列 $qU=mv^2/2$。题目给出的是比荷，可以直接代入。`,
          String.raw`$v=\sqrt{2(q/m)U}=\sqrt{2\times2.0\times10^{7}\times${U}}=${v}\times10^{5}\ \mathrm{m/s}$，不能漏掉根号内的 2。`,
        ],
        [
          'P18-2',
          '粒子在磁场中做圆周运动的半径是多少？',
          10,
          'cm',
          '用磁场力提供向心力，最后把米换为厘米。',
          String.raw`$qvB=mv^2/R$。$R=v/[(q/m)B]=${v}\times10^{5}/(2.0\times10^{7}\times${B})\ \mathrm{m}=0.10\ \mathrm{m}$。`,
        ],
        [
          'P32-1',
          String.raw`画出轨迹，说明圆心在 $O$ 的哪一侧，判断粒子第一次离开磁场的边界，并求出射点相对 $O$ 的竖直位移大小。`,
          [
            String.raw`用左手定则或 $v\times B$ 确定圆心在 $O$ 正${side}方`,
            String.raw`最大横向深入距离为 $R=10\ \mathrm{cm}$，${alt ? '小于' : '大于'} $d$`,
            alt ? '粒子转过半圆，从左边界返回' : String.raw`粒子先碰右边界，出射点在 $O$ 右上方`,
            alt ? String.raw`竖直位移大小为直径 $20\ \mathrm{cm}$` : String.raw`竖直位移大小为 $R-\sqrt{R^2-d^2}=4\ \mathrm{cm}$`,
          ],
          '',
          '画出垂直初速度的半径。最大水平位移与轨道直径有区别。',
          String.raw`入口受力指向正${side}方，圆心距 $O$ 为 $10\ \mathrm{cm}$。${alt ? String.raw`磁场宽度大于半径，到不了右边界。转过半周回到左边界，下降 $2R=20\ \mathrm{cm}$。` : String.raw`$d=8\ \mathrm{cm}$ 小于半径。第一次碰右边界时尚未到圆心高度，用直角三角形得上升量为 $10-\sqrt{100-64}=4\ \mathrm{cm}$。`}`,
        ],
      ],
    ]
  },
  [
    [
      '带负电的粒子只由电场力加速，电势能怎样变？',
      '减小',
      '增大',
      '不变',
      '动能增加说明电场做正功，电势能减少，与电荷的正负无关。',
    ],
    [
      '同一种粒子从静止由四倍电压加速，末速率变成几倍？',
      '2 倍',
      '4 倍',
      '16 倍',
      '动能与加速电压成正比，速率比为电压比的平方根。',
    ],
    [
      '同一粒子以原速率的两倍垂直进入同一磁场，回旋半径怎样变？',
      '加倍',
      '减半',
      '不变',
      String.raw`$R=mv/(|q|B)$，不变的是非相对论条件下的回旋周期。`,
    ],
    [
      String.raw`粒子垂直条形磁场边界进入，半径 $5\ \mathrm{cm}$，带宽 $7\ \mathrm{cm}$。能否越过对面边界？`,
      String.raw`不能，横向最多深入 $5\ \mathrm{cm}$`,
      String.raw`能，直径有 $10\ \mathrm{cm}$`,
      '只能由电荷正负判断',
      '初速度垂直边界，圆心在入口边界上。到最右点的水平距离只有一个半径。',
    ],
  ]
)
caseSet(
  5,
  (alt) => {
    const [m, u, emf, I, Q] = alt ? [1, -2, 8, 4, 16] : [2, 0, 6, 3, 12]
    return [
      alt ? '两根反向滑动的导体棒' : '一根滑动带动另一根',
      String.raw`俯视图中，足够长的平行光滑水平导轨相距 $1\ \mathrm{m}$。两导体棒甲、乙垂直跨在导轨上且接触良好，质量分别为 $${m}\ \mathrm{kg}$、$1\ \mathrm{kg}$，各棒电阻均为 $1\ \Omega$。$1\ \mathrm{T}$ 匀强磁场垂直纸面向里。开始时左棒甲${alt ? String.raw`以 $2\ \mathrm{m/s}$ 向左运动` : '静止'}，右棒乙以 $6\ \mathrm{m/s}$ 向右运动。忽略导轨电阻、自感及其他阻力。`,
      { m, u },
      [
        [
          'P13-1',
          '开始时回路磁通量大小和感应电流方向如何变化或分布？',
          ['磁通量增大，电流逆时针', '磁通量增大，电流顺时针', '两棒运动产生的电动势一定抵消'],
          '',
          '计算两棒间距的变化，接着判断感应磁场的方向。',
          '面积在增大，向里的磁通量大小增大。感应磁场向外，俯视回路电流逆时针。乙棒中的电流从下向上。',
        ],
        [
          'P19-2',
          '初始瞬间回路电流大小是多少？',
          I,
          'A',
          '对两棒和导轨围成的整个闭合回路用法拉第电磁感应定律。',
          String.raw`向右为正，间距变化率为 $6${alt ? '+2' : '-0'}=${emf}\ \mathrm{m/s}$，$E=BL(v_{\text{乙}}-v_{\text{甲}})=${emf}\ \mathrm{V}$，回路电阻 $2\ \Omega$，故 $I=${I}\ \mathrm{A}$。`,
        ],
        [
          'P32-2',
          '足够久后两棒趋于同速，共同速度向右。求其大小。',
          2,
          'm/s',
          '分别画安培力。两棒电流相同、所受力相反，可以对系统列动量方程。',
          String.raw`甲受力向右、乙受力向左，大小都为 $BIL$。速度差趋于零时电流也趋于零。${alt ? String.raw`$-2+6=(1+1)v$` : String.raw`$0+6=(2+1)v$`}，得 $v=2\ \mathrm{m/s}$。`,
        ],
        [
          'P18-1',
          '从开始到趋于稳定，通过甲棒的总电荷量为多少？两根棒各产生多少焦耳热？写出不必求电流随时间变化的依据。',
          [
            String.raw`用安培力的冲量 $BL\int I\,\mathrm{d}t=BLq$ 或分段求和`,
            String.raw`由甲棒动量变化 $${m}\times(2${alt ? '+2' : '-0'})$ 得 $q=4\ \mathrm{C}$`,
            String.raw`初、末动能之差为 $${Q}\ \mathrm{J}$，等于回路总热量`,
            String.raw`两棒串联且等阻，各产生 $${Q / 2}\ \mathrm{J}$`,
          ],
          '',
          String.raw`电流不恒定，不能用初始电流乘总时间。试把 $F\Delta t$ 改写成 $BL\Delta q$。`,
          String.raw`对甲累加各小段安培力冲量，$BLq=m_{\text{甲}}(v-v_{\text{甲}0})=4\ \mathrm{N}\cdot\mathrm{s}$。总热量 $Q=${alt ? String.raw`(2+18)-4=16` : String.raw`18-6=12`}\ \mathrm{J}$。各时刻两棒电流大小相同，按电阻比 $1:1$ 分配。`,
        ],
      ],
    ]
  },
  [
    [
      '两棒一起向右平移且保持间距不变，整个回路一直在同一匀强磁场内。感应电流怎样？',
      '为零',
      '逆时针',
      '顺时针',
      '面积和磁场都不变，磁通量恒定，回路总感应电动势为零。',
    ],
    [
      String.raw`两棒同向分别以 $7$、$3\ \mathrm{m/s}$ 运动，$B=1\ \mathrm{T}$，间距变化方向与棒垂直，棒长 $1\ \mathrm{m}$。回路电动势大小？`,
      String.raw`$4\ \mathrm{V}$`,
      String.raw`$10\ \mathrm{V}$`,
      String.raw`$7\ \mathrm{V}$`,
      '对整个回路求面积变化率，使用速度差的绝对值。',
    ],
    [
      String.raw`两根等质量的棒初速度分别为 $-1$ 和 $5\ \mathrm{m/s}$，水平合外力为零。共同速度是多少？`,
      String.raw`$2\ \mathrm{m/s}$`,
      String.raw`$3\ \mathrm{m/s}$`,
      String.raw`$4\ \mathrm{m/s}$`,
      String.raw`初动量为 $4m$，末动量为 $2mv$。先给初速度带符号再相加。`,
    ],
    [
      String.raw`两棒串联，电阻比 $1:3$。回路只在棒上共生热 $12\ \mathrm{J}$，小电阻棒分得多少？`,
      String.raw`$3\ \mathrm{J}$`,
      String.raw`$9\ \mathrm{J}$`,
      String.raw`$6\ \mathrm{J}$`,
      String.raw`每段时间电流大小相同，$Q_1:Q_2=R_1:R_2$，小电阻分到 $1/4$。`,
    ],
  ]
)
caseSet(
  6,
  (alt) => {
    const [E, k, r, T, R, v] = alt ? [4.5, 2, 1.5, 30, 7, String.raw`10.0-0.10T`] : [6, 1.5, 1, 25, 10.5, String.raw`8.0+0.10T`]
    return [
      alt ? '用负温度系数电阻测温' : '温度探头读数偏高了吗',
      String.raw`电源的电动势 $E$ 和内阻 $r$ 均未知。电流表内阻为 $0.50\ \Omega$，与可变电阻串联，理想电压表只跨接在可变电阻两端。改变阻值，记录图中的三组 $(I/\mathrm{A}, U/\mathrm{V})$ 数据。再将可变电阻替换成温度探头，标定式 $R/\Omega=${v}$，$T$ 表示摄氏温度示数，适用于 0 至 $50^\circ\mathrm{C}$。`,
      { E, k },
      [
        [
          'P11-3',
          String.raw`本接法对应的闭合电路方程是哪一个？记电流表内阻为 $r_a$。`,
          [String.raw`$E=U+I(r+r_a)$`, String.raw`$E=U+Ir$`, String.raw`$E=U+I(r-r_a)$`],
          '',
          '从电源正极走一圈，把所有未计入电压表示数的电压降补上。',
          String.raw`电压表只测负载，电流表的电压降没算在 $U$ 里。回路中 $U$、$Ir$、$Ir_a$ 三项相加等于电动势。`,
        ],
        [
          'P33-2',
          String.raw`以 $I$ 为横轴、$U$ 为纵轴，求拟合直线斜率的绝对值。`,
          k,
          'Ω',
          '用两个相距较远的点作差，注意横轴读数。',
          String.raw`选 $I=0.20\ \mathrm{A}$ 和 $0.60\ \mathrm{A}$ 两点，$|\Delta U/\Delta I|=(${(E - 0.2 * k).toFixed(2)}-${(E - 0.6 * k).toFixed(2)})/0.40=${k}\ \Omega$。斜率本身为负。`,
        ],
        [
          'P12-3',
          '求电源的真实内阻。',
          r,
          'Ω',
          String.raw`将斜率绝对值与第一问中 $I$ 的系数对照。`,
          String.raw`$|k|=r+r_a$，故 $r=${k}-0.50=${r}\ \Omega$。电源的电动势仍由纵截距读出。`,
        ],
        [
          'P22-1',
          String.raw`接入探头后电流为 $0.50\ \mathrm{A}$。求该温度。若已知真实内阻，却在计算探头电阻时漏掉电流表内阻，所得温度偏高还是偏低？偏多少摄氏度？`,
          [
            String.raw`代任一数据求得 $E=${E}\ \mathrm{V}$`,
            String.raw`由 $R=E/I-r-r_a$ 求得 $${R}\ \Omega$`,
            String.raw`代入标定式得 $${T}^\circ\mathrm{C}$`,
            String.raw`漏掉 $r_a$ 导致 $R$ 偏大 $0.50\ \Omega$，温度偏${alt ? '低' : '高'} $5^\circ\mathrm{C}$`,
          ],
          '',
          String.raw`先从直线外推 $I=0$ 时的 $U$。再用总电阻减去串联在探头以外的各项。`,
          String.raw`$E=U+${k}I=${E}\ \mathrm{V}$。探头电阻 $${E}/0.50-${k}=${R}\ \Omega$，对应 $${T}^\circ\mathrm{C}$。若把电流表也算进探头，电阻多计 $0.50\ \Omega$。温度与电阻${alt ? '反向' : '同向'}变化，故示数会变成 $${T + (alt ? -5 : 5)}^\circ\mathrm{C}$。`,
        ],
      ],
    ]
  },
  [
    [
      '理想电压表并联在负载两端时，本身分走多少电流？',
      '零',
      '与负载一样多',
      '全部电流',
      '理想电压表内阻无限大，其支路电流为零。实际电表需要另作判断。',
    ],
    [
      String.raw`$U$–$I$ 图线由 $(0.2\ \mathrm{A}, 2.8\ \mathrm{V})$ 到 $(0.6\ \mathrm{A}, 2.4\ \mathrm{V})$。斜率是多少？`,
      String.raw`$-1\ \Omega$`,
      String.raw`$1\ \Omega$`,
      String.raw`$-0.4\ \Omega$`,
      String.raw`纵坐标变化量为 $-0.4\ \mathrm{V}$，除以 $0.4\ \mathrm{A}$。不要丢掉负号。`,
    ],
    [
      String.raw`把电流表压降计入电源内部损耗时，$U$–$I$ 图的纵截距还等于什么？`,
      '电动势',
      '短路电流',
      '电流表内阻',
      String.raw`当 $I=0$ 时两个电阻的压降同时为零，故 $U=E$。`,
    ],
    [
      String.raw`探头升温 $1^\circ\mathrm{C}$，电阻下降 $0.20\ \Omega$。电阻被低估 $0.60\ \Omega$，温度如何偏？`,
      String.raw`高估 $3^\circ\mathrm{C}$`,
      String.raw`低估 $3^\circ\mathrm{C}$`,
      String.raw`低估 $0.12^\circ\mathrm{C}$`,
      String.raw`$\Delta T=\Delta R/(-0.20\ \Omega/^\circ\mathrm{C})$。两项负号相消，估计温度偏高。`,
    ],
  ]
)
caseSet(
  7,
  (alt) => {
    const [L, t, v, w, T, cap, lo, hi, dir] = alt
      ? [6, 0.5, 15, 3, 0.4, 30, 9, 20, '左']
      : [4, 0.25, 20, 4, 0.2, 40, 10, 28, '右']
    return [
      alt ? '左移还是右移' : '两帧波形之间藏了几个周期',
      String.raw`图中实线是 $t=0$ 的简谐横波波形，虚线为 $${t}\ \mathrm{s}$ 后的波形，振幅为 $2\ \mathrm{cm}$，横轴表示位置。$t=0$ 时 $O$ 处质点正向${alt ? '上' : '下'}运动。已知波速大于 $${lo}\ \mathrm{m/s}$、小于 $${hi}\ \mathrm{m/s}$。`,
      { L, t, dir },
      [
        [
          'P16-1',
          String.raw`根据 $O$ 处的瞬时运动和实线波形，波沿何方向传播？`,
          [String.raw`沿 $x$ 轴${alt ? '负' : '正'}方向`, String.raw`沿 $x$ 轴${alt ? '正' : '负'}方向`, String.raw`沿 $y$ 轴方向`],
          '',
          String.raw`想象经过一小段时间，谁的波形会传到 $O$ 点？`,
          String.raw`$O$ 处实线随 $x$ 上升，$O$ 点要向${alt ? '上' : '下'}运动，须由${alt ? '右侧较高' : '左侧较低'}的相邻波形传来，故波向${dir}传播。`,
        ],
        [
          'P16-1',
          '取与传播方向一致的平移。两帧之间最短可能的平移距离是多少？',
          L / 4,
          'm',
          '先读相邻波峰间距，再沿选定方向找最近同相位点。',
          String.raw`波长 $\lambda=${L}\ \mathrm{m}$，将实线波峰向${dir}平移四分之一波长，即 $${L / 4}\ \mathrm{m}$，正好与虚线的相邻波峰重合。`,
        ],
        [
          'P16-2',
          '根据给定的波速范围，求实际波速。',
          v,
          'm/s',
          '在最短平移量上加整数个波长，再用时间间隔相除。',
          String.raw`$v=(${L / 4}+${L}n)/${t}=${w}+${4 * w}n$，$n$ 为非负整数。给定范围内只能取 $n=1$，故 $v=${v}\ \mathrm{m/s}$。`,
        ],
        [
          'P15-1',
          String.raw`按原波速范围，求 $O$ 处质点的振动周期，以及 $t=${T / 4}\ \mathrm{s}$ 时的位移，向上为正。若只知波速不超过 $${cap}\ \mathrm{m/s}$，另列出所有可能的波速。`,
          [
            String.raw`周期 $T=\lambda/v=${T}\ \mathrm{s}$`,
            String.raw`所求时刻恰为四分之一周期，由 $O$ 点原运动方向判断到达${alt ? '波峰' : '波谷'}`,
            String.raw`位移为 $${alt ? '+' : '-'}2\ \mathrm{cm}$`,
            String.raw`放宽限制后允许 $n=0$、$1$、$2$，速度为 $${w}$、$${v}$、$${w * 9}\ \mathrm{m/s}$`,
          ],
          '',
          '质点只在原位置上下运动。最后一问把原来的速度上下界一起撤去。',
          String.raw`$O$ 点由平衡位置向${alt ? '上' : '下'}运动，四分之一周期后到达最大位移处，$y=${alt ? '+' : '-'}2\ \mathrm{cm}$。若只限 $v\le${cap}\ \mathrm{m/s}$，等差数列 $${w}+${4 * w}n$ 的前三项都可取。`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`横波向右传，某点的波形沿 $x$ 方向下降。此刻该处质点朝哪运动？`,
      '向上',
      '向下',
      '向右',
      '左侧较高的波形将传过来。质点上下振动，不随波水平迁移。',
    ],
    [String.raw`相邻波峰与波谷相距 $2\ \mathrm{m}$，波长为多少？`, String.raw`$4\ \mathrm{m}$`, String.raw`$2\ \mathrm{m}$`, String.raw`$1\ \mathrm{m}$`, '相邻峰谷相差半个波长。'],
    [
      String.raw`隔 $1\ \mathrm{s}$ 波形完全重合。若波一直向右传，哪个判断可靠？`,
      '传播距离是波长的正整数倍',
      '波没有传播',
      String.raw`周期一定等于 $1\ \mathrm{s}$`,
      '波形相同说明各点恢复同相位，时间差可以是多个周期。',
    ],
    [
      String.raw`质点从平衡位置向上出发，过 $3T/4$ 时在哪？`,
      '负最大位移处',
      '平衡位置',
      '正最大位移处',
      '每隔四分之一周期依次是正最大、平衡、负最大。',
    ],
  ]
)
caseSet(
  8,
  (alt) => {
    const [m, V, T, t, p, p2, du, w, heat] = alt
      ? [20, 1.5, 225, 180, 1.4, 1.12, -168, -70, -238]
      : [10, 3, 450, 600, 1.2, 1.6, 360, 120, 480]
    return [
      alt ? '缓慢冷却碰到下限位' : '加热到上限位之后',
      String.raw`竖直气缸中封闭一定质量的理想气体，活塞上方大气压为 $1.0\times10^{5}\ \mathrm{Pa}$，活塞质量 $${m}\ \mathrm{kg}$、横截面积 $50\ \mathrm{cm^2}$。起初活塞静止且未碰限位，气体为 $2.0\ \mathrm{L}$、$300\ \mathrm{K}$。缓慢${alt ? '冷却' : '加热'}至 $${t}\ \mathrm{K}$，过程中活塞在体积为 $${V.toFixed(1)}\ \mathrm{L}$ 时碰到${alt ? '下' : '上'}限位。忽略摩擦，取 $g=10\ \mathrm{m/s^2}$。`,
      { m, V, t },
      [
        [
          'P03-3',
          String.raw`碰到限位前，缸内气体的压强 $p$ 与外界大气压 $p_0$ 满足什么关系？`,
          [String.raw`$p=p_0+mg/S$`, String.raw`$p=p_0$`, String.raw`$p=p_0-mg/S$`],
          '',
          '以活塞为研究对象，分别写出上下两面的气体压力。',
          String.raw`活塞缓慢移动，可按平衡处理。向上的 $pS$ 平衡向下的 $p_0S$ 与重力 $mg$，故缸内气体压强比大气压大。`,
        ],
        [
          'P24-1',
          '活塞刚碰到限位时气体温度为多少？',
          T,
          'K',
          '在碰到限位前，外界大气压和活塞重力都没变。',
          String.raw`等压过程 $V/T$ 不变，$T_1=300\times${V}/2=${T}\ \mathrm{K}$，且在初温与末温之间。`,
        ],
        [
          'P24-2',
          '全过程结束时，气体的压强为多少？',
          p2,
          '×10⁵ Pa',
          String.raw`换算 $50\ \mathrm{cm^2}$。碰到限位后出现额外作用力，不能再照搬原受力式。`,
          String.raw`初压 $p=10^{5}+${m}\times10/(5\times10^{-3})=${p}\times10^{5}\ \mathrm{Pa}$。限位后体积不变，末压为 $${p}\times10^{5}\times${t}/${T}=${p2}\times10^{5}\ \mathrm{Pa}$。`,
        ],
        [
          'P25-1',
          String.raw`全过程气体内能${alt ? '减少' : '增加'} $${Math.abs(du)}\ \mathrm{J}$。求气体对外做功的代数值，判断吸热还是放热并求热量。`,
          [
            '只有等压阶段体积发生变化，等容阶段做功为零',
            String.raw`气体对外做功 $W=p\Delta V=${w}\ \mathrm{J}$`,
            String.raw`令 $Q$ 表示吸热的代数值，列 $\Delta U=Q-W$，取 $\Delta U=${du}\ \mathrm{J}$`,
            String.raw`$Q=${heat}\ \mathrm{J}$，即${alt ? '放热' : '吸热'} $${Math.abs(heat)}\ \mathrm{J}$`,
          ],
          '',
          String.raw`先统一正负号。用气体对外做功 $W$ 时，$\Delta U=Q-W$。`,
          String.raw`$\Delta V=${alt ? '-0.5' : '1.0'}\times10^{-3}\ \mathrm{m^3}$。限位后压强虽改变，活塞没有移动，故总功只有 $${w}\ \mathrm{J}$。$Q=\Delta U+W=${du}\ ${alt ? '-' : '+'}\ ${Math.abs(w)}=${heat}\ \mathrm{J}$。${alt ? '外界还对气体做了功，因此放热量大于内能减少量。' : '吸收的热量同时用于增加内能和推动活塞。'}`,
        ],
      ],
    ]
  },
  [
    [
      String.raw`活塞重 $20\ \mathrm{N}$，横截面积 $0.010\ \mathrm{m^2}$，上方是真空，平衡且无其他支撑。缸内压强是多少？`,
      String.raw`$2000\ \mathrm{Pa}$`,
      String.raw`$20\ \mathrm{Pa}$`,
      String.raw`$0.20\ \mathrm{Pa}$`,
      String.raw`由 $pS=mg$ 得 $p=20/0.010\ \mathrm{Pa}$。真空侧不提供大气压力。`,
    ],
    [
      String.raw`气体等压膨胀，体积变为两倍。初温 $27^\circ\mathrm{C}$，末温约是多少？`,
      String.raw`$327^\circ\mathrm{C}$`,
      String.raw`$54^\circ\mathrm{C}$`,
      String.raw`$600^\circ\mathrm{C}$`,
      String.raw`初温约 $300\ \mathrm{K}$，末温约 $600\ \mathrm{K}$，转回摄氏度约 $327^\circ\mathrm{C}$。`,
    ],
    [
      '活塞卡住，密闭气体温度升高，理想气体压强怎样变？',
      '升高',
      '保持原值',
      '降低',
      String.raw`固定体积、物质的量不变，$p/T$ 为常量。额外支撑力会改变。`,
    ],
    [
      String.raw`气体放热 $50\ \mathrm{J}$，外界对气体做功 $20\ \mathrm{J}$。内能如何变化？`,
      String.raw`减少 $30\ \mathrm{J}$`,
      String.raw`减少 $70\ \mathrm{J}$`,
      String.raw`增加 $30\ \mathrm{J}$`,
      String.raw`以进入气体的能量为正，$\Delta U=-50+20=-30\ \mathrm{J}$。`,
    ],
  ]
)
caseSet(
  9,
  (alt) => {
    const [n, f, h, cut, u, max] = alt
      ? [3, 1.59, 1.89, String.raw`$2\to1$、$3\to1$、$3\to2$`, 0.3, 10.5]
      : [4, 2.1, 2.55, String.raw`$2\to1$、$3\to1$、$4\to1$、$4\to2$`, 0.45, 10.65]
    return [
      alt ? '氢谱线与低逸出功阴极' : '哪些谱线能打出电子',
      String.raw`大量氢原子从 $n=${n}$ 能级向低能级跃迁，各种可能路径均有发生。先用滤光片仅选出 $${n}\to2$ 的谱线，照射逸出功为 $${f.toFixed(2)}\ \mathrm{eV}$ 的金属阴极。忽略接触电势和多光子过程。图中能量用 $\mathrm{eV}$ 表示，按图示近似值计算。`,
      { n, f },
      [
        [
          'P13-2',
          '把选出的这束单色光的光子通量减半，频率不变。下列哪一项也减半？',
          ['单位时间照到阴极上的光子数', '单个光子的能量', '金属的逸出功'],
          '',
          '区分一个光子的能量与一秒内全部光子带来的能量。',
          String.raw`单个光子能量 $h\nu$ 由频率决定。频率不变，每秒入射光子数减半，照到阴极上的光功率也减半。`,
        ],
        [
          'P26-1',
          String.raw`每个 $${n}\to2$ 光子的能量是多少？`,
          h,
          'eV',
          '按初态能量减末态能量，两个数都带负号。',
          String.raw`光子能量 $E_\gamma=E_{${alt ? '3' : '4'}}-E_2=${alt ? '-1.51' : '-0.85'}-(-3.40)=${h}\ \mathrm{eV}$。`,
        ],
        [
          'P26-2',
          '只用这条谱线照射，遏止电压的大小为多少？',
          u,
          'V',
          '最大初动能需先扣掉逸出功，用电子伏特作能量单位可以直接读出电压数值。',
          String.raw`由 $eU_s=K_m=h\nu-W_0$，得 $K_m=${h}-${f.toFixed(2)}=${u.toFixed(2)}\ \mathrm{eV}$，所以 $U_s=${u.toFixed(2)}\ \mathrm{V}$。`,
        ],
        [
          'P10-1',
          '移去滤光片，所有谱线同时照射阴极。列出能产生光电效应的跃迁，并求使全部光电子都不能到达阳极的最小反向电压大小。',
          [
            String.raw`从 $1$ 到 $${n}$ 能级共有 ${alt ? 3 : 6} 种不同跃迁`,
            `与逸出功比较，合格跃迁为 ${cut}`,
            String.raw`$${n}\to1$ 的光子能量最大，等于 $${alt ? 12.09 : 12.75}\ \mathrm{eV}$`,
            String.raw`遏止最强光电子所需电压为 $${max}\ \mathrm{V}$`,
          ],
          '',
          '把所有能级两两配对，先用逸出功筛选，再挑最大光子能量。',
          String.raw`${alt ? String.raw`最小能量差为 $1.89\ \mathrm{eV}$，三条都合格。` : String.raw`$4\to3$ 只有 $0.66\ \mathrm{eV}$，$3\to2$ 只有 $1.89\ \mathrm{eV}$，其余四条均合格。`}使所有光电子都被遏止，取最高频率对应的最大初动能。由 $eU=E_{${alt ? '3' : '4'}}-E_1-W_0$ 得 $U=${max}\ \mathrm{V}$。`,
        ],
      ],
    ]
  },
  [
    [
      '同样的光功率，频率变为两倍，每秒光子数怎么变？',
      '减半',
      '加倍',
      '不变',
      String.raw`$P=Nh\nu$，此处 $N$ 是单位时间光子数。`,
    ],
    [
      String.raw`原子从 $-5\ \mathrm{eV}$ 跃迁到 $-2\ \mathrm{eV}$，能量如何交换？`,
      String.raw`吸收 $3\ \mathrm{eV}$`,
      String.raw`放出 $3\ \mathrm{eV}$`,
      String.raw`吸收 $7\ \mathrm{eV}$`,
      '能级升高，原子净吸收能量。负能级仍按有符号数算差。',
    ],
    [
      '波长不变且能发生单光子光电效应，增强光照会使遏止电压怎样变？',
      '不变',
      '增大',
      '减小',
      '遏止电压由单个光子的能量和材料逸出功决定。',
    ],
    [
      String.raw`两束单色光分别产生最大初动能 $0.4\ \mathrm{eV}$ 和 $0.9\ \mathrm{eV}$ 的电子，同时照射时遏止电压大小？`,
      String.raw`$0.9\ \mathrm{V}$`,
      String.raw`$1.3\ \mathrm{V}$`,
      String.raw`$0.5\ \mathrm{V}$`,
      '要挡住最快的电子。两个光子的能量在单光子机制下不能叠加给同一个电子。',
    ],
  ]
)
