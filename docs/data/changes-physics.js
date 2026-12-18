'use strict'
// Mechanics. All speeds, forces and displacements in a signed model use the direction specified in its stem.
vary(
  'P01-1',
  String.raw`甲车以 $8\ \mathrm{m/s}$ 向东匀速行驶，乙车在旁边同向行驶。取向东为正，坐在乙车看甲车。`,
  ['乙车对地速度', 'm/s', 0, 16, 0.5, 5, 11],
  ['甲相对乙的速度', 'm/s', (v) => 8 - v],
  String.raw`乙车速度从 $5\ \mathrm{m/s}$ 提高到 $11\ \mathrm{m/s}$，甲车的速度相对乙车有何变化？`,
  ['反向，速率不变', '仍向东，速率增大', '向西，速率变小'],
  String.raw`先把观察者的速度减掉。甲对乙由 $8-5=+3$ 变成 $8-11=-3\ \mathrm{m/s}$。负号给方向，绝对值给快慢。`
)
vary(
  'P01-2',
  String.raw`物体沿直线做匀变速运动，初速度 $-6\ \mathrm{m/s}$，加速度 $+2\ \mathrm{m/s^2}$。用同一条时间轴看速度。`,
  ['时刻', 's', 0, 6, 0.25, 2, 4],
  ['速度', 'm/s', (t) => 2 * t - 6],
  '从第 2 秒末到第 4 秒末，位移是多少？',
  [String.raw`$0\ \mathrm{m}$`, String.raw`$2\ \mathrm{m}$`, String.raw`$4\ \mathrm{m}$`],
  String.raw`第 3 秒末速度过零。横轴下、上方各有一个面积为 1 的三角形，位移相加抵消，路程却是 $2\ \mathrm{m}$。斜率一直为正。`
)
vary(
  'P02-1',
  String.raw`纸带沿正方向做加速度为 $2\ \mathrm{m/s^2}$ 的匀加速运动。由同一条纸带重新选取等时间间隔的计数点。`,
  ['计数间隔', 's', 0.02, 0.3, 0.02, 0.1, 0.2],
  ['相邻段位移差', 'cm', (t) => 200 * t * t],
  String.raw`计数间隔由 $0.10\ \mathrm{s}$ 改为 $0.20\ \mathrm{s}$，连续两段位移之差怎样变？`,
  ['增至 4 倍', '增至 2 倍', '不变'],
  String.raw`后一段比前一段的起始速度大 $aT$，持续时间同为 $T$，故多走 $aT^2$。$T$ 加倍，位移差从 $2\ \mathrm{cm}$ 变成 $8\ \mathrm{cm}$。`
)
vary(
  'P02-2',
  String.raw`前车在前方 $12\ \mathrm{m}$ 处以 $6\ \mathrm{m/s}$ 匀速前进，后车以 $12\ \mathrm{m/s}$ 同向追赶，从计时起以 $2\ \mathrm{m/s^2}$ 的加速度大小刹车，停后不动。两车视作质点。`,
  ['刹车时间', 's', 0, 8, 0.25, 0, 3],
  ['两车间距', 'm', (t) => 12 + 6 * t - 12 * Math.min(t, 6) + Math.min(t, 6) ** 2],
  '下列哪个时刻两车相距最近？',
  ['第 3 秒末', '后车刚停下时', '第 2 秒末'],
  String.raw`前 $3\ \mathrm{s}$ 后车更快，间距减小。速度相等时缩短了 $6\times3\div2=9\ \mathrm{m}$，还剩 $3\ \mathrm{m}$。之后前车更快，间距增大。第 6 秒末后车停下，不能把减速公式一直套下去。`
)
vary(
  'P02-3',
  String.raw`小球以 $20\ \mathrm{m/s}$ 的初速度竖直上抛，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$，以上抛点为零高度。`,
  ['飞行时间', 's', 0, 4, 0.1, 1, 3],
  ['离抛点的高度', 'm', (t) => 20 * t - 5 * t * t],
  '第 1 秒末和第 3 秒末，小球的位置与速度如何？',
  ['同高，速度反向', '同高，速度相同', String.raw`高度相差 $10\ \mathrm{m}$`],
  String.raw`到顶点用 $2\ \mathrm{s}$。两个时刻关于顶点对称，代入 $y=20t-5t^2$ 均为 $15\ \mathrm{m}$。位置图的切线斜率分别为 $+10$ 和 $-10\ \mathrm{m/s}$。`
)
vary(
  'P03-1',
  String.raw`理想轻弹簧原长 $12\ \mathrm{cm}$，劲度系数 $100\ \mathrm{N/m}$。沿轴固定一端，另一端缓慢推拉，弹簧不弯曲且不超出弹性限度。`,
  ['弹簧长度', 'cm', 8, 16, 0.25, 14, 10],
  ['弹力大小', 'N', (x) => Math.abs(x - 12)],
  String.raw`弹簧从长 $14\ \mathrm{cm}$ 变到长 $10\ \mathrm{cm}$，弹力大小怎样变化？`,
  ['先减至零，再增大', String.raw`始终为 $2\ \mathrm{N}$`, '持续减小'],
  String.raw`要找的是相对原长的形变量大小。拉伸 $2\ \mathrm{cm}$ 与压缩 $2\ \mathrm{cm}$ 时的弹力均为 $2\ \mathrm{N}$，经过 $12\ \mathrm{cm}$ 时弹力为零，之后改变方向。`
)
vary(
  'P03-2',
  String.raw`水平面上有一静止木块，最大静摩擦力 $6\ \mathrm{N}$，滑动摩擦力 $4\ \mathrm{N}$。每次从静止缓慢增大水平拉力，达到最大静摩擦力时仍可保持静止。`,
  ['拉力', 'N', 0, 10, 0.5, 6, 6.5],
  ['摩擦力大小', 'N', (f) => (f <= 6 ? f : 4)],
  String.raw`将拉力从 $6\ \mathrm{N}$ 增至 $6.5\ \mathrm{N}$，实际摩擦力大小怎样变？`,
  [String.raw`由 $6\ \mathrm{N}$ 降为 $4\ \mathrm{N}$`, String.raw`由 $6\ \mathrm{N}$ 增为 $6.5\ \mathrm{N}$`, String.raw`保持 $6\ \mathrm{N}$`],
  String.raw`静止时水平合力为零，摩擦力随拉力增大。越过 $6\ \mathrm{N}$ 就滑动，改用滑动摩擦力 $4\ \mathrm{N}$，合力变成 $2.5\ \mathrm{N}$。图中每一点都沿同样的加载过程取得。`,
  { jumpAt: 6 }
)
vary(
  'P03-3',
  String.raw`两根相同轻绳对称悬挂重 $60\ \mathrm{N}$ 的灯。灯始终静止，两绳与竖直方向夹角相同。`,
  ['单绳与竖直夹角', '°', 0, 75, 1, 0, 60],
  ['单绳拉力', 'N', (a) => 30 / Math.cos((a * Math.PI) / 180)],
  String.raw`单根绳与竖直方向的夹角由 $0^\circ$ 增至 $60^\circ$，每根绳拉力怎样变？`,
  ['增至 2 倍', '减为一半', '不变'],
  String.raw`每根绳始终提供 $30\ \mathrm{N}$ 的竖直分力。写成 $T\cos\theta=30\ \mathrm{N}$，夹角越大，竖直分量占比越小，绳子越容易绷断。`
)
vary(
  'P04-1',
  String.raw`一辆总质量 $2\ \mathrm{kg}$ 的小车在水平直轨上始终向右运动。恒定阻力为 $2\ \mathrm{N}$，向右为正，只讨论瞬时加速度。`,
  ['向右牵引力', 'N', 0, 10, 0.5, 3, 6],
  ['加速度', 'm/s²', (f) => (f - 2) / 2],
  String.raw`把牵引力由 $3\ \mathrm{N}$ 增至 $6\ \mathrm{N}$，加速度变成原来的几倍？`,
  ['4 倍', '2 倍', '3 倍'],
  String.raw`牛顿第二定律用合力。减去 $2\ \mathrm{N}$ 阻力，合力从 $1\ \mathrm{N}$ 增至 $4\ \mathrm{N}$。$a$ 随牵引力线性变化，直线并不通过原点。`
)
vary(
  'P04-2',
  String.raw`一名质量 $50\ \mathrm{kg}$ 的人随电梯一起运动，向上为正，取 $g=10\ \mathrm{m/s^2}$。体重秤显示支持力大小。`,
  ['电梯加速度', 'm/s²', -10, 6, 0.5, 2, -2],
  ['秤的示数', 'N', (a) => 50 * (10 + a)],
  String.raw`电梯还在上升，加速度从 $+2\ \mathrm{m/s^2}$ 变为 $-2\ \mathrm{m/s^2}$。示数变为多少？`,
  [String.raw`$400\ \mathrm{N}$`, String.raw`$600\ \mathrm{N}$`, String.raw`$500\ \mathrm{N}$`],
  String.raw`隔离人，$N-mg=ma$。加速度向下时 $N=50\times(10-2)\ \mathrm{N}$。电梯此刻仍向上运动，速度方向不决定超重或失重。`
)
vary(
  'P04-3',
  String.raw`小箱从静止放在向右匀速运动的水平带上。带速 $4\ \mathrm{m/s}$，滑动时箱的加速度为 $2\ \mathrm{m/s^2}$。带足够长，无其他水平力。`,
  ['经过时间', 's', 0, 5, 0.1, 2, 4],
  ['箱子速度', 'm/s', (t) => Math.min(2 * t, 4)],
  String.raw`带长由 $4\ \mathrm{m}$ 改成 $12\ \mathrm{m}$，出口速率会怎样？`,
  [String.raw`仍为 $4\ \mathrm{m/s}$`, String.raw`增至 $8\ \mathrm{m/s}$`, String.raw`增至约 $6.93\ \mathrm{m/s}$`],
  String.raw`前 $2\ \mathrm{s}$ 箱子加速到 $4\ \mathrm{m/s}$，已经走过 $4\ \mathrm{m}$。共速后没有继续加速的理由，余下 $8\ \mathrm{m}$ 匀速通过，离开时共用 $4\ \mathrm{s}$。`
)
vary(
  'P04-4',
  String.raw`光滑水平地面上，$3\ \mathrm{kg}$ 木板托着 $1\ \mathrm{kg}$ 物块。二者间最大静摩擦力和滑动摩擦力均为 $3\ \mathrm{N}$。从静止开始水平拉板，板足够长。`,
  ['拉板的力', 'N', 0, 20, 0.5, 8, 16],
  ['物块加速度', 'm/s²', (f) => Math.min(f / 4, 3)],
  String.raw`拉力从 $8\ \mathrm{N}$ 加倍到 $16\ \mathrm{N}$，物块的加速度变为多少？`,
  [String.raw`$3\ \mathrm{m/s^2}$`, String.raw`$4\ \mathrm{m/s^2}$`, String.raw`$\dfrac{16}{3}\ \mathrm{m/s^2}$`],
  String.raw`若一起走，$a=\dfrac{F}{4}$。只隔离物块，水平力全靠摩擦，最大加速度 $3\ \mathrm{m/s^2}$。拉板的力超过 $12\ \mathrm{N}$ 后会相对滑动，不能再用整体加速度代替物块的。`
)
vary(
  'P05-1',
  String.raw`河宽 $120\ \mathrm{m}$，水流平行河岸，水速 $3\ \mathrm{m/s}$。船相对水的速率为 $5\ \mathrm{m/s}$，船头从垂直河岸的方向向上游偏转。`,
  ['相对水的上游分速度', 'm/s', 0, 4.5, 0.05, 0, 3],
  ['渡河时间', 's', (v) => 120 / Math.sqrt(25 - v * v)],
  String.raw`要抵达正对岸，船头约偏 $37^\circ$，取 $\sin37^\circ\approx0.6$。这比最快渡河多用几秒？`,
  [String.raw`约 $6\ \mathrm{s}$`, String.raw`约 $10\ \mathrm{s}$`, String.raw`约 $0\ \mathrm{s}$`],
  String.raw`最快时横渡分速度是 $5\ \mathrm{m/s}$，用时 $24\ \mathrm{s}$。对准正对岸要用 $3\ \mathrm{m/s}$ 抵消水流，只剩约 $4\ \mathrm{m/s}$ 横渡，用时约 $30\ \mathrm{s}$。`
)
vary(
  'P05-2',
  String.raw`小球以 $6\ \mathrm{m/s}$ 水平飞出桌面。下方是水平地面，忽略阻力，取 $g=10\ \mathrm{m/s^2}$。`,
  ['竖直落差', 'm', 0, 20, 0.25, 5, 20],
  ['水平射程', 'm', (h) => 6 * Math.sqrt(h / 5)],
  String.raw`水平初速度不变，落差从 $5\ \mathrm{m}$ 增至 $20\ \mathrm{m}$，水平射程怎样变？`,
  ['增至 2 倍', '增至 4 倍', '增至 16 倍'],
  String.raw`竖直位移与时间的平方成正比。下落时间从 $1\ \mathrm{s}$ 增至 $2\ \mathrm{s}$，水平方向一直匀速，所以射程从 $6\ \mathrm{m}$ 增至 $12\ \mathrm{m}$。`
)
vary(
  'P05-3',
  String.raw`在水平地面以 $10\ \mathrm{m/s}$ 斜向上抛出小球，落地与抛出点等高。忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
  ['抛射角', '°', 0, 90, 1, 30, 60],
  ['水平射程', 'm', (a) => 10 * Math.sin((a * Math.PI) / 90)],
  String.raw`把抛射角从 $30^\circ$ 调到 $60^\circ$，飞行时间与射程分别怎样变？`,
  ['时间变长，射程不变', '时间变长，射程变长', '时间不变，射程变短'],
  String.raw`时间由竖直分速度决定，$t=\dfrac{2v_0\sin\theta}{g}$。射程还要乘 $v_0\cos\theta$。两角互余使 $\sin\theta$ 与 $\cos\theta$ 交换，乘积相同。$45^\circ$ 时这个乘积最大。`
)
vary(
  'P06-1',
  String.raw`水平转盘上有一个离转轴 $0.5\ \mathrm{m}$ 的标记点，随盘做匀速圆周运动。`,
  ['转速', 'r/s', 0, 4, 0.1, 1, 2],
  ['向心加速度', 'm/s²', (n) => 2 * Math.PI ** 2 * n * n],
  '转速从每秒 1 转提高到每秒 2 转，向心加速度变成原来的几倍？',
  ['4 倍', '2 倍', '1 倍'],
  String.raw`一周对应 $2\pi\ \mathrm{rad}$，角速度 $\omega=2\pi n$。半径不变，$a=\omega^2r$，转速加倍会把加速度放大到 4 倍。`
)
vary(
  'P06-2',
  String.raw`质量 $1\ \mathrm{kg}$ 的小球由长 $0.9\ \mathrm{m}$ 的轻杆约束，在竖直面内运动。研究最高点，向下指向圆心为正，取 $g=10\ \mathrm{m/s^2}$。`,
  ['最高点速率', 'm/s', 0.5, 6, 0.1, 3, 1.5],
  ['杆对球的力', 'N', (v) => (v * v) / 0.9 - 10],
  String.raw`顶点速率从 $3\ \mathrm{m/s}$ 降到 $1.5\ \mathrm{m/s}$，杆此时怎样作用于球？`,
  [String.raw`向上推 $7.5\ \mathrm{N}$`, String.raw`向下拉 $2.5\ \mathrm{N}$`, '作用力为零'],
  String.raw`所需向心力只有 $2.5\ \mathrm{N}$，重力已向下提供 $10\ \mathrm{N}$，杆必须向上推 $7.5\ \mathrm{N}$。若换成只能拉的软绳，这个顶点运动条件就无法维持。`
)
vary(
  'P07-1',
  String.raw`同一球形行星外，不计自转和其他星体的影响。把表面重力加速度记为 $g_0$，以行星半径 $R$ 为长度单位。`,
  ['高度比 h/R', '', 0, 4, 0.1, 0, 1],
  ['重力加速度比 g/g₀', '', (x) => 1 / (1 + x) ** 2],
  String.raw`探测器从表面升到距表面 $R$ 处，当地重力加速度是多少？`,
  [String.raw`$\dfrac{g_0}{4}$`, String.raw`$\dfrac{g_0}{2}$`, String.raw`$g_0$`],
  String.raw`引力公式中的 $r$ 量到球心。高度为 $R$ 时，$r=R+R$，故 $\dfrac{g}{g_0}=\left(\dfrac{R}{r}\right)^2=\dfrac{1}{4}$。先把高度换成轨道半径再求比。`
)
vary(
  'P07-2',
  String.raw`卫星围绕同一中心天体运动，所有长度均用原圆轨道半径 $a_0$ 作单位，周期以原周期 $T_0$ 为单位。`,
  ['半长轴 a/a₀', '', 1, 5, 0.1, 1, 4],
  ['周期 T/T₀', '', (x) => x ** 1.5],
  String.raw`变轨后椭圆轨道的近、远地点到中心的距离分别为 $a_0$、$7a_0$，新周期为多少？`,
  [String.raw`$8T_0$`, String.raw`$4T_0$`, String.raw`$7\sqrt{7}T_0$`],
  String.raw`近、远地点到同一焦点的距离之和等于长轴。$a=\dfrac{(1+7)a_0}{2}=4a_0$，再用 $T^2\propto a^3$。不能直接把远地点距离当半长轴。`
)
vary(
  'P08-1',
  String.raw`汽车以 $40\ \mathrm{kW}$ 恒定牵引功率沿水平道路行驶，阻力恒为 $2\ \mathrm{kN}$，牵引力与速度同向。`,
  ['车速', 'm/s', 5, 30, 0.5, 10, 20],
  ['前进方向合力', 'kN', (v) => 40 / v - 2],
  String.raw`车速从 $10\ \mathrm{m/s}$ 增至 $20\ \mathrm{m/s}$，合力变为多少？`,
  [String.raw`$0\ \mathrm{kN}$`, String.raw`$1\ \mathrm{kN}$`, String.raw`$2\ \mathrm{kN}$`],
  String.raw`先从 $P=F_{\text{牵}}v$ 得到牵引力。速度加倍，牵引力由 $4\ \mathrm{kN}$ 降到 $2\ \mathrm{kN}$，刚好抵消阻力。若车速再高，合力为负，不能靠这份功率继续加速。`
)
vary(
  'P08-2',
  String.raw`光滑水平轨道上，一物体向右通过原点，初动能 $12\ \mathrm{J}$。此后合力随位置变为 $F=(6-2x)\ \mathrm{N}$，其中 $x$ 以 $\mathrm{m}$ 计，向右为正。`,
  ['位置', 'm', 0, 7, 0.1, 3, 6],
  ['动能', 'J', (x) => 12 + 6 * x - x * x],
  String.raw`物体从原点运动到 $x=6\ \mathrm{m}$，动能怎样变化？`,
  [String.raw`先增后减，回到 $12\ \mathrm{J}$`, String.raw`一直增加到 $30\ \mathrm{J}$`, '一直减小到 0'],
  String.raw`$F$ 在 $3\ \mathrm{m}$ 处变号。$F$–$x$ 图上前、后两个三角形的面积各为 9，功一正一负。动能先到 $21\ \mathrm{J}$，随后回到初值。`
)
vary(
  'P08-3',
  String.raw`小球从某高度由静止沿光滑固定轨道下滑，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
  ['下降高度', 'm', 0, 8, 0.1, 0.8, 3.2],
  ['速率', 'm/s', (h) => Math.sqrt(20 * h)],
  String.raw`换一条更长的轨道，下降高度由 $0.8\ \mathrm{m}$ 增到 $3.2\ \mathrm{m}$，末速率怎样变？`,
  ['增至 2 倍', '增至 4 倍', '需知道轨道长度'],
  String.raw`支持力垂直瞬时速度，不做功。由 $mgh=\dfrac{mv^2}{2}$ 得 $v=\sqrt{2gh}$，只看下降高度即可。速率从 $4\ \mathrm{m/s}$ 变为 $8\ \mathrm{m/s}$。`
)
vary(
  'P08-4',
  String.raw`箱子始终在木板上向右相对滑动。箱子对地位移 $6\ \mathrm{m}$，滑动摩擦力大小为 $5\ \mathrm{N}$。各次运动中板的位移不同，向右为正。`,
  ['木板位移', 'm', -4, 5, 0.5, 2, -2],
  ['接触处生热', 'J', (x) => 5 * (6 - x)],
  String.raw`板从向右移动 $2\ \mathrm{m}$ 改为向左移动 $2\ \mathrm{m}$，生热量变为多少？`,
  [String.raw`$40\ \mathrm{J}$`, String.raw`$30\ \mathrm{J}$`, String.raw`$20\ \mathrm{J}$`],
  String.raw`相对滑动距离从 $6-2=4\ \mathrm{m}$ 变为 $6-(-2)=8\ \mathrm{m}$。也可把两物体所受摩擦力做的功相加，得到 $-30-10=-40\ \mathrm{J}$。`
)

// Electrostatics and direct current.
vary(
  'P09-1',
  String.raw`两个相同的孤立金属小球相距很远。甲带 $+6\ \mathrm{nC}$，乙的带电量可变。让两球接触，待电荷重新分布后再分开并恢复原距离，不受其他电场影响。`,
  ['乙原有电荷量', 'nC', -12, 12, 1, 0, -10],
  ['甲最终电荷量', 'nC', (q) => (6 + q) / 2],
  String.raw`将乙的初始电荷量由 $0$ 改为 $-10\ \mathrm{nC}$，分开后甲带多少电荷？`,
  [String.raw`$-2\ \mathrm{nC}$`, String.raw`$+2\ \mathrm{nC}$`, String.raw`$-4\ \mathrm{nC}$`],
  String.raw`先带符号相加，系统总电荷为 $-4\ \mathrm{nC}$。两个球完全相同、环境对称，平分后各带 $-2\ \mathrm{nC}$。总电荷为负时不能丢掉负号。`
)
vary(
  'P09-2',
  String.raw`真空中两个点电荷相距 $20\ \mathrm{cm}$ 时，静电力大小为 $9\ \mathrm{N}$。电荷量保持不变。`,
  ['两电荷的间距', 'cm', 10, 60, 1, 20, 30],
  ['静电力大小', 'N', (r) => 3600 / (r * r)],
  String.raw`把间距增加 $50\%$，作用力大小变为多少？`,
  [String.raw`$4\ \mathrm{N}$`, String.raw`$6\ \mathrm{N}$`, String.raw`$2.25\ \mathrm{N}$`],
  String.raw`距离变为原来的 1.5 倍，力除以 $1.5^2$，得 $9\times\dfrac{4}{9}=4\ \mathrm{N}$。注意增加 $50\%$ 和增加到 $50\%$ 的区别。`
)
vary(
  'P09-3',
  String.raw`两个正点电荷固定在 $x=0$ 和 $x=6\ \mathrm{m}$ 处，左侧 $+1\ \mathrm{nC}$，右侧 $+4\ \mathrm{nC}$。取向右为正，$k=9\times10^{9}\ \mathrm{N}\cdot\mathrm{m^2/C^2}$。`,
  ['观察点坐标', 'm', 1, 5, 0.1, 3, 2],
  ['合场强', 'N/C', (x) => 9 / x ** 2 - 36 / (6 - x) ** 2],
  String.raw`把观察点从中点移到 $x=2\ \mathrm{m}$，合场强怎样变？`,
  ['从向左变为零', '从零变为向右', '方向一直向左，大小增大'],
  String.raw`中点处右侧电荷的场更强，合场向左。场强抵消要求 $\dfrac{1}{x^2}=\dfrac{4}{(6-x)^2}$，即距离之比 $1:2$，零场点在距小电荷 $2\ \mathrm{m}$ 的位置。`
)
vary(
  'P10-1',
  String.raw`一个电子从电势为 $3\ \mathrm{V}$ 的 $A$ 点移到 $B$ 点。用 $\mathrm{eV}$ 表示电场力做的功，电子电荷量为 $-e$。`,
  ['B 点电势', 'V', -3, 9, 0.5, 1, 5],
  ['电场力做功', 'eV', (v) => v - 3],
  String.raw`若 $B$ 点电势由 $1\ \mathrm{V}$ 改成 $5\ \mathrm{V}$，电场力做功变成多少？`,
  [String.raw`$+2\ \mathrm{eV}$`, String.raw`$-2\ \mathrm{eV}$`, String.raw`$+5\ \mathrm{eV}$`],
  String.raw`先算起点减终点的电势差 $U_{AB}=-2\ \mathrm{V}$，再乘电子的负电荷得 $+2\ \mathrm{eV}$。沿程电势能减少了 $2\ \mathrm{eV}$。`
)
vary(
  'P10-2',
  String.raw`空气平行板电容器保持接在 $12\ \mathrm{V}$ 的理想电源上，忽略边缘效应，正对面积、介质不变。`,
  ['板间距离', 'mm', 1, 6, 0.1, 2, 4],
  ['板间场强', 'kV/m', (d) => 12 / d],
  String.raw`两板距离由 $2\ \mathrm{mm}$ 增至 $4\ \mathrm{mm}$，场强和一个极板所带电荷量的绝对值如何变？`,
  ['两者都减半', '场强不变，电荷量减半', '场强减半，电荷量不变'],
  String.raw`连接电源锁住电压。板距加倍使 $E=\dfrac{U}{d}$ 减半，$C$ 也减半，$Q=CU$ 跟着减半。若先断开再拉开，$Q$ 才保持不变。`
)
vary(
  'P10-3',
  String.raw`带电粒子由静止经电压 $U$ 加速后，垂直进入长 $4\ \mathrm{cm}$、场强 $1000\ \mathrm{V/m}$ 的匀强电场。忽略重力，板间够宽且粒子都能飞出，速度远小于光速。`,
  ['加速电压', 'V', 25, 200, 5, 50, 100],
  ['出场偏移量', 'mm', (u) => 400 / u],
  String.raw`只把加速电压从 $50\ \mathrm{V}$ 增至 $100\ \mathrm{V}$，出场偏移量怎样变？`,
  ['减半', String.raw`减为原来的 $\dfrac{1}{4}$`, String.raw`减为原来的 $\dfrac{1}{\sqrt{2}}$`],
  String.raw`加速后 $v^2=\dfrac{2|q|U}{m}$。偏转时间为 $\dfrac{L}{v}$，偏移量与时间的平方成正比，消去 $v$ 得 $|y|=\dfrac{EL^2}{4U}$。偏移由 $8\ \mathrm{mm}$ 降到 $4\ \mathrm{mm}$。`
)
vary(
  'P11-1',
  String.raw`一根电阻为 $6\ \Omega$ 的均匀金属丝被均匀拉长。假定总体积和电阻率均不变。`,
  ['长度与原长之比', '', 1, 3, 0.05, 1, 2],
  ['电阻', 'Ω', (n) => 6 * n * n],
  '长度加倍，电阻变为多少？',
  [String.raw`$24\ \Omega$`, String.raw`$12\ \Omega$`, String.raw`$6\ \Omega$`],
  String.raw`长度加倍时横截面积减半。$R=\dfrac{\rho L}{S}$ 的分子扩大到 2 倍，分母减为一半，两者都要计入。`
)
vary(
  'P11-2',
  String.raw`表头内阻 $100\ \Omega$，满偏电流 $1\ \mathrm{mA}$。用一个并联电阻把它改装成量程更大的电流表。`,
  ['量程', 'mA', 2, 21, 1, 2, 11],
  ['所需分流电阻', 'Ω', (i) => 100 / (i - 1)],
  String.raw`若目标量程改成 $11\ \mathrm{mA}$，分流电阻要选多大？`,
  [String.raw`$10\ \Omega$`, String.raw`约 $9.09\ \Omega$`, String.raw`$1000\ \Omega$`],
  String.raw`满偏时表头电压为 $0.1\ \mathrm{V}$，流过分流电阻的电流是 $11-1=10\ \mathrm{mA}$。由两支路等压求得 $10\ \Omega$。`
)
vary(
  'P11-3',
  String.raw`用电流表外接法测一个 $100\ \Omega$ 的电阻。电压表跨在待测电阻两端，电流表读出两支路总电流。忽略其他影响。`,
  ['电压表内阻', 'Ω', 100, 2000, 50, 100, 900],
  ['测量值 U/I', 'Ω', (r) => (100 * r) / (100 + r)],
  String.raw`把电压表的内阻由 $100\ \Omega$ 改成 $900\ \Omega$，测量值如何变化？`,
  [String.raw`升到 $90\ \Omega$，仍偏小`, String.raw`升到 $100\ \Omega$`, String.raw`降到 $10\ \Omega$`],
  String.raw`电流表多读了电压表支路的电流，$\dfrac{U}{I}$ 等于两个并联电阻的等效阻值。电压表内阻越大，分流越弱，读数越接近真实值。`
)
vary(
  'P12-1',
  String.raw`直流电动机端电压恒为 $12\ \mathrm{V}$，线圈电阻 $2\ \Omega$。改变负载，比较稳态下的机械输出，忽略除线圈发热外的能量损失。`,
  ['工作电流', 'A', 0.5, 6, 0.1, 3, 5],
  ['机械功率', 'W', (i) => 12 * i - 2 * i * i],
  String.raw`电流从 $3\ \mathrm{A}$ 增至 $5\ \mathrm{A}$，输入功率变大，机械功率也一定变大吗？`,
  [String.raw`减至 $10\ \mathrm{W}$`, String.raw`增至 $60\ \mathrm{W}$`, String.raw`增至 $50\ \mathrm{W}$`],
  String.raw`逐项算能量去向。$5\ \mathrm{A}$ 时输入 $60\ \mathrm{W}$，铜损 $50\ \mathrm{W}$，只余 $10\ \mathrm{W}$，低于 $3\ \mathrm{A}$ 时的 $18\ \mathrm{W}$。电流过大时发热增长更快。`
)
vary(
  'P12-2',
  String.raw`电动势 $6\ \mathrm{V}$、内阻 $2\ \Omega$ 的电源只接一个可变电阻。把该电阻看成负载。`,
  ['负载电阻', 'Ω', 0, 10, 0.1, 1, 4],
  ['负载功率', 'W', (r) => (36 * r) / (r + 2) ** 2],
  String.raw`将外电阻从 $1\ \Omega$ 逐渐调到 $4\ \Omega$，输出功率怎样变？`,
  ['先增后减，终值等于初值', '一直减小', '一直增大'],
  String.raw`代入 $P=\dfrac{E^2R}{(R+r)^2}$，两个端点均为 $4\ \mathrm{W}$。$R=r=2\ \Omega$ 时输出最大，为 $4.5\ \mathrm{W}$。端电压增大和电流减小要一起看。`
)
vary(
  'P12-3',
  String.raw`理想电压表测一个电源的路端电压，实验得到 $I=0.5\ \mathrm{A}$ 时 $U=2.5\ \mathrm{V}$，$I=1.5\ \mathrm{A}$ 时 $U=1.5\ \mathrm{V}$。认为电动势和内阻恒定。`,
  ['输出电流', 'A', 0, 2.5, 0.1, 0.5, 0],
  ['路端电压', 'V', (i) => 3 - i],
  String.raw`把 $U$–$I$ 图线延长到电流为零，读出的是什么量？`,
  [String.raw`电动势 $3\ \mathrm{V}$`, String.raw`内阻 $3\ \Omega$`, String.raw`短路电流 $3\ \mathrm{A}$`],
  String.raw`斜率是 $\dfrac{1.5-2.5}{1.5-0.5}=-1\ \mathrm{V/A}$，内阻取其绝对值。再由 $E=U+Ir$ 得 $3\ \mathrm{V}$。纵轴截距对应开路状态。`
)
vary(
  'P13-1',
  String.raw`一匀强磁场磁感应强度为 $0.4\ \mathrm{T}$，单匝线圈面积为 $0.02\ \mathrm{m^2}$。先约定面法线的正方向，转动时该法线随线圈一起转动。`,
  ['法线与磁场夹角', '°', 0, 180, 1, 60, 120],
  ['磁通量', 'mWb', (a) => 8 * Math.cos((a * Math.PI) / 180)],
  String.raw`夹角由 $60^\circ$ 转到 $120^\circ$，磁通量变化量（末减初）是多少？`,
  [String.raw`$-8\ \mathrm{mWb}$`, '0', String.raw`$-4\ \mathrm{mWb}$`],
  String.raw`$BS=8\ \mathrm{mWb}$，初、末磁通量分别为 $+4$ 和 $-4\ \mathrm{mWb}$。图线穿越零点，磁通量的绝对值相同也不能把变化量当作零。`
)
vary(
  'P13-2',
  String.raw`只比较真空中的单色光。取 $hc\approx1240\ \mathrm{eV}\cdot\mathrm{nm}$，每个光子的能量用 $\mathrm{eV}$ 计。`,
  ['波长', 'nm', 200, 800, 5, 620, 310],
  ['单个光子能量', 'eV', (x) => 1240 / x],
  String.raw`光束波长由 $620\ \mathrm{nm}$ 变成 $310\ \mathrm{nm}$，总功率不变。每秒光子数怎样变？`,
  ['减为一半', '变为 2 倍', '不变'],
  String.raw`每个光子的能量由 $2\ \mathrm{eV}$ 变成 $4\ \mathrm{eV}$。同样一秒输出相同总能量，光子数只能减半。`
)

// Momentum, vibration, waves and optics.
vary(
  'P14-1',
  String.raw`质量 $0.5\ \mathrm{kg}$ 的球水平向右以 $6\ \mathrm{m/s}$ 飞来，碰撞后水平向左弹回。向右为正，忽略碰撞时间内的重力冲量。`,
  ['向左弹回的速率', 'm/s', 0, 6, 0.25, 2, 4],
  ['水平冲量', 'N·s', (v) => -0.5 * (v + 6)],
  String.raw`弹回速率增至 $4\ \mathrm{m/s}$，墙给球的水平冲量是多少？`,
  [String.raw`$-5\ \mathrm{N}\cdot\mathrm{s}$`, String.raw`$-1\ \mathrm{N}\cdot\mathrm{s}$`, String.raw`$+5\ \mathrm{N}\cdot\mathrm{s}$`],
  String.raw`弹回后速度写 $-4\ \mathrm{m/s}$。$I=0.5\times(-4-6)\ \mathrm{N}\cdot\mathrm{s}=-5\ \mathrm{N}\cdot\mathrm{s}$。负号表示冲量向左，反向碰撞要把速率相加再乘质量。`
)
vary(
  'P14-2',
  String.raw`光滑直轨上，两辆 $1\ \mathrm{kg}$ 的车正碰。甲以 $4\ \mathrm{m/s}$ 向右，乙起初静止。向右为正，假设碰撞中无其他形式的能量转化为动能。`,
  ['碰后分离速率', 'm/s', 0, 4, 0.1, 0, 4],
  ['损失的动能', 'J', (u) => 4 - (u * u) / 4],
  '从粘连改为完全弹性碰撞，系统的动量和损失的动能各怎样变？',
  ['动量相同，损失减至零', '动量增大，损失减至零', String.raw`动量相同，仍损失 $4\ \mathrm{J}$`],
  String.raw`两种碰撞的总动量都是 $4\ \mathrm{kg}\cdot\mathrm{m/s}$。粘连后各为 $2\ \mathrm{m/s}$，总动能从 $8\ \mathrm{J}$ 减到 $4\ \mathrm{J}$。弹性正碰时等质量两车交换速度，总动能仍为 $8\ \mathrm{J}$。`
)
vary(
  'P14-3',
  String.raw`质量 $50\ \mathrm{kg}$ 的人从静止小船一端走到另一端，相对船向右移动 $6\ \mathrm{m}$。忽略水的水平阻力，向右为正。`,
  ['船的质量', 'kg', 50, 250, 5, 50, 100],
  ['船对岸位移', 'm', (m) => -300 / (50 + m)],
  String.raw`若船的质量改成 $100\ \mathrm{kg}$，船对岸位移是多少？`,
  [String.raw`$-2\ \mathrm{m}$`, String.raw`$-3\ \mathrm{m}$`, String.raw`$+2\ \mathrm{m}$`],
  String.raw`设船位移为 $x$，人对岸位移是 $x+6$。质心水平位置不变，$50(x+6)+100x=0$。人向右走 $4\ \mathrm{m}$，船向左退 $2\ \mathrm{m}$。`
)
vary(
  'P15-1',
  String.raw`理想弹簧振子做振幅为 $10\ \mathrm{cm}$ 的简谐运动，以平衡位置为零点，取平衡位置弹性势能为零。`,
  ['偏离平衡位置的位移', 'cm', -10, 10, 0.25, 0, 5],
  ['动能占比', '%', (x) => 100 - x * x],
  '振子从平衡位置向右到达振幅一半处，动能占总能量多少？',
  [String.raw`$75\%$`, String.raw`$50\%$`, String.raw`$25\%$`],
  String.raw`势能与位移的平方成正比。$x=\dfrac{A}{2}$ 时，势能占 $\dfrac{1}{4}$，余下的 $\dfrac{3}{4}$ 是动能。在 $x=-\dfrac{A}{2}$ 处动能占比也相同。`
)
vary(
  'P15-2',
  String.raw`同一地点用小角度单摆做实验，改变摆长，忽略空气阻力。取 $g=\pi^2\ \mathrm{m/s^2}$ 以简化计算。`,
  ['摆长', 'm', 0.16, 1.6, 0.01, 0.25, 1],
  ['固有周期', 's', (l) => 2 * Math.sqrt(l)],
  String.raw`将摆长从 $0.25\ \mathrm{m}$ 调到 $1.00\ \mathrm{m}$，若想发生共振，驱动力频率应当怎样调？`,
  [String.raw`从 $1\ \mathrm{Hz}$ 降到 $0.5\ \mathrm{Hz}$`, String.raw`从 $1\ \mathrm{Hz}$ 升到 $2\ \mathrm{Hz}$`, String.raw`维持 $1\ \mathrm{Hz}$`],
  String.raw`固有周期由 $1\ \mathrm{s}$ 变成 $2\ \mathrm{s}$，固有频率随之减半。弱阻尼下让驱动频率接近固有频率，振幅才容易显著增大。`
)
vary(
  'P16-1',
  String.raw`一列简谐横波沿 $x$ 轴正向传播，波长 $4\ \mathrm{m}$，波速 $2\ \mathrm{m/s}$。$t=0$ 时原点质点在波峰，振幅 $3\ \mathrm{cm}$。`,
  ['传播时间', 's', 0, 4, 0.025, 0, 0.5],
  ['原点质点位移', 'cm', (t) => 3 * Math.cos(Math.PI * t)],
  String.raw`经过 $0.5\ \mathrm{s}$，最初在波峰的那个质点在哪里？`,
  ['在原点处经过平衡位置', String.raw`向右移动 $1\ \mathrm{m}$，仍在波峰`, '在原点处到达波谷'],
  String.raw`周期为 $2\ \mathrm{s}$，$0.5\ \mathrm{s}$ 是四分之一周期。向右传播 $1\ \mathrm{m}$ 的是波形，原点质点只做上下振动，此时正向下经过平衡位置。`
)
vary(
  'P16-2',
  String.raw`波长 $4\ \mathrm{m}$ 的简谐波沿 $x$ 轴正向传播。相隔 $0.5\ \mathrm{s}$ 的两帧波形，后一帧可由前一帧向右平移 $1\ \mathrm{m}$ 重合。`,
  ['额外完整波长数', '', 0, 6, 1, 0, 1],
  ['可能的波速', 'm/s', (n) => (1 + 4 * n) / 0.5],
  String.raw`再知道波速大于 $6\ \mathrm{m/s}$ 且小于 $14\ \mathrm{m/s}$，波速是多少？`,
  [String.raw`$10\ \mathrm{m/s}$`, String.raw`$2\ \mathrm{m/s}$`, String.raw`$6\ \mathrm{m/s}$`],
  String.raw`两帧只确定最短平移量。实际传播距离为 $(1+4n)\ \mathrm{m}$，相应波速为 $(2+8n)\ \mathrm{m/s}$。用范围筛去 $n=0$ 和 $n\ge2$，只剩 $n=1$。`,
  { discrete: true }
)
vary(
  'P16-3',
  String.raw`两个同相简谐波源的波长均为 $2\ \mathrm{m}$。假定两列波单独传到观察点的振幅都为 $A$，振动方向相同。`,
  ['到达观察点的路程差', 'm', 0, 6, 0.05, 0, 1],
  ['合振幅与 A 之比', '', (d) => 2 * Math.abs(Math.cos((Math.PI * d) / 2))],
  String.raw`路程差从 $0$ 变成 $1\ \mathrm{m}$，合振幅如何变化？`,
  [String.raw`由 $2A$ 变为 $0$`, String.raw`由 $2A$ 变为 $A$`, String.raw`仍为 $2A$`],
  String.raw`路程差 $1\ \mathrm{m}$ 等于半个波长，两列波恰好反相。等振幅时完全抵消。若两个振幅不同，减弱处仍有振动。`
)
vary(
  'P17-1',
  String.raw`光由折射率为 $n$ 的透明介质射向空气，取空气折射率为 1。入射角固定在 $45^\circ$，改变入射介质。`,
  ['介质折射率', '', 1.05, 2.5, 0.01, 1.25, 2],
  ['全反射临界角', '°', (n) => (Math.asin(1 / n) * 180) / Math.PI],
  String.raw`把折射率由 $1.25$ 增至 $2$，界面处发生什么？`,
  ['从有折射光变为全反射', '一直有折射光', '从全反射变为有折射光'],
  String.raw`由 $\sin C=\dfrac{1}{n}$，临界角从约 $53^\circ$ 降到 $30^\circ$。入射角 $45^\circ$ 最初小于临界角，后来大于临界角。判断时角度都从法线量起。`
)
vary(
  'P17-2',
  String.raw`双缝间距 $0.30\ \mathrm{mm}$，使用波长 $600\ \mathrm{nm}$ 的单色光。近轴小角度下观察条纹。`,
  ['双缝到屏距离', 'm', 0.5, 2.5, 0.05, 1, 1.5],
  ['相邻亮纹间距', 'mm', (l) => 2 * l],
  String.raw`屏距调到 $1.5\ \mathrm{m}$，第一条到第五条亮纹中心的距离是多少？`,
  [String.raw`$12\ \mathrm{mm}$`, String.raw`$15\ \mathrm{mm}$`, String.raw`$3\ \mathrm{mm}$`],
  String.raw`$\Delta x=\dfrac{L\lambda}{d}=3\ \mathrm{mm}$，五条亮纹之间只有四段。跨多条条纹取平均，读数误差对单条间距的影响更小。`
)

// Electric and magnetic fields. A changing angle always names its reference.
vary(
  'P18-1',
  String.raw`长 $0.50\ \mathrm{m}$ 的直导线整个置于 $0.40\ \mathrm{T}$ 的匀强磁场中，电流为 $5\ \mathrm{A}$。改变电流方向与磁场方向的夹角。`,
  ['电流与磁场夹角', '°', 0, 180, 1, 30, 150],
  ['安培力大小', 'N', (a) => Math.sin((a * Math.PI) / 180)],
  String.raw`夹角从 $30^\circ$ 缓慢增加到 $150^\circ$，安培力大小如何变化？`,
  [String.raw`先增后减，末值为 $0.5\ \mathrm{N}$`, String.raw`持续增大到 $1\ \mathrm{N}$`, String.raw`保持 $0.5\ \mathrm{N}$`],
  String.raw`导线垂直磁场方向的有效长度为 $L\sin\theta$。正弦在 $90^\circ$ 时最大，两端的正弦相同。力的大小相同不能单独确定方向。`
)
vary(
  'P18-2',
  String.raw`同种非相对论粒子从直边界垂直射入足够大的匀强磁场，速度垂直于场。比荷大小 $10^{6}\ \mathrm{C/kg}$，磁感应强度 $0.2\ \mathrm{T}$。`,
  ['入射速率', 'km/s', 20, 200, 5, 50, 100],
  ['两次过边界间距', 'm', (v) => v / 100],
  String.raw`速率从 $50\ \mathrm{km/s}$ 改为 $100\ \mathrm{km/s}$，出射点到入射点的距离与在场时间如何变化？`,
  ['间距加倍，时间不变', '间距和时间都加倍', '间距不变，时间减半'],
  String.raw`轨迹是半圆，间距为 $2r=\dfrac{2v}{|q|B/m}$，从 $0.5\ \mathrm{m}$ 变到 $1\ \mathrm{m}$。弧长和速率同步加倍，时间仍为半个周期。`
)
vary(
  'P18-3',
  String.raw`同种粒子先通过正交场选速器，电场强度 $4000\ \mathrm{V/m}$。选出的粒子再垂直进入 $0.2\ \mathrm{T}$ 的分析磁场，比荷大小为 $10^{6}\ \mathrm{C/kg}$。`,
  ['选速器的磁场', 'T', 0.1, 0.8, 0.01, 0.2, 0.4],
  ['分析轨道半径', 'cm', (b) => 2 / b],
  String.raw`只将选速器磁感应强度由 $0.2\ \mathrm{T}$ 调大到 $0.4\ \mathrm{T}$，分析区的轨道半径变为多少？`,
  [String.raw`$5\ \mathrm{cm}$`, String.raw`$2.5\ \mathrm{cm}$`, String.raw`$20\ \mathrm{cm}$`],
  String.raw`选速区电场力和磁场力平衡，选出的 $v=\dfrac{E}{B_1}$ 减半。分析区 $B_2$ 没动，$r=\dfrac{v}{|q|B_2/m}$ 只减半一次，不能把两个 $B$ 一起换。`
)
vary(
  'P19-1',
  String.raw`50 匝闭合线圈总电阻为 $5\ \Omega$，每匝磁通量均匀增加 $0.02\ \mathrm{Wb}$。只改变完成这段变化所用的时间，忽略自感。`,
  ['变化时间', 's', 0.1, 1, 0.025, 0.2, 0.4],
  ['感应电流大小', 'A', (t) => 0.2 / t],
  String.raw`所用时间由 $0.2\ \mathrm{s}$ 延长至 $0.4\ \mathrm{s}$，流过导线截面的电荷量怎样变？`,
  [String.raw`仍为 $0.2\ \mathrm{C}$`, String.raw`增至 $0.4\ \mathrm{C}$`, String.raw`降为 $0.1\ \mathrm{C}$`],
  String.raw`感应电流由 $1\ \mathrm{A}$ 变成 $0.5\ \mathrm{A}$，持续时间却加倍。相乘后时间消去，$|q|=\dfrac{n|\Delta\Phi|}{R}$。电量看变化量，电流看变化率。`
)
vary(
  'P19-2',
  String.raw`匀强磁场垂直光滑平行导轨。棒长 $1\ \mathrm{m}$，$B=0.5\ \mathrm{T}$，闭合回路总电阻 $1\ \Omega$。沿导轨方向施加 $2\ \mathrm{N}$ 恒力，忽略自感。`,
  ['棒向前的速度', 'm/s', 0, 12, 0.25, 4, 8],
  ['沿牵引方向合力', 'N', (v) => 2 - 0.25 * v],
  String.raw`若给棒一个 $8\ \mathrm{m/s}$ 的初速度，随后在上述条件下运动，棒将怎样？`,
  ['保持匀速', '仍向前加速', '向前减速'],
  String.raw`安培阻力 $F=\dfrac{B^2L^2v}{R}=0.25v$。当 $v=8\ \mathrm{m/s}$ 时恰与恒力平衡。从较小速度出发时速度逐渐逼近这个值。`
)
vary(
  'P19-3',
  String.raw`一只线圈电感恒为 $0.15\ \mathrm{H}$，电流从 $4\ \mathrm{A}$ 均匀降到 $0$。比较不同下降用时，忽略其他感应效应。`,
  ['电流下降用时', 'ms', 2, 40, 1, 20, 5],
  ['自感电动势大小', 'V', (t) => 600 / t],
  String.raw`下降用时从 $20\ \mathrm{ms}$ 缩短至 $5\ \mathrm{ms}$，自感电动势如何变化？`,
  [String.raw`由 $30\ \mathrm{V}$ 变为 $120\ \mathrm{V}$`, String.raw`由 $30\ \mathrm{V}$ 变为 $7.5\ \mathrm{V}$`, String.raw`保持 $30\ \mathrm{V}$`],
  String.raw`电流改变量大小同为 $4\ \mathrm{A}$，用时缩到 $\dfrac{1}{4}$，变化率变为 4 倍。自感电动势总是阻碍电流的变化，这里要维持原方向的电流。`
)
vary(
  'P20-1',
  String.raw`一个周期内，电流先保持 $4\ \mathrm{A}$，余下时间为零。改变通电时间在整个周期中所占的比例，电阻恒定。`,
  ['通电时间占比', '%', 0, 100, 1, 100, 25],
  ['电流有效值', 'A', (x) => 4 * Math.sqrt(x / 100)],
  String.raw`每周期只有 $25\%$ 的时间通电，有效值是多少？`,
  [String.raw`$2\ \mathrm{A}$`, String.raw`$1\ \mathrm{A}$`, String.raw`$2\sqrt{2}\ \mathrm{A}$`],
  String.raw`比较一周期放热，$I_{\text{有效}}^2RT=4^2R\times0.25T$。先平方再按时间平均，最后开根号。$1\ \mathrm{A}$ 是平均电流，正弦波的公式也不能直接套用。`
)
vary(
  'P20-2',
  String.raw`单相远距离输电，送端功率恒为 $100\ \mathrm{kW}$，功率因数为 1，线路总电阻 $4\ \Omega$。忽略变压器损耗。`,
  ['送端电压', 'kV', 2, 12, 0.25, 5, 10],
  ['线路损耗功率', 'kW', (u) => 40 / u ** 2],
  String.raw`把送端电压由 $5\ \mathrm{kV}$ 提到 $10\ \mathrm{kV}$，损耗功率怎样变？`,
  [String.raw`由 $1.6\ \mathrm{kW}$ 降至 $0.4\ \mathrm{kW}$`, String.raw`由 $1.6\ \mathrm{kW}$ 降至 $0.8\ \mathrm{kW}$`, String.raw`增至 $6.4\ \mathrm{kW}$`],
  String.raw`总输送功率不变，线路电流从 $20\ \mathrm{A}$ 降到 $10\ \mathrm{A}$。导线发热用 $I^2R$，此处 $R$ 对应的电压是线路压降，不能代入送端电压。`
)
vary(
  'P21-1',
  String.raw`理想 $LC$ 振荡回路的周期为 $8\ \mu\mathrm{s}$。$t=0$ 时电容器电压为正最大值，此后回路自由振荡。`,
  ['振荡时间', 'μs', 0, 8, 0.1, 0, 4],
  ['电场能占比', '%', (t) => 100 * Math.cos((Math.PI * t) / 4) ** 2],
  '经过半个周期，电容器电压和电场能分别怎样？',
  ['电压反向达峰，电场能最大', '电压为零，电场能最小', '电压仍为正峰，电场能最大'],
  String.raw`半个周期后极板带电情况对调，$U$ 变号。电场能 $\dfrac{CU^2}{2}$ 只看平方，仍然最大。电场能一个周期内有两次峰值。`
)
vary(
  'P21-2',
  String.raw`真空中雷达短脉冲发出后被目标反射，接收计时包含固定 $2\ \mu\mathrm{s}$ 的电子延迟。目标在测距期间视为静止，$c=3\times10^{8}\ \mathrm{m/s}$。`,
  ['仪器计时', 'μs', 2, 22, 0.5, 8, 12],
  ['目标距离', 'm', (t) => 150 * (t - 2)],
  String.raw`仪器计时由 $8\ \mu\mathrm{s}$ 增到 $12\ \mu\mathrm{s}$，第二次目标距离是多少？`,
  [String.raw`$1500\ \mathrm{m}$`, String.raw`$1800\ \mathrm{m}$`, String.raw`$3000\ \mathrm{m}$`],
  String.raw`先扣除 $2\ \mu\mathrm{s}$ 延迟，波实际往返用时 $10\ \mu\mathrm{s}$，传播 $3000\ \mathrm{m}$。到目标只有一程，需再除以 2。`
)
vary(
  'P22-1',
  String.raw`压力传感器在线性段内，空载输出 $0.40\ \mathrm{V}$，受 $20\ \mathrm{N}$ 压力输出 $1.40\ \mathrm{V}$。认为读数无漂移。`,
  ['压力', 'N', 0, 40, 0.5, 8, 24],
  ['输出电压', 'V', (f) => 0.4 + 0.05 * f],
  String.raw`输出从 $0.80\ \mathrm{V}$ 增至 $1.60\ \mathrm{V}$，压力怎样变化？`,
  [String.raw`从 $8\ \mathrm{N}$ 增至 $24\ \mathrm{N}$`, String.raw`从 $8\ \mathrm{N}$ 增至 $16\ \mathrm{N}$`, String.raw`从 $16\ \mathrm{N}$ 增至 $32\ \mathrm{N}$`],
  String.raw`标定斜率为 $0.05\ \mathrm{V/N}$，换算前要先减零点电压。净信号从 $0.40\ \mathrm{V}$ 增至 $1.20\ \mathrm{V}$，压力增至 3 倍。`
)
vary(
  'P22-2',
  String.raw`光敏电阻与 $3\ \mathrm{k}\Omega$ 定值电阻串联在 $6\ \mathrm{V}$ 恒压源上。控制器读取定值电阻两端电压，输入电阻视为无穷大，达到 $4\ \mathrm{V}$ 便触发。`,
  ['光敏电阻阻值', 'kΩ', 0.5, 10, 0.1, 6, 1.5],
  ['控制器读数', 'V', (r) => 18 / (r + 3)],
  String.raw`光线增强，光敏电阻由 $6\ \mathrm{k}\Omega$ 降到 $1.5\ \mathrm{k}\Omega$，控制器会触发吗？`,
  ['刚好触发', String.raw`读数降至 $2\ \mathrm{V}$，不触发`, '读数保持不变'],
  String.raw`读数取自定值电阻，$U=\dfrac{6\times3}{R_{\text{光}}+3}$。光敏电阻越小，回路电流越大，读数从 $2\ \mathrm{V}$ 升到 $4\ \mathrm{V}$。`
)

// Thermal physics, atomic and nuclear physics.
contrast(
  'P23-1',
  String.raw`两分子间距离为 $r$，平衡距离为 $r_0$。只考虑分子间相互作用。在给定的这段距离变化中，分子势能如何变？`,
  ['增加', '减少', '先减后增'],
  [String.raw`从 $1.5r_0$ 缩短到 $1.2r_0$。`, 1, '在平衡距离右侧，分子力为引力。相互靠近时分子力做正功，势能减少。'],
  [String.raw`从 $0.9r_0$ 继续缩短至 $0.8r_0$。`, 0, '在平衡距离左侧，分子力为斥力。继续靠近要克服斥力做功，势能增加。'],
  [
    String.raw`从 $1.2r_0$ 缩短到 $0.9r_0$。`,
    2,
    '先接近平衡距离，再越过势能最低点。仅凭两端离平衡点的远近，还无法判断末态势能是否比初态更大。',
  ]
)
vary(
  'P23-2',
  String.raw`一滴油酸溶液中含纯油酸 $3\times10^{-11}\ \mathrm{m^3}$，假定单分子紧密排列。不同同学对同一张油膜轮廓的估算面积不同。`,
  ['估算面积', 'cm²', 150, 600, 5, 300, 400],
  ['分子直径估计值', 'nm', (s) => 300 / s],
  String.raw`把轮廓外的部分小格也计入，面积由 $300\ \mathrm{cm^2}$ 误算为 $400\ \mathrm{cm^2}$。结果如何？`,
  [String.raw`由 $1\ \mathrm{nm}$ 降至 $0.75\ \mathrm{nm}$`, String.raw`增至约 $1.33\ \mathrm{nm}$`, '不变'],
  String.raw`$d=\dfrac{V_{\text{纯}}}{S}$，分母偏大，结果偏小。$300\ \mathrm{cm^2}=0.03\ \mathrm{m^2}$，先换单位再除，得到 $1\times10^{-9}\ \mathrm{m}$。`
)
vary(
  'P24-1',
  String.raw`一定质量理想气体封在刚性容器内。初始温度 $27\ ^\circ\mathrm{C}$、压强 $100\ \mathrm{kPa}$，取 $T/\mathrm{K}=t/{}^\circ\mathrm{C}+273$。`,
  ['摄氏温度', '℃', -123, 327, 3, 27, 54],
  ['压强', 'kPa', (t) => (t + 273) / 3],
  String.raw`将摄氏温度从 $27\ ^\circ\mathrm{C}$ 加倍至 $54\ ^\circ\mathrm{C}$，压强变为多少？`,
  [String.raw`$109\ \mathrm{kPa}$`, String.raw`$200\ \mathrm{kPa}$`, String.raw`$127\ \mathrm{kPa}$`],
  String.raw`定容时 $\dfrac{p}{T}$ 不变，要使用热力学温度。$300\ \mathrm{K}$ 变为 $327\ \mathrm{K}$，压强只增加了 $9\%$。$p$–$t$ 图像在摄氏零度时仍有截距。`
)
vary(
  'P24-2',
  String.raw`光滑活塞封住一定质量理想气体，外载恒定。初态 $300\ \mathrm{K}$、$1\ \mathrm{L}$、$100\ \mathrm{kPa}$，上方挡板限制最大体积为 $1.5\ \mathrm{L}$。由初态缓慢加热。`,
  ['热力学温度', 'K', 300, 675, 5, 375, 540],
  ['缸内压强', 'kPa', (t) => 100 * Math.max(1, t / 450)],
  String.raw`加热到 $540\ \mathrm{K}$，气体的压强是多少？`,
  [String.raw`$120\ \mathrm{kPa}$`, String.raw`$180\ \mathrm{kPa}$`, String.raw`$100\ \mathrm{kPa}$`],
  String.raw`先等压，$\dfrac{V}{T}$ 不变，达到挡板时 $T=450\ \mathrm{K}$。再等容，用接触挡板那一刻作新初态，$p=100\times\dfrac{540}{450}\ \mathrm{kPa}$。`
)
vary(
  'P24-3',
  String.raw`肥皂膜有两个表面，表面张力系数 $0.03\ \mathrm{N/m}$。膜拉着一根直活动边，膜面内拉力垂直于边，忽略活动边自重。`,
  ['活动边长度', 'cm', 0, 30, 0.5, 10, 20],
  ['薄膜拉力', 'mN', (x) => 0.6 * x],
  String.raw`活动边长变为 $20\ \mathrm{cm}$，维持平衡要施加多大的反向拉力？`,
  [String.raw`$12\ \mathrm{mN}$`, String.raw`$6\ \mathrm{mN}$`, String.raw`$1.2\ \mathrm{mN}$`],
  String.raw`每个表面都沿整条边拉，$F=2\gamma L=2\times0.03\times0.20\ \mathrm{N}=0.012\ \mathrm{N}$。两个表面这个系数很容易漏掉。`
)
vary(
  'P25-1',
  String.raw`一定质量理想气体在某过程中吸热 $60\ \mathrm{J}$。用气体对外所做的功 $W_{\text{出}}$ 表示功的方向，压缩时这个量为负。`,
  ['气体对外做功', 'J', -60, 120, 2, 30, -30],
  ['内能变化量', 'J', (w) => 60 - w],
  String.raw`由对外做功 $30\ \mathrm{J}$ 改成外界对气体做功 $30\ \mathrm{J}$，内能变化量是多少？`,
  [String.raw`$+90\ \mathrm{J}$`, String.raw`$+30\ \mathrm{J}$`, String.raw`$-90\ \mathrm{J}$`],
  String.raw`吸热是能量流入，压缩时外界做功同样是流入。$\Delta U=Q-W_{\text{出}}=60-(-30)\ \mathrm{J}$。若气体对外做功超过吸热，才会在吸热同时降温。`
)
vary(
  'P25-2',
  String.raw`一台热机每周从热源吸热 $1000\ \mathrm{J}$，向冷源放热，完成一周后回到原状态。只讨论每周的能量收支。`,
  ['每周向冷源放热', 'J', 400, 900, 10, 700, 600],
  ['热机效率', '%', (q) => (1000 - q) / 10],
  String.raw`放热从 $700\ \mathrm{J}$ 减至 $600\ \mathrm{J}$，热机效率提高多少个百分点？`,
  ['10 个百分点', '约 33 个百分点', '40 个百分点'],
  String.raw`一周内 $\Delta U=0$，净输出功等于吸、放热之差。效率从 $30\%$ 增至 $40\%$，差为 10 个百分点，相对增幅才约为 $33\%$。`
)
vary(
  'P26-1',
  String.raw`氢原子由不同的高能级 $n$ 跃迁到 $n=2$，取 $E_n=-\dfrac{13.6\ \mathrm{eV}}{n^2}$，忽略反冲。`,
  ['初始能级 n', '', 3, 10, 1, 3, 4],
  ['光子能量', 'eV', (n) => 3.4 - 13.6 / n ** 2],
  String.raw`将初始能级从 $n=3$ 改成 $n=4$，终态不变。发射光子的能量与波长如何变化？`,
  ['能量增大，波长缩短', '能量与波长均增大', '能量变小，波长变长'],
  String.raw`光子能量看能级差，由约 $1.89\ \mathrm{eV}$ 增到 $2.55\ \mathrm{eV}$。再用 $\lambda=\dfrac{hc}{E}$ 判断波长。图中仅整数点代表允许的能级。`,
  { discrete: true }
)
vary(
  'P26-2',
  String.raw`金属逸出功为 $2\ \mathrm{eV}$。用不同频率的单色光照射同一金属，只考察光子能量不低于逸出功的范围。`,
  ['入射光子能量', 'eV', 2, 6, 0.05, 3, 4],
  ['遏止电压大小', 'V', (e) => e - 2],
  String.raw`光子能量从 $3\ \mathrm{eV}$ 增至 $4\ \mathrm{eV}$，同时光强减半。遏止电压大小怎样变？`,
  [String.raw`由 $1\ \mathrm{V}$ 增至 $2\ \mathrm{V}$`, String.raw`仍为 $1\ \mathrm{V}$`, String.raw`由 $1\ \mathrm{V}$ 降为 $0.5\ \mathrm{V}$`],
  String.raw`先用光电效应方程减去逸出功，最大初动能由 $1\ \mathrm{eV}$ 变成 $2\ \mathrm{eV}$。光强会影响光电子数，遏止电压由最大初动能决定。`
)
vary(
  'P26-3',
  String.raw`相同电子由静止经不同加速电压后形成电子束，忽略相对论效应。把经 $100\ \mathrm{V}$ 加速后的物质波波长记为 $\lambda_0$。`,
  ['加速电压', 'V', 25, 400, 5, 100, 225],
  ['波长比 λ/λ₀', '', (u) => 10 / Math.sqrt(u)],
  String.raw`加速电压从 $100\ \mathrm{V}$ 增到 $225\ \mathrm{V}$，物质波波长怎样变？`,
  [String.raw`变为 $\dfrac{2\lambda_0}{3}$`, String.raw`变为 $\dfrac{4\lambda_0}{9}$`, String.raw`变为 $\dfrac{3\lambda_0}{2}$`],
  String.raw`动能 $eU$ 与电压成正比，动量与 $\sqrt{U}$ 成正比。动量变为 1.5 倍，由 $\lambda=\dfrac{h}{p}$ 可知波长变为原来的 $\dfrac{2}{3}$。`
)
vary(
  'P27-1',
  String.raw`封闭样品中某放射性核素的半衰期为 $6\ \mathrm{h}$，母核数足够多，无新的同类母核补入。`,
  ['衰变时间', 'h', 0, 30, 0.5, 6, 18],
  ['未衰变母核占比', '%', (t) => 100 * 2 ** (-t / 6)],
  String.raw`$18\ \mathrm{h}$ 后，原有母核中已发生衰变的占多少？`,
  [String.raw`$87.5\%$`, String.raw`$12.5\%$`, String.raw`$75\%$`],
  String.raw`每经过一个半衰期，剩下的那部分再减半。三个半衰期后剩余 $\dfrac{1}{8}$，题目问已衰变的部分，要用 1 去减。`
)
vary(
  'P27-2',
  String.raw`比较几种假想核反应，前后总质子数、中子数分别守恒，质量数总和均为 20。反应前总结合能 $140\ \mathrm{MeV}$，未结合的核子按结合能零计。`,
  ['产物平均每核子结合能', 'MeV', 5, 9, 0.1, 7, 8],
  ['反应释放能量', 'MeV', (e) => 20 * e - 140],
  String.raw`若产物平均每核子结合能为 $8\ \mathrm{MeV}$，这一反应吸能还是放能？`,
  [String.raw`放出 $20\ \mathrm{MeV}$`, String.raw`吸收 $20\ \mathrm{MeV}$`, String.raw`放出 $1\ \mathrm{MeV}$`],
  String.raw`先把每核子对应的量乘回核子总数，得到反应后总结合能 $160\ \mathrm{MeV}$。总结合能增大，静质量之和减小，差额以能量形式释放。`
)

// Applications and multi-stage problems.
vary(
  'P28-1',
  String.raw`一块光伏板有效面积为 $10\ \mathrm{m^2}$，在平均 $800\ \mathrm{W/m^2}$ 的辐照下工作 $5\ \mathrm{h}$，所发电能全部存入往返效率为 $80\%$ 的储能系统。`,
  ['光电转换效率', '%', 10, 30, 0.5, 15, 25],
  ['最终可用电量', 'kW·h', (e) => 0.32 * e],
  String.raw`光电效率提高到 $25\%$ 时，最终能取出多少电能？`,
  [String.raw`$8\ \mathrm{kW}\cdot\mathrm{h}$`, String.raw`$10\ \mathrm{kW}\cdot\mathrm{h}$`, String.raw`$32\ \mathrm{kW}\cdot\mathrm{h}$`],
  String.raw`入射能量为 $0.8\times10\times5=40\ \mathrm{kW}\cdot\mathrm{h}$。先乘光电转换效率再乘储能往返效率，两级效率相乘，不能相加。`
)
vary(
  'P29-1',
  String.raw`光纤折射率约为 1.5，取传播速率 $v=\dfrac{c}{n}$，$c=3\times10^{8}\ \mathrm{m/s}$。发出光脉冲后在同一端接收断点反射的回波，忽略仪器延迟。`,
  ['收到回波的时间', 'μs', 0, 100, 1, 20, 40],
  ['断点到发射端距离', 'km', (t) => t / 10],
  String.raw`收到回波的时间为 $40\ \mu\mathrm{s}$，断点距离是多少？`,
  [String.raw`$4\ \mathrm{km}$`, String.raw`$8\ \mathrm{km}$`, String.raw`$6\ \mathrm{km}$`],
  String.raw`光在介质中每微秒约走 $200\ \mathrm{m}$。$40\ \mu\mathrm{s}$ 走了 $8\ \mathrm{km}$，往返各占一半，得到 $4\ \mathrm{km}$。若收发两端分离就要重新审视路程。`
)
vary(
  'P30-1',
  String.raw`一束不稳定粒子以速率 $v$ 匀速运动，静止系中平均寿命为 $3\ \mu\mathrm{s}$。实验室测量从产生到衰变的平均时间。`,
  ['速率比 v/c', '', 0, 0.96, 0.01, 0.6, 0.8],
  ['实验室平均寿命', 'μs', (u) => 3 / Math.sqrt(1 - u * u)],
  String.raw`粒子速率由 $0.6c$ 增至 $0.8c$，实验室中的平均寿命变为多少？`,
  [String.raw`$5\ \mu\mathrm{s}$`, String.raw`$1.8\ \mu\mathrm{s}$`, String.raw`$3\ \mu\mathrm{s}$`],
  String.raw`产生、衰变在粒子静止系的同一地点，$3\ \mu\mathrm{s}$ 是固有时间。实验室中乘以 $\gamma=\dfrac{1}{\sqrt{1-0.8^2}}=\dfrac{5}{3}$，得到 $5\ \mu\mathrm{s}$。`
)
vary(
  'P31-1',
  String.raw`质量 $1\ \mathrm{kg}$ 的小车以 $8\ \mathrm{m/s}$ 撞上静止小车，两车粘连后一起滑上足够长的光滑斜面。碰撞时忽略外力冲量，$g=10\ \mathrm{m/s^2}$。`,
  ['被撞车质量', 'kg', 1, 5, 0.1, 1, 3],
  ['最大上升高度', 'm', (m) => 3.2 / (1 + m) ** 2],
  String.raw`把被撞车质量由 $1\ \mathrm{kg}$ 增至 $3\ \mathrm{kg}$，最大上升高度变为多少？`,
  [String.raw`$0.20\ \mathrm{m}$`, String.raw`$0.40\ \mathrm{m}$`, String.raw`$0.80\ \mathrm{m}$`],
  String.raw`碰撞时用动量守恒，碰后速度由 $4\ \mathrm{m/s}$ 降至 $2\ \mathrm{m/s}$。上坡时才用机械能守恒，$h=\dfrac{u^2}{2g}$，高度从 $0.80\ \mathrm{m}$ 减到 $0.20\ \mathrm{m}$。`
)
vary(
  'P31-2',
  String.raw`木板在光滑水平面上，物块从左端向右滑上，初速度比板大。滑动时物块加速度为 $-3\ \mathrm{m/s^2}$，板加速度为 $+1\ \mathrm{m/s^2}$，忽略物块大小。`,
  ['初始相对速率', 'm/s', 0, 8, 0.25, 2, 4],
  ['所需最短板长', 'm', (v) => (v * v) / 8],
  String.raw`初始相对速率从 $2\ \mathrm{m/s}$ 增至 $4\ \mathrm{m/s}$，保证物块不掉下的最短板长增加到多少？`,
  [String.raw`$2\ \mathrm{m}$`, String.raw`$1\ \mathrm{m}$`, String.raw`约 $2.67\ \mathrm{m}$`],
  String.raw`相对加速度为 $-4\ \mathrm{m/s^2}$。相对速度降至零用 $1\ \mathrm{s}$，相对速度图下三角形面积为 $2\ \mathrm{m}$。用物块对地位移会把木板的移动也算进去。`
)
vary(
  'P31-3',
  String.raw`小球在光滑竖直圆轨道内侧恰好保持接触到最高点，随后水平飞出。各轨道顶点到下方接收平面的高度差都为 $2\ \mathrm{m}$，前方无阻挡，$g=10\ \mathrm{m/s^2}$。`,
  ['轨道半径', 'm', 0.1, 1.6, 0.025, 0.25, 1],
  ['水平射程', 'm', (r) => Math.sqrt(4 * r)],
  String.raw`轨道半径从 $0.25\ \mathrm{m}$ 增到 $1\ \mathrm{m}$，水平射程怎样变？`,
  [String.raw`由 $1\ \mathrm{m}$ 增至 $2\ \mathrm{m}$`, String.raw`由 $1\ \mathrm{m}$ 增至 $4\ \mathrm{m}$`, String.raw`保持 $1\ \mathrm{m}$`],
  String.raw`临界时最高点支持力为零，$v^2=gR$。平抛落差固定，下落时间不变。合并得 $x=\sqrt{2Rh}$，根号下有半径。`
)
vary(
  'P32-1',
  String.raw`带电粒子垂直左边界射入一条匀强磁场带，速度方向垂直磁场，轨道半径为 $10\ \mathrm{cm}$。两边界平行，磁场带宽度小于半径。`,
  ['磁场带宽度', 'cm', 1, 9.8, 0.1, 5, 8],
  ['出射偏转角', '°', (d) => (Math.asin(d / 10) * 180) / Math.PI],
  String.raw`宽度增至 $8\ \mathrm{cm}$，穿出右边界时，沿初速度方向的速度分量是原速率的多少？`,
  ['0.6 倍', '0.8 倍', '1 倍'],
  String.raw`画半径构成直角三角形。$\dfrac{d}{r}=\sin\theta=0.8$，偏转角约 $53^\circ$，原方向分量是 $v\cos\theta=0.6v$。磁场不改变速率，却改变分量。`
)
vary(
  'P32-2',
  String.raw`光滑长导轨上两根导体棒质量均为 $1\ \mathrm{kg}$，形成闭合回路。前棒较快，两棒同向运动，轨道处在均匀的垂直磁场中。忽略自感及其他损耗。`,
  ['两棒初始速率差', 'm/s', 0, 8, 0.2, 2, 6],
  ['最终总焦耳热', 'J', (d) => (d * d) / 4],
  String.raw`初始速率差从 $2\ \mathrm{m/s}$ 提高到 $6\ \mathrm{m/s}$，过程总生热量变为多少？`,
  [String.raw`$9\ \mathrm{J}$`, String.raw`$3\ \mathrm{J}$`, String.raw`$18\ \mathrm{J}$`],
  String.raw`两棒安培力等大反向，最终同速为初速度的平均值。用初动能减去两棒共同运动的动能，得 $Q=\dfrac{m(v_1-v_2)^2}{4}$。`
)
vary(
  'P33-1',
  String.raw`研究平抛时保持水平初速度 $5\ \mathrm{m/s}$，取 $g=10\ \mathrm{m/s^2}$。实验把水平位移的平方作纵轴，竖直下落高度作横轴。`,
  ['竖直落差', 'm', 0, 4, 0.05, 0.8, 2],
  ['水平位移平方', 'm²', (h) => 5 * h],
  '把图像改为落差作纵轴，水平位移的平方作横轴，斜率是多少？',
  [String.raw`$0.2\ \mathrm{m^{-1}}$`, String.raw`$5\ \mathrm{m}$`, String.raw`$2.5\ \mathrm{m}$`],
  String.raw`消去时间得 $x^2=\dfrac{2v_0^2}{g}h$，原斜率是 $5\ \mathrm{m}$。交换坐标后理想直线斜率取倒数，写成 $h=0.2x^2$ 时还要核对单位。`
)
vary(
  'P33-2',
  String.raw`电动势 $4\ \mathrm{V}$ 的电源与保护电阻、电流表、可变电阻 $R$ 串联。保护电阻与电流表内阻之和 $2\ \Omega$，测得 $\dfrac{1}{I}$ 对 $R$ 的纵截距为 $0.75\ \mathrm{A^{-1}}$。`,
  ['可变电阻 R', 'Ω', 0, 12, 0.5, 4, 0],
  ['电流倒数', 'A⁻¹', (r) => (r + 3) / 4],
  String.raw`把直线外推到 $R=0$ 后，得到的电源内阻是多少？`,
  [String.raw`$1\ \Omega$`, String.raw`$3\ \Omega$`, String.raw`$0.75\ \Omega$`],
  String.raw`由 $\dfrac{1}{I}=\dfrac{R+2+r}{4}$，纵截距乘电动势为 $3\ \Omega$。先得到所有固定电阻之和，再扣除已知的 $2\ \Omega$，才是内阻。`
)
