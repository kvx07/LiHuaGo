'use strict'
;
// comparison-art.js
'use strict'
// 题图、条件、模型、推导分别按需绘制。答前的文档中不预埋解答层。
const comparisonArt = Object.create(null)
const comparisonPlates = Object.create(null)
const studyViews = ['题设', '条件', '模型', '推导']
// 双答后再追问两图中的条件差异，完整辨析留给推导层。
const pairModelPrompts = {
  'P01-1': '把哑铃每一段的位移箭头首尾相接，再看汽车里程表的读数。返程能抵消去程吗？两种记录为什么不同？',
  'P01-2': '在两张图上各画一个斜率三角形。哪张图的斜率直接给出速度，哪张图还要用到相邻两棵树的间距？',
  'P02-1': '给梯形和三角形都标上面积单位。为什么列车题要由边长求面积，感应门题却要由面积反求高度？',
  'P02-2': '在两张速度图上都标出观察终点和停车时刻。两者谁在前，会怎样改变要算的面积？',
  'P02-3': '把两块石头合看时，重力和质量按什么比例变化？原子团上抛到顶点时，速度为零是否意味着重力也消失了？',
  'P03-1': '若把相互作用的两个物体合看成一个整体，哪一对力会变成内力？分别隔离时还能把它们相消吗？',
  'P03-2': '同样静止在粗糙表面上，假设撤掉下方接触面的摩擦，钢管和砚台各自还满足水平平衡吗？',
  'P03-3':
    '一边求单股绳的拉力，另一边求支座的总作用力。分别沿水平和竖直方向列式，哪道题要分解力，哪道题要合成力？',
  'P04-1': '只看推力或只看速度，能判断加速度吗？分别圈出两图中必须计入合力的箭头。',
  'P04-2':
    '把前后两个时刻的速度箭头移到同一起点，从前一支的末端指向后一支的末端。两题的速度变化量各朝哪边？怎样比较支持力和重力？',
  'P04-3': '沿带面各取一条坐标轴。传送带做匀速运动时，重力在这条轴上的投影怎样影响摩擦力？',
  'P04-4': '滑块与板没有相对滑动，是否足以确定摩擦力？各画一次滑块的受力图，指出哪一题还要检查摩擦上限。',
  'P05-1':
    '给桥架和小车的位移标明参考系，再给两颗行星的速度标明参考系。为什么一题要相加，另一题要相减？调换相减顺序会怎样？',
  'P05-2':
    '在两次水平抛出的记录旁标出落差、时间和水平距离。哪一题能直接用水平距离之比求初速度之比？另一题还缺什么？',
  'P05-3':
    '暂时遮住水平速度，只比较每题中两个物体的竖直初速度和下落高度。怎样由飞行时间和射程比较两粒谷物在最高点的速率？',
  'P06-1':
    '齿轮的节圆切点与手绢上的两点，各自受什么约束？先找出相同的量，再把线速度、角速度和向心加速度都用半径联系起来。',
  'P06-2':
    '两题都令支持力为零，为什么这个临界速度在一题是上限，在另一题却是下限？沿半径标出接触面能推的方向。',
  'P07-1':
    '保持圆轨道半径和月面位置各自不变，把探测器和钩码的质量都加倍。轨道周期与秤的示数各怎样变？哪个质量能约去？',
  'P07-2':
    '在同一点比较点火前后的速度，与比较两颗圆轨道卫星的速率有何不同？点火后瞬间，还能沿用原来的圆轨道速率公式吗？',
  'P08-1':
    '在功率公式里，哪一题的功率不变，哪一题的拉力不变？随着速率增大，马车的合力和起重机的输出功率各怎样变？',
  'P08-2': '分别写出初态和末态的动能、重力势能。座位推力做的功和克服摩擦力做的功，各能用哪两项能量的差表示？',
  'P08-3':
    '对照球和碎片的受力图。回到原高度时，哪些力做的功一定为零？比较三块碎片的落地速率时，为什么可以约去质量？',
  'P08-4': '画两条接触面上相对滑动的轨迹。若把下滑方向记为负，计算总生热时能直接把带正负号的位移相加吗？',
  'P09-1':
    '分别圈出验电器和每次彼此接触的两个金属球。电子在哪里可以重新分布？乙球第二次接触前，该用哪一次的电荷量？',
  'P09-2':
    '两题的电场力都随条件改变。求油滴加速度时还要计入哪个力？求小球所受合电场力时，为什么要核对两力的夹角？',
  'P09-3': '试探电荷的电荷量趋近于零时，怎样从图上读场强？若等势线间的电势差不同，还能只比较线距吗？',
  'P10-1':
    '如果电场力在一段路上做了正功，能否断定全程做正功？写出两题起点和终点的电势，再检查电荷的正负号用在了哪一步。',
  'P10-2': '分别圈出电源仍在维持的量和断电后不再与外界交换的量。并联后，哪两个极板要合在一起记电荷？',
  'P10-3':
    '两个场区都加长了。哪一题增大了沿电场方向的距离？哪一题延长了横穿电场的时间？这两种改变各影响哪个运动分量？',
  'P11-1':
    '用垂直于电流的平面切开导体，在两图中涂出通流截面。圆柱直径和薄膜厚度各加倍，截面积会按同一比例变化吗？',
  'P11-2': '先给两只表头都标出满偏时的电流和电压。要扩大量程，附加电阻应承担剩余的电压还是剩余的电流？',
  'P11-3': '沿电压表两根引线找出它跨接的元件，再从电流表往后找分支。两种接法各把哪个额外的量计入了读数？',
  'P12-1': '把电池容量乘以电压，再把电动机的输入功率分成发热功率和机械输出功率。哪一题要把能量换成工作时间？',
  'P12-2': '从开路到带载，电动势是否跟着端电压变？若再串入一组相同电池，等效电源的哪两个参数都要重写？',
  'P12-3':
    '把电表漏测的量写在对应的坐标轴旁。在哪个截距处修正量恰好为零？由两张图的截距相除得到的电阻还包括谁？',
  'P13-1': '顺着整个闭合环看一周。平移和转动时，磁场强弱、环的实际面积、垂直磁场的投影面积分别变了吗？',
  'P13-2': '由波长求频率之比和由能级差求光子频率，各要用哪个常量？哪一个常量在作比时会消去？',
  'P14-1':
    '先框出每道题研究的时间段。物体速度不变时，单个力的冲量一定为零吗？短时撞击又能由动量变化求出什么？',
  'P14-2':
    '两种弹性正碰都满足哪些守恒关系？先保留两球的质量写出碰后速度，再令两球等质量，能回到甲题的结果吗？',
  'P14-3':
    '先判断分离前的总动量是否为零。哪次可以直接画出两支等大反向的动量？另一次怎样由总动量求重舱的动量？',
  'P15-1': '分别把平衡位置和端点标在振动路径上。速率为零与回复力为零，发生在同一位置吗？',
  'P15-2':
    '给每次测得的线长都加上同一个球半径。单次算出的重力加速度怎样变？在线长对周期平方的图上，斜率和截距又怎样变？',
  'P16-1': '把横波向右平移一小段，手指仍按在 P 点。现在读的是哪一侧传来的位移？这与沿振动图向右读有何区别？',
  'P16-2':
    '在不到一个周期的时间内，沿各自的传播方向追踪同一个波峰。两幅后图看起来都向右错开了 λ/4，实际传播的距离为什么不同？',
  'P16-3': '两列波在接收处反相就能完全消声吗？把两幅图的振幅也写出来，说明合振动还取决于什么。',
  'P17-1':
    '在每个界面处作法线。平行界面使树脂内哪两个角相等？从液体射向空气时，折射角达到直角所需的入射角由什么决定？',
  'P17-2':
    '在屏上标记相邻亮纹的中心。缝距减半时，两个标记之间的距离怎样变？只转动分束前的偏振片，条纹的间距和亮度又怎样变？',
  'P18-1': '把弯导线分成平行和垂直磁场的两段。若也画出安培力随电流变化的图线，哪一段的长度会出现在斜率里？',
  'P18-2': '保持速度和磁场不变，只换电荷的正负。磁场力的方向、轨迹的弯向和速率，哪些会随之改变？',
  'P18-3': '先写出半径与动量的关系。同速入场与同压加速时，增大质量会不会同时改变入射速率？',
  'P19-1': '用阴影圈出每匝线圈真正被磁场穿过的面积。哪一题改变磁场，哪一题改变面积？匝数在哪一步计入？',
  'P19-2': '两根棒都切割磁感线。电荷分开后，在哪一幅图里能沿外电路绕回出发点？这对持续电流意味着什么？',
  'P19-3':
    '在断开开关与闭合开关的瞬间，分别找出电流正在改变的线圈和产生感应电动势的线圈。它们是同一个吗？电流稳定后呢？',
  'P20-1':
    '读频率应量相邻哪两个峰之间的时间？算一个周期内电阻的平均发热功率时，为什么不能让电压的正负半周相互抵消？',
  'P20-2': '在变压器两侧和输电线上分别标出电流。传输功率相同，线路发热功率也一定相同吗？写出各自的关系式。',
  'P21-1':
    '把刚开始放电到电流首次最大的时间标在周期上。只改变电容后，这段时间占整周期的比例和实际时长各怎样变？',
  'P21-2':
    '分别画出电磁波在一个周期内走过的路程和测距光往返的路程。哪一步要用玻璃中的实际光速，哪一步要用仪器采用的光速？',
  'P22-1': '若传感器的零点整体上移，两次读数的差会变吗？单次读数换算时要补上哪一步处理？',
  'P22-2': '在两个分压电路上圈出输出端。若把输出改接到串联的另一只电阻上，示数的变化趋势会怎样？',
  'P23-1': '分布图能否追踪某一个分子？势能图若换一个零点，势能的正负和最低点对应的间距各会怎样变化？',
  'P23-2':
    '把油膜厚度写成体积除以面积。把溶液当纯油酸与油膜尚在扩展时就描边，分别使分子或分母怎样变？两次误差为何同向？',
  'P24-1': '分别比较初末两态的压强与体积的乘积。若只知道气体被压缩，能据此判断分子平均动能一定增大吗？',
  'P24-2': '标出两幅图里活塞不能再移动的时间段。何时才可以固定体积列式？这段变化要从哪个状态开始算？',
  'P24-3': '沿分界线把水面想象成两半，再把肥皂膜的前后表面分开。两组力各作用在谁身上，哪一组可以相加？',
  'P25-1':
    '以气体为研究对象，标出热量和功的正方向。绝热与理想气体始末温度相同，分别使热力学第一定律中的哪一项为零？',
  'P25-2':
    '在压强与体积图上沿循环绕一圈，再单独沿定容段走一遍。循环净功为什么要看围成的面积？定容段的横向跨度又是多少？',
  'P26-1':
    '把激发所需的能量标在能级图上。如果入射能量略多，光子被完整吸收与电子碰撞后离开，哪种过程允许入射粒子带走余量？',
  'P26-2': '把两次实验叠在同一条能量轴上。更换金属是移动哪条门槛，更换光源又是移动哪条线？怎样读出两者的差？',
  'P26-3':
    '在动能和波长之间补上动量。加速电压从 100 V 增至 10 kV 时，动量也增至原来的 100 倍吗？怎样据此比较波长？',
  'P27-1':
    '大量母核经过一个半衰期后约剩一半。若只观察其中一个母核，“一半”表示它剩下的质量，还是它尚未衰变的概率？',
  'P27-2': '核反应中质量数的总和不变，为什么仍可能释放能量？把核子计数和以千克计量的质量分别列一栏。',
  'P28-1':
    '分别给风机和充电装置标出能量传递的方向。由输出功率反推输入功率与由输出电能求平均功率，分母各应填什么？',
  'P29-1': '把两幅图中贴着界面的极限光线都标出来。若把其中一条光路倒过来看，两道题的折射关系能否互相验证？',
  'P30-1': '先标出粒子产生与衰变在谁看来发生于同一地点。再换到地面看飞船发出的光，哪些测量结果与参考系有关？',
  'P31-1':
    '把碰撞前、碰撞瞬间和碰撞后分开。两题在碰撞中都能用动量守恒，哪一题还能用动能守恒？这怎样影响随后能到达的位置？',
  'P31-2':
    '在速度与时间图上，分别涂出甲题中木块对地的位移和乙题中滑块相对木板的位移。两块面积的下边界相同吗？各累计到哪一刻？',
  'P31-3': '从断绳处各画一段切线。决定飞行时间的高度应从圆心还是从断点量起？半径在两题的计算中各起什么作用？',
  'P32-1': '一个问题固定轨道半径，另一个给出轨道弦长。分别还需要速度关系还是圆心角，才能把图上的长度用起来？',
  'P32-2': '给两条运动边界规定同一个正方向。若整体再加上相同的平移速度，回路面积的变化率和感应电动势会变吗？',
  'P33-1': '把两个纵坐标都写成横坐标的一次函数。哪条图线越陡，合力反而越小？用斜率的单位再核对一次。',
  'P33-2': '把电流的倒数写成电阻箱阻值的一次函数。固定串联电阻会影响斜率还是截距？哪道题能单独求出电源内阻？',
  'C01-1': '发亮的光路和加热后收集到的产物各能说明什么？若要证明生成了新物质，还得与哪份样品作对照？',
  'C01-2':
    '两道题都有难溶的碳酸盐。比较乙酸和稀硝酸，为什么不能把它们一律写成氢离子？再看固体，哪些化学式也必须保留？',
  'C01-3':
    '把两个候选反应拆成得、失电子两步。电子数配平后，还要比较哪两种物质的氧化性，才能判断反应能否按所写方向进行？',
  'C01-4':
    '在两道题中分别标出硫从二氧化硫变到产物时的价态。从硫转移的电子数，怎样反推甲题中所需的一氧化碳的量？',
  'C02-1': '向两种盐溶液中加入同一种试剂，试剂会先把哪种离子变成另一种？直接加热两份固体时还有这一步吗？',
  'C02-2': '两幅图中次氯酸根分别从哪里获得质子？追踪氯的化合价，能否把形成次氯酸的过程判成氧化还原反应？',
  'C02-3': '把样品先换算成最简式单元或分子的物质的量。要继续数氮原子或质子，每份各乘什么系数？系数来自哪里？',
  'C02-4':
    '用等量的第二种气体替换一部分第一种气体。哪一组的氧原子总数不受影响？从两种分子的组成怎样看出这一点？',
  'C02-5':
    '写出溶质的物质的量、溶液体积和浓度的关系。选容量瓶时已知哪两项？瓶内残留蒸馏水，会改变定容后的哪一项吗？',
  'C03-1':
    '在两组检验中，试剂能接触到哪些游离的离子？样品中原有的溴离子和配离子内部的铁，会怎样影响现象的判断？',
  'C03-2':
    '把组成、金属特性、硬度和熔点分开看。判定一种材料属于合金要用到哪两项？由硬度能推出哪条熔点信息吗？',
  'C04-1':
    '把核内变化和核外变化分开。若只改变中子数，哪一个上标会变？若只增加电子，又该改化学符号的哪个位置？',
  'C04-2': '先核对占据的电子层，再比较核电荷。由碳到氧和由钠离子到铝离子，电子数与核电荷数各怎样变化？',
  'C04-3': '选定一条横穿晶体的截面。带电粒子在原位振动和跨位置定向迁移，哪一种能使电荷持续通过截面？',
  'C05-1': '加热后恢复原色与检测到锰的低价产物，分别为褪色提供了什么证据？仅凭颜色变浅，能区分这两种情形吗？',
  'C05-2': '把气体刚产生与接触空气之后分开看。排尽装置中的氧气，哪条通向红棕色产物的路径会受影响？',
  'C05-3':
    '氨气把空气从试管口排出时，哪种气体向上移动？选择干燥剂时，除了看它能否吸水，还要检查它会不会与什么物质反应？',
  'C05-4':
    '在两张局部网络图中，从一个硅原子沿键走一步。相邻原子相同吗？为什么纤芯的组成不能只数一个硅周围的氧？',
  'C06-1':
    '把吸收能量记为正。用微粒相对能量求反应前后的差，与用断键和成键的能量求净变化，两道题分别该用谁减谁？',
  'C06-2':
    '先圈出放电时价态升高的元素，再沿导线标出电子移动方向。若把视线移到电解质内部，传递电荷的粒子还是电子吗？',
  'C06-3':
    '在每题中，把两项速率都换成同一种物质的变化速率。数值相等以后，还要核对反应的哪些方向才能判断平衡？',
  'C07-1': '裂解产物的分子式怎样由碳、氢原子守恒得到？再看丙烷脱氢前后，哪一处键的变化使产物可以直接加聚？',
  'C07-2':
    '在酯基的单键氧旁找出来自醇的基团，再沿导管追踪混合蒸气。若接收液迅速吸收了部分蒸气，管口浸入液面会有什么风险？',
  'C07-3':
    '把油脂与蚕丝当作两种待检材料。碱液使油污分解时，还可能作用于织物中的哪种结构？这怎样限制去渍条件？',
  'C08-1':
    '如果除杂时提前过滤，滤液中还会留下哪两种待除离子？处理只有泥沙的粗盐时，目标物在过滤后又留在哪里？',
  'C08-2':
    '在每个百分数下面写上它的计算基数。原料与残渣的含量为什么要先换成质量，而连续两段的保留率却可以相乘？',
  'C08-3':
    '同一种防腐剂能否用于另一类食品，要查哪些限制？吸水很强的物质能否装进食品包装，还要考虑它吸水后会生成什么？',
  'C09-1': '在两张能量图上用指尖标出减法的起点和终点。求反应焓与某一步的正向活化能，分别需要哪两个能级？',
  'C09-2':
    '比较两条燃料利用路径时，哪些物质和物态必须一致？拼接方程式时，反向、倍乘和按每摩尔折算怎样作用于焓变？',
  'C09-3': '画出从热源到温度计的热量流向。一幅图漏记了什么，另一幅图多记了什么？两种偏差能否用同一办法修正？',
  'C10-1':
    '把两组实验都改写成一次只变一个条件的比较。浓度减半能否直接写成速率减半？比较投铁量时为什么还要核对酸度？',
  'C10-2':
    '摩尔分数相等时，哪两种物质的量也相等？把两题的反应进度各记作 x，氢气和丙烷的消耗量就都等于 x 吗？',
  'C10-3': '总压都升高了。逐项写出反应气体的分压，压缩和定容加氩时，哪些因子真正进入了反应商？',
  'C10-4': '先给两条方程式的吸热方向画箭头。若只知道升温后反应更快，能说明氨的平衡量或气体颜色怎样变吗？',
  'C11-1':
    '为乙酸电离和二元酸的第一步电离分别列式。加水与加盐酸会怎样改变式中的浓度比？同温下各自的电离常数会变化吗？',
  'C11-2': '在两份溶液中各画出质子转移的方向。水分别充当质子的接受者还是给出者？余下的微粒怎样影响酸碱性？',
  'C11-3':
    '列磷元素的物料守恒时，每种微粒的系数由什么决定？再看吸收氯气后的电荷守恒，水电离出的离子能否省去？',
  'C11-4':
    '半滴定点要严格比较两种离子的浓度，为什么还得保留氢离子与氢氧根离子？另一题用物质的量分数相除时，什么量被约去了？',
  'C11-5':
    '把恰好开始沉淀的条件写成等式。再把除铁要求和铜开始沉淀的条件标在同一条数轴上，两个边界各能否取等号？',
  'C12-1':
    '锰和银的化合价各怎样变？电子得失由此可以确定，判断银电极的总质量如何变化时，还要追踪哪一种离子的去向？',
  'C12-2':
    '分别标出两套装置充电时电子的起点和终点。乙题的两室中，一处发生氧化，另一处发生还原，亚铁离子浓度就一定反向变化吗？',
  'C12-3': '先分配电量，再把电量换算成产物。若直接把电流效率之比当成产物的物质的量之比，会漏掉哪个系数？',
  'C12-4': '把钢材分别与锌和铜配成一对。沿导体画出电子流向，钢材在两次连接中各是电子的提供者还是接受者？',
  'C13-1':
    '先在轨道格中填好基态铁原子的价电子。形成二价铁离子时，最先移走的是哪个能层的电子？能直接按排布式的书写顺序删去吗？',
  'C13-2':
    '为两组原子各圈出最先移走的电子。若电子所在的亚层已经改变，只按核电荷数递增来预测第一电离能可靠吗？',
  'C14-1': '把孤电子对暂时遮住，再只看原子的位置。两种分子的构型可以相同，为什么电子域的空间排布却不同？',
  'C14-2':
    '在连接氨基的碳旁，两条支路的第一个原子都是碳，为什么还要往下比较？乙题的饱和碳连着至少两个氢，还需要继续比吗？',
  'C14-3':
    '让相邻分子分开，先标出需要克服的分子间作用。氢键和色散力各在哪组比较中起关键作用？要断开分子内的键吗？',
  'C15-1':
    '在金刚石中找一找，哪些电子能自由移动？在石墨中找一找，哪些片层能相对滑动？为什么解释这两种性质需要考察不同的结构？',
  'C15-2': '在一个顶点和一个面内位点外补画相邻晶胞。若球心沿面移动但始终不碰棱，每个晶胞分得的份额会变吗？',
  'C15-3':
    '甲题把所含粒子的摩尔质量换算成一个立方晶胞的质量，要除以什么？乙题求另一种柱形晶胞的体积，菱形底面的高该怎样取？',
  'C15-4': '分别沿三个互相垂直的方向投影。哪一题有一个分量为零？为什么不能直接量投影图上两点之间的距离？',
  'C15-5':
    '标出铂配合物中每个配体实际提供的配位原子，再写出铁配离子中每个配体的电荷。配位数和中心离子的氧化数各由哪组数据决定？',
  'C16-1':
    '从燃烧产物得到碳氢原子数的最简比后，确定分子式还缺什么？即使分子式相同，环氧丙烷与丙酮的原子连接方式也相同吗？',
  'C16-2':
    '同样是读谱，哪题要看指定峰的横坐标，哪题要比较各组峰的积分面积？如果只挑最高的峰，会丢掉什么信息？',
  'C16-3': '把目标物一路追到接收容器。过滤时由什么决定它能否穿过滤纸，分液时又由什么决定应从哪个口收集？',
  'C17-1':
    '在两幅结构中都选一条不重复经过同一碳的最长路径。为什么主链可以拐弯？怎样用主链与支链的碳数核对名称？',
  'C17-2': '在双键右端的碳上交换上下两个基团。哪幅图换完与原来完全相同？这一步为什么要放在判断顺反之前？',
  'C17-3': '假如溴只是从水层转到有机层，原子间的连接会变化吗？再看另一幅图，取代发生后两个溴原子各去了哪里？',
  'C18-1':
    '在卤素原来连接的碳上做记号，追踪它和相邻碳之间的键。哪一题是原位换基团，哪一题还要动到邻碳上的氢？',
  'C18-2': '从羟基的氧向苯环走，数一数中间隔了几个碳。这个差别怎样影响显色反应和氧化时能脱去的氢？',
  'C18-3':
    '一幅图可直接圈出醛基，另一幅却画成环。银镜反应不断消耗含醛基的分子时，溶液中的环链平衡会怎样响应？',
  'C18-4': '在两个开环产物上分别圈出新生羟基所连的碳。哪些羟基还需另计一份碱？为什么不能只数原料里的酯基？',
  'C18-5':
    '把两条路线中的起始物、中间体和产物对齐。哪个基团中途消失又在末尾恢复？这段临时变化保护了哪个反应部位？',
  'C19-1':
    '水解淀粉时若仍能检出麦芽糖，能说淀粉已完全水解成单糖吗？再看两种二糖，比较单糖总量与只比较葡萄糖的量，结论相同吗？',
  'C19-2':
    '从一个开链二肽的两个端基出发，每接入一个新残基会多出几个肽键？把胰岛素的两条主链分开计数，为什么要分别扣掉一个？',
  'C19-3':
    '由核糖到能连成 RNA 的单元，还要补上哪两部分？反过来鉴别核酸时，戊糖的 2′ 位和碱基分别提供了什么证据？',
  'C20-1':
    '找出链节两端伸出括号的键。还原为烯烃单体时，双键应落在哪两个碳之间？氯原子和苯环的连接位置需要改变吗？',
  'C20-2': '一边把单体连成链，另一边把长链拆回小分子。每形成或断开一个酯键，怎样用两端的原子核对得失？',
  'C21-1':
    '由硫酸钡的质量反推样品中水合盐的量，靠哪种元素守恒？由失重百分数反推结晶水数目时，应以哪个状态的质量为分母？',
  'C22-1': '燃烧后气体的质量为何能超过原来碳的质量？若窑炉还分解碳酸盐，只用燃料的含碳量会漏掉哪一路？',
  'C23-1': '两种盐给出接近的读数，一份菜样又可能有多个铁来源。要把两种可能区分开，各应增加什么检验或对照？',
  'C24-1':
    '分别求出每份化学式中铁或碲的化合价总和，再除以相应原子数。为什么化合物改变了，元素未必被氧化？负价还能继续升高吗？',
  'C24-2':
    '判断沉铁是否达标，应检查沉淀还是上清液？若目标换成保留在滤纸上的晶体，水的温度和用量又怎样影响洗涤损失？',
  'C24-3': '一杯要暂缓目标盐析出，另一杯却要促使晶体生长。现有固体的身份和溶液的饱和程度怎样决定下一步操作？',
  'C25-1':
    '洗气时若另外生成了二氧化碳，能否用出口总量反推原量？由氧化铜的质量反推硫化氢的量时，又要确认哪两步转化是定量的？',
  'C25-2':
    '假设滴定管读出的用量都增加。直接滴定与测剩余量时，待测物的估计值会同向变化吗？画出中间试剂的用量关系。',
  'C25-3': '显色或褪色能否唯一指认某种物质？先找出反应中谁得电子，再检查题目指定的物质能否提供这些电子。',
  'C26-1':
    '把两种晶体的电荷总和分别写成零。部分占位改变的是每份化学式中的平均数，异价替换又需要哪些空位来补偿？',
  'C26-2':
    '反应开始后同一时刻测得的转化率，为什么不能代替平衡转化率？只换催化剂与恒温压缩，分别改变了哪些决定平衡组成的条件？',
}
function studyPlate(name, note, body, stage, h = 174) {
  const detail = stage === 0 ? name : name + (/[。！？]$/.test(name) ? '' : '。') + note
  const art = fieldSvg(detail, body, h, 360, '#f6faf5').replace(
    '<svg ',
    '<svg data-study-view="' + stage + '" '
  )
  return '<div class="island-fig">' + art + '</div>'
}
function studyScene(name, given, model, proof, draw, h) {
  return { notes: [name, given, model, proof], draw, h }
}
function compareScenes(id, neutral, question, left, right) {
  if (!comparisons[id] || comparisonArt[id] || !question || !left || !right)
    throw Error('请核对对读题图 ' + id)
  const sides = [left, right]
  comparisonPlates[id] = { neutral, question, sides }
  comparisonArt[id] = (i, stage = 0) => {
    const { notes, draw, h } = sides[i]
    return studyPlate(notes[0], notes[stage], draw(stage), stage, h)
  }
}
function pairedFigure(pair, i, stage = 0) {
  if (i === 2) return ''
  return figureFrame(
    comparisonArt[pair.id](i, stage),
    '放大并标注' + ['甲', '乙'][i] + '题' + studyViews[stage] + '图'
  )
}
// 图解按钮只替换图与读图提示，不重绘题目、作答框、计时或随机选项。
function studySteps(stage, open, description, action = 'studyLayer') {
  const steps = studyViews
    .slice(0, open ? 4 : 2)
    .map((word, k) => btn(word, action + ':' + k, '', k === stage ? 'aria-current="step"' : ''))
    .join('')
  return `<div class="study-steps" role="group" aria-label="${esc(description)}">${steps}</div>`
}
function studyNavigator(stage, open, description, art, note) {
  return `${studySteps(stage, open, description)}<div class="study-current" aria-live="polite" aria-atomic="true">${art}<p class="study-reading">${esc(note)}</p></div>`
}
function pairLayers(pair, i, stage = 0, open = false) {
  const note = comparisonPlates[pair.id].sides[i].notes[stage]
  return studyNavigator(stage, open, ['甲', '乙'][i] + '题图解', pairedFigure(pair, i, stage), note)
}
// 保留当前的键盘焦点，以及晶胞图中仍然存在的位点筛选。
function carrySites(from, to) {
  const sites = from.querySelectorAll('.site-tools')
  to.querySelectorAll('.site-tools').forEach((tools, i) => {
    const choice = sites[i]?.querySelector('[aria-pressed="true"]')?.dataset.act
    if (!choice || choice === 'sites:all') return
    const button = Array.from(tools.children).find((b) => b.dataset.act === choice)
    if (button) highlightSites(choice.slice(6), button)
  })
}
function studySwitch(root, next) {
  const copy = document.createElement('template')
  copy.innerHTML = next
  const before = root.querySelector('.study-steps'),
    after = copy.content.querySelector('.study-steps')
  const prior = root.querySelector('.study-current, .compare-plates')
  const current = copy.content.querySelector('.study-current, .compare-plates')
  keepStudyMeasures(current)
  carrySites(prior, current)
  prior.replaceWith(current)
  if (before.children.length !== after.children.length) before.replaceWith(after)
  else {
    before.querySelector('[aria-current]')?.removeAttribute('aria-current')
    const selected = after.querySelector('[aria-current]')
    const index = Array.prototype.indexOf.call(after.children, selected)
    before.children[index].setAttribute('aria-current', 'step')
  }
}
function pairStudyOpen(id) {
  const rec = db.pairs[id]
  return !!rec && rec.answers[0] !== -1 && rec.answers[1] !== -1
}
function pairReading(id, stage) {
  if (stage < 2) return comparisonPlates[id].question
  return stage === 2 ? pairModelPrompts[id] : comparisons[id].rule
}
// 对照和四问连看都先给本层的阅读目标。窄屏读完整组图之前就能看到追问。
function studyLens(kind, label, reading) {
  return (
    '<p class="study-lens ' +
    kind +
    '" aria-live="polite" aria-atomic="true"><b>' +
    esc(label) +
    '</b><span>' +
    esc(reading) +
    '</span></p>'
  )
}
function pairSwitch(id, stage) {
  const pair = comparisons[id],
    open = pairStudyOpen(id)
  const nodes = document.querySelectorAll('.pair-side .study-plate')
  if (
    route !== 'pairs' ||
    !pair ||
    nodes.length !== 2 ||
    nodes[0].dataset.duet !== id ||
    !Number.isInteger(stage) ||
    stage < 0 ||
    stage > (open ? 3 : 1)
  )
    return false
  const heading = document.querySelector('.pair-heading p')
  const reading = pairReading(id, stage)
  if (heading.textContent !== reading) {
    heading.textContent = reading
    keepStudyMeasures(heading)
  }
  for (const node of nodes) studySwitch(node, pairLayers(pair, +node.dataset.side, stage, open))
  return true
}
handlers.studyLayer = (raw, el) => {
  const stage = Number(raw)
  if (!Number.isInteger(stage) || stage < 0 || stage > 3 || el.getAttribute('aria-current') === 'step') return
  const root = el.closest('.study-plate')
  if (!root) return
  if (root.dataset.side !== undefined) {
    if (!root.closest('.pair-side') || !pairSwitch(root.dataset.duet, stage)) return
  } else {
    if (!liveCase || !root.closest('.case-reference')) return
    const { file, r } = liveCase
    if (root.dataset.part !== file.tasks[r.pos].key || (stage > 1 && !caseStudyOpen(r))) return
    rememberCaseView(r, stage)
    const html = caseLayers(file, r, stage)
    for (const node of document.querySelectorAll(
      '#caseRef .study-plate, #modal[open] .case-peek-ref .study-plate'
    )) {
      if (node.dataset.part === root.dataset.part) studySwitch(node, html)
    }
  }
  root.querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
// 图元共用原设色。物体用定格像素，刻度、矢量与轨迹始终按连续坐标作图。
const duetInk = (() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    sea,
    brick,
    rust,
    sun,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    arrow,
    dim,
    grid,
    curve,
    xy,
    pixels,
    tile,
    panel,
    shelf,
  } = islandInk
  const { cloud, fir } = inkMachines
  // 亮边、暗面和投影分开，让密集的原子阵列仍可区分球心。每种材质只编码一次。
  const palette = new Map()
  function bead(x, y, radius = 8, color = 'clay') {
    if (!palette.has(color))
      palette.set(
        color,
        tile(
          -6,
          -6,
          [
            '....0000....',
            '..00444300..',
            '.0455443320.',
            '.0454433320.',
            '044443333220',
            '044433332210',
            '033333322210',
            '033332222110',
            '.0222221110.',
            '.0222111110.',
            '..00111100..',
            '....0000....',
          ],
          pal(color)
        )
      )
    return g(x, y, palette.get(color), 0, radius / 6)
  }
  const mark = (x, y, R = 13, c = rust) =>
    o(x, y, R, 'none', c, 2.1) + rep(4, (i) => g(x, y, l(R + 1, 0, R + 5, 0, c, 1.6), 90 * i))
  const span = (x, u, y, text, c = edge, dy = 18) =>
    dim(x, y, u, y, c, 4) + (text ? label((x + u) / 2, y + dy, text, c, 14) : '')
  const rise = (x, y, v, text, c = edge, dx = 10) =>
    dim(x, y, x, v, c, 4) +
    (text ? label(x + dx, (y + v) / 2 + 5, text, c, 14, dx > 0 ? 'start' : 'end') : '')
  const end = (x, y, text, c = teal, k = 15) => label(x, y, text, c, k, 'end')
  const start = (x, y, text, c = teal, k = 15) => label(x, y, text, c, k, 'start')
  const ray = (x, y, u, v, c = teal) => arrow(x, y, u, v, c, 2.5, 8.5)
  const rayAt = (x, y, z, a, c = teal) => ray(x, y, ...xy(x, y, z, a), c)
  const ringAt = (x, y, R, c = teal) => o(x, y, R, 'none', c, 1.9)
  const point = (x, y, c = teal, z = 4) => o(x, y, z, c, white, 1.25)
  const cross = (x, y, w = 6, c = brick) =>
    p(`M${x - w} ${y - w}l${w * 2} ${w * 2}m0 ${-2 * w}l${-2 * w} ${w * 2}`, c, 2.3)
  const wall = (x, y, h = 74) =>
    panel(x, y, 9, h, 'slate') +
    rep(Math.floor(h / 10), (i) => l(x + 9, y + i * 10 + 7, x + 14, y + i * 10 + 2, gray, 1))
  const platform = (x, y, u, c = 'slate') =>
    shelf(x, y, u, 10, c) +
    rep(Math.floor((u - x) / 16), (i) => l(x + 16 * i + 5, y + 11, x + 16 * i + 1, y + 15, light, 1.5))
  const measure = (x, y, u, name, n = 10, c = edge) =>
    l(x, y, u, y, c, 1.6) +
    rep(n + 1, (i) => l(x + (i * (u - x)) / n, y, x + (i * (u - x)) / n, y + (i % 5 === 0 ? 9 : 5), c, 1.4)) +
    (name ? label((x + u) / 2, y + 25, name, c) : '')
  // 坐标图保留无色网格和端点刻度。图的横纵量均由相应题目指定。
  function axes(x, y, u, v, X, Y, dx = 36, dy = 25, bottom = y) {
    // 从原点向上、向下排整格，避免刻线与数据相差半格。
    const top = y - Math.floor((y - v - 4) / dy) * dy
    return (
      grid(x, top, u - x - 8, bottom - top, dx, dy, '#dbe8e3') +
      arrow(x - 4, y, u, y, edge, 1.7, 7) +
      arrow(x, bottom + 4, x, v, edge, 1.7, 7) +
      t(x - 9, y + 16, 'O', gray, 13, 'end') +
      t(u - 1, y + 21, X, ink, 14, 'end') +
      t(x + 5, v + 3, Y, ink, 14, 'start')
    )
  }
  // 海岸、明暗山脊、近岸浪花都留在数据线后面。没有全局图案或裁切编号。
  const coastCache = new Map()
  function bay(y = 135, trees = false) {
    if (coastCache.has(y + '-' + trees)) return coastCache.get(y + '-' + trees)
    const seaLevel = y - 19
    const layers = pixels((q) => {
      for (let i = 0; i < 90; i++) {
        const h =
          2 * Math.round(9 + 4 * Math.sin(i * 0.15) + 2.2 * Math.cos(i * 0.42) + 1.7 * Math.sin(i * 0.73))
        q('#d2e8df', 4 * i, seaLevel - h, 4, h)
        const d = 2 * Math.round(4 + 2 * Math.sin(i * 0.22) + 1.3 * Math.cos(i * 0.51))
        q('#beded3', 4 * i, seaLevel - d, 4, d)
      }
      for (let i = 0; i < 33; i++)
        q(
          i % 4 ? '#def3eb' : '#84c9c0',
          5 + ((i * 119) % 330),
          seaLevel + 3 + ((i * 13) % 14),
          3 + ((i * 7) % 16),
          1.5
        )
    })
    const body = crisp(
      r(0, 0, 360, y, '#e4f4f4') +
        r(0, Math.floor(y * 0.43), 360, y - Math.floor(y * 0.43), '#eff8ee') +
        cloud(17, 28, 0.76) +
        cloud(257, 36, 1.4) +
        cloud(170, 20, 0.56) +
        r(0, seaLevel, 360, 19, '#b3dfdb') +
        layers +
        (trees ? fir(14, y, 0.91) + fir(29, y, 0.6) + fir(340, y, 0.81) : '')
    )
    coastCache.set(y + '-' + trees, body)
    return body
  }
  const road = (y = 126) =>
    bay(y) +
    shelf(0, y, 360, 10, 'slate') +
    crisp(r(0, y + 10, 360, 5, '#b4c8bc') + rep(11, (i) => r(i * 33 + 5, y + 11, 20, 2, ivory)))
  function train(x, y, k = 1, c = 'jade') {
    const [a, b, d, , h] = pal(c)
    return g(
      x,
      y,
      crisp(
        f('M-66 -34H35v2h8v4h6v4h5v5h5v6h4v7h-5v3H-66Z', a) +
          f('M-64 -32H33v2h8v4h6v4h5v5h5v6h4v3h-125Z', h) +
          r(-64, -15, 121, 5, d) +
          r(-64, -9, 121, 2, b) +
          rep(
            5,
            (i) =>
              r(-60 + 17 * i, -28, 13, 10, a) +
              r(-58 + 17 * i, -26, 9, 6, '#65a4b9') +
              r(-58 + 17 * i, -26, 9, 1, white)
          ) +
          f('M30 -29H40v4h6v4h5v3H30Z', a) +
          r(31, -27, 7, 3, sea) +
          r(52, -14, 6, 3, sun) +
          rep(3, (i) => r(-58 + 43 * i, -5, 24, 5, a) + r(-55 + 43 * i, -3, 17, 2, gray))
      ),
      0,
      k
    )
  }
  // 保持匀强场符号等距。读数、场中矢量和轨迹处整枚避让，不能把叉号截成半圆。
  function field(x, y, w, h, into = true, nx = 6, ny = 3, clear = []) {
    return (
      r(x, y, w, h, '#e4f3f7') +
      rep(nx * ny, (i) => {
        const u = x + (((i % nx) + 0.5) * w) / nx,
          v = y + ((Math.floor(i / nx) + 0.5) * h) / ny
        return clear.some(
          ([left, top, right, bottom]) => u >= left - 5 && u <= right + 5 && v >= top - 5 && v <= bottom + 5
        )
          ? ''
          : inkStation.flux(u, v, into, 4.2, '#5287a1')
      })
    )
  }
  const graphDot = (x, y, c = teal) => dot(x, y, 5.6, ivory) + dot(x, y, 3.6, c)
  const corner = (x, y, dx = 8, dy = -8) => p(`M${x + dx} ${y}v${dy}h${-dx}`, gray, 1.4)
  const coil = (x, y, n = 5, space = 10, c = teal) =>
    rep(n, (i) => p(`M${x + space * i} ${y}a${space / 2} 10 0 0 1 ${space} 0`, c, 2.7))
  // 每个周期均分为八的倍数，过零点和波峰都落在采样点上。末段只画到题给的范围。
  function sine(x, y, w, a, period, phase = 0, c = teal, d = 'none') {
    const perWave = 8 * Math.max(2, Math.ceil((100 * period) / (8 * w)))
    const segments = Math.ceil((w * perWave) / period - 1e-9)
    return curve(
      (i) => {
        const u = i === segments ? w : (i * period) / perWave
        return [x + u, y - a * Math.sin(2 * Math.PI * (u / period + phase))]
      },
      0,
      segments,
      c,
      2.35,
      segments,
      d
    )
  }
  const stripe = (x, y, w, h, c = teal) => tint(0.14, r(x, y, w, h, c)) + l(x, y, x + w, y, c, 2)
  return {
    ...islandInk,
    ...inkMachines,
    ...inkStation,
    ...inkCircuit,
    ...inkSky,
    ...inkLab,
    ...inkBonds,
    scene: studyScene,
    duet: compareScenes,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    rayAt,
    ringAt,
    point,
    cross,
    wall,
    platform,
    measure,
    axes,
    bay,
    road,
    train,
    field,
    graphDot,
    corner,
    coil,
    sine,
    stripe,
  }
})()

// 窄屏合看时去掉两题之间的选项和题源。正文与合看窗口共用同一份答题状态。
function comparePanel(id, stage) {
  const pair = comparisons[id],
    open = pairStudyOpen(id)
  if (!pair || !Number.isInteger(stage) || stage < 0 || stage > (open ? 3 : 1)) return ''
  return (
    studySteps(stage, open, '甲乙图解', 'compareLayer') +
    '<div class="compare-plates" aria-live="polite">' +
    studyLens(
      'pair-lens',
      stage < 2 ? '读图问题' : stage === 2 ? '建模追问' : '两题差在哪',
      pairReading(id, stage)
    ) +
    comparisonPlates[id].sides
      .map(
        ({ notes }, i) =>
          '<section data-duet="' +
          id +
          '" data-side="' +
          i +
          '"><h3><b>' +
          (i ? '乙' : '甲') +
          '</b>' +
          esc(open ? pair.tasks[i].caption : pairCaptions[id]?.[i] || pair.tasks[i].caption) +
          '</h3>' +
          pairedFigure(pair, i, stage) +
          '<p class="study-reading">' +
          esc(notes[stage]) +
          '</p></section>'
      )
      .join('') +
    '</div>'
  )
}
handlers.pairCompare = (id) => {
  const source = document.querySelector('.pair-side .study-plate')
  if (route !== 'pairs' || source?.dataset.duet !== id) return
  const current = +source.querySelector('svg[data-study-view]').dataset.studyView
  pop(
    '甲乙对照',
    '<div class="study-plate study-compare" data-duet="' +
      id +
      '">' +
      comparePanel(id, current) +
      '</div>' +
      '<div class="actions">' +
      btn('返回作答', 'close', 'btn primary') +
      '</div>'
  )
  $('modal').classList.add('compare-dialog')
  keepStudyMeasures($('modal'))
  carrySites(source.closest('.pair-side'), $('modal'))
  $('modal').querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
handlers.compareLayer = (raw, el) => {
  const root = el.closest('.study-compare'),
    stage = Number(raw)
  if (!root || route !== 'pairs' || el.getAttribute('aria-current')) return
  const id = root.dataset.duet,
    html = comparePanel(id, stage)
  if (!html || !pairSwitch(id, stage)) return
  studySwitch(root, html)
  root.querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
;
// contrasts-motion.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    orange,
    rust,
    peach,
    warm,
    honey,
    sun,
    pal,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    dim,
    dash,
    grid,
    curve,
    xy,
    arc,
    arcArrow,
    tile,
    panel,
    shelf,
    cloud,
    fir,
    rail,
    wheel,
    cart,
    auto,
    crate,
    walker,
    spring,
    pulley,
    belt,
    tower,
    sky,
    globe,
    orbiter,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    rayAt,
    ringAt,
    point,
    wall,
    platform,
    measure,
    axes,
    bay,
    road,
    train,
    graphDot,
    corner,
    stripe,
  } = duetInk

  // 运动学。两幅图共用物理量的颜色，变换坐标含义时保留相同折线。
  function dumbbell(x, y, k = 1) {
    return g(
      x,
      y,
      panel(-48, -4, 96, 8, 'slate') +
        rep(2, (j) =>
          g(
            j ? 1 : -1,
            0,
            panel(j ? 27 : -39, -20, 12, 40, 'jade') +
              panel(j ? 39 : -46, -14, 7, 28, 'slate') +
              panel(j ? 22 : -27, -13, 5, 26, 'ochre')
          )
        ) +
        rep(7, (j) => r(-16 + j * 5, -2, 2, 4, '#b1c8c3')),
      0,
      k
    )
  }
  duet(
    'P01-1',
    '从举重往返到公路绕行',
    '在图上指出起点和终点，再用手指走一遍实际路线。两题分别要用哪一种长度？',
    scene(
      '哑铃竖直举高后放回，重复十次。',
      '沿地面参照线看，每次从哪一层出发，在哪一层结束？',
      '把一次上行、下行的位移首尾相接，再看始末位置。',
      '一上一下相加为零。十次往返的路程为 10 m，位移仍为零。',
      (s) =>
        bay(138) +
        rail(34, 138, 326) +
        tint(s === 3 ? 0.28 : 0.8, dumbbell(164, 40)) +
        dumbbell(164, 118) +
        rise(68, 40, 118, '0.50 m', edge, -8) +
        (s ? dash(116, 118, 302, 118, teal, 1.7) + label(274, 140, '出发层', teal) : '') +
        ray(101, 112, 101, 44, teal) +
        ray(229, 44, 229, 112, rust) +
        label(284, 38, '往返 × 10') +
        (s > 1
          ? dash(101, 40, 124, 40, teal) +
            dash(204, 40, 229, 40, brick) +
            point(101, 118, teal) +
            point(229, 118, brick) +
            label(154, 79, '+0.50 m', teal) +
            label(279, 83, '−0.50 m', brick)
          : '') +
        (s === 3 ? mark(164, 118, 15) + label(180, 165, '末位置 ＝ 初位置', brick) : '')
    ),
    scene(
      '国道连接甲、乙两地。路线不按比例绘制，里程和直线距离另行标注。',
      '沿弯路行驶约 7 500 km，两地间的直线距离约 2 000 km。',
      '把曲线分成小段。每段里程都进入累计读数。',
      '平均速率取总路程除以总时间，分子用 7 500 km。',
      (s) => {
        const route = 'M30 102C45 45 55 47 89 66S140 131 173 77S216 23 243 55S265 134 330 102'
        return (
          bay(155, true) +
          p(route, edge, 10) +
          p(route, '#f6deaa', 6) +
          p(route, s > 1 ? rust : white, 2, 'none', s > 1 ? '7 3' : '5 5') +
          dash(30, 102, 330, 102, blue, 1.7, '6 5') +
          point(30, 102, teal, 6) +
          point(330, 102, brick, 6) +
          label(30, 132, '甲') +
          label(330, 132, '乙') +
          label(180, 129, '直线 2 000 km', blue) +
          label(135, 26, '国道 7 500 km', brick) +
          g(91, 65, auto(0, 0, 'clay', 0.58), 32) +
          (s ? mark(30, 102, 9) + mark(330, 102, 9) : '') +
          (s > 1
            ? rep(3, (i) =>
                bead(
                  ...[
                    [89, 66],
                    [173, 77],
                    [243, 55],
                  ][i],
                  4,
                  'ochre'
                )
              )
            : '') +
          (s === 3 ? p(route, brick, 2.2) + label(180, 164, '平均速率 ＝ 7 500 km ÷ 总用时', brick, 15) : '')
        )
      }
    )
  )
  function slope(s, tree) {
    const Y = tree ? 't' : 'x',
      X = tree ? 'N' : 't / s'
    return (
      axes(45, 132, 322, 17, X, Y, 55, 25) +
      (s
        ? tint(0.74, f('M45 132H155V57Z', fog) + f('M155 57H265V32Z', warm)) +
          dash(155, 57, 155, 132, teal) +
          dash(155, 57, 265, 57, brick) +
          dash(265, 32, 265, 132, brick)
        : '') +
      l(45, 132, 155, 57, teal, 3.3) +
      l(155, 57, 265, 32, brick, 3.3) +
      rep(5, (i) =>
        graphDot(45 + 55 * i, 132 - 37.5 * Math.min(i, 2) - 12.5 * Math.max(i - 2, 0), i > 2 ? brick : teal)
      ) +
      t(155, 152, tree ? '2' : '10') +
      t(265, 152, tree ? '4' : '20') +
      (tree ? rep(4, (i) => fir(100 + i * 55, 129, 0.53)) : cart(255, 129, 'jade', '', 0.75, true)) +
      (s > 1
        ? dim(161, 57, 161, 132, teal, 4) +
          dim(272, 32, 272, 57, brick, 4) +
          label(97, 60, tree ? 'Δt₁' : 'Δx₁', teal) +
          label(222, 80, tree ? 'Δt₂' : 'Δx₂', brick) +
          label(tree ? 125 : 121, tree ? 106 : 121, tree ? '2 段' : '10 s', teal)
        : '') +
      (s === 3
        ? mark(tree ? 211 : 100, tree ? 44 : 94.5, 12) +
          label(186, 20, tree ? '同距，用时短' : '等时，位移大', ink)
        : '')
    )
  }
  duet(
    'P01-2',
    '一条折线，两套坐标',
    '沿折线各取一段，先读横轴。两图中向右走一格，分别代表什么？',
    scene(
      '机器人前进的位置图先陡后缓。',
      '横轴是时间，纵轴记录位置。示意图取两段各 10 s，便于比较。',
      '等时间内分别读两段的竖直增量，速度取 Δx/Δt。',
      '前段的竖直增量更大，机器人前段更快。',
      (s) => slope(s, false)
    ),
    scene(
      '直路两旁树木等距，记下车辆经过各树的时刻。',
      '横轴换成树的编号，纵轴换成时刻。图中两段各跨两个树间距。',
      '每跨过一个间隔的用时是 Δt/ΔN。速率与这个量成反比。',
      '后段跨过同样多的间隔用时更短，后段平均速率大。',
      (s) => slope(s, true)
    )
  )
  function portal(x, y) {
    return g(
      x,
      y,
      crisp(
        f('M-26 0v-40h4v-7h5v-5h7v-3h20v3h7v5h5v7h4V0Z', edge) +
          f('M-21 0v-38h4v-6h6v-4h22v4h6v6h4V0Z', '#9ab6ae') +
          f('M-16 0v-34h4v-5h6v-3H6v3h6v5h4V0Z', '#294557') +
          rep(4, (k) => r(-25, -9 - 10 * k, 7, 3, light) + r(18, -9 - 10 * k, 7, 3, light))
      )
    )
  }
  duet(
    'P02-1',
    '列车过隧道与感应门启停',
    '画出从开始到结束的速度变化。列车和感应门各要分几段？',
    scene(
      '以车头进入和驶出洞口的时刻计时。',
      '车头从 60 m/s 匀减速到 50 m/s，全程 200 s。',
      '从零速度基线量起，匀减速段与时间轴围成梯形。',
      '平均速度为 55 m/s。梯形面积是 11 000 m，即 11 km。',
      (s) =>
        s < 2
          ? bay(129) +
            r(86, 82, 210, 47, '#a8c4b4') +
            rep(9, (j) => r(96 + 21 * j, 92, 3, 34, '#85aaa1')) +
            portal(87, 129) +
            portal(296, 129) +
            rail(0, 129, 360) +
            train(45.42, 129, 0.66) +
            train(256.31, 129, 0.63, 'clay') +
            label(71, 25, '60 m/s', teal) +
            label(293, 25, '50 m/s', brick) +
            ray(41, 40, 101, 40) +
            ray(268, 40, 318, 40, rust) +
            span(87, 296, 146, '200 s') +
            (s
              ? dash(87, 53, 87, 145) + dash(296, 53, 296, 145) + mark(87, 118, 12) + mark(296, 118, 12)
              : '')
          : axes(54, 139, 328, 16, 't / s', 'v / (m/s)', 53, 16) +
            f('M54 139V43L266 59V139Z', s === 3 ? '#ffe1b3' : '#cbeade') +
            p('M54 43L266 59V139', teal, 2.5) +
            dash(54, 59, 266, 59) +
            t(40, 47, '60', ink, 13, 'end') +
            t(40, 65, '50', ink, 13, 'end') +
            t(266, 158, '200') +
            (s === 3
              ? dash(54, 51, 266, 51, rust, 2) + label(159, 105, '55 × 200 = 11 000 m', brick)
              : label(155, 105, '位移 ＝ 梯形面积', teal))
    ),
    scene(
      '一扇感应门由静止启动，平移后停下。',
      '加速和减速用时相同，全程 4 s，门扇平移 2 m。',
      '在 2 s 处连接两段速度直线。三角形的高是待求峰值。',
      '½ × 4 s × vₘ = 2 m，所以 vₘ = 1 m/s。',
      (s) =>
        s < 2
          ? bay(131) +
            rail(28, 26, 332) +
            rep(2, (j) =>
              g(
                52 + j * 128,
                38,
                tint(
                  j ? 0.6 : 1,
                  r(0, 0, 112, 92, '#c1e1e4') +
                    panel(0, 0, 8, 92, 'slate') +
                    panel(104, 0, 8, 92, 'slate') +
                    panel(3, 0, 106, 7, 'slate') +
                    panel(3, 85, 106, 7, 'slate') +
                    p('M30 64L64 30M45 63L71 37', white, 4) +
                    panel(89, 37, 7, 26, 'ochre')
                )
              )
            ) +
            rail(24, 130, 336) +
            ray(106, 76, 234, 76) +
            label(177, 63, '2 m') +
            (s
              ? span(52, 116, 145, '2 s', teal) +
                span(116, 180, 145, '2 s', brick) +
                label(264, 157, '再静止', ink)
              : label(173, 161, '全程 4 s'))
          : axes(46, 135, 323, 15, 't / s', 'v', 54, 24) +
            f('M46 135L154 35L262 135Z', s === 3 ? '#ffe2bb' : '#c5e9db') +
            p('M46 135L154 35L262 135', teal, 2.8) +
            dash(154, 35, 154, 92, rust) +
            dash(154, 118, 154, 135, rust) +
            t(154, 155, '2') +
            t(262, 155, '4') +
            label(154, 23, s === 3 ? '1 m/s' : 'vₘ ？', brick, 16) +
            label(154, 111, '面积 2 m', ink, 15) +
            (s === 3 ? ringAt(154, 35, 7, brick) : '')
    )
  )
  duet(
    'P02-2',
    '两次刹车，观察到哪一刻',
    '给两车各画一条时间轴，标出停车时刻和题目问到的时刻。哪一个在前？',
    scene(
      '汽车以 10 m/s 开始刹车，第 2 秒末停住。',
      '总观察时间是 3 s，另一个时间标记是停车时刻。',
      '把速度图分段，刹停之后在零速度线上延续。',
      '有效面积只到 2 s，位移为 10 × 2 ÷ 2 = 10 m。',
      (s) =>
        s < 2
          ? road(121) +
            auto(74, 119, 'jade', 1.2) +
            auto(253, 119, 'clay', 1.2) +
            ray(51, 66, 128, 66) +
            label(84, 54, '10 m/s') +
            label(253, 70, '停住', brick) +
            measure(40, 138, 319, '', 3) +
            rep(4, (i) => t(40 + 93 * i, 164, i + ' s', i === 2 ? brick : ink)) +
            (s
              ? ringAt(226, 139, 9, brick) + ringAt(319, 139, 9, brick) + t(181, 25, '观察到第 3 秒末', blue)
              : '')
          : axes(56, 131, 341, 18, 't / s', 'v / (m/s)', 40, 20) +
            (s === 3 ? f('M56 131V51L216 131Z', '#ffdda8') : '') +
            p('M56 51L216 131H296', teal, 3) +
            t(33, 56, '10') +
            t(216, 158, '2') +
            t(296, 158, '3') +
            graphDot(216, 131, brick) +
            (s === 3
              ? label(104, 117, '10 m', brick, 16) + mark(216, 131, 8)
              : label(255, 107, 'v = 0', brick))
    ),
    scene(
      '质量 2.0 t 的汽车向前运动，制动力方向相反。',
      '先标出开始制动的位置和第 2 秒末。题目没有说此时已经停住。',
      '力除以质量得到 10 m/s²，降到零需 3 s。先截取前 2 s。',
      '2 s 时还有 10 m/s。梯形面积为 (30 + 10) × 2 ÷ 2 = 40 m。',
      (s) =>
        s < 2
          ? road(125) +
            auto(170, 123, 'azure', 1.7) +
            ray(213, 68, 314, 68) +
            label(268, 52, '30 m/s', teal) +
            ray(110, 94, 30, 94, brick) +
            label(77, 72, '2.0 × 10⁴ N', brick) +
            label(166, 42, '2.0 t') +
            (s
              ? span(62, 281, 145, '观察前 2 s', blue) + mark(170, 100, 26)
              : t(180, 157, '制动期间合力恒定', edge))
          : axes(56, 131, 335, 18, 't / s', 'v / (m/s)', 40, 30) +
            f('M56 131V41L216 101V131Z', s === 3 ? '#ffe0ac' : fog) +
            l(56, 41, 216, 101, teal, 3) +
            dash(216, 101, 296, 131, gray) +
            dash(216, 101, 216, 131, rust, 2) +
            graphDot(216, 101, brick) +
            t(35, 46, '30') +
            t(216, 151, '2') +
            t(296, 151, '3') +
            (s === 3
              ? dash(56, 101, 216, 101) + t(35, 106, '10') + label(139, 91, '40 m', brick, 16)
              : label(263, 77, '此时未停', brick))
    )
  )
  function rock(x, y, k = 1, c = 'slate') {
    return g(
      x,
      y,
      tile(
        -9,
        -12,
        [
          '......000000......',
          '....004444330.....',
          '...04455443300....',
          '..0444443333220...',
          '.044433333322220..',
          '.043333332222220..',
          '03333333222221110.',
          '03333222222211110.',
          '033222222211111110',
          '022222211111111110',
          '.0111111111111110.',
          '..00000000000000..',
        ],
        pal(c)
      ),
      0,
      k
    )
  }
  duet(
    'P02-3',
    '自由释放与竖直上抛',
    '从石头释放、激光关闭的时刻开始画。两次运动的初速度和受力有哪些相同与不同？',
    scene(
      '两块石头捆成一组，和一块石头分别从静止释放。',
      '比较第一秒末的速率，此时都没有落地。忽略空气阻力。',
      '分别圈出整体和单块。重力与惯性质量都按同一倍数变化。图中力箭头以两块等质量为例。',
      '由 Ma = Mg 得 a = g。第一秒末两者速率都是 10 m/s。',
      (s) =>
        bay(157, true) +
        dash(47, 60, 313, 60) +
        rock(91, 60, 1.7) +
        rock(125, 60, 1.7, 'sand') +
        panel(61, 46, 78, 5, 'ochre') +
        rock(248, 60, 1.7) +
        label(108, 26, '捆成整体') +
        label(248, 26, '单块') +
        (s
          ? rep(2, (i) => dash(108 + i * 140, 66, 108 + i * 140, 136, edge, 1.6, '3 5')) +
            label(178, 100, 't = 1 s', blue)
          : label(181, 112, 'g = 10 m/s²')) +
        (s === 2
          ? ray(108, 58, 108, 119, rust) +
            ray(248, 58, 248, 89, rust) +
            label(82, 95, 'Mg', brick) +
            label(272, 85, 'mg', brick)
          : '') +
        (s === 3
          ? rep(
              2,
              (i) =>
                ray(108 + 140 * i, 66, 108 + 140 * i, 125, teal) +
                label(86 + 184 * i, 102, 'v', teal, 15) +
                label(108 + 140 * i, 150, '10 m/s', teal, 16)
            )
          : '')
    ),
    scene(
      '关闭激光后，原子团竖直向上离开光阱。',
      '只考虑重力，观察最高点这一瞬间。',
      '速度随时间均匀减小。用斜率判断最高点的加速度。',
      '图线经过 v = 0，斜率仍为 −g。加速度向下。',
      (s) =>
        s < 2
          ? panel(83, 138, 190, 18, 'slate') +
            rep(2, (i) => panel(94 + 134 * i, 107, 35, 31, 'azure') + r(104 + 134 * i, 105, 15, 4, sun)) +
            dash(179, 31, 179, 137) +
            rep(11, (i) =>
              bead(
                179 + 13 * Math.sin(i * 2.4) * Math.sqrt(i / 10),
                110 + 11 * Math.cos(i * 2.4) * Math.sqrt(i / 10),
                3.8,
                'iris'
              )
            ) +
            ray(213, 109, 213, 56) +
            label(236, 78, 'v₀', teal, 16) +
            label(115, 86, '激光已关') +
            (s ? mark(179, 32, 15) + start(208, 36, '最高点 ？', brick) : label(178, 26, '竖直上抛'))
          : axes(64, 88, 312, 17, 't', 'v', 38, 30.5, 149) +
            l(64, 24.782, 288, 149, teal, 3.1) +
            graphDot(178, 88, brick) +
            label(100, 116, '上升', teal) +
            label(270, 65, '下降', blue) +
            (s === 3
              ? mark(178, 88, 10) +
                p('M178 88H258V132.36', brick, 1.6, 'none', '4 4') +
                label(224, 154, '斜率 −g', brick)
              : label(185, 47, '最高点', brick))
    )
  )

  // 受力分析。作用力的箭尾落在不同研究对象上。
  // 头盔、风镜和服装采用岛上装备的同一组高光。护具随人物绘制，力和法线独立定位。
  function raceHelmet(x, y, c, k = 1) {
    return g(
      x,
      y,
      tile(
        -7,
        -6,
        [
          '....000000...',
          '..004554430..',
          '.04434443320.',
          '.04303322220.',
          '0322322000000',
          '0322010665500',
          '0221100776670',
          '.01190088000.',
          '..011998980..',
          '...00099000..',
          '.....0000....',
        ],
        [...pal(c), '#92d5ed', '#406785', '#ffd1a0', '#b2613c']
      ),
      0,
      k * 2
    )
  }
  function skater(x, y, c = 'jade', push = false) {
    const colors = [...pal(c), '#172e44', '#34546d', '#70919d', '#effcfe']
    return g(
      x,
      y,
      // 后腿蹬冰，前腿屈膝。冰刀下缘在同一冰面上。
      tile(
        -52,
        -38,
        [
          '...............000000000',
          '..............01133332220',
          '.............0112244333320',
          '............061122294443320',
          '...........06771122999333320',
          '..........067776612229993320',
          '.........0678760661222999320',
          '........0678760.066112299220',
          '.......0678760.066711222220',
          '......0678760.067811222220',
          '.....0678760.067812233320',
          '....0678760.067812333320',
          '...0678760.06781223220',
          '..0067760.0667122100',
          '.0677660.066677660',
          '.0660666067677766600',
          '006660066066666666660',
          '8898008680896888898600',
          '07777777007777777777770',
        ],
        colors,
        2
      ) +
        tile(
          -22,
          -56,
          [
            '............0000000',
            '..........002244330',
            '........002233432210',
            '.......0233499932210',
            '......04449993322110',
            '.....04339933222110',
            '....03399333221100',
            '...0239322211100',
            '..023332211000',
            '.0222221100',
            '.01122100',
            '..00000',
          ],
          colors,
          2
        ) +
        (push
          ? tile(
              1,
              -54,
              [
                '.0000',
                '03223000',
                '02443222000',
                '012244332220000',
                '.01122444332222000',
                '...001122444999333000000000',
                '......00112222322223321777600',
                '.........000011122222216687770',
                '.............00000011166666660',
                '...................0000000000',
              ],
              colors,
              2
            )
          : tile(
              1,
              -61,
              [
                '.................0000',
                '................067760',
                '...............067860',
                '..............067760',
                '..0000.......092260',
                '.033320.....093220',
                '.02443200..032210',
                '.012443320032210',
                '..0112499332210',
                '....0122992210',
                '.....00112210',
                '.......00000',
              ],
              colors,
              2
            )) +
        raceHelmet(16, -60, c, 0.91)
    )
  }
  function skeletonSled() {
    return (
      crisp(
        f('M-53 -4H44V-6H49V-10H54V-6H52V-3H48V-1H43V1H-50V-1H-53Z', ink) +
          r(-48, -2, 89, 2, '#7d9eaa') +
          r(-37, -8, 8, 5, ink) +
          r(23, -8, 8, 5, ink)
      ) +
      panel(-48, -17, 87, 11, 'clay') +
      r(-34, -14, 63, 2, warm) +
      tile(
        -63,
        -36,
        [
          '...........................00000000000',
          '.......................00003344334333300',
          '....000.............000344444332223333320',
          '...0777000....000000322233322113333322210',
          '..067777760000333333322221113343333222110',
          '..067666122499999944411113349999922211110',
          '.066666122333333332222233333222222211110',
          '066000011222222222211111111111111111100',
          '000....0000000000000000000000000000000',
        ],
        [...pal('azure'), '#1d374e', '#54728b', white, ivory],
        2
      ) +
      raceHelmet(27, -28, 'ochre', 0.99)
    )
  }
  duet(
    'P03-1',
    '从接力交接到雪车触轨',
    '圈出两物体的接触位置，试着画出题目要比较的力。在箭头旁写清谁对谁施力。',
    scene(
      '短道接力中，后方的甲正伸手推乙。',
      '观察手与背接触的位置。甲、乙的质量不同。',
      '分别以甲、乙为对象，两箭头表示同一时刻的一对接触力。',
      '两力等大反向、作用在不同人身上，各自的加速度还要看质量。',
      (s) =>
        bay(124) +
        r(0, 121, 360, 27, '#d9f0f6') +
        rep(6, (i) => l(11 + 52 * i, 133, 46 + 52 * i, 133, white, 2)) +
        tint(s > 1 ? 0.76 : 1, skater(117, 123, 'jade', true) + skater(188, 123, 'clay')) +
        label(92, 44, '甲', teal, 16) +
        label(222, 44, '乙', brick, 16) +
        (s ? mark(175, 85, 10) : '') +
        (s > 1
          ? l(80, 85, 270, 85, ivory, 5.4) +
            ray(175, 85, 77, 85, teal) +
            ray(175, 85, 273, 85, brick) +
            label(68, 76, '乙推甲', teal) +
            label(286, 76, '甲推乙', brick)
          : '') +
        (s === 3 ? span(69, 167, 142, 'F', teal) + span(183, 281, 142, 'F', brick) : '')
    ),
    scene(
      '钢架雪车沿直斜面下滑，雪橇与斜面接触。',
      '要比较的是雪车与斜面之间的作用，先找出接触面。',
      '过接触点作法线。斜面对车施力，车也对斜面施力。',
      '支持力和压力落在不同物体上。重力的施力者是地球。',
      (s) =>
        bay(147) +
        g(172, 92, rail(-148, 0, 148, 9), 18) +
        g(172, 92, tint(s > 1 ? 0.78 : 1, skeletonSled()), 18) +
        g(
          172,
          92,
          (s ? dash(0, -62, 0, 71, edge) + corner(0, 0) : '') +
            (s > 1 ? l(0, -4, 0, -63, ivory, 5) + ray(0, -4, 0, -66, teal) + ray(0, 4, 0, 66, brick) : '') +
            point(0, 0),
          18
        ) +
        label(62, 27, '雪车') +
        label(295, 153, '斜面') +
        (s > 1 ? start(204, 34, '支持力') + end(136, 156, '压力', brick) : '') +
        (s === 3 ? mark(172, 92, 12) : '')
    )
  )
  duet(
    'P03-2',
    '钢管支地与墨条滑动',
    '分别圈出钢管和砚台。除了地面或桌面，还有哪个物体可能对它施加水平力？',
    scene(
      '钢管斜放，底端接触粗糙地面，顶端由竖直绳悬吊。',
      '绳竖直，钢管保持静止。要判断底端沿地面方向的作用。',
      '只取钢管，标出重力、绳的拉力和地面支持力。',
      '三个力都竖直，水平方向没有别的力来平衡摩擦力，故 f = 0。',
      (s) =>
        bay(141) +
        platform(23, 141, 337) +
        panel(212, 9, 88, 9, 'slate') +
        l(245, 18, 245, 54, edge, 3) +
        g(88, 134, panel(-6, -7, 184, 14, 'slate') + r(3, -4, 165, 3, ice) + o(-4, 0, 6, gray, ink), -27) +
        (s ? mark(87, 139, 11) + dash(245, 15, 245, 117) : '') +
        (s > 1
          ? ray(87, 138, 87, 111) +
            ray(245, 54, 245, 27) +
            ray(166, 94, 166, 148, brick) +
            label(66, 115, 'N', teal) +
            label(264, 39, 'T', teal) +
            label(188, 139, 'mg', brick)
          : label(274, 42, '竖直绳')) +
        (s === 3
          ? ray(228, 124, 308, 124, blue) +
            label(322, 129, 'x', blue, 14) +
            label(289, 105, 'ΣFₓ = 0', brick, 16)
          : label(153, 43, '静止'))
    ),
    scene(
      '墨条压在砚台上向左滑，砚台相对桌面静止。',
      '上方是墨条与砚台的接触面，下方是桌面与砚台的接触面。',
      '只取砚台。上表面受墨条向左的滑动摩擦力。',
      '桌面必须给砚台向右的静摩擦力，才能保持水平平衡。',
      (s) =>
        shelf(15, 126, 345, 13, 'sand') +
        panel(80, 89, 200, 37, 'slate') +
        panel(105, 85, 149, 10, 'slate') +
        r(130, 85, 102, 6, '#142f39') +
        g(
          177,
          85,
          panel(-14, -62, 28, 62, 'slate') +
            r(-9, -56, 18, 49, '#243942') +
            r(-4, -48, 8, 20, honey) +
            r(-6, -24, 12, 2, honey),
          12
        ) +
        ray(156, 40, 85, 40, blue) +
        label(119, 27, '左滑', blue) +
        label(255, 62, '墨条') +
        label(180, 116, '砚台静止') +
        (s ? dash(109, 85, 256, 85, orange, 2) + dash(82, 126, 277, 126, teal, 1.8) : '') +
        (s > 1 ? ray(159, 85, 49, 85, brick) + label(70, 74, '墨条给', brick) : '') +
        (s === 3 ? ray(201, 126, 311, 126) + label(293, 158, '桌面给', teal) : '')
    )
  )
  duet(
    'P03-3',
    '单股绳的拉力和支座的作用',
    '先圈出要研究的物体。题目要求的是某一根绳的拉力，还是支座给出的总作用力？',
    scene(
      '两根绳对称悬吊重 100 N 的钢管。',
      '每根绳与竖直线夹 60°。两绳共同悬起钢管。',
      '把一股张力沿竖直和水平方向分解。两侧竖直分量各为 50 N。',
      '单绳满足 T cos 60° = 50 N，所以 T = 100 N。',
      (s) => {
        const d = 48 * Math.sqrt(3)
        return (
          panel(56, 30, 248, 10, 'slate') +
          p(`M${180 - d} 40L180 88L${180 + d} 40`, edge, 3) +
          dash(180, 88, 180, 34) +
          arc(180, 88, 27, -90, -30, brick, 1.7) +
          label(203, 56, '60°', brick) +
          l(180, 88, 180, 111, ink, 3) +
          panel(97, 108, 166, 23, 'slate') +
          r(105, 113, 151, 3, ice) +
          ellipse(98, 119, 7, 11, '#718f98', ink) +
          label(180, 154, 'G = 100 N') +
          (s ? mark(180, 88, 7) + rep(2, (i) => point(180 + (i ? d : -d), 40, teal)) : '') +
          (s > 1
            ? ray(180, 88, 180 - d, 40) +
              ray(180, 88, 180, 40, brick) +
              corner(180, 40, -7, 7) +
              label(106, 74, 'T', teal, 16) +
              label(151, 53, '50 N', brick)
            : '') +
          (s === 3
            ? ray(180, 88, 180 + d, 40) +
              dash(180 - d, 40, 180 - d, 88) +
              dash(180 + d, 40, 180 + d, 88) +
              ray(180, 88, 180 + d, 88, blue) +
              ray(180, 88, 180 - d, 88, blue) +
              label(180, 20, 'T = 100 N', teal, 16)
            : '')
        )
      }
    ),
    scene(
      '支座水平，重 100 N 的石块静止，受到 75 N 横风。',
      '把支座和风分开，题目要的是支座对石块的总作用力。',
      '支座既托住石块，又阻止滑动。两项分别为 100 N 和 75 N。',
      '直角三角形的斜边代表总作用力，大小为 125 N。',
      (s) =>
        s < 2
          ? bay(131) +
            platform(43, 124, 317) +
            rock(190, 124, 5.2) +
            ray(26, 84, 118, 84, blue) +
            label(73, 67, '75 N', blue) +
            label(211, 35, '100 N') +
            (s ? dash(132, 124, 243, 124, brick, 3) + label(191, 156, '接触面', brick) : '')
          : platform(32, 134, 328) +
            rock(190, 134, 1.85) +
            ray(190, 113, 115, 113, teal) +
            ray(190, 113, 190, 13, teal) +
            dash(115, 113, 115, 13) +
            dash(190, 13, 115, 13) +
            corner(190, 113, -9, -9) +
            label(149, 132, '75 N', teal) +
            start(204, 64, '100 N') +
            (s === 3
              ? ray(190, 113, 115, 13, brick) + end(116, 59, '125 N', brick)
              : start(219, 102, '合力 ？', brick))
    )
  )
  function rocket(x, y) {
    return g(
      x,
      y,
      tile(
        -15,
        -42,
        [
          '....00....',
          '....55....',
          '...0550...',
          '...0440...',
          '..054330..',
          '..054330..',
          '..055550..',
          '..012210..',
          '..015210..',
          '..012210..',
          '..055550..',
          '..044330..',
          '.00443300.',
          '.02443310.',
          '0324433110',
          '0320000110',
          '00.0110.00',
          '...0220...',
          '...2332...',
          '...3443...',
          '....55....',
        ],
        ['#233e4e', '#2f6680', '#dc5c36', '#f6ae62', '#faf1d4', '#fffefa'],
        3
      )
    )
  }
  duet(
    'P04-1',
    '起飞瞬间与撤去动力后',
    '沿火箭上升和列车滑行的方向分别画一条轴。哪些力与运动同向，哪些反向？',
    scene(
      '火箭竖直起飞，质量约 500 t，推力 6.0 × 10⁶ N。',
      '忽略空气阻力。给的是发动机推力，取 g = 10 m/s²。',
      '质量换成 5 × 10⁵ kg。向上的推力和向下的重力相减。',
      '合力约 1.0 × 10⁶ N，除以质量得到 2 m/s²。',
      (s) =>
        bay(154) +
        rocket(160, 94) +
        tower(61, 148, 0.72) +
        rail(25, 148, 204) +
        cloud(95, 138, 1.1) +
        cloud(148, 143, 1.25) +
        ray(191, 80, 191, 20) +
        start(201, 33, '6.0 × 10⁶ N') +
        end(123, 76, s >= 2 ? '5 × 10⁵ kg' : '500 t', ink) +
        (s === 1 ? mark(160, 75, 27) + start(215, 127, 'g = 10 m/s²', blue) : '') +
        (s > 1 ? ray(191, 80, 191, 130, brick) + start(201, 127, '5.0 × 10⁶ N', brick) : '') +
        (s === 3 ? ray(250, 86, 250, 76) + start(264, 86, '2 m/s²', teal) : '')
    ),
    scene(
      '磁悬浮列车撤去动力后沿直轨滑行。',
      '速度降低时，所受水平阻力也减小。比较先后两个时刻。',
      '水平方向只剩阻力。质量没变，减速度大小为 f/m。',
      '阻力箭头越来越短，减速度也随之减小。',
      (s) =>
        road(130) +
        train(94, 125, 0.91) +
        train(270, 125, 0.91, 'azure') +
        ray(72, 50, 153, 50, blue) +
        ray(249, 50, 296, 50, blue) +
        label(108, 36, '先', blue) +
        label(270, 36, '后', blue) +
        (s ? ray(95, 81, 29, 81, brick) + ray(273, 81, 239, 81, brick) : '') +
        (s > 1
          ? point(95, 81, brick) +
            point(273, 81, brick) +
            label(65, 71, 'f₁', brick) +
            label(259, 71, 'f₂', brick)
          : '') +
        (s === 3
          ? ray(90, 156, 24, 156, teal) +
            ray(290, 156, 256, 156, teal) +
            start(97, 162, '|a₁|', teal) +
            start(296, 162, '|a₂|', teal) +
            label(185, 162, '|a₂| < |a₁|', edge)
          : label(180, 162, s === 2 ? '质量不变，|a| = f / m' : '动力已撤去', edge))
    )
  )
  duet(
    'P04-2',
    '谷底电梯与开伞返回舱',
    '一升一降。各画一支速度箭头，再判断它下一刻会变长还是变短。',
    scene(
      '乘客站在电梯内的秤上，电梯由谷底起动。',
      '两支速度箭头都指向上方，后一个时刻更长。',
      '作末速度减初速度，变化量向上。对乘客列 N − mg = ma。',
      '加速度向上，秤对人支持力大于重力，示数偏大。',
      (s) =>
        bay(154) +
        wall(72, 13, 143) +
        wall(183, 13, 143) +
        panel(88, 35, 88, 9, 'slate') +
        panel(88, 132, 88, 9, 'slate') +
        l(92, 44, 92, 132, edge, 3) +
        l(172, 44, 172, 132, edge, 3) +
        l(132, 35, 132, 6, edge, 3) +
        panel(108, 124, 48, 8, 'ochre') +
        walker(132, 124, 2) +
        ray(222, 114, 222, 86, blue) +
        ray(266, 114, 266, 47, blue) +
        label(222, 133, '较早', blue) +
        label(266, 133, '较晚', blue) +
        (s ? dash(213, 86, 305, 86) + dash(255, 47, 305, 47) : '') +
        (s > 1 ? ray(301, 86, 301, 47, brick) + start(310, 69, 'Δv', brick) : '') +
        (s === 3
          ? ray(132, 119, 132, 56, teal) + end(119, 69, 'N', teal) + label(133, 163, 'N > mg', brick)
          : '')
    ),
    scene(
      '返回舱主伞打开，舱内的仪器放在水平支架上。',
      '返回舱仍在下降，末速度的大小比初速度小。',
      '两支速度箭头起点对齐，从初速度箭头末端连向末速度末端。',
      '速度变化量向上。仪器受到的支持力大于重力，处于超重状态。',
      (s) =>
        bay(165) +
        g(
          115,
          63,
          rep(5, (i) => l(-65 + 32.5 * i, 0, i < 2 ? -14 : 14, 45, edge, 1.4)) +
            f('M-65 0Q-62 -50 0 -50Q62 -50 65 0Q33 -15 0 0Q-33 -15 -65 0', '#df633c') +
            f('M-34 -7Q-33 -40 0 -50Q-13 -36 -14 -5ZM34 -7Q33 -40 0 -50Q13 -36 14 -5Z', ivory) +
            p('M-17 43H17L29 72H-29Z', edge, 2, '#9dc8c4') +
            panel(-29, 72, 58, 7, 'slate') +
            panel(-10, 55, 20, 13, 'ochre')
        ) +
        ray(212, 36, 212, 118, blue) +
        ray(258, 36, 258, 74, blue) +
        label(212, 25, '初', blue) +
        label(258, 25, '末', blue) +
        (s ? dash(212, 118, 308, 118) + dash(258, 74, 308, 74) : '') +
        (s > 1 ? ray(305, 118, 305, 74, brick) + start(314, 98, 'Δv', brick) : '') +
        (s === 3 ? mark(115, 124, 16) + label(241, 151, 'N > mg', brick, 16) : '')
    )
  )

  function beltForces(s, tilted) {
    const a = tilted ? -17 : 0,
      y = tilted ? 88 : 104
    return (
      bay(155) +
      g(
        180,
        y,
        belt(-128, 0, 128, 25) +
          crate(-29, 0, 51, 32, 'sand') +
          (s === 3 && !tilted
            ? dash(-103, -16, 111, -16, edge) + point(-29, -16, edge)
            : ray(34, -16, 109, -16, teal) + (s ? ray(-60, -44, 15, -44, teal) : '')),
        a
      ) +
      (s > 1
        ? g(
            180,
            y,
            ray(-29, -16, -29, -16 - 62 * Math.cos((a * Math.PI) / 180), blue) +
              (s === 3 && tilted ? ray(-29, -16, -29 - 62 * Math.sin((a * Math.PI) / 180), -16, brick) : ''),
            a
          )
        : '') +
      (tilted
        ? dash(58, 125, 245, 125) + arc(58, 125, 62, -17, 0, brick) + label(139, 119, 'θ', brick, 16)
        : '') +
      label(270, tilted ? 36 : 73, s === 3 && !tilted ? '水平合力为零' : '匀速', teal) +
      (s ? label(83, tilted ? 66 : 49, '已共速', teal) : '') +
      (s > 1
        ? g(180, y, g(-29, -16, ray(0, 0, 0, 62, brick), -a), a) +
          label(168, 147, 'mg', brick) +
          label(tilted ? 144 : 172, tilted ? 23 : 33, 'N', blue)
        : '') +
      (s === 3 ? label(271, tilted ? 143 : 161, tilted ? 'f = mg sin θ' : 'f = 0', brick, 15) : '')
    )
  }
  duet(
    'P04-3',
    '和两条传送带一起匀速运动',
    '都随皮带匀速运动。把重力投到皮带方向，两张图有什么不同？',
    scene(
      '物块随水平皮带匀速向右运动。',
      '比较的是共速以后。物块没有其他水平外力。',
      '把物块单独取出，重力和支持力在竖直方向平衡。',
      '水平加速度为零，接触面无须提供摩擦力。',
      (s) => beltForces(s, false)
    ),
    scene(
      '物块随倾斜皮带匀速上行。',
      '皮带与水平面夹角为 θ，物块相对它静止。',
      '把重力沿斜面分解，沿带方向有向下的分量。',
      '沿带向上的静摩擦力平衡 mg sin θ，物块才会匀速上行。',
      (s) => beltForces(s, true)
    )
  )
  duet(
    'P04-4',
    '同速的滑块与长板',
    '从长板所受的水平力入手。滑块要和长板一起运动，需要怎样的受力条件？',
    scene(
      '长板与滑块同速向右，板所受的两水平外力抵消。',
      '牵引力和地面摩擦力都作用在板上。',
      '先看整体，确认合外力为零，再单独分析上方滑块的运动。',
      '滑块跟板一起匀速运动，水平方向的摩擦力为零。',
      (s) =>
        platform(20, 123, 340) +
        shelf(83, 108, 277, 15, 'sand') +
        crate(165, 108, 62, 39, 'jade') +
        ray(277, 115, 337, 115) +
        ray(83, 121, 23, 121, brick) +
        label(311, 102, '牵引力', teal) +
        label(54, 108, '地面给', brick) +
        ray(151, 49, 219, 49, blue) +
        label(181, 35, '共同速度', blue) +
        (s ? p('M78 61H283V126H78Z', edge, 1.7, 'none', '4 4') : '') +
        (s > 1
          ? p('M129 64H201V111H129Z', orange, 2.3, 'none', '5 3') +
            label(189, 159, s === 3 ? '滑块  f = 0' : '整体  ΣFₓ = 0', brick)
          : '') +
        (s === 3 ? mark(165, 105, 10) : '')
    ),
    scene(
      '长板向右压缩弹簧，滑块在板上没有滑动。',
      '弹簧只接触板，块与板之间最大静摩擦力为 0.20mg。',
      '隔离滑块。静摩擦力使它减速，因此 ma 不能超过最大静摩擦力。',
      '取临界值 ma = 0.20mg，最大加速度大小为 2 m/s²。',
      (s) =>
        platform(20, 125, 340) +
        wall(321, 60, 65) +
        spring(244, 115, 321, 7, 7) +
        shelf(52, 106, 244, 19, 'sand') +
        crate(141, 106, 64, 40, 'jade') +
        ray(166, 42, 237, 42, blue) +
        label(201, 29, '压缩', blue) +
        (s ? dash(109, 106, 173, 106, orange, 3.2) + label(276, 80, '只推板', brick) : '') +
        (s > 1 ? ray(141, 90, 58, 90, brick) + label(77, 74, 'fₛ', brick, 16) : '') +
        (s === 3
          ? ray(139, 42, 62, 42, brick) +
            label(96, 29, 'a', brick, 16) +
            label(179, 159, 'a ≤ 0.20g = 2 m/s²', brick, 16)
          : label(176, 159, '最大静摩擦力 0.20mg', edge))
    )
  )
  duet(
    'P05-1',
    '起重机移位与两星绕日',
    '先给每个箭头补上参考系。小车相对地面、地球相对火星，分别要求什么？',
    scene(
      '俯看起重机，桥架向东走 8 m，小车同时向北走 6 m。',
      '桥架的移动和小车沿架的运动互相垂直。',
      '在地面坐标系中首尾相接，连接起点与终点。',
      '两个直角边分别长 8 m 和 6 m，合位移是 10 m。对角线每一段表示 2 m。',
      (s) =>
        r(21, 17, 314, 135, '#e8f2ef') +
        grid(38, 28, 286, 110, 22, 22) +
        rail(24, 14, 336, 8) +
        rail(24, 146, 336, 8) +
        rep(2, (i) =>
          g(
            81 + 144 * i,
            22,
            panel(-7, 0, 14, 124, i ? 'jade' : 'slate') +
              panel(-17, i ? 0 : 108, 34, 16, 'ochre') +
              bead(0, i ? 8 : 116, 4, 'slate')
          )
        ) +
        ray(81, 138, 225, 138, teal) +
        ray(225, 138, 225, 30, blue) +
        label(158, 129, '东 8 m', teal) +
        start(244, 87, '北 6 m', blue) +
        label(51, 134, '起') +
        label(257, 36, '终') +
        (s ? corner(225, 138, -12, -12) + point(81, 138) + point(225, 30, blue) : '') +
        (s > 1 ? ray(81, 138, 225, 30, brick) : '') +
        (s === 3
          ? rep(4, (i) => {
              const x = 81 + (i + 1) * 28.8,
                y = 138 - (i + 1) * 21.6
              return l(x - 3, y - 4, x + 3, y + 4, brick, 2.1)
            }) + label(127, 69, '10 m', brick, 16)
          : '')
    ),
    scene(
      '从轨道面上方看，地球和火星同向绕日。',
      '两星速度都沿各自轨道的切线。图中只示一个可能位置。',
      '把两支速度矢量平移到同一起点，比较它们末端的距离。',
      '两速度反向时差的大小最大，对应太阳在两星之间且三者共线。',
      (s) => {
        const a = s === 3 ? 180 : 116,
          [x, y] = xy(104, 88, 64, a)
        return (
          sky(360, 174) +
          ringAt(104, 88, 40, '#568892') +
          ringAt(104, 88, 64, '#6c8c9e') +
          bead(104, 88, 12, 'ochre') +
          l(152, 92, 180, 103, ice, 1.2) +
          l(x - 6, y - 3, s === 3 ? x - 11 : x - 23, y - 9, peach, 1.3) +
          globe(144, 88, 9) +
          bead(x, y, 8, 'clay') +
          t(105, 118, '日', sun) +
          t(190, 111, '地', ice) +
          t(s === 3 ? x - 20 : x - 32, y - 6, '火', peach) +
          (s ? rayAt(144, 88, 49, -90, mint) + rayAt(x, y, 38, a - 90, peach) : '') +
          (s > 1
            ? ray(261, 92, 261, 43, mint) +
              rayAt(261, 92, 38, a - 90, peach) +
              (s === 3
                ? ray(296, 130, 296, 43, sun) +
                  dash(261, 43, 296, 43, ivory) +
                  dash(261, 130, 296, 130, ivory)
                : ray(...xy(261, 92, 38, a - 90), 261, 43, sun)) +
              t(263, 154, s === 3 ? '两速度反向' : '比较矢量差', ivory)
            : t(258, 91, '同向绕日', ivory, 16)) +
          (s === 3 ? dash(26, 88, 178, 88, ivory, 1.2) : '')
        )
      }
    )
  )
  function pond(x, y) {
    return g(
      x,
      y,
      crisp(
        f('M-21 1v-4h5v-3h11v4h6v-4h12v3h7v5h-5v3h-29v-2h-7Z', '#247261') +
          f('M-17 -1v-3h9v3h11v-3h9v2h5v3h-34Z', '#8dbe5d') +
          r(-7, 1, 9, 2, '#dce797')
      )
    )
  }
  const fall = (x, y, w, h, c = teal) => curve((u) => [x + w * u, y + h * u * u], 0, 1, c, 2.35, 42)
  duet(
    'P05-2',
    '两次水平发射，两个落点',
    '给每条轨迹标上水平距离和竖直落差。哪些落点可以共用同一段飞行时间？',
    scene(
      '同一点水平发球，两球都落在同一水平地面。',
      '从发射点正下方量到两处落点，分别是 9 m、12 m。',
      '竖直方向都从静止起落过同一高度，飞行时间相等。',
      '等时间内水平位移之比是初速度之比，12∶9 = 4∶3。',
      (s) =>
        bay(125) +
        platform(23, 125, 337) +
        panel(42, 46, 12, 79, 'slate') +
        panel(28, 39, 39, 8, 'sand') +
        bead(48, 31, 7, 'ochre') +
        ray(58, 31, 114, 31) +
        bead(228, 125, 5, 'azure') +
        bead(288, 125, 5, 'clay') +
        span(48, 228, 144, '乙 9 m', blue) +
        label(290, 158, '甲 12 m', brick) +
        (s ? dash(48, 31, 48, 125) + rise(23, 31, 125, 'h', edge, 8) + dash(48, 125, 288, 125, edge) : '') +
        (s > 1
          ? fall(48, 31, 180, 94, blue) +
            fall(48, 31, 240, 94, brick) +
            rep(
              3,
              (j) =>
                point(48 + (j + 1) * 45, 31 + 94 * ((j + 1) / 4) ** 2, blue) +
                point(48 + (j + 1) * 60, 31 + 94 * ((j + 1) / 4) ** 2, brick)
            )
          : '') +
        (s === 3
          ? rep(3, (i) =>
              l(
                93 + 45 * i,
                31 + 94 * ((i + 1) / 4) ** 2,
                108 + 60 * i,
                31 + 94 * ((i + 1) / 4) ** 2,
                edge,
                1.5,
                '3 3'
              )
            ) +
            rep(5, (i) => l(48 + 60 * i, 121, 48 + 60 * i, 132, brick, 1.8)) +
            label(242, 26, 'v甲 ∶ v乙 = 4 ∶ 3', brick, 16)
          : '')
    ),
    scene(
      '青蛙从同一位置水平跃向高低不同的两片荷叶。',
      '甲叶水平距 1 m、落差 0.2 m。乙叶水平距 2 m、落差 0.8 m。',
      '由落差比 1∶4 求时间比 1∶2，再和水平距离比对照。',
      '乙的距离和时间都加倍。两次的初速度相等，轨迹前段重合。',
      (s) =>
        r(0, 137, 360, 37, '#c8e9e4') +
        rep(12, (i) => r((i * 127) % 325, 142 + (i % 4) * 6, 22, 2, white)) +
        panel(25, 41, 39, 104, 'sand') +
        pond(49, 38) +
        bead(46, 29, 9, 'jade') +
        bead(54, 24, 6, 'jade') +
        dot(56, 22, 2, ink) +
        pond(169, 62) +
        pond(289, 134) +
        label(163, 84, '甲', teal) +
        label(290, 158, '乙', blue) +
        (s
          ? dash(49, 38, 311, 38) +
            rise(192, 38, 62, '0.2 m', teal, 8) +
            rise(312, 38, 134, '0.8 m', blue, -9) +
            span(49, 169, 105, '1 m', teal) +
            span(49, 289, 139, '2 m', blue)
          : ray(70, 38, 125, 38, teal)) +
        (s > 1
          ? fall(49, 38, 120, 24) +
            dash(169, 38, 169, 62) +
            label(115, 22, 't', teal, 16) +
            label(287, 25, '2t', blue, 16)
          : '') +
        (s === 3
          ? curve((u) => [49 + 240 * u, 38 + 96 * u * u], 0.5, 1, blue) +
            point(169, 62) +
            point(289, 134, blue)
          : '')
    )
  )
  duet(
    'P05-3',
    '离开平台后的两种飞行',
    '将初速度拆成水平和竖直两支箭头。每道题中，哪些量已知相同？',
    scene(
      '两块冰从同一高度同时飞出，初速度方向不同。',
      '两支初速度的竖直分量相同，水平分量不同。',
      '把竖直运动单独画出来，初始高度和竖直初速度均相同。',
      '竖直位置随时间的关系相同，两块冰同时落地。',
      (s) => {
        const root = 3
        return (
          bay(142) +
          rail(20, 142, 340) +
          panel(30, 88, 28, 54, 'slate') +
          panel(37, 70, 20, 18, 'azure') +
          ray(48, 79, 98, 29, teal) +
          ray(48, 79, 138, 29, brick) +
          (s
            ? dash(98, 29, 98, 79) +
              dash(138, 29, 138, 79) +
              dash(48, 29, 138, 29) +
              rise(25, 29, 79, '', teal, -5) +
              label(72, 17, '同一竖直分量', blue)
            : '') +
          (s > 1
            ? rep(2, (i) =>
                curve(
                  (z) => [48 + (i ? 90 : 50) * z, 79 - 50 * z + ((63 + 50 * root) * z * z) / (root * root)],
                  0,
                  root,
                  i ? brick : teal,
                  2.1,
                  42
                )
              )
            : '') +
          (s === 3
            ? rep(2, (i) => point(48 + (i ? 90 : 50) * root, 142, i ? brick : teal, 5)) +
              label(245, 163, '同一时刻', brick)
            : label(253, 124, '水平冰面', edge))
        )
      }
    ),
    scene(
      '两粒谷物从一处飞出，甲水平飞出，乙斜向上飞出。',
      '出发点和落地点都相同。甲的初速度没有竖直分量。',
      '两粒在各自最高点只剩水平速度。乙先上升，在空中停留更久。',
      '同样的水平射程内甲用时更短，所以甲在最高点更快。',
      (s) =>
        bay(132) +
        platform(20, 132, 338) +
        panel(34, 78, 29, 54, 'sand') +
        bead(61, 71, 6, 'ochre') +
        point(300, 132, brick, 5) +
        ray(61, 71, 141, 71, teal) +
        ray(61, 71, 61 + 80 * Math.sqrt(61 / 189), 71 - (80 * Math.sqrt(61 / 189) * 128) / 239, brick) +
        label(160, 71, '甲', teal) +
        label(114, 36, '乙', brick) +
        (s ? span(61, 300, 148, '同一水平射程') + dash(61, 71, 61, 132) : '') +
        (s > 1
          ? fall(61, 71, 239, 61, teal) +
            curve((u) => [61 + 239 * u, 71 - 128 * u + 189 * u * u], 0, 1, brick) +
            point(61 + (239 * 64) / 189, 71 - 4096 / 189, brick)
          : '') +
        (s === 3
          ? ray(142, 49.33, 142 + 80 * Math.sqrt(61 / 189), 49.33, brick) +
            label(242, 36, 'v甲 > v乙', ink, 16)
          : '')
    )
  )

  function gear(x, y, z, n, c, turn = 0) {
    const [a, b, d, e, h] = pal(c)
    return g(
      x,
      y,
      rep(n, (i) => g(0, 0, r(-3.2, -z - 2.6, 6.4, 6, a) + r(-2, -z - 1.5, 4, 6, e), (i * 360) / n + turn)) +
        o(0, 0, z - 2.5, d, a, 2) +
        o(0, 0, z - 6, ivory, b, 2) +
        rep(6, (i) => g(0, 0, panel(-3, -z + 6, 6, z - 3, c), 60 * i)) +
        o(0, 0, z * 0.29, h, a, 1.8) +
        wheel(0, 0, 4, 'slate')
    )
  }
  duet(
    'P06-1',
    '啮合齿轮和旋转手绢',
    '一处是齿面接触，一处是同一块手绢。在一小段时间内，各自受什么约束？',
    scene(
      '小、大齿轮的节圆半径分别为 r 和 3r。',
      '两条虚线节圆在同一点相切。观察该点到两个转轴的距离。',
      '啮合处没有相对滑动，两轮节圆在切点的线速度相同。',
      '由 ω小 r = ω大 · 3r，角速度大小之比为 3∶1，方向相反。',
      (s) =>
        gear(103, 84, 21, 12, 'ochre', 15) +
        gear(187, 84, 63, 36, 'jade') +
        rep(2, (i) => arc(i ? 187 : 103, 84, i ? 63 : 21, 0, 360, edge, 1.35, '3 3')) +
        label(99, 121, 'r', brick, 16) +
        label(188, 119, '3r', teal, 16) +
        (s ? l(103, 84, 124, 84, brick, 2.5) + l(124, 84, 187, 84, teal, 2.5) + mark(124, 84, 9) : '') +
        (s > 1 ? ray(124, 84, 124, 37, blue) + label(104, 29, 'v', blue, 16) : '') +
        (s === 3
          ? arcArrow(103, 84, 33, 263, 125, brick) +
            arcArrow(187, 84, 74, -70, 70, teal) +
            label(297, 88, '3 ∶ 1', brick, 18)
          : label(294, 88, '节圆', edge))
    ),
    scene(
      '手绢绕中心转动，近、远标记分别离中心 d 和 √3d。',
      '两枚标记固定在同一块绷紧的手绢上。',
      '同一时间转过相同角度，所以两点的角速度相同。',
      '由 a = ω²r 得到远点与近点的向心加速度之比为 √3∶1。',
      (s) => {
        const R = 36 * Math.sqrt(3)
        return (
          g(
            128,
            86,
            panel(-67, -67, 134, 134, 'azure') +
              r(-57, -57, 114, 114, '#c6e6e2') +
              rep(
                8,
                (i) => r(-53 + 14 * i, -57, 5, 114, '#abd7d3') + r(-57, -53 + 14 * i, 114, 5, '#b6dad5')
              ),
            -12
          ) +
          dot(128, 86, 4, ink) +
          l(92, 86, 128 + R, 86, ink) +
          bead(92, 86, 6, 'clay') +
          bead(128 + R, 86, 6, 'ochre') +
          label(115, 75, 'd', brick, 15) +
          l(147, 52, 153, 81, blue, 1.35) +
          label(146, 47, '√3d', blue, 15) +
          arcArrow(128, 86, 76, -48, 33) +
          (s ? ringAt(128, 86, 36, brick) + ringAt(128, 86, R, teal) : '') +
          (s > 1
            ? arcArrow(128, 86, 36, 180, 239, brick) +
              arcArrow(128, 86, R, 0, 59, teal) +
              label(274, 52, '同一角速度')
            : '') +
          (s === 3
            ? ray(92, 86, 116, 86, brick) +
              ray(128 + R, 86, 128 + R / 3, 86, teal) +
              label(273, 111, '√3 ∶ 1', brick, 18)
            : label(272, 111, '向心加速度 ？', edge))
        )
      }
    )
  )
  function summit(s, inside) {
    const x = 172,
      y = 145,
      R = 91,
      top = y - R
    return (
      bay(151) +
      arc(x, y, R, 195, 345, ink, 7) +
      arc(x, y, R, 195, 345, '#85abae', 3) +
      (inside
        ? crate(x, top + 26, 37, 22, 'ochre')
        : wheel(x - 19, top - 10, 7) +
          wheel(x + 19, top - 10, 7) +
          g(
            x,
            top - 10,
            p('M-19 0L-9 -12H9L19 0M-9 -12L4 0H-19', edge, 4) +
              panel(-10, -18, 21, 9, 'clay') +
              bead(-4, -28, 7, 'azure')
          )) +
      dash(x, top, x, y) +
      point(x, y) +
      label(195, 151, 'O') +
      label(inside ? 140 : 150, inside ? 96 : 119, 'R') +
      ray(207, inside ? 69 : 31, 277, inside ? 69 : 31) +
      label(295, inside ? 75 : 36, 'v', teal, 16) +
      (s ? mark(x, top, 8) + label(76, 35, inside ? '内侧' : '外侧', edge) : '') +
      (s > 1
        ? ray(x - 8, inside ? 79 : 48, x - 8, inside ? 135 : 104, brick) +
          label(139, inside ? 124 : 93, 'mg', brick) +
          (s === 2
            ? ray(x + 8, inside ? 66 : 47, x + 8, inside ? 106 : 7, blue) +
              label(195, inside ? 105 : 22, 'N', blue)
            : '')
        : '') +
      (s === 3
        ? l(242, 131, 329, 131, gray, 1.6) +
          l(283, 131, inside ? 329 : 242, 131, teal, 4) +
          point(283, 131, teal, 5) +
          label(300, 113, '临界 N = 0', blue, 14) +
          label(280, 157, inside ? 'v ≥ √(gR)' : 'v ≤ √(gR)', brick, 15)
        : '')
    )
  }
  duet(
    'P06-2',
    '最高点的接触面在哪一侧',
    '假设接触处仍有挤压，画出物体受到的支持力。它与从最高点指向圆心的方向有何关系？',
    scene(
      '摩托车从拱形赛道的外侧经过最高点。',
      '圆心在下方，轮胎与赛道的接触点也在车下方。',
      '取向心为正，mg − N = mv²/R。赛道只能从下方推车。',
      '令 N ≥ 0，可知 v ≤ √(gR)。等号对应刚好不受支持力。',
      (s) => summit(s, false)
    ),
    scene(
      '滑块沿光滑竖直圆轨道的内侧经过最高点。',
      '轨道在滑块上面，圆心仍在下方。',
      '重力和轨道压力都指向圆心，mg + N = mv²/R。',
      '由 N ≥ 0 得 v ≥ √(gR)。更慢时无法保持接触。',
      (s) => summit(s, true)
    )
  )
  duet(
    'P07-1',
    '轨道计时与月面称重',
    '把观测到的量标在图上。绕行和称重分别提供了哪个物体的运动或受力信息？',
    scene(
      '探测器绕行星做圆周运动，已知轨道半径 r 和周期 T。',
      '把半径从行星中心量到探测器，区分行星与探测器。',
      '万有引力提供向心力。等式两边各有一个探测器质量 m。',
      '约去 m 后可求行星质量 M = 4π²r³/(GT²)。',
      (s) =>
        sky(360, 174) +
        ringAt(99, 87, 65, '#77afc3') +
        globe(99, 87, 24) +
        orbiter(164, 87, 0.73, 90) +
        arcArrow(99, 87, 65, -165, -65, mint) +
        t(56, 25, 'T', mint, 16) +
        (s
          ? l(99, 87, 164, 87, ivory, 1.6) +
            dot(99, 87, 3, ivory) +
            t(136, 76, 'r', sun, 16) +
            t(99, 136, 'M', ice, 16) +
            t(181, 64, 'm', peach, 16)
          : '') +
        (s > 1
          ? ray(159, 97, 124, 97, peach) +
            t(264, 57, s === 3 ? 'GM / r²' : 'GMm / r²', ice, 17) +
            t(264, 86, s === 3 ? '= 4π²r / T²' : '= m · 4π²r / T²', ice, 16)
          : t(264, 89, '一周计时', ice, 16)) +
        (s === 3 ? ringAt(99, 87, 29, sun) + t(264, 126, 'M = 4π²r³/(GT²)', sun, 16) : '')
    ),
    scene(
      '钩码静止悬挂在月面弹簧秤下，示数为 W。',
      '已知月球半径 R 和引力常量 G，弹簧秤测的是力。',
      '月面重力即万有引力，等式 W = GMm/R² 仍含两个质量。',
      '要得到 M = WR²/(Gm)，还得知道钩码质量 m。',
      (s) =>
        sky(360, 174) +
        globe(83, 92, 52, true) +
        panel(196, 13, 90, 10, 'slate') +
        l(241, 23, 241, 35, ivory, 2) +
        panel(224, 34, 34, 57, 'ochre') +
        r(230, 39, 22, 46, ivory) +
        rep(8, (i) => r(231, 42 + 5 * i, i % 2 ? 7 : 11, 1, edge)) +
        p('M252 66H238L252 61Z', brick, 1, orange) +
        l(241, 91, 241, 108, ivory, 2) +
        panel(221, 107, 40, 30, 'slate') +
        t(277, 70, 'W', sun, 16) +
        (s
          ? l(83, 92, 135, 92, ivory, 4) +
            l(83, 92, 135, 92, ink, 2) +
            point(83, 92, ink, 3.5) +
            label(108, 83, 'R', ink, 16) +
            label(78, 116, 'M', ink, 16)
          : '') +
        (s > 1 ? ray(241, 119, 241, 164, peach) + t(174, 164, 'W = GMm/R²', ice, 15) : '') +
        (s === 3 ? mark(241, 122, 25, sun) + t(294, 127, 'm ？', sun, 16) : '')
    )
  )
  duet(
    'P07-2',
    '转移轨道的起点与圆轨道速度',
    '两次速度比较中，哪些位置重合，哪些半径不同？先标出比较的两个状态。',
    scene(
      '飞船从低圆轨道的切点进入转移椭圆。',
      '点火处是转移轨道的近地点。星球中心是椭圆的一个焦点。',
      '比较切点处所需向心力和引力，先让速率超过原圆轨道速率。',
      '沿运动方向增加速度，飞船在切点后飞向更高处。',
      (s) => {
        const a = 95,
          c = 50,
          b = Math.sqrt(a * a - c * c)
        return (
          sky(360, 174) +
          globe(112, 87, 20) +
          ringAt(112, 87, a - c, '#95ccc9') +
          ellipse(162, 87, a, b, 'none', peach) +
          orbiter(67, 87, 0.72, 90) +
          t(112, 121, '地球', ice) +
          t(291, 42, '转移椭圆', peach) +
          t(288, 140, '低圆轨道', mint) +
          l(245, 134, 153, 111, mint, 1.1, '4 3') +
          (s ? mark(67, 87, 17, sun) + t(50, 133, '近地点', sun) : '') +
          (s > 1 ? ray(67, 83, 67, 41, mint) + t(40, 56, 'v₀', mint) : '') +
          (s === 3
            ? ray(67, 41, 67, 41 - 42 * (Math.sqrt(2 - (a - c) / a) - 1), sun) + t(48, 30, 'Δv', sun)
            : '')
        )
      }
    ),
    scene(
      '同一地球的两颗卫星分别在内、外圆轨道上运行。',
      '从地心量起，外轨半径为内轨半径的 4 倍。',
      '对两颗卫星分别写出向心力关系，约去卫星质量。',
      'v = √(GM/r)。外轨半径变为四倍，速率是内轨的一半。',
      (s) =>
        sky(360, 174) +
        ringAt(97, 87, 72, '#94c4d1') +
        ringAt(97, 87, 18, '#94c4d1') +
        globe(97, 87, 11) +
        orbiter(115, 87, 0.36, 90) +
        orbiter(25, 87, 0.5, 90) +
        (s ? l(25, 87, 115, 87, ivory, 1.2) + t(56, 78, '4r', sun) + t(107, 68, 'r', sun) : '') +
        (s > 1
          ? rep(3, (i) => l(43 + i * 18, 83, 43 + i * 18, 91, sun, 1.7)) +
            t(258, 63, 'GM / r² = v² / r', ice, 16) +
            t(258, 93, 'v = √(GM / r)', ice, 16)
          : t(257, 92, '比较运行速率', ice, 15)) +
        (s === 3
          ? ray(115, 87, 115, 35, mint) +
            ray(25, 87, 25, 113, peach) +
            t(258, 132, 'v外 ∶ v内 = 1 ∶ 2', sun, 16)
          : '')
    )
  )
  function horse(x, y) {
    return g(
      x,
      y,
      tile(
        -36,
        -46,
        [
          '....................0..0',
          '...................04040',
          '..................014440',
          '.................01134040',
          '.................01234440',
          '................0112343330',
          '...00000000000000123433000',
          '..034443333333332233330',
          '..04333333333333323320',
          '.03233222222222222220',
          '021223222222222221110',
          '01.02211111111111210',
          '01.02100......002210',
          '0..0210........0210',
          '.00220.........0210',
          '.0220..........00220',
          '.020............0210',
          '.010.............010',
          '.0000............0000',
        ],
        pal('sand'),
        2.45
      ) + r(6, -30, 5, 12, '#9d4c29')
    )
  }
  duet(
    'P08-1',
    '马车的牵引和起重机的提升',
    '把拉力和速度箭头画在一起。马车与货箱都在加速，各题中保持不变的量是什么？',
    scene(
      '马车在水平直路上加速，牵引功率保持不变。',
      '牵引功率恒定，阻力大小也不变。留意正在增大的量。',
      '由 F = P/v 看牵引力随速度的变化。加速度还要扣除阻力。',
      '牵引力下降，阻力不变，因而加速度逐渐减小。',
      (s) =>
        s < 2
          ? road(128) +
            cart(113, 127, 'sand', '', 1.55) +
            l(146, 104, 213, 106, edge, 3) +
            horse(230, 126) +
            ray(205, 53, 309, 53, teal) +
            label(252, 38, '加速', teal) +
            label(112, 57, 'P 恒定') +
            (s ? ray(76, 111, 26, 111, brick) + label(55, 91, 'f 不变', brick) : '')
          : axes(51, 138, 325, 17, 'v', 'F', 38, 24) +
            curve((u) => [51 + u, 138 - 4800 / u], 44, 249, teal, 2.7) +
            l(51, 119, 304, 119, brick, 2) +
            t(38, 124, 'f', brick, 16) +
            label(194, 47, 'F = P / v', teal, 16) +
            (s === 3
              ? rep(2, (i) => {
                  const u = i ? 161 : 64
                  return ray(51 + u, 119, 51 + u, 138 - 4800 / u, blue)
                }) + label(245, 91, '差变小', blue)
              : '')
    ),
    scene(
      '起重机从静止开始匀加速提升货箱。',
      '加速度向上且不变，初速度为零。',
      '绳的拉力 T = m(g + a) 保持不变，货箱速度 v = at。',
      'P = Tv = m(g + a)at，是一条通过原点的直线。',
      (s) =>
        s < 2
          ? bay(143, true) +
            panel(42, 20, 263, 11, 'slate') +
            panel(53, 26, 14, 118, 'slate') +
            pulley(172, 40, 15) +
            p('M67 40H157V99', edge, 2.6) +
            crate(157, 132, 62, 36, 'sand') +
            ray(215, 123, 215, 56) +
            label(249, 76, '加速', teal) +
            (s ? dash(118, 133, 286, 133) + start(232, 125, 'v₀ = 0', brick) : '')
          : axes(55, 137, 321, 18, 't', s === 3 ? 'P' : 'v', 40, 22) +
            l(55, 137, 275, 39, s === 3 ? brick : teal, 3) +
            label(145, 53, s === 3 ? '斜率 m(g+a)a' : '斜率 a', s === 3 ? brick : teal, 15) +
            (s === 3
              ? point(55, 137, brick, 5) + label(255, 112, 'P = T · at', brick, 16)
              : label(255, 112, 'v = at', teal, 16))
    )
  )
  // 沿用岛上旅人的帽沿、外套和围巾。背部贴住靠垫，座位的水平推力从接触处画起。
  function seatedStudent() {
    return tile(
      94,
      50,
      [
        '....00000000',
        '...0556666550',
        '..05555555550',
        '..07777777770',
        '.000000000000000',
        '..01111333330',
        '..01133333030',
        '...0133333030',
        '...0133333330',
        '....00333330',
        '...04400000',
        '..044444440',
        '.0002222230',
        '01207722230',
        '01207272230',
        '01202272030',
        '01201277700000',
        '01200122773330',
        '012220000000000000',
        '0112222222111111110',
        '0112222211188888810',
        '0111111111111118810',
        '.000000000000018810',
        '..............18810',
        '..............18810',
        '..............18810',
        '..............11810',
        '..............0000000',
        '..............01111110',
        '..............018888110',
        '..............000000000',
      ],
      [ink, '#334b60', '#138775', '#ffd49e', '#c64d2c', '#e69a32', '#ffe586', '#59c49d', '#49729b'],
      2
    )
  }
  duet(
    'P08-2',
    '座位推人和滑板下坡',
    '在起点和终点标出高度与速率。题目要的是哪一个力所做的功？',
    scene(
      '质量 50 kg 的乘客随列车由静止加速。',
      '始末位置等高。列车的末速度为 144 km/h。',
      '按 3.6 换算速度。水平位移上只有座位对学生做功。',
      'W = ½ × 50 × 40² J = 40 000 J，即 40 kJ。',
      (s) =>
        bay(135) +
        rail(12, 136, 349) +
        panel(22, 20, 316, 105, 'jade') +
        r(30, 28, 300, 86, ivory) +
        rep(
          3,
          (i) =>
            panel(42 + i * 96, 35, 84, 48, 'slate') +
            r(47 + i * 96, 40, 74, 38, '#cce9ed') +
            (i === 1
              ? p('M177 71l21 -21m-9 21l20 -20', white, 3)
              : p(`M${51 + i * 96} 73l8 -8m2 8l8 -8`, white, 2))
        ) +
        rep(4, (i) => wheel(51 + i * 85, 129, 7)) +
        panel(87, 96, 43, 10, 'slate') +
        panel(84, 66, 10, 39, 'slate') +
        seatedStudent() +
        label(71, 58, '50 kg') +
        ray(242, 68, 309, 68) +
        label(274, 56, s > 1 ? '40 m/s' : '144 km/h', teal, 15) +
        (s
          ? dash(145, 98, 247, 98, blue) + dash(296, 98, 316, 98, blue) + label(273, 103, '等高', blue)
          : '') +
        (s > 1
          ? l(94, 81, 162, 81, ivory, 4.8) + ray(94, 81, 162, 81, brick) + label(160, 68, 'F', brick, 15)
          : '') +
        (s === 3
          ? ray(148, 98, 217, 98, teal) +
            label(191, 112, '位移', teal, 13) +
            label(199, 159, '座位做功 40 kJ', brick, 16)
          : '')
    ),
    scene(
      '人和滑板共 50 kg，从高 5 m 处由静止滑下。',
      '到达坡底时速率为 8 m/s。只有重力与摩擦力做功。',
      '初始重力势能为 2 500 J，坡底动能为 1 600 J。',
      '两者相差 900 J，这部分就是克服摩擦力做的功。',
      (s) =>
        s < 2
          ? bay(140) +
            p('M46 54L260 140H335', edge, 5) +
            g(
              84,
              68,
              panel(-21, -9, 42, 6, 'clay') + wheel(-14, -3, 3) + wheel(14, -3, 3) + walker(0, -9, 1.36),
              21.89
            ) +
            rise(36, 54, 140, '5 m', edge, 10) +
            ray(260, 126, 325, 126) +
            label(292, 113, '8 m/s', teal) +
            (s ? dash(46, 54, 211, 54) + label(193, 42, '由静止开始') + mark(260, 140, 10) : '')
          : label(77, 26, '出发', edge) +
            label(273, 26, '到达', edge) +
            panel(58, 39, 38, 100, 'jade') +
            panel(254, 75, 38, 64, 'azure') +
            rail(32, 139, 323) +
            label(77, 164, '2 500 J', teal) +
            label(273, 164, '1 600 J', blue) +
            dash(96, 39, 294, 39) +
            dash(96, 75, 252, 75) +
            (s === 3
              ? stripe(255, 40, 36, 35, orange) + rise(197, 39, 75, '900 J', brick, -12)
              : rise(197, 39, 75, '差值', gray, -12))
    )
  )
  duet(
    'P08-3',
    '回到台面与碎片落地',
    '先把运动的起止位置配成对。哪些信息会影响重力做功，哪些会影响动能变化？',
    scene(
      '乒乓球离开台面，再回到台面，空气阻力始终存在。',
      '起点和终点的高度相同，阻力沿途都存在。',
      '上升、下降的重力功抵消。阻力每一小段都与运动方向相反。',
      '重力的总功为零，阻力总功为负，末动能小于初动能。',
      (s) =>
        panel(21, 133, 318, 11, 'jade') +
        panel(38, 144, 12, 20, 'slate') +
        panel(310, 144, 12, 20, 'slate') +
        curve((u) => [45 + 276 * u - 20 * u * u, 125 - 354 * u * (1 - u)], 0, 1, teal, 2.4, 55, '5 4') +
        bead(45, 125, 8, 'ochre') +
        bead(301, 125, 8, 'ochre') +
        (s ? dash(45, 125, 301, 125) + label(177, 115, '同高', blue) : '') +
        (s > 1
          ? rep(3, (i) => {
              const u = 0.23 + i * 0.27,
                x = 45 + 276 * u - 20 * u * u,
                y = 125 - 354 * u * (1 - u)
              return (
                bead(x, y, 7, 'ochre') +
                rayAt(x, y, 42, (Math.atan2(354 * (1 - 2 * u), -276 + 40 * u) * 180) / Math.PI, brick)
              )
            }) + label(238, 26, '阻力', brick)
          : '') +
        (s === 3
          ? ray(45, 125, 78.12, 82.52, blue) +
            ray(275.04, 86.06, 301, 125, blue) +
            label(49, 77, '初速', blue, 14) +
            label(305, 89, '末速', blue, 14) +
            label(180, 164, 'W重 = 0，ΔEₖ < 0', brick, 16)
          : '')
    ),
    scene(
      '三个质量不同的碎片以相同速率向不同方向飞出。',
      '出发高度和初速率相同，飞行中只受重力。',
      '对每块分别写机械能守恒，所有项都有质量因子。',
      '约去 m 后 v² = v₀² + 2gh，三块的末速率相同。',
      (s) =>
        bay(143) +
        rail(20, 143, 340) +
        rock(109, 77, 1.7) +
        rep(3, (i) => {
          const a = [-36, 0, 36][i],
            c = [teal, blue, brick][i],
            z = 44,
            co = Math.cos((a * Math.PI) / 180),
            si = Math.sin((a * Math.PI) / 180)
          const time = (-z * si + Math.sqrt((z * si) ** 2 + 4 * 16 * 76)) / 32
          const at = (u) => [109 + z * co * u, 67 + z * si * u + 16 * u * u]
          return (
            rayAt(109, 67, z, a, c) +
            (s > 1 ? curve(at, 0, time, c, 1.8, 45, '4 3') : '') +
            (s === 3 ? bead(...at(time), 4 + i, 'ochre') : '')
          )
        }) +
        (s ? rise(57, 67, 143, 'h', edge, -10) + dash(57, 67, 109, 67) : '') +
        label(203, 25, s === 3 ? 'v² = v₀² + 2gh' : '初速率相同', ink, 15)
    )
  )
  duet(
    'P08-4',
    '两接触面间的相对运动',
    '用手指沿两个接触面走一遍。接触面本身有没有跟着物块移动？',
    scene(
      '滑块和板同向前进，块走 5 m，板走 3 m 后共速。',
      '两段位移从同一条参考线量起，摩擦力大小为 4 N。',
      '滑块比板多走的部分是接触面间的相对路程。',
      '相对路程为 5 − 3 = 2 m，产生的热量为 4 × 2 = 8 J。',
      (s) =>
        rail(12, 137, 348) +
        shelf(157, 121, 335, 16, 'sand') +
        crate(293, 121, 47, 34, 'jade') +
        dash(43, 29, 43, 136) +
        ray(43, 51, 293, 51) +
        ray(43, 90, 193, 90, blue) +
        label(168, 38, '块 5 m', teal) +
        label(118, 80, '板 3 m', blue) +
        (s ? dash(193, 71, 193, 121, blue) + dash(293, 51, 293, 87, teal) : '') +
        (s > 1 ? span(193, 293, 66, s === 3 ? '2 m' : '相对路程', brick) : '') +
        (s === 3
          ? l(193, 121, 293, 121, brick, 3.3) + label(190, 165, 'Q = 8 J', brick, 16)
          : label(190, 165, 'f = 4 N', edge))
    ),
    scene(
      '物块沿固定斜道上滑 3 m，再滑回出发点。',
      '上、下行的摩擦力大小分别为 4 N 和 2 N。',
      '摩擦生热按两程分别算，用每一段的相对路程。',
      '上行生热 12 J，下行生热 6 J，两段相加得到 18 J。',
      (s) =>
        g(
          58,
          139,
          rail(0, 0, 254) + crate(22, 0, 37, 25, 'ochre') + tint(0.58, crate(232, 0, 37, 25, 'ochre')),
          -23
        ) +
        ray(72, 83, 235, 13, teal) +
        ray(266, 81, 103, 151, blue) +
        label(113, 43, '上行 3 m', teal) +
        label(238, 126, '下行 3 m', blue) +
        (s
          ? ray(183, 57, 131, 79, brick) +
            ray(157, 115, 183, 104, brick) +
            label(111, 88, '4 N', brick) +
            label(221, 97, '2 N', brick)
          : '') +
        (s > 1
          ? r(37, 25, 60, 5, brick) +
            r(273, 156, 30, 5, blue) +
            label(67, 20, '12 J', brick, 16) +
            label(288, 151, '6 J', blue, 16)
          : '') +
        (s === 3
          ? r(150, 142, 60, 5, brick) + r(210, 142, 30, 5, blue) + label(177, 165, '合计 18 J', edge, 16)
          : '')
    )
  )
})()
;
// contrasts-fields.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    tint,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    arcArrow,
    panel,
    shelf,
    rotor,
    sky,
    link,
    joint,
    socket,
    galv,
    res,
    source,
    knife,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    ray,
    ringAt,
    point,
    axes,
    bay,
    field,
    graphDot,
    sine,
  } = duetInk

  // 静电图中的电子用负号标识，正、负号数量只在电荷等分图里表示电量。
  const sign = (x, y, positive = true, k = 6) =>
    g(
      x,
      y,
      o(0, 0, k, positive ? '#ffedcf' : '#e1f1fc', positive ? brick : blue, 1.1) +
        l(-k * 0.55, 0, k * 0.55, 0, positive ? brick : blue, 1.8) +
        (positive ? l(0, -k * 0.55, 0, k * 0.55, brick, 1.8) : '')
    )
  function electroscope(s) {
    return (
      shelf(116, 147, 274, 10, 'sand') +
      p('M141 147V86Q141 71 171 71H219Q249 71 249 86V147Z', edge, 2, '#e6f4f4') +
      panel(175, 63, 40, 13, 'slate') +
      r(191, 40, 8, 65, '#bd8133') +
      r(193, 40, 2, 64, '#ffe699') +
      p(s === 3 ? 'M169 134L195 101L221 134' : 'M190 141L195 101L200 141', edge, 6) +
      p(s === 3 ? 'M169 134L195 101L221 134' : 'M190 141L195 101L200 141', honey, 3) +
      bead(195, 38, 21, 'ochre') +
      bead(85, 38, 25, 'clay') +
      sign(85, 38, true, 10) +
      label(82, 81, '正电球', brick) +
      label(260, 41, '金属顶球') +
      label(283, 132, '箔片') +
      (s ? span(114, 170, 37, '留隙', edge, 21) : '') +
      (s > 1
        ? sign(182, 32, false) +
          sign(185, 46, false) +
          ray(212, 100, 212, 58, blue) +
          label(231, 89, 'e⁻', blue, 16)
        : '') +
      (s === 3 ? sign(167, 134) + sign(223, 134) + label(74, 121, '总电荷 0', teal) : '')
    )
  }
  duet(
    'P09-1',
    '靠近金属球与先后接触',
    '按时间顺序找出各金属体。哪些只是相互靠近，哪些真正接触过？',
    scene(
      '正电球靠近中性验电器。箔片先画出靠近前的状态。',
      '空气间隙仍在，验电器与外界绝缘，电荷只能在内部重新分布。',
      '自由电子移向上端，验电器整体仍然电中性。',
      '上端带负电，两片箔片都因缺电子带正电，相互排斥。',
      electroscope
    ),
    scene(
      '三个相同金属小球，甲、乙、丙依次排列。',
      '先让乙接触甲并分开，再让乙接触丙。每次只看相接的两球。',
      '第一次接触平分 +4 μC，乙带着 +2 μC 进入第二次接触。',
      '第二次总量为 −8 μC，平分后乙和丙各带 −4 μC。',
      (s) =>
        rep(3, (i) => {
          const x = 69 + 111 * i
          const value = [
            ['+4', '0', '−10'],
            ['+4', '0', '−10'],
            ['+2', '+2', '−10'],
            ['+2', '−4', '−4'],
          ][s][i]
          return (
            label(x, 26, '甲乙丙'[i], i === 1 ? brick : edge, 16) +
            bead(x, 80, 26, i === 1 ? 'ochre' : 'slate') +
            label(x, 85, value, ink, 16) +
            panel(x - 19, 107, 38, 7, 'slate')
          )
        }) +
        label(180, 161, '电量单位  μC', gray) +
        (s
          ? arrow(150, 68, 102, 68, teal, 2, 7, '', true) +
            arrow(210, 91, 260, 91, brick, 2, 7, '', true) +
            label(126, 52, '先', teal) +
            label(235, 76, '再', brick)
          : '') +
        (s === 2 ? p('M56 117v4h124v-4', teal, 2) + label(119, 138, '+4 ÷ 2', teal, 15) : '') +
        (s === 3
          ? p('M180 117v4h124v-4', brick, 2) +
            label(244, 138, '−8 ÷ 2', brick, 15) +
            label(102, 138, '乙先得 +2', teal)
          : '')
    )
  )
  const plates = (x, y, w, h) => panel(x, y, w, 8, 'slate') + panel(x, y + h + 8, w, 8, 'slate')
  duet(
    'P09-2',
    '板间油滴和两侧的点电荷',
    '两题都从静止开始。分别圈出加倍的量，再核对所求是加速度还是电场力。',
    scene(
      '带电油滴原来静止在两块水平平行板之间。',
      '板间距、油滴电量和质量不变，只把电压由 U 改为 2U。',
      '先看静止时的平衡，电场力向上且等于重力。',
      '电场力加倍为 2mg，净力向上为 mg，故加速度向上、大小为 g。',
      (s) =>
        plates(66, 19, 215, 116) +
        rise(308, 27, 143, 'd', edge, 11) +
        p('M66 23H38V56M38 114V147H66', edge, 2) +
        galv(38, 85, s === 1 || s === 3 ? '2U' : 'U', 21, teal) +
        l(38, 56, 38, 64, edge, 2) +
        l(38, 106, 38, 114, edge, 2) +
        bead(164, 92, 10, 'ochre') +
        (s === 1 ? mark(38, 85, 26) + label(217, 97, 'q、m 不变', ink) : '') +
        (s > 1
          ? ray(164, 92, 164, 122, brick) +
            ray(164, 92, 164, s === 3 ? 32 : 62, teal) +
            label(191, 122, 'mg', brick) +
            label(199, s === 3 ? 47 : 65, s === 3 ? '2mg' : 'mg', teal)
          : '') +
        (s === 3 ? ray(244, 100, 244, 70, blue) + label(254, 59, 'a = g', blue) : '') +
        label(173, 165, s === 3 ? '加压瞬间' : s === 1 ? '改变电压' : '原平衡状态', edge)
    ),
    scene(
      '两个等量正点电荷左右对称，上方正电小球原来静止。',
      '沿原来的两条连线移远，每一侧距离从 r 增至 2r。',
      '把两支斥力按同一比例缩小。连线方向固定，夹角不变。',
      '每个分力都乘 1/4，合电场力也减至原来的 1/4。',
      (s) =>
        dash(180, 32, 180, 132) +
        rep(2, (j) => {
          const a = j ? 1 : -1,
            x = 180 + a * 62
          return (
            dash(180, 72, x, 113, teal, 1.7) +
            tint(s ? 0.4 : 1, sign(x, 113, true, 10)) +
            (s ? dash(x, 113, 180 + a * 124, 154, brick) + sign(180 + a * 124, 154, true, 10) : '') +
            (s > 1 ? ray(180, 72, 180 - a * 55.8, 35.1, teal) : '') +
            (s === 3 ? ray(180, 72, 180 - a * 13.95, 62.775, brick) : '')
          )
        }) +
        sign(180, 72, true, 7) +
        label(151, 111, 'r', teal, 16) +
        (s
          ? label(288, 123, '2r', brick, 16) + label(53, 64, '虚影为原位', edge, 13)
          : label(180, 151, '等量、同号')) +
        (s > 1 ? label(180, 21, s === 3 ? '合力变为 1/4' : 'F ∝ 1/r²', brick, 15) : '')
    )
  )
  duet(
    'P09-3',
    '试探电荷的读数和塔附近的等势线',
    '在两条直线上选取相同的横坐标，再在两处等势线间各取一格。两次分别在比较什么？',
    scene(
      '同一坐标系中，两条力与电荷量关系的直线都过原点。',
      '取同一个正试探电荷 q₀，a 处的电场力是 b 处的 3 倍。',
      'F = qE。横坐标相同时，比较斜率就是比较对应的纵坐标。',
      'Ea/Eb = Fa/Fb = 3，场强比为 3∶1。',
      (s) =>
        axes(55, 136, 329, 15, 'q', 'F', 50, 24) +
        l(55, 136, 275, 30.4, teal, 2.8) +
        l(55, 136, 305, 96, brick, 2.8) +
        label(288, 32, 'a', teal, 16) +
        label(319, 98, 'b', brick, 16) +
        (s
          ? dash(255, 40, 255, 136) + graphDot(255, 40) + graphDot(255, 104, brick) + t(255, 156, 'q₀')
          : '') +
        (s > 1
          ? dash(55, 40, 255, 40, teal) +
            dash(55, 104, 255, 104, brick) +
            t(33, 45, '3F', teal) +
            t(33, 109, 'F', brick)
          : '') +
        (s === 3 ? label(127, 56, '3 ∶ 1', ink, 17) + mark(255, 40, 9) : '')
    ),
    scene(
      '古塔旁的等势线按相同的电势差逐条描出。',
      '沿法线测相邻等势线间距，a 处约 1 cm，b 处约 3 cm。',
      '相同电势差除以法向距离，得到这一小段的平均场强。',
      'a 处线距更小，局部场强较大。图示只作局部比较。',
      (s) =>
        bay(147) +
        g(
          43,
          144,
          rep(4, (j) => {
            const w = 26 - 4 * j
            return (
              panel(-w / 2, -24 * (j + 1), w, 24, 'sand') +
              p(`M${-w * 0.75} ${-24 * (j + 1) + 4}l${w * 0.75} -10l${w * 0.75} 10Z`, edge, 2, teal)
            )
          }) + l(0, -100, 0, -119, edge, 3)
        ) +
        rep(6, (j) => {
          const x = [93, 117, 149, 193, 249, 321][j]
          return p(`M${x - 8} 27Q${x + 8} 84 ${x - 8} 141`, j % 2 ? teal : blue, 1.8)
        }) +
        point(105, 84) +
        point(285, 84, brick) +
        label(105, 55, 'a', teal, 16) +
        label(285, 70, 'b', brick, 16) +
        (s
          ? span(93, 117, 84, '', teal) +
            span(249, 321, 84, '3 cm', brick, 38) +
            p('M105 102v43', teal, 1.5) +
            label(105, 163, '1 cm', teal, 14)
          : '') +
        (s > 1
          ? rep(2, (i) => l(273 + 24 * i, 79, 273 + 24 * i, 89, brick, 1.6)) +
            label(232, 163, 'E ≈ |Δφ| / Δs', ink, 15)
          : '') +
        (s === 3 ? mark(105, 84, 16) + label(216, 18, 'Ea > Eb', brick, 14) : '')
    )
  )
  duet(
    'P10-1',
    '沿弦移动与跨越等势线',
    '先看电荷从哪儿移到哪儿。两端的电势有何关系？再标出移动电荷的正负。',
    scene(
      '正电荷从曲面上的 A 点沿直线移到同一等势面上的 B 点。',
      'A、B 在同一曲面上，中间的直线路径可以离开这个面。',
      '静电力做功取决于起终两点，写成 q(φA − φB)。',
      '两个端点的电势相等，整段电场力的功为零。',
      (s) => {
        const a = xy(151, 91, 67, -130),
          b = xy(151, 91, 67, 12)
        return (
          o(151, 91, 67, '#e0f1e8', teal, 2.3) +
          ellipse(151, 91, 67, 20, 'none', '#80b7ad') +
          ray(...a, ...b, brick) +
          sign(...a, true, 8) +
          point(...b, brick) +
          label(a[0] - 18, a[1] - 7, 'A') +
          label(b[0] + 24, b[1] + 4, 'B') +
          label(279, 36, '等势面', teal) +
          dash(238, 40, 194, 41) +
          (s ? arc(151, 91, 67, -130, 12, teal, 4) + mark(...a, 12) + mark(...b, 10) : '') +
          (s > 1
            ? label(149, 129, 'φA = φB', teal) +
              dash(256, 94, 332, 94, teal) +
              point(259, 94, teal) +
              point(329, 94, teal) +
              label(259, 81, 'φA', teal) +
              label(329, 81, 'φB', teal)
            : '') +
          (s === 3
            ? l(260, 94, 328, 94, teal, 2.8) +
              label(292, 122, 'Δφ = 0', teal) +
              label(292, 150, 'W = 0', brick, 17)
            : '')
        )
      }
    ),
    scene(
      '电子沿箭头从 6 V 的 a 点移到 2 V 的 b 点。',
      '先后顺序是 a 到 b。电子所带电荷为 −e。',
      '先按起点减终点得到 4 V，再乘带符号的电荷量。',
      'W = (−e) × 4 V = −4 eV，电势能增加 4 eV。',
      (s) =>
        rep(
          3,
          (i) =>
            l(65 + i * 113, 38, 65 + i * 113, s > 1 && i === 1 ? 109 : 137, i === 0 ? teal : blue, 2) +
            t(65 + i * 113, 26, 6 - 2 * i + ' V', i ? blue : teal, 16)
        ) +
        sign(65, 80, false, 12) +
        ray(79, 80, 291, 80, brick) +
        point(291, 80, blue) +
        label(46, 65, 'a') +
        label(310, 66, 'b') +
        (s ? mark(65, 80, 17) + label(105, 63, '−e', blue, 16) : '') +
        (s > 1 ? span(65, 291, 109, '6 V − 2 V = 4 V', edge) : '') +
        (s === 3
          ? ray(159, 51, 111, 51, blue) +
            label(141, 38, '电场力', blue, 13) +
            label(180, 158, 'W = −4 eV', brick, 17)
          : '')
    )
  )
  duet(
    'P10-2',
    '恒压测厚与断电后并联',
    '先沿导线追踪电源。改变条件时，电荷还能通过哪些路径移动？',
    scene(
      '平行板间填满绝缘材料，两极板始终接恒压电源。',
      '材料、面积与电压都不变，仪器测到电荷量减小。',
      '由 C = Q/U，先判断电容变小，再用 C = εS/d。',
      '面积和介电常数固定，电容变小对应板间厚度增大。',
      (s) => {
        const h = s === 3 ? 76 : 46,
          y = 92 - h / 2
        return (
          p(`M68 84V${y - 4}H140M68 100V${y + h + 4}H140`, edge, 2.5) +
          source(68, 92, true, 90, false) +
          label(30, 97, 'U', teal, 16) +
          r(140, y, 126, h, '#f6d395') +
          rep(7, (i) => r(146 + 17 * i, y + 3, 5, h - 6, '#faddae')) +
          plates(140, y - 8, 126, h) +
          label(203, 97, '绝缘层', ink, 15) +
          rise(282, y, y + h, 'd', edge, 12) +
          (s ? label(201, 24, 'Q 减小', brick) + mark(68, 92, 21) : '') +
          (s > 1
            ? ray(127, y - 4, 83, y - 4, teal) +
              ray(83, y + h + 4, 127, y + h + 4, teal) +
              label(180, 159, s === 3 ? 'd 增大' : 'C = Q / U', teal, 16)
            : '')
        )
      }
    ),
    scene(
      '电容相同的两只电容器，一只带电，另一只原来不带电。',
      '电源已移开，再将两只电容器的对应极板连在一起。',
      '连线后两端电压相同。上侧导体的总电荷量仍为 CU。',
      '两只电容器并联后电容为 2C，公共电压是 U/2。',
      (s) =>
        rep(2, (i) => {
          const x = i ? 269 : 91
          return (
            plates(x - 44, 61, 88, 32) +
            l(x, 30, x, 61, edge, 2) +
            l(x, 109, x, 136, edge, 2) +
            label(x, 91, 'C', ink, 16) +
            (s > 1 || !i
              ? rep(
                  s > 1 ? 2 : 4,
                  (j) => sign(x - 28 + 19 * j, 53, true, 5) + sign(x - 28 + 19 * j, 117, false, 5)
                )
              : '') +
            label(x, 21, s === 3 ? 'U / 2' : s === 2 ? 'U′' : i ? '未带电' : '原电压 U', i ? blue : teal)
          )
        }) +
        (s
          ? s === 1
            ? p('M91 30H160M200 30H269M91 136H269', edge, 2.6) + knife(160, 30, false, rust, 40)
            : p('M91 30H269M91 136H269', edge, 2.6) + joint(180, 30) + joint(180, 136)
          : '') +
        (s === 3
          ? dash(179, 41, 179, 63, teal) + dash(179, 99, 179, 125, teal) + label(179, 86, '等电压', teal, 14)
          : '') +
        (s > 1
          ? label(180, 161, s === 3 ? 'CU ÷ 2C = U / 2' : '总电荷量 CU', brick, 15)
          : label(180, 161, '电源已断开', gray))
    )
  )
  duet(
    'P10-3',
    '加速区和偏转区都加长',
    '两幅图都加长了一段距离。它分别与电场方向平行还是垂直？',
    scene(
      '正离子由静止出发，沿电场穿过加速区。',
      '两次加速电压相同，第二段长度是第一段的两倍。',
      '加速区越长，场强越小，但 qEL 始终等于 qU。',
      '两次获得的动能相同，离开加速区的速率不变。',
      (s) =>
        rep(2, (i) => {
          const x = 53,
            y = 47 + 81 * i,
            w = i ? 218 : 109
          return (
            panel(x - 7, y - 25, 7, 50, 'clay') +
            panel(x + w, y - 25, 7, 50, 'azure') +
            sign(x + 15, y, true, 7) +
            ray(x + 30, y, x + (s > 1 ? (i ? 60 : 90) : 86), y) +
            label(x + w / 2, y - 16, i ? '2L' : 'L') +
            label(x + w + 30, y + 5, 'U', blue, 16) +
            (s ? dim(x, y + 29, x + w, y + 29, edge, 4) : '') +
            (s === 3
              ? ray(x + w + 13, y - 15, x + w + 63, y - 15, brick) + label(x + w + 52, y - 22, 'v', brick, 14)
              : '') +
            (s > 1
              ? label(x + (s === 3 ? w / 2 : 79), y + 21, s === 3 ? 'ΔEₖ = qU' : i ? 'E / 2' : 'E', brick)
              : '')
          )
        })
    ),
    scene(
      '离子以水平初速度进入竖直匀强电场。',
      '极板间距和电压不变，沿水平方向把板长从 L 增至 2L。',
      '水平飞行时间加倍，竖直加速度大小不变。图示向下偏转的一种情形。',
      '偏移量与时间平方成正比，第二个出口的偏移量是原来的 4 倍。',
      (s) =>
        plates(63, 25, 230, 106) +
        ray(17, 68, 61, 68, teal) +
        bead(22, 68, 5, 'ochre') +
        label(37, 54, 'v₀', teal, 16) +
        dash(63, 68, 317, 68) +
        dash(178, 33, 178, 139) +
        label(179, 18, '原出口', edge) +
        (s
          ? span(63, 178, 150, 'L', teal, 15) +
            span(178, 293, 150, 'L', blue, 15) +
            rise(320, 33, 139, 'd', edge, 10)
          : '') +
        (s > 1
          ? curve((u) => [63 + 230 * u, 68 + 56 * u * u], 0, 1, brick, 2.4) +
            point(178, 82, brick) +
            label(138, 104, 't', teal) +
            label(251, 87, '2t', blue)
          : '') +
        (s === 3 ? rise(178, 68, 82, 'y', teal, 10) + rise(294, 68, 124, '4y', brick, -12) : '')
    )
  )

  function pencil(x, y, d) {
    return g(
      x,
      y,
      r(0, -d / 2, 157, d, '#2d4b52') +
        r(0, -d / 2 + 2, 157, d * 0.33, '#59767b') +
        r(0, -d / 2 + 3, 157, 2, '#b1c7c4') +
        ellipse(157, 0, d * 0.2, d / 2, '#789496', ink) +
        ellipse(0, 0, d * 0.2, d / 2, '#294048', ink)
    )
  }
  duet(
    'P11-1',
    '圆柱芯和矩形导电膜',
    '垂直于电流方向切一刀。圆柱芯和薄膜各露出什么形状的截面？',
    scene(
      '两根铅笔芯材质、温度、长度相同，粗芯直径是细芯的两倍。',
      '电流沿轴线，单独看垂直轴线切开的圆形端面。',
      '圆形截面积等于 πd²/4。直径加倍后比较两个端面的面积。',
      '面积变为四倍，R = ρL/S，电阻变为原来的 1/4。',
      (s) =>
        rep(2, (i) => {
          const y = i ? 115 : 47,
            d = i ? 36 : 18
          return (
            pencil(47, y, d) +
            rise(27, y - d / 2, y + d / 2, i ? '2d' : 'd', edge, -6) +
            (s ? o(259, y, d / 2, ice, teal, 2) + l(259 - d / 2, y, 259 + d / 2, y, teal, 2) : '') +
            (s > 1
              ? (i
                  ? f('M259 115v-18a18 18 0 0 1 18 18Z', honey) + l(259, 97, 259, 133, teal, 1.6)
                  : o(259, 47, 8, honey, teal, 1.2)) + label(309, y + 6, i ? '4S' : 'S', brick, 16)
              : '')
          )
        }) +
        span(47, 204, 148, '等长 L') +
        (s === 3 ? label(278, 162, 'R粗 = R细 / 4', brick, 15) : ray(88, 76, 155, 76, teal))
    ),
    scene(
      '两片矩形导电膜等长、等宽，电流沿长边。厚度未知。',
      '甲的电阻是乙的一半。观察哪两个尺寸组成通流截面。',
      '矩形截面 S = wt。长度、宽度相同时，电阻与厚度成反比。',
      '甲的电阻减半，通流截面需加倍，甲厚度是乙的两倍。',
      (s) =>
        rep(2, (i) => {
          const h = s === 3 && !i ? 24 : 12,
            y = 58 + 70 * i
          return (
            g(
              66,
              y,
              f('M0 0L29 -20H184L155 0Z', i ? '#a8d8e9' : '#99dbc9') +
                p(`M0 0H155L184 -20V${h - 20}L155 ${h}H0Z`, edge, 1.6, i ? '#629fb4' : '#418f83') +
                p(`M155 0V${h}L184 ${h - 20}V-20Z`, s ? brick : edge, 1.6, s ? peach : ivory) +
                ray(28, -10, 133, -10, ink)
            ) +
            label(39, y + 4, i ? '乙' : '甲', i ? blue : teal, 16) +
            label(288, y + 3, s === 3 ? (i ? 't' : '2t') : i ? 'R' : 'R / 2', brick, 16)
          )
        }) +
        (s ? label(240, 25, '宽 w', teal) : label(168, 24, '电流方向')) +
        (s > 1
          ? dim(261, 38, 261, s === 3 ? 62 : 50, brick, 3) +
            dim(261, 108, 261, 120, brick, 3) +
            l(215, 52, 244, 32, teal, 2) +
            label(180, 162, s === 3 ? 't甲 = 2t乙' : 'S = wt', teal, 16)
          : '')
    )
  )
  function meter(x, y, amp) {
    return g(
      x,
      y,
      panel(-49, -40, 98, 80, amp ? 'azure' : 'slate') +
        r(-42, -33, 84, 48, ivory) +
        arc(0, 12, 37, 210, 330, edge, 1.6) +
        rep(13, (i) =>
          l(...xy(0, 12, 37, 210 + 10 * i), ...xy(0, 12, i % 3 ? 33 : 29, 210 + 10 * i), ink, 1.35)
        ) +
        ray(0, 12, ...xy(0, 12, 34, 330), brick) +
        bead(0, 12, 5, 'slate') +
        socket(-27, 28, 'clay') +
        socket(27, 28, 'slate')
    )
  }
  function convertMeter(s, amp) {
    if (s < 2)
      return (
        meter(88, 85, amp) +
        (amp ? ray(17, 113, 49, 113, teal) : dim(61, 135, 115, 135, blue)) +
        (s === 1
          ? amp
            ? ray(126, 113, 151, 113, teal)
            : dash(61, 121, 61, 141, blue) + dash(115, 121, 115, 141, blue)
          : '') +
        start(163, 47, amp ? '满偏 50 μA' : '满偏 500 μA', edge) +
        start(163, 83, amp ? '内阻 190 Ω' : '内阻 200 Ω', edge) +
        start(163, 123, amp ? '目标 1 mA' : '目标 1.0 V', brick, 16) +
        (s ? mark(118, 80, 10) + span(162, 296, 133, amp ? '总电流' : '总电压', brick) : '')
      )
    const model = amp
      ? link('M33 85H82V44H154M186 44H264V85H328M82 85V120H264V85') +
        joint(82, 85) +
        joint(264, 85) +
        galv(170, 44, 'G', 16) +
        res(170, 120, '', 64) +
        label(170, 21, '50 μA', teal) +
        label(170, 157, s === 3 ? 'R = 10 Ω' : '分流 950 μA', brick, 15) +
        ray(93, 44, 135, 44) +
        ray(94, 120, 133, 120, brick) +
        label(49, 70, '1 mA', edge)
      : link('M35 79H103M137 79H329') +
        galv(120, 79, 'G', 17) +
        res(237, 79, '', 62) +
        label(120, 47, '200 Ω', teal) +
        label(237, 47, s === 3 ? '1 800 Ω' : 'R ？', brick, 16) +
        span(35, 329, 112, '满偏电压 1.0 V') +
        label(180, 156, '总电阻 2 000 Ω', teal)
    return model + (s === 3 ? mark(amp ? 170 : 237, amp ? 120 : 79, amp ? 13 : 19) : '')
  }
  duet(
    'P11-2',
    '一只表头，两种目标量程',
    '对照原表头和改装目标，分别标出满偏时已知的电流与需要测量的量。',
    scene(
      '指针到达满偏位置，准备改装成电压表。',
      '把表头允许通过的电流和目标电压对应到满偏状态。',
      '串联附加电阻分压。整个电压表需要 1.0 V ÷ 500 μA = 2 000 Ω。',
      '扣除表头自身的 200 Ω，应串联 1 800 Ω。',
      (s) => convertMeter(s, false)
    ),
    scene(
      '指针到达满偏位置，准备改装成电流表。',
      '总量程为 1 mA，表头本身只能通过 50 μA。',
      '并联电阻分走 950 μA。两支路电压相等，电流比为 1∶19。',
      '分流电阻应是表头内阻的 1/19，即并联 10 Ω。',
      (s) => convertMeter(s, true)
    )
  )
  function voltAmp(s, inside) {
    const a = inside ? 48 : 153
    return (
      link('M22 56H81M111 56H338') +
      galv(96, 56, 'A', 15) +
      res(224, 56, s && !inside ? '' : 'Rₓ', 62, 'ochre', 0, -17) +
      link(`M${a} 56V120H${(298 + a) / 2 - 15}M${(298 + a) / 2 + 15} 120H298V56`) +
      joint(a, 56) +
      joint(298, 56) +
      galv((a + 298) / 2, 120, 'V', 15) +
      (s
        ? mark(a, 56, 9) + mark(298, 56, 9) + span(a, 298, 16, inside ? '跨两件' : '只跨 Rₓ', teal, 17)
        : '') +
      (s > 1
        ? inside
          ? span(76, 116, 77, 'IRₐ', brick, 19) + span(191, 257, 77, 'IRₓ', teal, 19)
          : ray(153, 70, 153, 110, brick) +
            ray(156, 56, 190, 56, teal) +
            label(125, 96, 'Iᵥ', brick) +
            label(174, 80, 'Iₓ', teal)
        : '') +
      (s === 3
        ? (inside
            ? p('M70 43V33H122V43M70 70v5h52v-5', brick, 1.9)
            : ray(24, 56, 78, 56, blue) + label(46, 43, 'I', blue, 15)) +
          label(180, 160, inside ? 'U / I = Rₓ + Rₐ' : 'I = Iₓ + Iᵥ，U / I < Rₓ', brick, 16)
        : '')
    )
  }
  duet(
    'P11-3',
    '电压表的两根引线接在哪',
    '找出电压表的两个接点，再从电流表沿导线走到分流点。两表各读了哪一段？',
    scene(
      '电流表在分流点之前，电压表只跨待测件。',
      '从电压表的两个接点沿主路看，中间只有 Rₓ。',
      '在分流点分成两支。电流表还计入电压表中的电流。',
      '用总电流去除待测件的电压，所得并联电阻比 Rₓ 小。',
      (s) => voltAmp(s, false)
    ),
    scene(
      '电流表与待测件串联，电压表跨在二者外侧。',
      '电压表的两个接点之间包含表头和待测件。',
      '电流表内阻不能忽略。电压表示数里包含两个串联压降。',
      '用 U/I 得到 Rₓ + Rₐ，比真实阻值偏大。',
      (s) => voltAmp(s, true)
    )
  )
  const pack = (x, y) =>
    g(
      x,
      y,
      panel(-42, -25, 84, 50, 'slate') +
        panel(-30, -32, 16, 8, 'clay') +
        panel(14, -32, 16, 8, 'azure') +
        panel(-33, -17, 66, 34, 'jade') +
        label(-20, 5, '+', ink, 18) +
        label(20, 5, '−', ink, 18) +
        f('M3 -12L-7 1H0L-2 12L8 -2H2Z', sun)
    )
  duet(
    'P12-1',
    '灯的续航与水泵的输出',
    '先区分累计电能和每秒传递的能量。两台装置中，哪些能量计入所求？',
    scene(
      '电池给海岸路灯供电，忽略损耗，电压恒定。',
      '容量 200 A·h 表示电荷量，电池电压为 48 V，路灯功率为 60 W。',
      '用电压乘容量求可用电能，单位为 W·h。',
      '电能为 9 600 W·h。除以 60 W，可连续照明 160 h。图中每格表示 20 h。',
      (s) =>
        sky(360, 174) +
        r(0, 139, 360, 35, '#204a52') +
        rep(15, (i) => r(10 + ((i * 119) % 319), 144 + (i % 5) * 6, 13, 1, '#639197')) +
        pack(82, 102) +
        panel(289, 31, 9, 107, 'slate') +
        panel(243, 24, 55, 9, 'slate') +
        tint(0.29, f('M236 46H266L314 138H184Z', sun)) +
        panel(230, 31, 41, 12, 'ochre') +
        r(234, 42, 33, 4, sun) +
        p('M104 69V57H209V37H230M60 69V52H201V20H249V31', '#90b3bc', 1.6) +
        t(78, 28, '48 V', ice, 16) +
        t(77, 158, '200 A·h', ice, 15) +
        t(250, 91, '60 W', sun, 16) +
        (s ? mark(78, 101, 36, mint) : '') +
        (s > 1 ? ray(120, 93, 227, 93, mint) + t(171, 81, '9 600 W·h', mint, 15) : '') +
        (s === 3 ? rep(8, (i) => r(131 + i * 9, 149, 7, 9, sun)) + t(259, 159, '160 h', sun, 17) : '')
    ),
    scene(
      '水泵电动机输入 100 V、5 A，线圈电阻 2 Ω。',
      '输入来自电源，线圈发热与转轴做功都消耗输入电能。',
      '电功率 UI 是 500 W，热功率 I²R 是 50 W。',
      '扣除线圈发热，机械输出功率为 500 − 50 = 450 W。',
      (s) =>
        panel(114, 46, 107, 75, 'slate') +
        panel(132, 52, 72, 63, 'jade') +
        rep(6, (i) => r(135 + i * 11, 54, 5, 57, '#81cdb9')) +
        panel(216, 76, 66, 13, 'slate') +
        rotor(284, 82, 36, 'azure', 5, 19) +
        link('M26 48H89V66H114M26 118H89V100H114') +
        socket(26, 48, 'clay') +
        socket(26, 118, 'slate') +
        label(53, 78, '100 V', teal) +
        label(54, 101, '5 A', teal) +
        label(166, 88, '2 Ω') +
        (s ? ray(33, 48, 81, 48) + arcArrow(284, 82, 43, -68, 49, blue) : '') +
        (s > 1
          ? label(59, 28, '500 W', teal, 16) +
            ray(166, 121, 166, 143, brick) +
            label(166, 162, '50 W', brick, 16)
          : '') +
        (s === 3 ? arcArrow(284, 82, 47, 57, 119, blue) + label(287, 151, '450 W', blue, 17) : '')
    )
  )
  duet(
    'P12-2',
    '开关通断与电池组串联',
    '分别沿闭合电路走一圈。开关状态和电池组数量改变时，哪些电阻接入了回路？',
    scene(
      '理想电压表跨在电池两端，开关控制 10.0 Ω 的支路。',
      '开路测得 1.50 V，接入负载后端电压为 1.20 V。',
      '负载电流为 0.12 A，内阻上的电压为 1.50 − 1.20 = 0.30 V。',
      '将 0.30 V 除以 0.12 A，得内阻 2.50 Ω。',
      (s) =>
        link('M113 38H67V133H104M139 133H294V38H129M67 85H166M194 85H294') +
        source(121, 38) +
        res(215, 38, 'r', 46, 'slate') +
        joint(67, 85) +
        joint(294, 85) +
        galv(180, 85, 'V') +
        knife(104, 133, s > 0) +
        res(222, 133, '10.0 Ω', 62, 'ochre', 0, 30) +
        label(183, 64, s ? '1.20 V' : '1.50 V', blue) +
        (s ? mark(121, 133, 23) : '') +
        (s > 1 ? label(105, 103, '0.12 A', teal) + ray(67, 97, 67, 130) : '') +
        (s === 3
          ? label(285, 23, '2.50 Ω', brick, 15) + p('M190 26v23h51V26', brick, 1.8, 'none', '4 3')
          : '')
    ),
    scene(
      '比较同一负载分别接一个电池组和两个顺向串联电池组。',
      '两次都接 10 Ω，观测电流依次为 1.0 A、1.5 A。',
      '设一组的电动势为 E、内阻为 r。两组顺向串联，电动势和内阻都加倍。',
      '联立 E = 1.0(10 + r) 和 2E = 1.5(10 + 2r)，得 r = 5 Ω。',
      (s) =>
        rep(2, (i) => {
          const y = 36 + i * 81
          return (
            link(`M73 ${y}H34V${y + 32}H214V${y}H${i ? 174 : 89}`) +
            source(81, y, true, 0, false) +
            (i ? link(`M89 ${y}H158`) + source(166, y, true, 0, false) : '') +
            res(i ? 125 : 150, y, '', 35, 'slate') +
            (i ? res(194, y, '', 24, 'slate') : '') +
            res(124, y + 32, '', 45) +
            label(178, y + 29, '10 Ω', ink) +
            label(272, y + 6, i ? '1.5 A' : '1.0 A', teal, 16) +
            (s ? ray(34, y + 3, 34, y + 30, blue) : '') +
            (s > 1
              ? p(`M62 ${y + 11}v4H${i ? 210 : 172}v-4`, blue, 1.6) +
                label(126, y - 15, i ? '2E，2r' : 'E，r', edge)
              : '') +
            (s === 3 ? r(234, y + 12, i ? 72 : 48, 5, teal) + l(282, y + 10, 282, y + 19, edge, 1.5) : '')
          )
        }) + (s === 3 ? label(275, 152, 'r = 5 Ω', brick, 16) : '')
    )
  )
  duet(
    'P12-3',
    '端电压图上的横移和截距',
    '在图线上标出电压或电流为零的位置。改正漏测的电压或电流时，哪些截距会移动？',
    scene(
      '纵轴是端电压 U，横轴是电流表读到的负载电流 I。',
      '横坐标要加上 U/Rᵥ。先在同一条水平线上标出修正前后的位置。',
      '纵坐标越低，补入的分流越小。将修正后的点重新连线。',
      '当 U = 0 时，修正量也为零。电流轴截距不动。',
      (s) =>
        axes(45, 139, 326, 16, 'I', 'U', 40, 20) +
        l(45, 59, 285, 139, teal, 2.8) +
        (s
          ? rep(s === 1 ? 1 : 3, (i) => {
              const x = 105 + 60 * i,
                y = 79 + 20 * i,
                shift = (139 - y) * 0.75
              return graphDot(x, y) + ray(x + 4, y, x + shift, y, brick) + graphDot(x + shift, y, brick)
            }) + label(170, 62, '+ U / Rᵥ', brick)
          : '') +
        (s > 1 ? l(45, 139 - 240 / 2.25, 285, 139, brick, 2.4) : '') +
        (s === 3 ? mark(285, 139, 10) + label(279, 113, 'U = 0', brick) : '')
    ),
    scene(
      '同一电源的两次测量，保留指定的电压截距和电流截距。',
      '图Ⅰ纵截距为 1.80 V，图Ⅱ横截距为 0.40 A。都串有 2.00 Ω 保护电阻。',
      '在两条轴上各取不受对应电表误差影响的截距，求 E/I₀。',
      '截距之比为 4.50 Ω。减去串联的 2.00 Ω，电源内阻为 2.50 Ω。',
      (s) =>
        axes(64, 133, 342, 14, 'I / A', 'U / V', 48, 23) +
        l(64, 41, 243, 133, teal, 2.7) +
        l(64, 53, 280, 133, brick, 2.7) +
        label(129, 54, 'Ⅰ', teal, 15) +
        label(213, 89, 'Ⅱ', brick, 15) +
        t(49, 45, '1.80', teal, 14, 'end') +
        t(280, 160, '0.40', brick, 14) +
        graphDot(64, 41) +
        graphDot(280, 133, brick) +
        (s ? mark(64, 41, 8) + mark(280, 133, 8) : '') +
        (s > 1 ? dash(64, 41, 280, 133, blue, 2.2) + label(238, 35, 'E / I₀ = 4.50 Ω', blue, 15) : '') +
        (s === 3
          ? r(223, 44, 50, 8, teal) +
            r(273, 44, 40, 8, brick) +
            label(280, 70, '扣 2.00 Ω', brick, 14) +
            label(135, 117, 'r = 2.50 Ω', brick, 15)
          : '')
    )
  )

  duet(
    'P13-1',
    '整环平移和绕直径转动',
    '从磁场方向看圆环。平移与绕直径转动时，迎着磁场的轮廓怎样变化？',
    scene(
      '金属圆环完全处在垂直纸面向里的匀强磁场中。',
      '平移前后环面方向和面积不变，两处都在同一片磁场中。',
      '比较完整回路的磁通量，不能只盯住某一小段导线。',
      '两处磁通量均为 BS，变化量为零，没有持续感应电流。',
      (s) =>
        field(17, 16, 326, 126, true, 9, 4, [
          [154, 53, 202, 72],
          [68, 70, 114, 115],
          [248, 70, 292, 115],
        ]) +
        ringAt(91, 79, 45, ink) +
        ringAt(91, 79, 42, honey) +
        ray(143, 79, 218, 79, teal) +
        label(180, 68, '平移', teal) +
        (s ? arc(270, 79, 45, 0, 360, edge, 2.5, '6 3') : '') +
        (s > 1 ? tint(0.18, dot(91, 79, 41, teal) + dot(270, 79, 41, teal)) : '') +
        (s ? label(92, 86, '原位置') + label(270, 86, '新位置') : '') +
        (s > 1 ? label(91, 112, 'BS', teal) + label(270, 112, 'BS', teal) : '') +
        (s === 3
          ? span(46, 136, 132, '', teal) +
            span(225, 315, 132, '', teal) +
            label(180, 163, 'ΔΦ = 0', brick, 16)
          : label(180, 163, '磁场垂直纸面向里', blue))
    ),
    scene(
      '沿磁场方向观察闭合圆环，虚线标出转轴。',
      '转轴是一条固定直径，圆环从正对磁场开始转过 90°。',
      '迎着磁场的投影由圆变成椭圆，投影面积等于 S cos θ。',
      '转到 90° 时环面与磁场平行，投影面积为零，磁通量从 BS 减到零。',
      (s) =>
        field(14, 18, 332, 118, true, 10, 4, [
          [286, 32, 300, 122],
          [310, 69, 328, 88],
        ]) +
        rep(3, (i) => {
          const x = 66 + 114 * i,
            w = [43, 21.5, 0][i]
          return (
            (s >= 2 && i < 2 ? ellipse(x, 77, w, 43, '#b0e2d6', teal) : '') +
            (i === 0 || s >= 2
              ? i === 2
                ? l(x, 34, x, 120, ink, 4)
                : ellipse(x, 77, w, 43, 'none', ink)
              : '') +
            (s === 3 && i < 2
              ? dash(x, 21, x, 64, rust, 1.6) + dash(x, 89, x, 133, rust, 1.6)
              : dash(x, 21, x, 133, rust, 1.6)) +
            label(x, 155, i === 0 ? '0°' : s > 1 ? (i === 1 ? '60°' : '90°') : '？', edge)
          )
        }) +
        (s === 1 ? arcArrow(65, 77, 51, -81, 22, brick) : '') +
        (s === 3
          ? l(23, 126, 109, 126, teal, 3.4) +
            l(158.5, 126, 201.5, 126, teal, 3.4) +
            point(294, 126, brick, 3.2) +
            label(66, 81, 'BS', teal) +
            label(180, 81, 'BS/2', teal) +
            label(318, 82, '0', brick, 16)
          : '')
    )
  )
  duet(
    'P13-2',
    '真空中的电磁波与单光子激发',
    '一幅图标相邻波峰的间距，另一幅图标能级差。要比较或求出频率，各需哪条关系？',
    scene(
      '两列电磁波都在真空中传播，横向取相同的长度。',
      '甲波长 3 cm，乙波长 3 mm，比较前先统一单位。',
      '同一段 30 mm 内，甲刚好一个周期，乙排下十个周期。',
      '由 c = λν，真空中波速一样，乙的频率为甲的 10 倍。',
      (s) =>
        rep(2, (i) => {
          const y = i ? 120 : 53
          return (
            t(24, y + 4, i ? '乙' : '甲', i ? brick : teal, 16) +
            l(50, y, 310, y, light, 1) +
            sine(50, y, 260, 19, i ? 26 : 260, 0, i ? brick : teal) +
            label(180, y - 27, i ? '3 mm' : s ? '30 mm' : '3 cm', i ? brick : teal)
          )
        }) +
        (s ? span(50, 310, 150, '30 mm', edge, 17) : '') +
        (s > 1 ? rep(11, (i) => l(50 + 26 * i, 141, 50 + 26 * i, 148, brick, 1.6)) : '') +
        (s === 3
          ? point(115, 34, teal, 4.2) +
            rep(10, (i) => point(56.5 + 26 * i, 101, brick, 3.1)) +
            label(296, 29, 'ν乙 = 10ν甲', blue, 14)
          : '')
    ),
    scene(
      '激光提供一个光子，原子核从低能级跃迁到高能级。',
      '能级差为 1.3 × 10⁻¹⁸ J。只吸收一个光子，忽略反冲。',
      '光子能量 hν 等于能级差，频率等于能级差除以 h。',
      '(1.3 ÷ 6.6) × 10¹⁶ Hz，约为 2.0 × 10¹⁵ Hz。',
      (s) =>
        sky(360, 174) +
        rep(2, (i) => l(156, 37 + 88 * i, 327, 37 + 88 * i, ice, 2.7)) +
        sine(21, 90, 104, 11, 31, 0, sun) +
        ray(119, 90, 149, 90, sun) +
        t(75, 63, '一个光子', sun, 15) +
        rep(7, (i) =>
          bead(
            184 + 8 * Math.sin(i * 2.4),
            s === 3 ? 37 + 7 * Math.cos(i * 2.4) : 124 + 7 * Math.cos(i * 2.4),
            5,
            i % 2 ? 'clay' : 'azure'
          )
        ) +
        (s
          ? dim(302, 37, 302, 125, peach) +
            t(252, 75, 'ΔE', peach, 16) +
            t(252, 99, '1.3 × 10⁻¹⁸ J', peach, 14)
          : '') +
        (s > 1 ? ray(184, 112, 184, 47, mint) + t(104, 144, 'hν = ΔE', mint, 16) : '') +
        (s === 3 ? t(250, 153, '2.0 × 10¹⁵ Hz', sun, 16) : '')
    )
  )
})()
;(() => {
  const {
    dim,
    ringAt,
    ink,
    edge,
    gray,
    white,
    teal,
    mint,
    ice,
    blue,
    brick,
    orange,
    honey,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    tint,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    curve,
    xy,
    arc,
    panel,
    tower,
    signalWave,
    flux,
    link,
    joint,
    galv,
    res,
    source,
    knife,
    lamp,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    ray,
    rayAt,
    axes,
    bay,
    field,
    graphDot,
    corner,
    coil,
    sine,
  } = duetInk

  // 磁场和电磁感应。比较电荷符号时，入射点、场向和速度方向全部对齐。
  function polarity(x, y, neg = false, z = 11) {
    return (
      bead(x, y, z, neg ? 'azure' : 'clay') +
      l(x - z * 0.6, y, x + z * 0.6, y, ink, 2.3) +
      (neg ? '' : l(x, y - z * 0.6, x, y + z * 0.6, ink, 2.3))
    )
  }
  duet(
    'P18-1',
    '弯导线和安培力测量',
    '给每段导线标上电流和磁场方向。直线图中，改变的是哪一个量？',
    scene(
      'L 形导线的 ab 段长 2l，bc 段长 l。磁场竖直向上。',
      'ab 与磁场垂直，bc 与磁场平行。电流从 a 流向 c。',
      '分别取两段与磁场垂直的长度，bc 段的贡献为零。',
      '有效长度为 2l，合安培力大小为 2BIl。',
      (s) =>
        rep(6, (i) => ray(39 + 54 * i, 140, 39 + 54 * i, 24, '#73a6b4')) +
        label(321, 28, 'B', blue, 16) +
        panel(76, 110, 148, 8, 'ochre') +
        panel(218, 42, 8, 76, 'ochre') +
        label(65, 120, 'a') +
        label(244, 130, 'b') +
        label(240, 42, 'c') +
        ray(107, 114, 176, 114) +
        ray(222, 97, 222, 62) +
        label(135, 96, 'I', teal, 16) +
        span(78, 222, 144, '2l') +
        rise(255, 42, 114, 'l', edge, 8) +
        (s ? corner(222, 114, -13, -13) + mark(222, 114, 9) : '') +
        (s > 1 ? l(78, 114, 222, 114, brick, 3) + label(283, 61, 'F = 0', blue, 13) : '') +
        (s === 3 ? label(117, 57, '2BIl', brick, 18) + flux(117, 78, false, 8, brick) : '')
    ),
    scene(
      '直导线垂直于磁场，横轴是电流大小，纵轴是安培力大小。',
      '保持磁场和导线长度不变，横轴只改变电流。',
      '截取直线上的两点，斜率为 ΔF/ΔI。',
      'F = BLI，所以 ΔF/ΔI = BL，单位为 N/A。',
      (s) =>
        axes(57, 135, 327, 16, 'I / A', 'F / N', 41, 17) +
        l(57, 135, 303, 33, teal, 2.8) +
        rep(5, (i) => graphDot(98 + i * 41, 118 - i * 17)) +
        (s ? mark(139, 101, 8) + mark(262, 50, 8) : '') +
        (s > 1
          ? p('M139 101H262V50', brick, 1.9, 'none', '5 3') +
            label(198, 122, 'ΔI', brick) +
            label(288, 81, 'ΔF', brick)
          : '') +
        (s === 3
          ? corner(262, 101, -9, -9, brick) +
            ray(159.5, 92.5, 241.5, 58.5, teal) +
            label(139, 52, '斜率 BL', teal, 16)
          : label(131, 45, 'B、L 恒定', edge))
    )
  )
  function entry(s, neg) {
    const h = neg ? -1 : 1
    return (
      field(
        26,
        64,
        308,
        100,
        true,
        8,
        3,
        s === 3 ? (neg ? [[202, 126, 278, 148]] : [[218, 103, 296, 124]]) : []
      ) +
      polarity(180, 64, neg) +
      ray(180, 20, 180, 52, blue) +
      label(205, 37, 'v', blue, 16) +
      label(83, 43, neg ? '电子' : '正电小球', neg ? blue : brick) +
      (s ? mark(180, 64, 17) + label(286, 36, 'B 入纸面', blue) : '') +
      (s > 1
        ? dash(85, 64, 275, 64, edge) +
          ray(180, 64, 180 + 71 * h, 64, brick) +
          label(180 + 59 * h, 52, 'F', brick, 15)
        : '') +
      (s === 3
        ? neg
          ? arc(109, 64, 71, 0, 71, teal, 2.8) +
            rayAt(...xy(109, 64, 71, 49), 32, 139, teal) +
            label(243, 142, '速率不变', teal)
          : corner(180, 64, 12, 12) + ray(180, 64, 180, 115, blue) + label(258, 118, '磁场力向右', brick)
        : '')
    )
  }
  duet(
    'P18-2',
    '同一入射点的两种电荷',
    '先照图画出速度和磁场方向，再把电荷符号写在粒子旁。哪些条件相同，哪一项变了？',
    scene(
      '正电小球在纸面内向下运动，磁场垂直纸面向里。',
      '对齐运动箭头和叉号，题目只问磁场力。',
      '对正电荷用左手定则，磁场力与速度、磁场都垂直。',
      '此刻磁场力沿纸面水平向右。这里没有合入重力。',
      (s) => entry(s, false)
    ),
    scene(
      '电子向下进入垂直纸面向里的匀强磁场。',
      '这次带电粒子是电子，速度方向和磁场方向都没有改变。',
      '负电荷的受力方向与同速正电荷相反，指向左边。',
      '轨迹向左弯。磁场力始终垂直瞬时速度，速率不变。',
      (s) => entry(s, true)
    )
  )
  function isotope(s, accel) {
    if (s < 2)
      return (
        field(225, 14, 118, 145, true, 4, 5) +
        rep(2, (i) => {
          const y = 52 + i * 67
          return (
            polarity(accel ? 76 : 100, y, false, 9) +
            label(37, y + 6, accel ? ['¹²C', '¹³C'][i] : ['11m', '10m'][i], i ? brick : teal, 15) +
            (accel
              ? rep(
                  2,
                  (k) =>
                    panel(99, y - 25 + 30 * k, 7, 20, 'clay') + panel(186, y - 25 + 30 * k, 7, 20, 'azure')
                ) +
                label(146, y - 7, 'U') +
                arrow(109, y + 7, 181, y + 7, edge, 1.8)
              : ray(116, y, 198, y, i ? brick : teal)) +
            (s ? mark(225, y, 8) + dash(200, y, 225, y) : '')
          )
        }) +
        (s ? label(135, 164, accel ? '同电压，从静止出发' : '同速率入场', blue) : '')
      )
    return (
      field(108, 9, 159, 147, true, 5, 4, [[209, 126, 267, 154]]) +
      rep(2, (i) => {
        const R = accel ? 58 * Math.sqrt((12 + i) / 12) : 55 * (1.1 - 0.1 * i),
          c = i ? brick : teal
        return g(
          0,
          0,
          arc(108, 144 - R, R, 90, -90, c, 2.5, i ? '4 2' : 'none') +
            dot(108, 144 - R, 3, c) +
            l(108, 144 - R, 108 + R, 144 - R, c, 1.4) +
            (s === 3
              ? dim(69 + 19 * i, 144, 69 + 19 * i, 144 - 2 * R, c, 4) +
                dash(69 + 19 * i, 144 - 2 * R, 108, 144 - 2 * R, c)
              : '') +
            label(i ? 287 : 37, i ? 68 : 116, accel ? (i ? '¹³C' : '¹²C') : i ? '10m' : '11m', c, 16)
        )
      }) +
      ray(34, 144, 106, 144) +
      label(256, 137, '同一入射点', edge) +
      (s === 3
        ? label(180, 166, accel ? 'r₁₂ ∶ r₁₃ = √12 ∶ √13' : 'r₁ ∶ r₂ = 11 ∶ 10', brick, 16)
        : label(221, 44, accel ? '动能相同' : '速度相同', blue))
    )
  }
  duet(
    'P18-3',
    '同速入场与先经同一电压加速',
    '在磁场入口处列一张清单。题设保证相同的是入射速率，还是加速电压？',
    scene(
      '两种氖离子的电荷量相同，质量之比是 11∶10。',
      '同一磁场，同一电荷量，两支速度箭头等长。',
      '把入射点叠在一起比较。由 qvB = mv²/r 得 r = mv/(qB)。',
      '速率相同，半径正比于质量，半径之比为 11∶10。',
      (s) => isotope(s, false)
    ),
    scene(
      '两种同价碳离子分别从静止通过相同的加速电压。',
      '它们带电量相同，经历的电势差相同，质量不同。',
      '把入射点叠在一起。由 qU = mv²/2 消去速度，r = √(2mU/q)/B。',
      '同压加速后，半径与质量的平方根成正比，半径之比为 √12∶√13。',
      (s) => isotope(s, true)
    )
  )
  duet(
    'P19-1',
    '有限磁场与会伸展的线圈',
    '用笔圈出磁场穿过线圈的部分。吸气和磁场增强时，图上的哪一项在改变？',
    scene(
      '单匝正方形边长 3r，磁场只存在于中央半径 r 的圆内。',
      '圆形区域以外没有磁场，磁感应强度的变化率为 C。',
      '穿过一匝的磁通量是 Bπr²。有效面积是圆面，面积不变。',
      '感应电动势大小等于磁通量变化率，为 πr²C。按图中向里增强的磁场，若线框闭合，感应电流沿箭头逆时针流动。',
      (s) =>
        p('M48 19H180V151H48Z', ink, 6) +
        p('M48 19H180V151H48Z', honey, 3) +
        o(114, 85, 44, s > 1 ? '#b6e5d8' : ice, blue, 1.7) +
        rep(25, (i) => {
          const x = (i % 5) - 2,
            y = Math.floor(i / 5) - 2
          return Math.hypot(x, y) < 2.45 && !(x > 0 && y >= -1 && y <= 0)
            ? flux(114 + 15 * x, 85 + 15 * y, true, 4)
            : ''
        }) +
        rise(27, 19, 151, '3r', edge, -5) +
        l(114, 85, 158, 85, brick, 2.3) +
        label(139, 79, 'r', brick, 15) +
        (s
          ? label(264, 57, 'ΔB/Δt = C', blue, 16) + arc(114, 85, 44, 0, 360, teal, 2.8)
          : label(263, 87, '单匝线框')) +
        (s > 1 ? label(264, 92, 'S有效 = πr²', teal, 15) : '') +
        (s === 3
          ? ray(141, 19, 85, 19, brick) +
            ray(85, 151, 141, 151, brick) +
            label(264, 129, 'E = πr²C', brick, 16)
          : '')
    ),
    scene(
      '吸气时弹性线圈向外扩张，始终处于垂直线圈的匀强磁场中。',
      '每匝面积在时间 t 内增加 S，磁场保持不变。',
      '单匝磁通量增加 BS，先考虑一匝，再数共有多少匝。',
      '每匝的平均感应电动势大小为 BS/t。N 匝串联，同向相加得 NBS/t。图中三圈示意多匝。',
      (s) =>
        field(15, 16, 330, 140, true, 9, 4, [
          [242, 40, 296, 55],
          [242, 69, 303, 110],
          [231, 116, 310, 140],
        ]) +
        (s
          ? tint(
              0.25,
              p(
                'M66 86a74 58 0 1 0 148 0a74 58 0 1 0 -148 0M93 86a47 34 0 1 1 94 0a47 34 0 1 1 -94 0',
                mint,
                0,
                mint
              )
            )
          : '') +
        ellipse(140, 86, 47, 34, 'none', edge) +
        rep(3, (i) => ellipse(140, 86, 71 + i * 3, 55 + i * 3, 'none', i % 2 ? orange : edge)) +
        label(139, 90, 'N 匝', ink, 16) +
        (s ? ray(140, 52, 140, 25, brick) + label(268, 52, 'ΔS = S', brick, 15) : '') +
        (s > 1
          ? ellipse(140, 86, 74, 58, 'none', teal) +
            l(201, 79, 233, 79, teal, 1.8) +
            label(270, 85, '每匝 BS', teal, 15)
          : '') +
        (s === 3
          ? arrow(234, 93, 234, 120, brick, 2, 6) +
            label(274, 108, '× N', brick) +
            label(272, 133, 'NBS / t', brick, 16)
          : '')
    )
  )
  duet(
    'P19-2',
    '接入导轨的棒与两端断开的棒',
    '从金属棒上的一点出发，能沿导体绕一圈回到原处吗？若能，标出接入回路的那段棒。',
    scene(
      '金属棒长 0.8 m，横跨间距 0.5 m 的平行导轨。',
      '磁场为 1 T，棒沿导轨以 4 m/s 运动，总电阻为 2 Ω。',
      '在闭合回路中取两触点之间的长度，E = 1 × 0.5 × 4 V。',
      '电动势为 2 V，电流为 2 V ÷ 2 Ω = 1 A。',
      (s) =>
        field(30, 12, 300, 148, true, 9, 4, [
          [40, 74, 68, 95],
          [139, 21, 174, 37],
          [130, 95, 176, 119],
          [228, 55, 278, 76],
          [239, 129, 284, 153],
          [303, 72, 347, 96],
          [193, 20, 210, 152],
        ]) +
        link('M306 46H76V126H306') +
        res(76, 86, '', 40, 'ochre', 90) +
        panel(197, 22, 11, 128, 'slate') +
        ray(214, 86, 289, 86) +
        label(254, 72, '4 m/s', teal) +
        rise(310, 22, 150, '0.8 m', edge, 6) +
        rise(116, 46, 126, '0.5 m', blue, 10) +
        label(53, 90, '2 Ω') +
        (s ? mark(202, 46, 8) + mark(202, 126, 8) + label(156, 35, '1 T', blue) : '') +
        (s > 1 ? l(202, 46, 202, 126, orange, 4) + label(157, 115, '2 V', brick) : '') +
        (s === 3 ? ray(202, 113, 202, 58, brick) + label(261, 145, '1 A', brick, 16) : '')
    ),
    scene(
      '金属棒向右匀速移动，磁场向纸内，棒两端都没有接线。',
      '棒、速度、磁场两两互相垂直。观察稳定后的状态。',
      '自由电子向下端重新分布，形成沿棒的内部电场。',
      '电场力与磁场力平衡。两端存在电势差，稳定电流为零。',
      (s) =>
        field(26, 15, 308, 145, true, 8, 4, [
          [140, 18, 165, 151],
          [174, 21, 218, 47],
          [174, 125, 222, 148],
          [220, 56, 231, 73],
          [243, 114, 296, 134],
          [114, 50, 130, 121],
        ]) +
        panel(143, 28, 22, 118, 'slate') +
        ray(177, 87, 263, 87) +
        label(221, 71, 'v', teal, 16) +
        (s ? mark(154, 30, 14) + mark(154, 144, 14) + label(83, 84, '开路', edge) : '') +
        (s > 1
          ? polarity(154, 37, false, 8) +
            polarity(154, 135, true, 8) +
            ray(122, 51, 122, 120, blue) +
            label(101, 112, 'E', blue, 16)
          : '') +
        (s === 3
          ? polarity(154, 86, true, 7) +
            ray(154, 78, 154, 48, brick) +
            ray(154, 94, 154, 124, blue) +
            label(195, 42, '电场力', brick, 14) +
            label(195, 141, '磁场力', blue, 14) +
            label(269, 131, 'I = 0', brick, 17)
          : '')
    )
  )
  function transformer(s) {
    return (
      p('M109 47H251V132H109Z', edge, 22) +
      p('M109 47H251V132H109Z', '#aac4c2', 16) +
      rep(2, (i) =>
        rep(i ? 8 : 5, (j) => panel(89 + 142 * i, 58 + j * (i ? 8 : 13), 40, i ? 6 : 9, i ? 'ochre' : 'jade'))
      ) +
      link('M89 61H37V79M37 109V114H89M271 61H321V114H271') +
      galv(37, 94, s === 'ac' ? '∿' : 'G', 15) +
      (s === 'ac' ? res(321, 87, '', 33, 'ochre', 90) : '')
    )
  }
  duet(
    'P19-3',
    '一个线圈的通路与共用铁芯的两组线圈',
    '沿导线分清电源、线圈和指示器。观察的是哪一个线圈，开关做了什么动作？',
    scene(
      '电源给线圈供电。灯泡与线圈并联，电流已经稳定。',
      '把开关断开后，再沿线圈和灯泡走一圈。',
      '线圈电流不能突变，线圈的磁场能可继续向灯泡供能。',
      '断开后极短时间内，线圈中的电流仍沿原方向流动。',
      (s) =>
        link('M87 31H39V139H312V31H122M171 31V62M171 112V139M312 31V139') +
        r(32, 74, 14, 22, '#f6faf5') +
        source(39, 85, true, 90, false) +
        label(20, 73, '+', brick) +
        knife(87, 31, !s) +
        joint(171, 31) +
        joint(171, 139) +
        g(171, 62, coil(0, 0, 5, 10), 90) +
        lamp(312, 85, s > 1, 15) +
        label(140, 89, 'L', teal, 16) +
        (s ? mark(105, 22, 15) + label(240, 20, '断开后', brick) : ray(171, 40, 171, 60)) +
        (s > 1
          ? p('M182 31H312V65M312 105V139H171', teal, 2.3, 'none', '5 4') + label(241, 94, '闭合', teal)
          : '') +
        (s === 3
          ? ray(171, 38, 171, 61, brick) +
            ray(312, 133, 312, 106, brick) +
            label(180, 163, '线圈电流延续', brick)
          : '')
    ),
    scene(
      '两个线圈共用铁芯，左边接直流电源，右边接灵敏电流表。',
      '比较刚刚合闸和电流已经稳定这两个时段。',
      '合闸时原线圈磁场从无到有，穿过副线圈的磁通量在改变。表针只示意有偏转。',
      '只有电流建立时指针偏转。磁通量稳定后，指针回零。',
      (s) =>
        p('M110 48H247V130H110Z', edge, 21) +
        p('M110 48H247V130H110Z', '#b0c6c4', 15) +
        rep(2, (i) => rep(6, (j) => panel(90 + 137 * i, 57 + j * 11, 40, 8, i ? 'ochre' : 'jade'))) +
        link('M90 60H72M42 60H29V82M29 98V116H90M267 60H315V72M315 102V116H267') +
        source(29, 90, true, 90, false) +
        knife(42, 60, s > 0, brick, 30) +
        galv(315, 87, 'G') +
        (s ? label(92, 27, '闭合', teal) : label(68, 27, '开关')) +
        (s > 1
          ? ray(139, 48, 219, 48, blue) + label(177, 95, s === 2 ? '磁通量变化' : '磁通量恒定', blue)
          : '') +
        (s > 1
          ? arc(315, 51, 28, 210, 330, edge, 1.7) +
            l(315, 20, 315, 27, edge, 1.6) +
            ray(315, 51, s === 3 ? 315 : 333, s === 3 ? 28 : 34, brick) +
            dot(315, 51, 3, edge)
          : '') +
        (s === 3 ? label(285, 153, '回零', brick) : s === 2 ? label(285, 153, '短暂偏转', brick) : '')
    )
  )

  duet(
    'P20-1',
    '相邻电压峰与电阻发热',
    '在横轴标出相邻正峰的时刻，再在纵轴标出峰值。两题分别需要哪类读数？',
    scene(
      '发电机输出周期性交变电压，每周期只有一个正峰。',
      '相邻两个正峰时刻分别为 5 ms 和 25 ms，注意横轴的单位。',
      '一个完整周期跨过两个相邻的同向峰，T = 20 ms = 0.020 s。',
      '取周期的倒数得到 f = 50 Hz。这里读的是时间间隔。',
      (s) =>
        axes(42, 96, 337, 19, 't / ms', 'u', 42, 22, 140) +
        sine(42, 96, 251, 44, 168) +
        rep(2, (i) => {
          const x = 84 + 168 * i
          return graphDot(x, 52, brick) + t(x, 117, i ? '25' : '5', brick) + (s ? dash(x, 53, x, 96) : '')
        }) +
        (s > 1 ? span(84, 252, 39, '20 ms', teal, -9) : '') +
        (s === 3
          ? sine(84, 96, 168, 44, 168, 0.25, blue) +
            rep(3, (i) => dot(126 + 42 * i, 96 + (i === 1 ? 44 : 0), 3, blue)) +
            label(177, 162, '1 / 0.020 s = 50 Hz', blue, 15)
          : '')
    ),
    scene(
      '纯电阻接正弦交流电源，峰值 100 V，电阻 50 Ω。',
      '要求一个完整周期内的平均发热功率。',
      '将瞬时电压平方，正负半周的发热都计入，平均值为峰值平方的一半。',
      '平均功率为 100² ÷ (2 × 50) W = 100 W。',
      (s) =>
        s < 2
          ? axes(46, 87, 260, 18, 't', 'u / V', 40, 25.5, 138) +
            sine(46, 87, 190, 51, 160) +
            label(106, 27, '100', teal) +
            res(304, 82, '', 56, 'ochre', 90) +
            label(304, 132, '50 Ω') +
            (s ? dash(46, 36, 86, 36) + graphDot(86, 36, brick) + span(46, 206, 148, '一周期') : '')
          : axes(55, 135, 324, 15, 't', 'p / W', 57, 27) +
            curve((u) => [55 + 228 * u, 135 - 108 * Math.sin(2 * Math.PI * u) ** 2], 0, 1, brick, 2.5, 112) +
            t(34, 32, '200', brick) +
            span(55, 283, 149, 'T', edge, 17) +
            (s === 3
              ? dash(55, 81, 283, 81, teal, 2.2) + t(33, 86, '100', teal) + label(169, 70, '平均值', teal)
              : label(169, 72, 'u² / R', brick, 16))
    )
  )
  duet(
    'P20-2',
    '变压器两侧与长距离输电',
    '沿电能传递方向标出输入、输出和损耗。题中哪一段的功率保持不变？',
    scene(
      '理想变压器接纯电阻，标出两侧电压和副边电流。匝数仅示意。',
      '原边 220 V，副边 15 400 V。副边 10 mA 要换成安培。',
      '副边功率为 15 400 × 0.010 W。理想变压器两侧功率相等。',
      '原边电流为 154 W ÷ 220 V = 0.70 A。',
      (s) =>
        transformer('ac') +
        label(74, 24, '220 V', teal, 16) +
        label(263, 24, '15 400 V', brick, 16) +
        label(273, 159, s ? '0.010 A' : '10 mA', brick, 15) +
        (s ? mark(322, 88, 21) : '') +
        (s > 1 ? ray(144, 104, 216, 104, teal) + label(180, 90, '154 W', edge, 15) : '') +
        (s === 3 ? mark(37, 94, 22, teal) + label(78, 159, '0.70 A', teal, 16) : '')
    ),
    scene(
      '直流输电，电源端送出功率和线路电阻都保持不变。',
      '把输电电压由 U 提高到 2U，线路本身没有改变。',
      '同样的功率要用两倍电压送出，电流变为 I/2。',
      '用方格面积表示 I²。横、纵都减半，只保留四格中的一格。线路电阻不变，损耗变为原来的 1/4。',
      (s) =>
        bay(145, true) +
        tower(78, 139, 0.95) +
        tower(282, 139, 0.95) +
        rep(2, (i) => p(`M78 ${74 + i * 17}Q180 ${106 + i * 17} 282 ${74 + i * 17}`, edge, 2.1)) +
        label(181, 27, '送出功率 P 不变') +
        label(53, 30, s ? '2U' : 'U', teal, 16) +
        (s ? dim(78, 113, 282, 113, edge, 4) + label(181, 132, '线路电阻 R', edge) : '') +
        (s > 1 ? ray(142, 57, 202, 57, brick) + label(228, 64, 'I / 2', brick, 16) : '') +
        (s === 3
          ? rep(4, (i) => r(269 + (i % 2) * 12, 14 + Math.floor(i / 2) * 12, 10, 10, i ? '#aec8ca' : brick)) +
            label(180, 164, 'P损 = I²R / 4', brick, 16)
          : '')
    )
  )
  function tank(s, reduced = false) {
    return (
      link('M46 81V36H109M152 36H269V117H46V97') +
      l(25, 81, 67, 81, ink, 4) +
      l(25, 97, 67, 97, ink, 4) +
      knife(109, 36, s > 0 || reduced, brick, 43) +
      r(255, 50, 29, 55, '#f6faf5') +
      g(269, 50, coil(0, 0, 5, 11, teal), 90) +
      label(302, 84, 'L', teal, 17) +
      label(103, 94, reduced && s ? 'C/4' : 'C', blue, 16)
    )
  }
  duet(
    'P21-1',
    '振荡刚开始和改变电容后',
    '在接通前的图上标出电荷和电流。再看另一题，改变的是哪个元件的参数？',
    scene(
      '电容器已充电，接通前线圈中没有电流。',
      '开关闭合的瞬间，关注线圈电流能否立即跳变。',
      '理想电感中的电流从原来的零连续变化，电场能向磁场能转化。',
      '以放电为正，最初电流从零逐渐增大，四分之一周期时首次达到峰值。',
      (s) =>
        s < 2
          ? tank(s) +
            rep(2, (i) => label(33 + 26 * i, 74, '+', brick) + label(33 + 26 * i, 113, '−', blue)) +
            (s
              ? mark(131, 36, 27) + label(170, 150, '刚接通', brick)
              : label(172, 150, '接通前  I = 0', edge))
          : axes(54, 132, 327, 15, 't', 'I', 54, 20) +
            curve(
              (u) => [54 + u * 224, 132 - 93 * Math.sin(Math.PI * u)],
              0,
              s === 3 ? 1 : 0.17,
              teal,
              2.6,
              70
            ) +
            graphDot(54, 132, brick) +
            (s === 3
              ? dash(166, 39, 166, 132) + t(166, 151, 'T / 4') + label(211, 29, '首次最大', teal)
              : label(213, 72, '电流连续', blue, 16))
    ),
    scene(
      '理想 LC 回路，保持线圈的电感不变。',
      '将电容器的电容从 C 减到 C/4。',
      'T = 2π√(LC)。根号内只有电容变为原来的四分之一。',
      '周期变为原来的一半。原来振荡一周的时间，现在恰好振荡两周。',
      (s) =>
        s < 2
          ? tank(s, true) + label(175, 153, 'L 不变', teal) + (s ? mark(46, 89, 29) : '')
          : l(50, 49, 320, 49, gray, 1.5) +
            sine(50, 49, 252, 27, 252) +
            t(27, 55, 'C', teal) +
            l(50, 122, 320, 122, gray, 1.5) +
            t(26, 127, 'C/4', brick) +
            (s === 3
              ? sine(50, 122, 252, 27, 126, 0, brick) + span(50, 176, 152, 'T/2', brick, 14)
              : label(173, 111, 'T ∝ √C', brick, 16)) +
            span(50, 302, 85, 'T', teal, -6)
    )
  )
  duet(
    'P21-2',
    '通信波长与玻璃测距',
    '给波前标出一个周期内走的路程，再沿测距光路数一数，光穿过几次玻璃？',
    scene(
      '通信天线在真空中发出频率为 1 THz 的电磁波。',
      '真空波速为 3.0 × 10⁸ m/s，1 THz 是每秒 10¹² 次。',
      '取一个周期内波前移动的距离，λ = c/f。',
      '波长为 3.0 × 10⁻⁴ m，换算为 0.30 mm。',
      (s) =>
        bay(146) +
        tower(51, 145, 1.14) +
        signalWave(51, 27, false, 2) +
        sine(98, 82, 240, 29, 96, 0, teal) +
        ray(116, 33, 306, 33, blue) +
        label(209, 22, s ? '10¹² Hz' : '1 THz', blue, 16) +
        (s ? dash(122, 53, 122, 124) + dash(218, 53, 218, 124) : '') +
        (s > 1 ? span(122, 218, 126, s === 3 ? '0.30 mm' : 'λ', brick, 20) : '') +
        (s === 3 ? mark(218, 53, 8) : '')
    ),
    scene(
      '测距光垂直穿过玻璃，在背面反射后原路返回。',
      '只计算玻璃内的往返。两条箭头为便于辨向上下错开。',
      '介质里速度为 c/1.5，来回共走 2d，用时 3d/c。',
      '测距仪按 cΔt/2 换算，显示厚度为 1.5d。',
      (s) =>
        panel(20, 58, 68, 55, 'slate') +
        panel(70, 67, 22, 37, 'clay') +
        r(121, 27, 174, 105, '#d0eef2') +
        p('M129 37H284M130 122H169M245 122H287', white, 3) +
        panel(295, 23, 9, 113, 'slate') +
        label(207, 21, 'n = 1.5', blue, 15) +
        ray(92, 76, 295, 76, brick) +
        ray(295, 96, 92, 96, teal) +
        (s === 3 ? span(121, 295, 116, '实厚 d', edge, 16) : span(121, 295, 142, 'd', edge)) +
        (s ? corner(295, 76, -10, -10) + mark(295, 86, 16) : '') +
        (s > 1
          ? rep(
              2,
              (i) =>
                l(179 + i * 58, 70, 179 + i * 58, 82, brick, 2) +
                l(179 + i * 58, 90, 179 + i * 58, 102, teal, 2)
            ) + label(197, 61, 'v = c / 1.5', teal, 15)
          : '') +
        (s === 3 ? span(34, 295, 144, '仪表示值 1.5d', brick, 19) : '')
    )
  )
  duet(
    'P22-1',
    '从单次示数和两次读数差求量',
    '先圈出空载电压和位移变化前的电压。两题各应从哪个读数起算？',
    scene(
      '力敏装置空载读 0.40 V，受力 8.0 N 时读 2.00 V。',
      '在纵轴找到待换算的 1.40 V，注意直线不通过原点。',
      '每牛顿对应 0.20 V。先扣除空载读数，净增量为 1.00 V。',
      '从 1.40 V 作水平线，与校准直线相交，再投影到横轴得 5.0 N。',
      (s) =>
        axes(62, 139, 334, 16, 'F / N', 'U / V', 26, 20) +
        l(62, 119, 270, 39, teal, 2.8) +
        graphDot(62, 119) +
        graphDot(270, 39) +
        dash(62, 39, 270, 39) +
        dash(270, 39, 270, 139) +
        t(40, 123, '0.40') +
        t(40, 44, '2.00') +
        t(270, 159, '8.0') +
        (s ? t(40, 74, '1.40', brick) + graphDot(62, 69, brick) : '') +
        (s > 1 ? rise(96, 69, 119, '1.00 V', brick, 128) + dash(62, 69, 192, 69, brick) : '') +
        (s === 3
          ? dash(192, 69, 192, 139, brick, 2) + graphDot(192, 69, brick) + label(192, 159, '5.0', brick, 15)
          : '')
    ),
    scene(
      '位移传感器的读数从 20 mV 增至 60 mV。',
      '灵敏度为 8.0 mV/mm，两次测量共用同一个零点。',
      '列出两次读数并相减，消去固定的 U₀，电压增量是 40 mV。',
      '把 40 mV 按每段 8.0 mV 等分，每段对应 1 mm。Δx = 40 ÷ 8.0 mm = 5.0 mm。',
      (s) =>
        panel(49, 38, 80, 32, 'slate') +
        panel(49, 103, 240, 32, 'jade') +
        label(86, 60, '20 mV', ink, 15) +
        label(162, 125, '60 mV', ink, 15) +
        dash(49, 25, 49, 151, edge) +
        (s
          ? dash(129, 36, 129, 101, edge) +
            dash(289, 36, 289, 101, edge) +
            label(210, 23, '8.0 mV/mm', blue, 15)
          : '') +
        (s > 1 ? span(129, 289, 60, 'ΔU = 40 mV', brick, 21) : '') +
        (s === 3
          ? rep(6, (i) => l(129 + 32 * i, 48, 129 + 32 * i, 62, brick, 1.65)) +
            label(180, 161, 'Δx = 5.0 mm', brick, 16)
          : '')
    )
  )
  function divider(s, heat) {
    return (
      link('M90 83V27H207V145H90V99') +
      source(90, 91, true, 90, false) +
      label(61, 95, 'E', teal, 16) +
      res(207, 55, '', 38, 'jade', 90) +
      res(207, 116, '', 38, 'ochre', 90) +
      label(173, 60, 'Rₛ', teal, 16) +
      label(173, 122, 'R₀', brick, 16) +
      joint(207, 86) +
      (heat
        ? link('M207 86H291V102M291 130V145H207') + galv(291, 116, 'V') + joint(207, 145)
        : s > 1
          ? link('M207 27H291V43M291 71V86H207') + galv(291, 57, 'V') + joint(207, 27)
          : '') +
      (!heat
        ? tint(s ? 0.58 : 1, ray(239, 31, 217, 49, blue) + ray(240, 49, 218, 67, blue))
        : l(196, 72, 219, 39, brick, 2.3)) +
      (s && heat ? mark(207, 86, 7) + mark(207, 145, 7) : '') +
      (s === 1 && !heat ? ringAt(207, 55, 24, blue) : '') +
      (s ? label(119, 18, heat ? '升温，Rₛ 减小' : '变暗，Rₛ 增大', teal) : '') +
      (s === 3
        ? (heat ? mark(291, 116, 20, teal) : mark(291, 57, 20, teal)) +
          label(heat ? 130 : 200, 166, heat ? 'U₀ = IR₀ 增大' : 'Uₛ = ERₛ / (R₀ + Rₛ)', brick, 15)
        : s === 2 && heat
          ? ray(137, 27, 174, 27, brick)
          : '')
    )
  }
  duet(
    'P22-2',
    '光敏分压和热敏测温',
    '先圈出会随环境变化的电阻。哪题需要选取采样位置，哪题已经接好电压表？',
    scene(
      '光敏电阻与定值电阻串联，电源电压恒定。',
      '天暗时光敏电阻增大，控制器希望采样电压升高。',
      '把高内阻输入端跨在光敏电阻两端，观察它分得的电压比例。',
      'Rₛ/(R₀ + Rₛ) 随 Rₛ 增大而增大，应跨接光敏电阻。',
      (s) => divider(s, false)
    ),
    scene(
      '负温度系数热敏电阻串接定值电阻，电压表跨定值电阻。',
      '测量点固定在 R₀ 两端，升温时 Rₛ 减小。',
      '总电阻变小，恒压电源提供的电流增大。',
      '定值电阻两端电压 U₀ = IR₀，升温后示数增大。',
      (s) => divider(s, true)
    )
  )
})()
;
// contrasts-momentum.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    white,
    teal,
    mint,
    ice,
    blue,
    brick,
    orange,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    tint,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    curve,
    arc,
    arcArrow,
    panel,
    split,
    pier,
    rail,
    wheel,
    crate,
    spring,
    sky,
    orbiter,
    lamp,
    scene,
    duet,
    bead,
    mark,
    ringAt,
    span,
    rise,
    start,
    end,
    ray,
    point,
    axes,
    bay,
    graphDot,
    corner,
    sine,
    stripe,
  } = duetInk

  // 冲量、动量和机械波。
  duet(
    'P14-1',
    '两秒的下滑与瞬间的撞击',
    '在图上框定计时的起止时刻。重力、合力与地面作用力各在哪段时间内起作用？',
    scene(
      '重 10 N 的物块沿固定粗糙斜面匀速下滑。',
      '计时 2 s，前后两个时刻的速度大小和方向都相同。',
      '重力单独产生向下的冲量。所有外力的冲量之和等于动量变化。',
      '重力冲量大小为 20 N·s。支持力和摩擦力的合冲量等大反向。速度不变，合力冲量为零。',
      (s) =>
        bay(151) +
        g(
          43,
          56,
          rail(0, 0, 285) + crate(42, 0, 42, 28, 'sand') + tint(0.62, crate(226, 0, 42, 28, 'sand')),
          18
        ) +
        ray(102, 35, 158, 53.2, teal) +
        label(145, 29, '匀速', teal) +
        (s ? ray(277, 93, 333, 111.2, teal) + label(244, 74, '2 s 后', edge) : '') +
        (s > 1
          ? ray(87, 55, 87, 118, brick) +
            label(55, 105, s === 3 ? 'I重' : '10 N', brick) +
            label(229, 31, 'Δp = 0', blue, 15)
          : '') +
        (s === 3
          ? ray(118, 118, 118, 55, blue) +
            label(170, 123, '接触力冲量', blue, 13) +
            label(87, 144, '20 N·s', brick, 16) +
            label(262, 162, '合冲量 0', blue)
          : '')
    ),
    scene(
      '质量 3 kg 的椰子竖直落地，随后停住。',
      '碰地前速率 10 m/s，接触仅 0.010 s，忽略重力冲量。',
      '向上取正，初动量是 −30 kg·m/s，末动量为零。',
      '动量增加 30 kg·m/s。除以接触时间，平均力向上，大小 3 000 N。',
      (s) =>
        bay(132) +
        pier(0, 132, 360, 16) +
        bead(92, 41, 18, 'sand') +
        bead(243, 114, 18, 'sand') +
        rep(
          3,
          (i) => dot(87 + 6 * i, 36 + (i % 2) * 6, 2, ink) + dot(238 + 6 * i, 109 + (i % 2) * 6, 2, ink)
        ) +
        ray(92, 61, 92, 109, blue) +
        end(82, 88, '10 m/s', blue, 14) +
        label(243, 82, '停住') +
        (s ? span(92, 243, 149, '接触 0.010 s', edge) : '') +
        (s > 1 ? ray(278, 129, 278, 42, brick) + start(291, 59, '向上', brick) : '') +
        (s === 3
          ? mark(243, 131, 10, brick) +
            p('M178 120h-8V66h8', blue, 1.8) +
            label(154, 94, 'Δp', blue, 14) +
            label(241, 26, '3 000 N', brick, 17)
          : '')
    )
  )
  function collision(s, heavy) {
    const block = (x, y, first) =>
      heavy
        ? bead(x, y - 21, first ? 21 : 10, first ? 'jade' : 'clay')
        : crate(x, y, 42, 34, first ? 'jade' : 'clay', first ? '甲' : '乙')
    const x = heavy ? 102 : 89
    return (
      (heavy ? dash(25, 49, 334, 49) : rail(27, 70, 333)) +
      block(x, 70, true) +
      block(254, 70, false) +
      ray(x + 26, 48, x + 85, 48, teal) +
      label(x + 56, 36, heavy ? 'v' : '4 m/s', teal, 15) +
      label(255, 26, '静止') +
      (s === 1
        ? heavy
          ? mark(x, 49, 25, teal) + mark(254, 49, 14, brick)
          : rep(2, (i) => l((i ? 254 : x) - 21, 78, (i ? 254 : x) + 21, 78, blue, 3))
        : '') +
      (s === 2 ? p('M49 7H301V76H49Z', blue, 1.7, 'none', '6 4') : '') +
      (s ? label(173, 94, heavy ? 'M ≫ m' : 'm甲 = m乙', blue, 15) : '') +
      (s < 2
        ? (heavy ? label(83, 17, 'M') + label(282, 61, 'm') : '') +
          label(182, 143, '沿直线弹性正碰', edge, 15)
        : s === 2
          ? label(180, 121, heavy ? 'Mv = MV + mu' : 'v甲 + v乙 = 4', teal, 16) +
            label(180, 149, heavy ? 'Mv² = MV² + mu²' : 'v甲² + v乙² = 16', brick, 16)
          : (heavy ? dash(25, 137, 103, 137) + dash(156, 137, 334, 137) : rail(27, 158, 333)) +
            block(85, 158, true) +
            block(190, 158, false) +
            (heavy
              ? ray(85, 113, 144, 113) +
                label(129, 142, '≈ v', teal) +
                ray(190, 124, 308, 124, brick) +
                label(278, 159, '≈ 2v', brick)
              : label(85, 117, '静止', teal) +
                ray(215, 135, 274, 135, brick) +
                label(248, 121, '4 m/s', brick)))
    )
  }
  duet(
    'P14-2',
    '等质量碰撞与重球碰轻球',
    '碰撞前两题都只有一个物体在动。把两个物体的质量关系写在速度箭头旁。',
    scene(
      '等质量的甲、乙正碰，甲以 4 m/s 向静止的乙运动。',
      '碰撞极短且有弹性，两个物块质量相等。',
      '速度用 m/s 表示，联立守恒式，并排除没有发生碰撞的解。',
      '两物块交换速度，甲静止，乙以 4 m/s 向右运动。',
      (s) => collision(s, false)
    ),
    scene(
      '重球向右撞向原来静止的轻球。',
      '这是弹性正碰，但重球质量 M 远大于轻球质量 m。',
      '设碰后重、轻球的速度分别为 V、u，同时保留两种质量。',
      'V = (M − m)v/(M + m)，当 M 远大于 m，重球速度仍接近 v。',
      (s) => collision(s, true)
    )
  )
  duet(
    'P14-3',
    '最高点炸开和飞行中分离',
    '定好正方向，把分离前一瞬间的速度画出来。两次分离的初始状态有什么不同？',
    scene(
      '竖直上抛的物体在最高点分成质量比 2∶1 的两块。',
      '轻块向右以 6 m/s 飞出，分离瞬间忽略重力冲量。',
      '上抛至最高点时系统总动量为零。两块动量的矢量和也为零。',
      '下方等长箭头表示动量。取向右为正，约去质量 m，得 2V + 6 m/s = 0，重块以 3 m/s 向左飞出。',
      (s) =>
        bay(160) +
        dash(177, 78, 177, 153) +
        ray(177, 144, 177, 106, blue) +
        label(205, 137, '上抛', blue) +
        tint(s > 1 ? 0.4 : 1, bead(177, 73, 15, 'slate')) +
        (s > 1
          ? bead(141, 73, 15, 'jade') + label(141, 104, '2m', teal)
          : label(79, 75, '质量比 2∶1', teal)) +
        bead(249, 73, 10, 'clay') +
        label(249, 104, 'm', brick) +
        ray(259, 73, 343, 73, brick) +
        label(299, 57, '6 m/s', brick) +
        (s
          ? (s === 1 ? mark(177, 73, 22) : ringAt(177, 73, 18, brick)) +
            label(178, 34, s === 1 ? '最高点' : 'p总 = 0', edge, 15)
          : '') +
        (s > 1 ? ray(126, 73, 84, 73) + label(99, 56, s === 3 ? '3 m/s' : 'V ？', teal, 15) : '') +
        (s === 3
          ? ray(141, 117, 71, 117, teal) +
            ray(249, 117, 319, 117, brick) +
            label(106, 142, '动量', teal, 14) +
            label(284, 142, '动量', brick, 14)
          : '')
    ),
    scene(
      '两舱以相同速度沿轨道飞行，随后分离。',
      '重、轻舱质量之比为 5∶1，轻舱分离后仍向前，速度为 2v。',
      '在题给参考系中，总动量为 6mv。每格表示 mv，橙色两格是轻舱带走的动量。',
      '重舱留下 4mv，除以 5m 得 0.8v，方向仍向前。',
      (s) =>
        sky(360, 174) +
        orbiter(112, 48, 1.25, 90) +
        panel(128, 40, 27, 16, 'clay') +
        ray(161, 48, 216, 48, mint) +
        t(188, 36, 'v', mint, 16) +
        (s
          ? orbiter(96, 129, 1.25, 90) +
            panel(201, 121, 27, 16, 'clay') +
            ray(228, 129, 338, 129, peach) +
            t(97, 95, '5m', mint) +
            t(213, 111, 'm', peach) +
            t(284, 114, '2v', peach, 16)
          : t(182, 132, '分离前', ice)) +
        (s > 1
          ? rep(6, (i) => panel(219 + 16 * i, 82, 14, 8, i < 4 ? 'jade' : 'ochre')) +
            t(262, 73, '6mv = 5mV + 2mv', ice, 15)
          : '') +
        (s === 3 ? ray(114, 129, 158, 129, mint) + t(145, 151, '0.8v', mint, 16) : '')
    )
  )
  duet(
    'P15-1',
    '平衡位置与振动端点',
    '先标出平衡位置和两个端点。题目追问的时刻分别对应哪里？',
    scene(
      '光镊中的微粒从右端出发，首次回到平衡点。',
      '正方向向右。先找正向最大位移处和 x = 0。',
      '回复力随位移减小。到达平衡点时回复力为零，势能最低。',
      '微粒在此处加速度为零，向左通过，速率最大。',
      (s) =>
        tint(0.52, f('M83 13H277L180 85L277 157H83L180 85Z', '#b7e8e3')) +
        panel(93, 10, 174, 8, 'azure') +
        panel(93, 152, 174, 8, 'azure') +
        ray(31, 85, 334, 85, edge) +
        label(340, 75, 'x') +
        bead(277, 85, 10, 'clay') +
        t(277, 115, '+A', brick, 15) +
        dash(180, 32, 180, 94) +
        dash(180, 119, 180, 137) +
        label(180, 112, '0', teal, 15) +
        (s ? ray(260, 61, 188, 61, teal) + label(221, 49, '首次返回', teal) : '') +
        (s > 1 ? bead(180, 85, 10, 'jade') + label(118, 133, 'F = −kx', blue, 15) : '') +
        (s === 3
          ? ray(173, 85, 57, 85, brick) + label(109, 71, '速率最大', brick) + label(225, 134, 'a = 0', teal)
          : '')
    ),
    scene(
      '质点在竖直方向做简谐运动，从最低点静止释放。',
      '先量一个完整周期，再从这个时刻向后量半个周期。',
      '一个周期后回到初始位置。再经过半周期，位移反号。',
      '1.5T 时在最高点，回复加速度指向下方的平衡位置。',
      (s) =>
        panel(25, 14, 70, 8, 'slate') +
        g(60, 22, spring(0, 0, s === 3 ? 21 : 101, 6, 9), 90) +
        bead(60, s === 3 ? 54 : 134, 11, 'clay') +
        dash(21, 94, 332, 94) +
        label(28, 84, '平衡', edge) +
        arrow(112, 147, 112, 18, edge, 1.7) +
        t(125, 25, 'y') +
        ray(112, 94, 333, 94, edge) +
        t(341, 111, 't') +
        (s ? span(112, 246, 148, 'T') + span(246, 313, 148, 'T/2', brick) : label(207, 48, '从下端释放')) +
        (s > 1
          ? curve(
              (u) => [112 + u * 134, 94 + 40 * Math.cos(Math.PI * 2 * u)],
              0,
              s === 3 ? 1.5 : 1,
              teal,
              2.5
            ) +
            graphDot(112, 134) +
            graphDot(246, 134)
          : '') +
        (s === 3 ? graphDot(313, 54, brick) + ray(60, 64, 60, 94, brick) + label(290, 39, '1.5T', brick) : '')
    )
  )
  duet(
    'P15-2',
    '单次测摆长与多点拟合',
    '量线长时尺子停在了哪里？换成多组数据后，这段遗漏的长度是否也随之改变？',
    scene(
      '悬点到小球顶端为线长 l，球的半径为 r。',
      '分清球顶和球心。摆长应从悬点量到小球的哪一处？',
      '小角度摆动的实际摆长是悬点到球心的距离 l + r。',
      '同一周期下少计半径，测得的 g 只有真值的 l/(l+r)，结果偏小。',
      (s) =>
        panel(57, 13, 143, 10, 'slate') +
        wheel(132, 24, 5) +
        l(132, 24, 132, 111, edge, 2) +
        bead(132, 132, 21, 'ochre') +
        dot(132, 132, 3, ink) +
        dash(132, 111, 231, 111) +
        dash(132, 132, 231, 132) +
        dash(132, 24, 231, 24) +
        rise(219, 24, 111, 'l', teal, 12) +
        rise(219, 111, 132, 'r', brick, 12) +
        label(87, 47, '悬点') +
        (s ? mark(132, 132, 8) + label(77, 135, '球心', brick) : '') +
        (s > 1 ? rise(273, 24, 132, 'l + r', blue, 10) : '') +
        (s === 3
          ? r(182, 24, 9, 87, teal) + r(182, 111, 9, 21, brick) + label(225, 159, 'g测 < g真', brick, 16)
          : '')
    ),
    scene(
      '同一个摆球，改变线长。横轴是周期平方，纵轴是线长。',
      '拟合时允许有截距，所有测量都沿用同一半径的球。',
      '由 l = gT²/(4π²) − r，减去 r 使整条直线等距下移。',
      '任意两点的高度差不变，斜率仍为 g/(4π²)，因此不影响 g。',
      (s) =>
        axes(57, 123, 327, 15, 'T²', 'l', 44, 23, 146) +
        l(57, 146, 303, 35.3, teal, 2.5) +
        rep(5, (i) => graphDot(127 + 39 * i, 146 - 0.45 * (70 + 39 * i))) +
        (s ? mark(57, 146, 7) + label(92, 161, '截距', brick) : '') +
        (s > 1
          ? dash(57, 123, 303, 12.3, brick, 2) +
            rep(2, (i) =>
              ray(160 + 87 * i, 123 - 0.45 * (103 + 87 * i), 160 + 87 * i, 146 - 0.45 * (103 + 87 * i), brick)
            ) +
            label(125, 46, '下移 r', brick)
          : '') +
        (s === 3
          ? p('M127 114.5H283V44.3', blue, 1.8, 'none', '4 3') + label(236, 101, '斜率不变', blue)
          : '')
    )
  )
  duet(
    'P16-1',
    '质点的计时曲线和横波快照',
    '从甲图的零时刻和乙图的 P 点分别沿曲线向右读一小段。变的是时间，还是观察位置？',
    scene(
      '记录一个质点的位移随时间变化，零时刻位移为零。',
      '向上为正。横轴是时间，纵坐标单位为 cm。',
      '看零时刻右边一小段，位移很快变为正值。',
      '振动图在零时刻正向上通过平衡位置，质点向上运动。',
      (s) =>
        axes(55, 88, 330, 15, 't / s', 'y / cm', 42, 24, 136) +
        sine(55, 88, 252, 48, 168) +
        t(37, 45, '5') +
        t(33, 141, '−5') +
        t(223, 109, '1') +
        point(55, 88, brick) +
        (s ? dash(97, 40, 55, 40) + dash(181, 136, 55, 136) + mark(55, 88, 9) : '') +
        (s > 1 ? stripe(55, 35, 22, 53, orange) + point(76, 88 - 48 / Math.sqrt(2), brick) : '') +
        (s === 3 ? ray(55, 88, 55, 46, brick) + label(151, 30, '向上', brick, 16) : '')
    ),
    scene(
      '横波向右传播。沿横轴从左到右读图，曲线经过 P 时上升。',
      '图上横轴是位置 x，这是一张同一时刻的波形快照。',
      '把整条曲线向右平移一小段，P 的横坐标保持不变。',
      '原来 P 左侧的负位移传到 P，所以 P 接下来向下运动。',
      (s) =>
        axes(35, 88, 327, 18, 'x', 'y', 35, 23.5, 135) +
        sine(35, 88, 280, 47, 140) +
        point(175, 88, brick, 5) +
        label(157, 75, 'P', ink, 16) +
        ray(194, 22, 276, 22, blue) +
        label(305, 26, '传播', blue) +
        (s ? dash(175, 32, 175, 149, edge) : '') +
        (s > 1
          ? sine(35, 88, 280, 47, 140, -0.125, brick, '5 4') + point(175, 88 + 47 / Math.sqrt(2), brick)
          : '') +
        (s === 3 ? ray(175, 88, 175, 88 + 47 / Math.sqrt(2), brick) + label(205, 146, '向下', brick, 16) : '')
    )
  )
  function frames(s, left) {
    const x = left ? 220 : 76,
      u = 112
    return (
      l(28, 90, 333, 90, edge, 1.5) +
      sine(40, 90, 288, 40, 144) +
      sine(40, 90, 288, 40, 144, -0.25, brick, '6 4') +
      l(37, 19, 66, 19, teal, 2.8) +
      t(86, 24, '前', teal) +
      dash(117, 19, 146, 19, brick, 2.8) +
      t(166, 24, '后', brick) +
      ray(left ? 311 : 233, 18, left ? 233 : 311, 18, blue) +
      (s ? span(40, 184, 143, 'λ', edge) + label(266, 158, left ? '间隔 0.25 s' : '间隔 0.50 s', edge) : '') +
      (s > 1
        ? point(x, 50) +
          point(u, 50, brick) +
          ray(x, 38, u, 38, brick) +
          dash(x, 38, x, 50) +
          dash(u, 38, u, 50)
        : '') +
      (s === 3
        ? rep(4, (i) => r(40 + 36 * i, 134, 34, 6, i < (left ? 3 : 1) ? brick : '#b7d2d3')) +
          label(left ? 244 : 94, 115, left ? '3λ / 4' : 'λ / 4', brick) +
          label(275, 42, left ? 'T = 1/3 s' : 'T = 2 s', ink, 15)
        : '')
    )
  }
  duet(
    'P16-2',
    '同样错开四分之一波长',
    '在实线上选一个波峰，顺着各自的传播方向走到虚线上的对应峰。该走多远？',
    scene(
      '两次波形用实线和虚线表示，传播方向向右。',
      '两图相隔 0.50 s，小于周期，一次平移不到一个波长。',
      '从实线波峰出发，只沿右侧寻找最近的虚线波峰。',
      '向右移动 λ/4 用了 0.50 s，完整周期为 2.0 s。',
      (s) => frames(s, false)
    ),
    scene(
      '两次波形仍用实线和虚线表示，传播方向改为向左。',
      '两图相隔 0.25 s，小于周期，同样只在一个波长内找。',
      '这次从右边的实线波峰开始，沿传播方向向左找虚线波峰。',
      '向左移动 3λ/4 用了 0.25 s，完整周期为 1/3 s。',
      (s) => frames(s, true)
    )
  )
  duet(
    'P16-3',
    '耳机降噪与两列波的叠加',
    '在听音点比较两列波。它们的振幅和到达时的相位关系，哪些已知，哪些待定？',
    scene(
      '耳机处记录到一列正弦噪声，要求持续抵消。',
      '要求在同一位置、每一个时刻的合位移都为零。',
      '逐点补出关于零位移线对称的振动，振幅和频率相同。',
      '第二列波是 −A sin(ωt)，任意时刻相加都为零。',
      (s) =>
        arc(69, 82, 39, 180, 360, edge, 8) +
        arc(69, 82, 39, 196, 344, light, 3) +
        rep(2, (i) => panel(24 + 74 * i, 78, 16, 42, 'slate') + panel(37 + 54 * i, 82, 9, 35, 'jade')) +
        l(130, 87, 340, 87, gray, 1.6) +
        sine(136, 87, 198, 39, 99) +
        label(218, 25, 'A sin(ωt)', teal, 15) +
        (s ? rep(4, (i) => dash(160.75 + 49.5 * i, 42, 160.75 + 49.5 * i, 132)) : '') +
        (s > 1
          ? sine(136, 87, 198, 39, 99, 0.5, brick, '5 3') + label(235, 151, '−A sin(ωt)', brick, 15)
          : '') +
        (s === 3 ? l(136, 87, 334, 87, blue, 3.2) + label(66, 145, '合位移 0', blue) : '')
    ),
    scene(
      '同相波源到同一点的路程差是 1.5λ，到达振幅不同。',
      '两列波在接收点的振幅分别是 3 cm 和 2 cm。',
      '一整波长之外又相差半波长，两列振动在接收点恰好反相。',
      '合振幅取差的绝对值，3 cm − 2 cm = 1 cm。',
      (s) =>
        s < 2
          ? l(285 - Math.sqrt(156 ** 2 - 48 ** 2), 39, 285, 87, teal, 2.5) +
            l(285 - Math.sqrt(228 ** 2 - 48 ** 2), 135, 285, 87, brick, 2.5) +
            bead(285 - Math.sqrt(156 ** 2 - 48 ** 2), 39, 9, 'jade') +
            bead(285 - Math.sqrt(228 ** 2 - 48 ** 2), 135, 9, 'clay') +
            t(110, 44, 'S₁', teal) +
            t(36, 141, 'S₂', brick) +
            point(285, 87, ink, 5) +
            label(314, 93, 'P') +
            label(202, 36, '3 cm', teal) +
            label(132, 151, '2 cm', brick) +
            (s ? label(127, 86, '路程差 1.5λ', blue, 16) + mark(285, 87, 11) : '')
          : l(37, 86, 329, 86, gray, 1.5) +
            sine(43, 86, 274, 54, 138) +
            sine(43, 86, 274, 36, 138, 0.5, brick, '5 3') +
            label(87, 21, '3 cm', teal) +
            label(160, 39, '2 cm', brick) +
            (s === 3
              ? sine(43, 86, 274, 18, 138, 0, blue) + label(250, 160, '合振幅 1 cm', blue, 16)
              : label(185, 161, '同一点的两列振动', edge))
    )
  )

  // 两次折射使用同一组折射率，射线端点由角度和板厚反算。
  duet(
    'P17-1',
    '平行树脂砖与两种液体',
    '在每个入射点画出法线。光线先在哪种介质里，接下来要进入哪里？',
    scene(
      '光从空气斜射向树脂砖，上下两表面互相平行。',
      '两侧介质都是空气，先比较两个界面的法线方向。',
      '第一处光线向法线偏折。两条法线平行，第二处入射角就是第一次折射角。',
      '两次折射后出射方向与原来平行。延长原入射线可看出侧移。',
      (s) => {
        const a = (50 * Math.PI) / 180,
          b = Math.asin(Math.sin(a) / 1.5),
          x = 126,
          y = 53,
          u = x + 66 * Math.tan(b),
          v = 119
        const h = 43 * Math.tan(a)
        return (
          r(24, y, 312, 66, '#d5efef') +
          l(24, y, 336, y, teal, 2.3) +
          l(24, v, 336, v, teal, 2.3) +
          p('M286 104L315 75M301 103L323 81', white, 4) +
          label(67, 92, '树脂') +
          label(280, 31, '空气') +
          label(76, 148, '空气') +
          ray(x - h, 10, x, y, brick) +
          (s ? dash(x, 10, x, 105) + dash(u, 67, u, 164) + corner(x, y) + corner(u, v) : '') +
          (s > 1
            ? ray(x, y, u, v, brick) +
              arc(x, y, 22, 90 - (b * 180) / Math.PI, 90, blue) +
              arc(u, v, 22, 270 - (b * 180) / Math.PI, 270, blue)
            : '') +
          (s === 3
            ? dash(x, y, x + 109 * Math.tan(a), 162, gray) +
              ray(u, v, u + h, 162, brick) +
              label(285, 154, '侧移', blue)
            : '')
        )
      }
    ),
    scene(
      '光从透明液体内射向空气，甲的折射率比乙大。',
      '两次都是从液体射向空气，比较临界时的入射角。',
      '临界折射光沿界面传播。由折射定律得 sin C = n空气/n液体。',
      '甲的折射率更大，临界角的正弦值更小，所以 C甲 < C乙。',
      (s) =>
        rep(2, (i) => {
          const x = i ? 267 : 91,
            a = s === 3 ? Math.asin(1 / (i ? 1.33 : 1.65)) : Math.PI / 5
          return (
            r(x - 73, 67, 146, 70, i ? '#deeff3' : '#cfe8e8') +
            l(x - 73, 67, x + 73, 67, teal, 2.1) +
            label(x, 27, '空气', gray) +
            label(x, 158, i ? '液体乙' : '液体甲', edge) +
            dash(x, 36, x, 134) +
            (s < 2 || s === 3 ? ray(x - 70 * Math.sin(a), 67 + 70 * Math.cos(a), x, 67, brick) : '') +
            (s ? point(x, 67, teal) : '') +
            (s > 1 ? ray(x, 67, x + 65, 67, orange) + label(x + 43, 54, '90°', brick) : '') +
            (s === 3
              ? arc(x, 67, 29, 90, 90 + (a * 180) / Math.PI, brick, 2.1) +
                label(x + 20, 113, i ? 'C乙' : 'C甲', blue)
              : '')
          )
        }) + split(180, 17, 142)
    )
  )
  function fringe(x, y, d, intensity = 1) {
    return (
      panel(x - 4, y - 62, 30, 124, 'slate') +
      r(x, y - 58, 22, 116, '#142d40') +
      rep(2 * Math.floor(55 / d) + 1, (i) => {
        const j = i - Math.floor(55 / d)
        return tint(
          intensity,
          r(x + 1, y + j * d - 2.5, 20, 5, '#f9a366') + r(x + 2, y + j * d - 1, 18, 2, '#ffecc1')
        )
      })
    )
  }
  const slit = (x, y, d) =>
    panel(x, y - 54, 7, 54 - d / 2 - 2, 'slate') +
    panel(x, y - d / 2 + 2, 7, d - 4, 'slate') +
    panel(x, y + d / 2 + 2, 7, 54 - d / 2 - 2, 'slate')
  duet(
    'P17-2',
    '双缝间距与偏振片转角',
    '一次改动双缝，一次转动偏振片。观察屏上要分别比较亮纹的哪些特征？',
    scene(
      '单色光照亮双缝，观察屏上相邻亮纹的中心位置。',
      '屏距与波长不变，只把双缝间距从 d 减到 d/2。',
      '近轴条件下，亮纹间距 Δx = Lλ/d。比较两个分母。',
      '缝距减半，条纹间距变成两倍。右边屏上的亮纹更稀。',
      (s) =>
        panel(22, 73, 49, 28, 'clay') +
        r(71, 80, 9, 14, orange) +
        tint(0.32, f('M80 81L125 52V122L80 93Z', sun)) +
        slit(125, 87, s ? 22 : 44) +
        rep(2, (i) => tint(0.32, f(`M132 ${87 + (i ? 1 : -1) * (s ? 11 : 22)}L282 32V142Z`, honey))) +
        fringe(282, 87, s === 3 ? 28 : 14) +
        rise(114, 87 - (s ? 11 : 22), 87 + (s ? 11 : 22), s ? 'd/2' : 'd', brick, -10) +
        span(132, 282, 148, 'L 不变', edge) +
        (s > 1
          ? label(207, 39, 'Δx = Lλ / d', blue, 15) + (s === 2 ? rise(318, 73, 87, 'Δx', blue, 7) : '')
          : '') +
        (s === 3
          ? rise(318, 59, 87, '2Δx', brick, 8) + label(289, 18, '调节后', brick)
          : label(286, 18, '原条纹', edge))
    ),
    scene(
      '单色光先经过两片偏振片，然后才到达双缝。',
      '只转动第二片，双缝与观察屏的位置都保持不动。',
      '透振方向夹角增大后，进入双缝的光强减小，波长不变。',
      '仍能看清条纹时，亮纹变暗，中心间距不变。',
      (s) =>
        lamp(26, 89, true, 14) +
        panel(49, 61, 9, 56, 'clay') +
        tint(0.4, r(59, 77, 89, 24, sun)) +
        rep(2, (i) => {
          const x = 92 + i * 56
          return (
            o(x, 89, 21, ice, edge, 2) +
            g(
              x,
              89,
              rep(5, (k) => l(-12 + 6 * k, -13, -12 + 6 * k, 13, teal, 1.8)),
              i && s ? 68 : 0
            )
          )
        }) +
        tint(s > 1 ? 0.18 : 0.46, r(170, 78, 41, 22, honey)) +
        slit(211, 89, 21) +
        fringe(286, 89, 16, s === 3 ? 0.33 : 1) +
        label(118, 46, '偏振片') +
        label(214, 22, '双缝') +
        label(294, 21, s === 3 ? '转动后' : '原条纹') +
        (s ? arcArrow(148, 89, 30, 190, 316, brick) + label(144, 133, '转动', brick) : '') +
        (s > 1 ? span(218, 286, 150, 'L', edge, 15) : '') +
        (s === 3 ? rise(316, 73, 89, 'Δx', brick, 6) : '')
    )
  )
})()
;
// contrasts-thermal.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    warm,
    honey,
    sun,
    plum,
    rep,
    p,
    l,
    ellipse,
    g,
    f,
    tint,
    r,
    t,
    label,
    dash,
    arrow,
    grid,
    path,
    curve,
    xy,
    arc,
    arcArrow,
    panel,
    shelf,
    split,
    rail,
    cart,
    auto,
    crate,
    turbine,
    flux,
    sky,
    globe,
    orbiter,
    link,
    galv,
    res,
    source,
    vessel,
    droplet,
    bench,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    rayAt,
    ringAt,
    point,
    platform,
    axes,
    bay,
    road,
    field,
    graphDot,
    corner,
    sine,
    stripe,
  } = duetInk

  // 热学图中的柱高、曲线和采样点由同一组比例计算。
  function gas(x, y, w, h, style = 'jade') {
    return (
      r(x, y, w, h, style === 'jade' ? fog : warm) +
      rep(12, (i) => bead(x + ((0.5 + (i % 4)) * w) / 4, y + ((0.5 + Math.floor(i / 4)) * h) / 3, 3.6, style))
    )
  }
  function cylinder(x, bottom, w, h, hot = false) {
    return (
      gas(x, bottom - h, w, h, hot ? 'clay' : 'jade') +
      p(`M${x} 22V${bottom}h${w}V22`, edge, 5) +
      panel(x + 2, bottom - h - 9, w - 4, 9, 'slate') +
      panel(x + w / 2 - 5, bottom - h - 25, 10, 17, 'slate')
    )
  }
  duet(
    'P23-1',
    '微粒的速率与分子间距',
    '甲图中两条速率分布曲线在哪里重叠？乙图中，分子间距从哪里开始改变，势能的零点又在哪里？',
    scene(
      '同一种理想气体升温前后，速率分布曲线有一部分相互重叠。',
      '加热后峰变低、变宽，峰值位置向高速一侧移动。',
      '比较整群分子的分布。升温后高速度区所占比例更大。',
      '温度升高使分子平均动能增大，不能推断每个分子都变快。',
      (s) => {
        const speed = (u, k) => [48 + u, 136 - ((95 * 65) / k) * (u / k) ** 2 * Math.exp(1 - (u / k) ** 2)]
        return (
          axes(48, 136, 338, 15, '速率', '分布密度', 43, 24) +
          (s > 1
            ? f('M222 136L' + path((u) => speed(u, 101), 174, 275, 45).slice(1) + 'L323 136Z', '#f9ddc3')
            : '') +
          curve((u) => speed(u, 65), 0, 275, blue, 2.4, 92) +
          curve((u) => speed(u, 101), 0, 275, brick, 2.5, 92, '6 3') +
          label(222, 32, '原温度', blue) +
          label(257, 61, '升温后', brick) +
          (s
            ? dash(...speed(65, 65), 113, 136, blue) +
              dash(...speed(101, 101), 149, 136, brick) +
              graphDot(...speed(65, 65), blue) +
              graphDot(...speed(101, 101), brick)
            : '') +
          (s === 3 ? ray(172, 83, 271, 83, brick) + label(250, 110, '高速区', brick) : '')
        )
      }
    ),
    scene(
      '两分子相距 r₀ 时，分子势能最小。把这个最低值定为零。',
      '分别从 r₀ 向内、向外稍微移动，比较两处势能与零点。',
      '势能图的纵轴经过平移，最低点刚好落在横轴上。',
      '两侧都比最低点高，势能均为正。这个结论依赖选定的零点。',
      (s) =>
        s < 2
          ? bead(83, 81, 20, 'jade') +
            bead(257, 81, 20, 'azure') +
            span(83, 257, 120, 'r₀', edge, 19) +
            (s
              ? tint(0.35, bead(210, 81, 17, 'azure') + bead(304, 81, 17, 'azure')) +
                ray(250, 46, 203, 46) +
                ray(264, 46, 311, 46, brick)
              : '') +
            label(178, 26, '平衡间距处  Eₚ = 0', teal, 15)
          : axes(54, 133, 333, 15, 'r', 'Eₚ', 36, 24) +
            curve((u) => [154 + u, 133 - 79 * (1 - Math.exp(-u / 65)) ** 2], -48, 160, teal, 2.5, 104) +
            graphDot(154, 133, brick) +
            t(154, 156, 'r₀', brick, 15) +
            (s === 3
              ? [-30, 46]
                  .map((u) => {
                    const y = 133 - 79 * (1 - Math.exp(-u / 65)) ** 2
                    return graphDot(154 + u, y, brick) + dash(154 + u, y, 154 + u, 133, brick)
                  })
                  .join('') + label(169, 73, 'Eₚ > 0', brick, 16)
              : '')
    )
  )
  duet(
    'P23-2',
    '一滴溶液和一片油膜',
    '画一层薄膜，标出体积和铺展面积。两种操作分别会把哪项测量带偏？',
    scene(
      '一滴油酸溶液体积为 V，油酸体积分数为千分之一。',
      '量到的是溶液体积，分子膜只由其中的纯油酸形成。',
      '先换算纯油酸体积 V/1 000，再把它平铺到测得面积 S 上。',
      '直接用 V/S 相当于把分子直径放大到真值的 1 000 倍。',
      (s) =>
        panel(48, 12, 25, 48, 'slate') +
        panel(55, 58, 11, 16, 'azure') +
        droplet(60, 88, '#eaaa36', 1.1) +
        vessel(61, 141, 76, 36, 0.53, 'water') +
        bench(142, 106, 9) +
        label(92, 78, 'V', teal, 16) +
        (s ? label(226, 26, '体积分数 1 / 1 000', edge) + ray(110, 92, 157, 92, teal) : '') +
        (s > 1
          ? r(166, 96, 160, 29, ice) +
            rep(
              13,
              (i) => bead(174 + i * 12, 96, 5, 'ochre') + p(`M${174 + i * 12} 91l3 -6l-3 -6l3 -6`, edge, 1.8)
            ) +
            label(246, 58, '纯油酸 V / 1 000', teal) +
            span(170, 322, 121, '同一面积 S')
          : label(221, 115, '单分子膜', edge)) +
        (s === 3 ? rise(337, 73, 101, 'd', brick, 5) + label(243, 165, '误用体积 × 1 000', brick, 15) : '')
    ),
    scene(
      '从上方观察仍在扩展的油膜。内外轮廓对应两个描边时刻。',
      '过早描出的面积等于稳定面积的 80%，纯油酸体积取值正确。',
      '同一体积下，油膜厚度与描出的面积成反比。',
      'd测/d真 = S真/S测 = 1/0.80 = 1.25，估值偏大。',
      (s) =>
        r(15, 18, 174, 138, ice) +
        grid(15, 18, 174, 138, 14.5, 11.5, '#b6d8d5') +
        rep(2, (i) => {
          const k = i ? Math.sqrt(0.8) : 1
          return curve(
            (u) => [
              102 + k * (73 + 5 * Math.cos(3 * u)) * Math.cos(u),
              88 + k * (55 + 5 * Math.cos(3 * u)) * Math.sin(u),
            ],
            0,
            2 * Math.PI,
            i ? brick : teal,
            i ? 2.5 : 2,
            100,
            i ? '6 3' : 'none'
          )
        }) +
        label(267, 42, '稳定面积 S', teal) +
        label(268, 76, s ? '早描 0.80S' : '早描轮廓', brick) +
        (s ? dash(170, 95, 218, 75, brick) + dash(158, 50, 218, 37, teal) : '') +
        (s > 1
          ? r(221, 48, 95, 5, teal) +
            r(221, 82, 76, 5, brick) +
            dash(316, 48, 316, 87, gray) +
            label(268, 111, 'd = V纯 / S', edge, 16)
          : '') +
        (s === 3
          ? r(224, 121, 72, 4, teal) +
            r(224, 128, 90, 4, brick) +
            label(266, 154, '1 ÷ 0.80 = 1.25', brick, 15)
          : '')
    )
  )
  function gasLaw(s, hot) {
    const h = hot ? 96 : 49,
      v = hot ? 48 : 98
    return (
      cylinder(38, 139, 76, h) +
      cylinder(235, 139, 76, v, hot && s > 1) +
      label(76, 160, 'V₁', teal, 16) +
      label(273, 160, hot ? 'V₁ / 2' : '2V₁', blue, 16) +
      (s
        ? rise(125, 139 - h, 139, '', edge) +
          rise(224, 139 - v, 139, '', edge) +
          label(175, 29, hot ? 'p₂ = 3p₁' : 'T 不变', teal, 16)
        : ray(141, 90, 208, 90, edge)) +
      (s > 1
        ? dash(38, 139 - h, 125, 139 - h, teal) +
          dash(224, 139 - v, 311, 139 - v, blue) +
          label(174, 74, hot ? 'pV / T' : 'pV', edge, 17) +
          label(174, 101, '不变', edge)
        : '') +
      (s === 3
        ? rep(2, (i) => {
            const x = i ? 335 : 16,
              h = hot ? (i ? 45 : 15) : i ? 23 : 46
            return (
              r(x - 4, 54, 8, 53, '#f6e4d7') +
              r(x - 4, 107 - h, 8, h, brick) +
              l(x - 7, 107, x + 7, 107, edge, 1.8) +
              label(x, 127, i ? 'p₂' : 'p₁', brick, 14)
            )
          }) + label(174, 128, hot ? '1.5T₁' : 'p₁ / 2', brick, 16)
        : '')
    )
  }
  duet(
    'P24-1',
    '固定质量的两次状态变化',
    '在两幅图旁各列出初态、末态的压强和体积。哪道题还给了温度条件？',
    scene(
      '同种气体等温膨胀，容器截面相同，体积加倍。',
      '两个容器内分子数相同，温度也相同。',
      '定量理想气体等温变化时 pV 不变。平均动能取决于温度。',
      '红色柱高表示压强大小。体积加倍，压强减半。温度不变，分子平均动能也不变。',
      (s) => gasLaw(s, false)
    ),
    scene(
      '定量理想气体体积减半，压强变为原来的三倍。',
      '比较同一份气体的两个状态，压强和体积都发生了变化。',
      '固定气体量，pV/T 不变。用两个状态的 pV 比求温度比。',
      '红色柱高表示压强大小。T₂/T₁ = 3 × 1/2 = 1.5，分子平均动能也变为 1.5 倍。',
      (s) => gasLaw(s, true)
    )
  )
  duet(
    'P24-2',
    '碰到挡板和摩擦暂时锁住活塞',
    '圈出活塞碰到挡板或被摩擦力挡住后的时段。此时气体占据的空间还能改变吗？',
    scene(
      '竖直汽缸内的活塞升至挡板，随后气体继续受热。',
      '刚触顶时为 330 K，结束时为 396 K。留意挡板限制的高度。',
      '触顶后体积不再增大，改用 p/T 不变。',
      'p末/p触 = 396/330 = 1.20。分母用刚触顶时的温度。',
      (s) =>
        rep(2, (i) => {
          const x = i ? 230 : 52
          return (
            cylinder(x, 136, 79, 78, !!i) +
            panel(x - 6, 39, 23, 10, 'ochre') +
            panel(x + 62, 39, 23, 10, 'ochre') +
            label(x + 40, 160, i ? '396 K' : '330 K', i ? brick : teal, 16)
          )
        }) +
        (s ? dash(48, 58, 316, 58, brick, 1.8) + mark(121, 48, 10) + mark(240, 48, 10) : '') +
        (s > 1
          ? rise(143, 58, 136, '', teal) + rise(218, 58, 136, '', teal) + label(180, 88, 'V 不变', teal)
          : '') +
        (s === 3
          ? r(154, 98, 40, 5, teal) + r(154, 106, 48, 5, brick) + label(180, 129, '1.20', brick, 17)
          : '')
    ),
    scene(
      '降温开始后，活塞被静摩擦力暂时维持在原位置。',
      '活塞位置不变，气体没有泄漏。只观察这段停留的时间。',
      '气柱截面和高度不变。此时按定容过程处理，压强正比于热力学温度。',
      '温度下降，压强也下降。静摩擦力随受力情况调整。',
      (s) =>
        cylinder(64, 142, 103, 81) +
        rise(47, 61, 142, 'h', edge, -9) +
        rep(2, (i) =>
          g(
            60 + i * 109,
            54,
            rep(4, (j) => l(-4, j * 4 - 6, 5, j * 4 - 9, gray, 1.4))
          )
        ) +
        (s ? mark(66, 56, 12) + mark(165, 56, 12) + dash(167, 60, 315, 60) : '') +
        label(249, 36, '开始降温', blue, 15) +
        (s > 1
          ? span(66, 165, 148, '截面不变', teal, 18) + label(251, 91, 'p / T 不变', teal, 15)
          : label(257, 87, '活塞未动', edge)) +
        (s === 3 ? ray(230, 105, 230, 145, blue) + start(246, 138, 'p 降低', blue) : '')
    )
  )
  duet(
    'P24-3',
    '水面分界线与肥皂膜下边',
    '在水面上画出分界线，再从侧面看肥皂膜。各有哪几部分液面在相互牵拉或拉着金属丝？',
    scene(
      '俯看平静水面，中央虚线是假想分界线。',
      '水面左右两部分相互牵拉。图中左右、上下都在水平面内。',
      '表面张力沿水面切向。把一侧单独取出，邻侧沿分界线法向拉它。',
      '两侧所受的力等大反向，都在液面内且垂直于分界线。',
      (s) =>
        r(20, 20, 320, 132, '#cfe9ed') +
        rep(48, (i) =>
          r(
            29 + ((i * 43) % 287),
            28 + ((i * 77) % 113),
            6 + ((i * 13) % 17),
            2,
            i % 2 ? '#a5d3df' : '#e7f9f9'
          )
        ) +
        dash(180, 20, 180, 152, edge, 2.1, '6 4') +
        label(107, 46, '左侧') +
        label(253, 46, '右侧') +
        (s ? label(181, 165, '分界线', edge) + point(180, 85) : '') +
        (s > 1
          ? ray(177, 73, 251, 73, teal) + corner(180, 73, 10, 10) + label(256, 99, '右拉左', teal)
          : '') +
        (s === 3
          ? ray(183, 106, 109, 106, brick) + corner(180, 106, -10, -10) + label(101, 132, '左拉右', brick)
          : '')
    ),
    scene(
      '竖直肥皂膜的下边是一根长度为 L 的金属丝。',
      '左图正对皂膜，右侧的放大图把前后两个表面分开画。',
      '单个表面的张力沿膜向上，大小是表面张力系数乘接触线长度。',
      '前后两面同时向上拉，合力为 γL + γL = 2γL。',
      (s) =>
        r(44, 34, 138, 89, '#ccece9') +
        tint(0.5, f('M45 38H142L68 122H45ZM108 122L181 48V87L151 122Z', white)) +
        p('M43 125V32H183V125', edge, 6) +
        panel(40, 121, 146, 9, 'ochre') +
        span(43, 183, 143, 'L') +
        (s
          ? split(204, 19, 139) +
            l(268, 39, 268, 121, teal, 2.6) +
            l(286, 39, 286, 121, blue, 2.6) +
            bead(277, 124, 12, 'ochre') +
            label(278, 24, '侧视放大', edge)
          : label(257, 89, '竖直薄膜')) +
        (s > 1 ? ray(268, 113, 268, 63) + label(245, 77, 'γL', teal, 16) : '') +
        (s === 3
          ? ray(286, 113, 286, 63, blue) + label(311, 77, 'γL', blue, 16) + label(275, 158, '2γL', brick, 17)
          : '')
    )
  )
  function piston(s, compress) {
    const from = compress ? 236 : 137,
      to = compress ? 137 : 236,
      pos = s ? to : from
    return (
      panel(28, 45, 267, 9, 'slate') +
      panel(28, 122, 267, 9, 'slate') +
      panel(26, 45, 10, 86, 'slate') +
      gas(36, 54, pos - 36, 68) +
      panel(pos, 54, 11, 68, 'slate') +
      panel(pos + 10, 82, 291 - pos, 12, 'slate') +
      dash(s ? from : to, 54, s ? from : to, 122, edge, 1.6) +
      (compress ? ray(321, 74, pos + 17, 74, brick) : ray(pos - 75, 74, pos - 13, 74, brick)) +
      (s > 1 ? dash(36, 54, pos, 54, teal, 2.4) + dash(36, 122, pos, 122, teal, 2.4) : '') +
      (s === 3
        ? compress
          ? rep(2, (i) => ray(50 + i * 26, 59, 50 + i * 26, 24, blue))
          : rep(
              12,
              (i) =>
                l(38 + 16 * i, 45, 46 + 16 * i, 37, gray, 1.6) +
                l(38 + 16 * i, 131, 46 + 16 * i, 139, gray, 1.6)
            )
        : '') +
      label(184, 27, compress ? '外界压缩气体' : '气体推动活塞', edge, 15) +
      (s === 1 ? label(329, 99, '80 J', brick, 14) : '') +
      (s ? label(85, 94, compress ? '末温 = 初温' : '绝热', teal) : '') +
      (s > 1 ? label(s === 3 ? 100 : 181, 155, compress ? 'W外 = +80 J' : 'W外 = −80 J', brick, 15) : '') +
      (s === 3 ? label(264, 155, compress ? 'Q = −80 J' : 'ΔU = −80 J', blue, 15) : '')
    )
  }
  duet(
    'P25-1',
    '气体推动活塞与外界压缩气体',
    '把气体圈作研究对象。活塞向哪边移动，题设又怎样限制了传热或温度？',
    scene(
      '车门气缸中的气体绝热膨胀，向外做功 80 J。',
      '从气体的角度记账。绝热意味着没有热量穿过边界。',
      '取外界对气体的功为正。气体对外做功，所以 W外 = −80 J。',
      'ΔU = Q + W外 = 0 − 80 J，内能减少 80 J。',
      (s) => piston(s, false)
    ),
    scene(
      '压缩一定量理想气体，外界对它做功 80 J。',
      '终态温度回到初始温度。只比较整个过程的初态和末态。',
      '理想气体末温等于初温，故 ΔU = 0。外界输入的功为正。',
      '由 0 = Q + 80 J 得 Q = −80 J，气体放出 80 J 热量。',
      (s) => piston(s, true)
    )
  )
  duet(
    'P25-2',
    '两种循环中的体积功',
    '沿箭头走完矩形循环，再描出另一图的两段等容过程。逐段看横坐标怎样变化。',
    scene(
      '气体沿顺时针方向走过一个矩形循环。',
      '高、低压分别是 300 和 100 kPa，体积在 1 至 3 L 间变化。',
      '高压膨胀的功减去低压压缩消耗的功，差就是矩形面积。',
      '(300 − 100) × (3 − 1) kPa·L = 400 J，气体净对外做正功。',
      (s) =>
        axes(52, 137, 331, 15, 'V / L', 'p / kPa', 64, 30) +
        p('M116 107V47H244V107Z', teal, 2.4, s > 1 ? '#fee2bd' : 'none') +
        ray(138, 47, 205, 47) +
        ray(244, 55, 244, 91) +
        ray(226, 107, 155, 107, brick) +
        ray(116, 100, 116, 62, brick) +
        t(31, 52, '300') +
        t(31, 112, '100') +
        t(116, 156, '1') +
        t(244, 156, '3') +
        (s
          ? dash(52, 47, 116, 47) +
            dash(52, 107, 116, 107) +
            dash(116, 107, 116, 137) +
            dash(244, 107, 244, 137)
          : '') +
        (s === 3
          ? rep(7, (i) => {
              const x = 122 + i * 16
              return i < 2 || i > 4
                ? l(x, 103, x + 18, 51, '#ebba8b', 1.8)
                : l(x, 103, x + 4.5, 90, '#ebba8b', 1.8) + l(x + 13.5, 64, x + 18, 51, '#ebba8b', 1.8)
            }) + label(180, 83, '400 J', brick, 17)
          : '')
    ),
    scene(
      '斯特林循环由两条等温线和两条竖直线围成。',
      '题目只问两段竖直过程。沿过程分别读横坐标。',
      '体积不变，p–V 图上竖直线段下没有横向宽度。',
      '两段体积功都为零。温度、内能和交换的热量仍可以变化。',
      (s) =>
        axes(46, 147, 328, 15, 'V', 'p', 45, 24) +
        rep(2, (i) => curve((u) => [46 + u, 147 - (i ? 4500 : 9900) / u], 90, 243, i ? blue : teal, 2.5)) +
        rep(2, (i) => {
          const u = i ? 243 : 90
          return (
            l(46 + u, 147 - 9900 / u, 46 + u, 147 - 4500 / u, s ? brick : edge, s ? 3.5 : 2) +
            (s ? dash(46 + u, 147 - 4500 / u, 46 + u, 147, brick) : '') +
            (s > 1
              ? graphDot(46 + u, 147 - 9900 / u, brick) +
                graphDot(46 + u, 147 - 4500 / u, brick) +
                t(46 + u, 165, i ? 'V₂' : 'V₁', brick)
              : '')
          )
        }) +
        label(220, 46, '高温', teal) +
        label(195, 142, '低温', blue) +
        (s === 3
          ? ringAt(136, 147, 5, brick) +
            ringAt(289, 147, 5, brick) +
            label(90, 77, 'W = 0', brick) +
            label(318, 94, 'W = 0', brick)
          : '')
    )
  )

  // 原子吸收光子和碰撞激发同用能量纵轴，碰撞多出散射电子一项。
  duet(
    'P26-1',
    '两种原子激发过程',
    '从初始能级向上量出各段能量差。入射的是光子还是电子，离开时能带走什么？',
    scene(
      '原子只有两个能级。左侧一束单色光入射。',
      '初态在 E₁，末态在 E₂。这里只吸收一个光子，忽略反冲。',
      '吸收前的总能量是 E₁ + hν，末态能量是 E₂。',
      '光子能量恰好等于能级差。两边除以 h，得 ν = (E₂ − E₁) / h。',
      (s) =>
        l(119, 123, 307, 123, blue, 2.8) +
        l(119, 43, 307, 43, teal, 2.8) +
        label(326, 128, 'E₁', blue, 17) +
        label(326, 48, 'E₂', teal, 17) +
        sine(19, 103, 84, 9, 21, 0, plum) +
        ray(20, 121, 109, 121, plum) +
        label(57, 80, '光子', plum) +
        tint(s === 3 ? 0.28 : 1, bead(157, 123, 8, 'azure')) +
        (s ? rise(285, 43, 123, 'ΔE', edge, -12) + tint(s === 3 ? 1 : 0.45, bead(157, 43, 8, 'jade')) : '') +
        (s > 1 ? ray(157, 112, 157, 53, teal) + label(184, 89, 'hν', teal, 16) : '') +
        (s === 3 ? label(193, 158, 'hν = E₂ − E₁', brick, 16) : '')
    ),
    scene(
      '基态氦离子与动能 50 eV 的电子碰撞。',
      '以基态为零。三个激发能依次是 40.8、48.4、51.0 eV。',
      '碰后电子可保留部分动能。把能级与 50 eV 上限逐一比较。',
      '48.4 eV 可以达到，51.0 eV 已超过上限。最高到 n = 3，电子还剩 1.6 eV。',
      (s) => {
        const Y = (E) => 129 - (E - 39) * 8.6
        return (
          bead(38, 71, 9, 'azure') +
          ray(52, 71, 104, 71, blue) +
          label(67, 51, '50 eV', blue, 16) +
          bead(128, 71, 12, 'clay') +
          ringAt(128, 71, 21, gray) +
          bead(128, 50, 5, 'azure') +
          label(127, 116, 'He⁺', edge, 15) +
          (s
            ? [40.8, 48.4, 51]
                .map(
                  (E, i) =>
                    l(184, Y(E), 276, Y(E), i === 1 && s === 3 ? brick : edge, 2.4) +
                    start(286, Y(E) + 5, E.toFixed(1), edge, 14) +
                    end(173, Y(E) + 5, String(2 + i), teal, 14)
                )
                .join('') + label(232, 157, '激发能 / eV', edge)
            : label(243, 80, '基态 → 激发态', edge, 16)) +
          (s > 1
            ? dash(182, Y(50), 277, Y(50), brick, 2, '5 3') +
              label(226, 82, '入射上限', brick) +
              ray(226, 67, 226, Y(50) + 2, brick)
            : '') +
          (s === 3
            ? ray(123, 41, 100, 18, blue) + end(90, 23, '余 1.6 eV', blue) + mark(263, Y(48.4), 7)
            : '')
        )
      }
    )
  )
  function photon(x, y, period = 18, inkColor = plum) {
    return sine(x, y, 72, 6, period, 0, inkColor) + arrow(x + 72, y, x + 85, y, inkColor, 1.8, 7)
  }
  duet(
    'P26-2',
    '光源与金属表面的配对',
    '给每块金属标出逸出功，再标入射光的条件。两次比较分别固定了什么？',
    scene(
      '同一束单色光分别照在锡板和铟板上。',
      '用相同的单位排出两个逸出功和入射光子能量的位置。',
      '以 4.00 eV 为刻度起点。光子能量线高于铟的门槛，低于锡的门槛。',
      '铟的最大初动能为 0.21 eV。锡还缺 0.12 eV，不能逸出光电子。',
      (s) =>
        s < 2
          ? rep(2, (i) => {
              const x = 94 + 172 * i
              return (
                g(x, 17, photon(0, 0, 18), 90) +
                panel(x - 62, 107, 124, 16, i ? 'azure' : 'slate') +
                (s ? l(x - 42, 127, x + 42, 127, i ? blue : edge, 2.2) + point(x, 106, plum, 4) : '') +
                label(x, 148, i ? (s ? '铟 4.09 eV' : '铟') : s ? '锡 4.42 eV' : '锡', edge, 16)
              )
            }) + label(180, 77, '4.30 eV', plum)
          : rep(2, (i) => {
              const x = 106 + i * 146,
                y = 144 - (i ? 9 : 42) * 2.5
              return (
                stripe(x - 39, y, 78, 144 - y, i ? teal : edge) +
                label(x, y - 10, i ? '4.09' : '4.42', edge) +
                label(x, 164, i ? '铟' : '锡', edge)
              )
            }) +
            l(35, 144, 333, 144, gray, 1.6) +
            t(21, 149, '4.00', gray, 13) +
            dash(44, 69, 330, 69, plum, 2.4) +
            label(181, 60, '4.30 eV', plum) +
            (s === 3
              ? rise(306, 69, 121.5, '', brick) +
                label(252, 89, '0.21', brick) +
                rise(54, 39, 69, '', brick) +
                label(109, 59, '差 0.12', brick)
              : '')
    ),
    scene(
      '金属板不变，先后用两种频率的单色光照射。',
      '低频光 a 已能打出电子。换成频率更高的光 b，逸出功保持不变。',
      '最快电子的动能是 hν − W₀。反向电场恰好把这份动能耗尽。',
      '光 b 的频率较高，最大初动能更大。由 eU止 = hν − W₀ 可知遏止电压也更大。',
      (s) =>
        photon(29, 47, 24, blue) +
        photon(29, 107, 12, plum) +
        t(16, 52, 'a', blue, 16) +
        t(16, 112, 'b', plum, 16) +
        panel(119, 23, 14, 109, 'slate') +
        panel(307, 23, 14, 109, 'sand') +
        label(126, 155, '同一金属', edge) +
        (s
          ? label(65, 82, 'ν(b) > ν(a)', plum, 16) +
            label(220, 26, 'W₀ 不变', edge) +
            point(119, 47, blue) +
            point(119, 107, plum)
          : '') +
        (s > 1
          ? bead(151, 49, 6, 'azure') +
            bead(151, 106, 6, 'azure') +
            ray(161, 49, 216, 49, blue) +
            ray(161, 106, 276, 106, plum) +
            label(208, 82, '最大初动能', teal)
          : '') +
        (s === 3
          ? label(262, 155, 'U止增大', brick, 16) +
            ray(298, 78, 259, 78, brick) +
            label(279, 64, '电场力', brick, 13)
          : '')
    )
  )
  duet(
    'P26-3',
    '电子能谱和加速电压',
    '把电子获得动能前后的状态连起来。哪题直接给了动能，哪题给了加速过程？',
    scene(
      '能谱仪测得一束非相对论电子的动能。',
      '质量 m 已知，把电子的动能和所求的物质波长分别标出。',
      '动能与动量满足 Eₖ = p²/(2m)。物质波长由 λ = h/p 确定。图中波形表示波长，不是电子轨迹。',
      '用 p = √(2mEₖ) 代入，得到 λ = h/√(2mEₖ)。',
      (s) =>
        panel(19, 43, 88, 75, 'slate') +
        r(27, 51, 72, 39, '#163d43') +
        p('M34 81H48L54 77L57 59L61 67L65 79L77 81H92', mint, 2) +
        rep(3, (i) => bead(38 + 23 * i, 103, 5, i ? 'jade' : 'ochre')) +
        panel(105, 68, 14, 25, 'ochre') +
        label(63, 29, '能谱仪') +
        bead(154, 81, 9, 'azure') +
        ray(168, 81, 209, 81, edge) +
        sine(217, 81, 120, 16, 60) +
        (s ? label(151, 58, 'm，Eₖ', blue, 15) + span(232, 292, 46, 'λ', teal, -9) : '') +
        (s > 1
          ? ray(166, 145, 188, 145, teal) +
            label(187, 70, 'p', blue, 16) +
            (s === 3
              ? dash(232, 46, 232, 65, teal) +
                dash(292, 46, 292, 65, teal) +
                point(232, 65, brick) +
                point(292, 65, brick)
              : '') +
            label(102, 150, 'p = √(2mEₖ)', teal, 16) +
            label(257, 150, s === 3 ? 'λ = h/√(2mEₖ)' : 'λ = h/p', s === 3 ? brick : teal, 16)
          : '')
    ),
    scene(
      '静止电子在两个加速电压下分别获得动能。',
      '把 10 kV 写成 10 000 V，再看电压倍数。',
      '从静止加速，动能等于 eU。电压增至 100 倍，动量增至 10 倍。',
      '同一段长度，上图容纳 2 个完整波长，下图容纳 20 个。波长变为原来的 1/10。',
      (s) =>
        rep(2, (i) => {
          const y = 50 + i * 73
          return (
            panel(24, y - 20, 9, 40, 'slate') +
            panel(139, y - 20, 9, 40, 'slate') +
            bead(49, y, 6, 'azure') +
            ray(60, y, 121, y, blue) +
            label(86, y - 18, i ? (s ? '10 000 V' : '10 kV') : '100 V', edge) +
            (s === 3
              ? sine(170, y, 160, 9, i ? 8 : 80, 0, i ? brick : blue)
              : s > 1
                ? ray(170, y, i ? 330 : 186, y, i ? brick : blue) + label(250, y - 13, i ? '10p' : 'p', edge)
                : s
                  ? label(245, y + 6, i ? '电压 × 100' : '原电压', teal, 16)
                  : dash(161, y, 328, y))
          )
        }) + (s === 3 ? label(251, 91, 'λ₂ = λ₁ / 10', brick, 16) : '')
    )
  )

  // 每格代表初始母核总量的十六分之一。单核的分支保留整数颗粒。
  function sample(x, n) {
    return (
      panel(x - 40, 36, 80, 80, 'slate') +
      r(x - 36, 40, 72, 72, '#edf7f4') +
      rep(16, (k) => {
        const u = x - 26 + (k % 4) * 17,
          v = 50 + Math.floor(k / 4) * 17
        return (k * 7) % 16 < n ? bead(u, v, 6.4, 'iris') : ringAt(u, v, 4.8, light)
      })
    )
  }
  const nucleus = (x, y, k = 1) =>
    g(
      x,
      y,
      rep(6, (i) => bead(...xy(0, 0, 11, 60 * i), 8, i % 2 ? 'slate' : 'clay')) + bead(0, 0, 8, 'clay'),
      0,
      k
    )
  duet(
    'P27-1',
    '跟踪一份样品或一颗母核',
    '先找出一个半衰期的起点和终点。是在统计一整份样品，还是追踪一颗核？',
    scene(
      '一份钍 234 样品最初有 1.00 g 母核。每格代表初始母核量的 1/16。',
      '沿时间轴标出两个 24 天，只统计尚未衰变的钍 234。',
      '每过一个半衰期，母核的剩余量约减半。先从 16 格减到 8 格。',
      '48 天后约有 4 格。1.00 × (1/2)² g = 0.25 g。',
      (s) =>
        sample(59, 16) +
        label(59, 23, '1.00 g', plum, 15) +
        arrow(59, 136, 338, 136, edge, 1.6, 7) +
        label(59, 160, '0 天', edge) +
        label(301, 160, '48 天', edge) +
        rep(3, (i) => point(59 + 121 * i, 136, plum)) +
        (s
          ? label(180, 160, '24 天', edge) + span(59, 180, 124, '', gray) + span(180, 301, 124, '', gray)
          : '') +
        (s > 1 ? sample(180, 8) + label(180, 23, '0.50 g', teal, 15) : label(181, 81, '经过 24 天', edge)) +
        (s === 3 ? sample(301, 4) + label(301, 23, '0.25 g', brick, 15) : label(300, 81, '母核余量', plum))
    ),
    scene(
      '从样品里选出一颗未衰变的核，单独跟踪它。',
      '观察经过一个半衰期 T 时这颗核的状态。',
      '单个母核只有两种结果。还保持原样，或已经发生衰变。',
      '两种结果各有 1/2 的概率。单次观察无法指定它在哪一刻衰变。',
      (s) =>
        nucleus(64, 83, 1.15) +
        label(64, 131, '一颗母核', edge) +
        (s ? span(65, 199, 24, 'T', teal, 19) : '') +
        (s > 1
          ? ray(92, 83, 205, 49) +
            ray(92, 83, 205, 118, brick) +
            nucleus(232, 44, 0.8) +
            bead(228, 121, 13, 'ochre') +
            bead(250, 109, 4, 'azure') +
            (s === 3
              ? l(138, 145, 204, 145, teal, 7) +
                l(204, 145, 270, 145, brick, 7) +
                l(204, 138, 204, 152, ink, 1.7)
              : '') +
            start(266, 48, s === 3 ? '存活 ½' : '仍存活', teal) +
            start(266, 127, s === 3 ? '衰变 ½' : '已衰变', brick)
          : ray(100, 83, 220, 83, gray) + ringAt(251, 83, 23, gray) + label(251, 90, '？', gray, 20))
    )
  )
  duet(
    'P27-2',
    '反应前后要核算的两种量',
    '框出反应前后的全部粒子。核素符号旁的两个数和天平上的读数各代表什么？',
    scene(
      '氩 40 与金 197 相遇，产物为一个新核和两个中子。图标只区分核种。',
      '标在每个核下的是质量数 A 和质子数 Z。每个中子记作 (1, 0)。',
      '分别列两行守恒关系。中子计入质量数，不计入质子数。',
      'A = 40 + 197 − 2 = 235，Z = 18 + 79 = 97。',
      (s) =>
        nucleus(45, 58, 0.7) +
        nucleus(121, 58, 1.04) +
        label(45, 25, 'Ar', teal, 16) +
        label(121, 25, 'Au', teal, 16) +
        label(79, 63, '+', edge, 19) +
        ray(149, 58, 202, 58) +
        nucleus(237, 58, 1.14) +
        label(237, 25, '新核', edge) +
        label(277, 63, '+', edge, 19) +
        bead(301, 58, 8, 'slate') +
        bead(324, 58, 8, 'slate') +
        label(312, 25, '2 n', edge, 16) +
        (s
          ? rep(4, (i) => {
              const x = [45, 121, 237, 312][i]
              return dash(x, 84, x, 92, gray, 1.4)
            }) +
            (s > 1 ? r(20, 90, 329, 28, ice) + r(20, 126, 329, 28, fog) : '') +
            (s === 3 ? l(218, 116, 255, 116, brick, 2.2) + l(218, 152, 255, 152, brick, 2.2) : '') +
            [
              ['40', '18'],
              ['197', '79'],
              [s === 3 ? '235' : 'A', s === 3 ? '97' : 'Z'],
              ['2 × 1', '2 × 0'],
            ]
              .map(([A, Z], i) => {
                const x = [45, 121, 237, 312][i]
                return (
                  label(x, 110, A, i === 2 ? brick : teal, 16) + label(x, 146, Z, i === 2 ? brick : blue, 16)
                )
              })
              .join('') +
            t(15, 110, 'A', teal) +
            t(15, 146, 'Z', blue)
          : '') +
        (s > 1
          ? rep(
              2,
              (i) =>
                label(79, 110 + i * 36, '+', gray) +
                label(176, 110 + i * 36, '=', gray) +
                label(277, 110 + i * 36, '+', gray)
            )
          : '')
    ),
    scene(
      '大量反应前后，比较两侧所有粒子的静质量总和。两条横带只示意大小。',
      '质量差为 1.0 g，先把单位换为千克。',
      '条带末端标出质量差。能量等于静质量差乘光速的平方。',
      '代入 1.0 × 10⁻³ kg 和 3.0 × 10⁸ m/s，释放 9.0 × 10¹³ J。',
      (s) =>
        panel(91, 29, 230, 21, 'azure') +
        panel(91, 83, 170, 21, 'jade') +
        end(78, 46, '反应前', blue) +
        end(78, 100, '反应后', teal) +
        (s
          ? dash(261, 50, 261, 116) + dash(321, 50, 321, 116) + span(261, 321, 68, '1.0 g', brick, 23)
          : '') +
        (s === 3
          ? rep(6, (i) => l(263 + i * 9, 48, 271 + i * 9, 31, ivory, 1.65)) +
            p('M291 107v9h-62l-8 10', brick, 1.8)
          : '') +
        (s > 1
          ? label(107, 144, 'Q = Δm c²', teal, 17) +
            ray(166, 138, 193, 138, brick) +
            label(272, 144, s === 3 ? '9.0 × 10¹³ J' : 'Δm 用 kg', s === 3 ? brick : edge, 16)
          : '')
    )
  )
  duet(
    'P28-1',
    '风机叶轮和充电桩的电表',
    '在风机旁用箭头标出能量的输入与输出。充电桩显示的是多长时间内累计的电能？',
    scene(
      '海边风机把通过叶轮扫掠面的部分风能转化为电能。',
      '电功率 3.14 MW 在输出端，风能转为电能的效率是 20%。',
      '把单位时间流入的风能分成五份，其中一份转为电能。',
      '3.14 ÷ 0.20 = 15.7 MW。每秒流入的风能约为 15.7 MJ。',
      (s) =>
        bay(138) +
        turbine(113, 137, 1.08) +
        rep(3, (i) => ray(17, 33 + 24 * i, 65, 33 + 24 * i, blue)) +
        shelf(10, 137, 157, 9, 'sand') +
        p('M127 125H179V81H210', edge, 2.5) +
        panel(210, 54, 121, 57, 'slate') +
        r(216, 60, 109, 31, '#133942') +
        t(269, 82, '3.14 MW', mint, 17) +
        rep(3, (i) => r(222 + 12 * i, 98, 7, 5, i ? mint : honey)) +
        (s
          ? label(269, 32, 'η = 20%', teal, 16) + label(45, 113, '风能', blue) + ray(179, 81, 206, 81, teal)
          : '') +
        (s > 1 ? rep(5, (i) => panel(213 + i * 24, 120, 21, 12, i ? 'slate' : 'jade')) : '') +
        (s === 3 ? l(213, 137, 330, 137, brick, 2.2) + label(239, 160, '输入 15.7 MJ / s', brick, 16) : '')
    ),
    scene(
      '充电桩在一分钟内送出 20 度电。计量屏显示这段时间累计的电量。',
      '一度电是 1 kW·h。时间和电量要换成配套的单位。',
      '一分钟等于 1/60 小时。平均功率等于这段电量除以所用时间。',
      '把一小时划成 60 格，橙色一格表示本次用时。20 kW·h ÷ (1/60 h) = 1 200 kW = 1.2 MW。',
      (s) =>
        road(131) +
        panel(34, 26, 85, 105, 'slate') +
        panel(41, 33, 71, 38, 'jade') +
        r(44, 36, 65, 32, '#183b44') +
        t(76, 58, s ? '20 kW·h' : '20 度', ivory, 14) +
        panel(56, 83, 39, 19, 'ochre') +
        p('M119 65Q145 65 141 100T180 118H211', ink, 4) +
        auto(250, 131, 'jade', 1.25) +
        ringAt(170, 48, 28, edge) +
        rep(12, (i) => l(...xy(170, 48, 22, i * 30), ...xy(170, 48, 26, i * 30), gray, 1.4)) +
        l(170, 48, 170, 30, brick, 2.8) +
        point(170, 48, brick, 3.5) +
        panel(164, 14, 12, 6, 'slate') +
        (s ? arcArrow(170, 48, 33, -90, 260, teal, 2.2) : '') +
        (s > 1 ? span(217, 312, 70, '60 s', blue, 20) : '') +
        (s === 3
          ? rep(60, (i) => r(214 + (i % 20) * 5, 12 + Math.floor(i / 20) * 6, 4, 5, i ? '#7e9ea3' : brick))
          : '') +
        label(267, 52, s > 1 ? '1 / 60 h' : '1 min', teal, 16) +
        (s > 1
          ? label(181, 165, s === 3 ? '1 200 kW = 1.2 MW' : 'P平均 = 电量 / 时间', s === 3 ? brick : teal, 16)
          : '')
    )
  )

  duet(
    'P29-1',
    '玻璃丝表面和镜头接收边缘',
    '先画法线，再标出两条边缘光线。图中给出的全视角和入射角分别从哪里量起？',
    scene(
      '光从玻璃丝内部射向与真空相邻的平面。',
      '入射角从法线量起。图中先标出一条一般入射光线。',
      '临界时，折射光沿界面传播。折射角为 90°，故 n sin C = 1。',
      'sin C = √3/2，从法线到入射光线的夹角为 60°。',
      (s) => {
        const a = s > 1 ? 150 : 133
        return (
          r(8, 49, 344, 93, ice) +
          l(8, 49, 352, 49, blue, 2.6) +
          l(8, 142, 352, 142, blue, 2.6) +
          label(56, 30, '真空', blue) +
          label(289, 120, 'n = 2 / √3', blue, 16) +
          ray(...xy(179, 49, s > 1 ? 153 : 112, a), 179, 49, brick) +
          (s
            ? dash(179, 15, 179, 135, edge) +
              label(155, 26, '法线', edge) +
              arc(179, 49, 35, 90, a, teal, 2.2) +
              label(154, 104, s === 3 ? '60°' : s > 1 ? 'C' : 'i', teal, 16)
            : '') +
          (s === 3
            ? dash(179 - (153 * Math.sqrt(3)) / 2, 125.5, 179, 125.5, teal) + corner(179, 125.5, -9, -9, teal)
            : '') +
          (s > 1
            ? ray(179, 49, 333, 49, brick) +
              corner(179, 49, 13, -13) +
              label(248, 30, '90°', brick, 16) +
              label(180, 164, s === 3 ? 'sin C = √3 / 2' : 'n sin C = sin 90°', teal, 15)
            : '')
        )
      }
    ),
    scene(
      '镜头轴线垂直于介质表面。边缘光线在介质内围出 120° 的全视角。',
      '空气中的极限入射光几乎贴着表面。镜头轴平分全视角。',
      '入射点处的法线平行于镜头轴，折射角等于半视角 60°。',
      '空气一侧取极限角 90°，由 1 = n sin 60° 得 n = 2/√3。',
      (s) => {
        const d = 65 * Math.sqrt(3),
          x = 180 - d
        return (
          r(7, 49, 346, 120, ice) +
          l(7, 49, 353, 49, blue, 2.4) +
          dash(180, 13, 180, 52, gray) +
          dash(180, 81, 180, 143, gray) +
          f(`M${x} 49H${180 + d}L180 114Z`, '#c0e5df') +
          ray(x, 49, 180, 114, brick) +
          ray(180 + d, 49, 180, 114, brick) +
          dash(180, 49, 180, 55, gray) +
          dash(180, 79, 180, 114, gray) +
          panel(147, 126, 66, 24, 'slate') +
          ellipse(180, 120, 45, 8, '#a9dfeb', edge, 2) +
          arc(180, 114, 30, 210, 330, teal, 2) +
          label(180, 73, '120°', teal, 16) +
          label(263, 25, '空气', blue) +
          (s
            ? ray(11, 49, x, 49, brick) + dash(x, 12, x, 134, gray) + label(109, 26, '极限入射', brick)
            : '') +
          (s === 3
            ? corner(x, 49, -13, -13, brick) +
              ray(348, 49, 180 + d, 49, brick) +
              dash(180 + d, 12, 180 + d, 112, gray) +
              arc(180 + d, 49, 27, 90, 150, teal, 2)
            : '') +
          (s > 1
            ? arc(x, 49, 27, 30, 90, teal, 2) +
              label(x + 22, 100, '60°', teal, 16) +
              label(280, 135, s === 3 ? 'n = 2 / √3' : 'n sin 60° = 1', blue, 15)
            : '')
        )
      }
    )
  )
  function pulseClock(x, y, a) {
    return (
      ringAt(x, y, 22, edge) +
      rep(12, (i) => l(...xy(x, y, 17, i * 30), ...xy(x, y, 20, i * 30), edge, 1.3)) +
      l(x, y, x, y - 14, gray, 1.7) +
      rayAt(x, y, 17, a - 90, brick) +
      point(x, y, edge, 2.5)
    )
  }
  duet(
    'P30-1',
    '飞行粒子和飞船发出的光',
    '在粒子和飞船旁分别标出观察者。第一题给的是谁的计时结果，第二题要在何处测速？',
    scene(
      '实验室追踪高速粒子的产生和衰变两个事件。图中表示平均寿命。',
      '在粒子自己的参考系里，产生和衰变在同一个位置，固有寿命为 2 μs。',
      '实验室里两个事件发生在不同位置。实验室时间间隔是固有时间的 γ 倍。',
      '平均寿命 Δt = 3 × 2 μs = 6 μs。每格表示 2 μs，共有三格。',
      (s) =>
        split(92, 14, 146) +
        end(79, 46, '粒子系', teal) +
        end(79, 124, '实验室', blue) +
        pulseClock(123, 42, 60) +
        label(173, 48, '2 μs', teal, 15) +
        bead(122, 120, 10, 'azure') +
        ray(139, 120, 280, 120, blue) +
        rep(3, (i) => rayAt(291, 120, 25, 45 * i - 45, brick)) +
        label(125, 155, '产生', edge) +
        label(302, 155, '衰变', edge) +
        (s
          ? label(213, 103, 'γ = 3', blue, 15) +
            label(280, 24, '同一位置', teal) +
            mark(123, 42, 27, teal) +
            dash(122, 101, 122, 91, blue) +
            dash(291, 101, 291, 91, blue)
          : '') +
        (s > 1
          ? panel(221, 40, 32, 11, 'jade') +
            rep(3, (i) => panel(158 + i * 35, 134, 32, 11, s === 3 ? 'azure' : 'slate')) +
            (s === 3 ? rep(4, (i) => l(157 + i * 35, 130, 157 + i * 35, 149, blue, 1.5)) : '') +
            label(269, 73, s === 3 ? 'Δt = 6 μs' : 'Δt = γ Δτ', brick, 16)
          : '')
    ),
    scene(
      '飞船相对地面向右匀速飞行，沿前进方向发出一束真空光。',
      '分开标出飞船和光脉冲。地面观察者要测的是光的传播速率。',
      '真空光速不随光源的运动而改变。分别标记飞船系和地面系。',
      '同一束光在两个惯性系中测得的速率都是 c，不能把 0.6c 直接加上去。',
      (s) =>
        sky(360, 174) +
        globe(51, 128, 33) +
        orbiter(99, 49, 1.3, 90) +
        arrow(129, 49, 202, 49, mint, 2.5, 8) +
        sine(211, 49, 97, 7, 19.4, 0, sun) +
        arrow(308, 49, 338, 49, sun, 2, 8) +
        t(159, 29, '0.6c', ivory, 16) +
        t(263, 27, '光脉冲', sun, 15) +
        (s ? dash(97, 90, 331, 90, '#88babd') + t(129, 132, '地面系', ice, 15) : '') +
        (s > 1
          ? arrow(180, 61, 331, 61, sun, 2.2, 8) +
            t(149, 77, '飞船系', ice, 15) +
            t(263, 81, '光速 c', sun, 16)
          : '') +
        (s === 3 ? arrow(180, 127, 331, 127, sun, 2.2, 8) + t(254, 154, '光速 c', sun, 16) : '')
    )
  )
  // 以摆球中心记录高度。两根线各自的圆弧都由实长与同一落差反求。
  duet(
    'P31-1',
    '弹性正碰与碰后粘连',
    '在两段轨迹的碰撞处画一条分界线。碰后是几个物体在运动，随后又经过哪里？',
    scene(
      '甲球从高出最低点 h 的位置释放。两线长不同，两球最低点等高。',
      '最低点是碰撞位置。两球质量相等，乙起初静止。',
      '碰前 mgh 转化为动能，等质量弹性正碰后，乙获得甲原来的速度。',
      '乙把这份动能换回重力势能。两次高度差相同，最大摆角可以不同。',
      (s) => {
        const R = 114,
          r = 83,
          h = 45,
          y = 138,
          u = 169,
          v = 191
        const a = (Math.asin((R - h) / R) * 180) / Math.PI,
          b = (Math.asin((r - h) / r) * 180) / Math.PI
        const A = xy(u, y - R, R, 180 - a),
          B = xy(v, y - r, r, b)
        return (
          shelf(144, 15, 189, 9) +
          shelf(181, 46, 220, 9) +
          l(u, y - R, ...A, ink, 2.1) +
          dash(u, y - R, u, y) +
          l(v, y - r, v, y, ink, 2.1) +
          arc(u, y - R, R, 90, 180 - a, gray, 1.5, '4 4') +
          dash(31, y, 326, y) +
          bead(...A, 11, 'clay') +
          bead(v, y, 11, 'azure') +
          tint(0.45, bead(u, y, 11, 'clay')) +
          rise(41, y - h, y, 'h', edge, -9) +
          label(A[0], 72, '甲', brick) +
          label(v + 21, 119, '乙', blue) +
          (s ? label(264, 38, '等质量', teal) + point(u, y - R) + point(v, y - r) : '') +
          (s > 1 ? ray(v + 13, y, 257, y, blue) + label(234, 161, 'v', blue, 16) : '') +
          (s === 3
            ? arc(v, y - r, r, b, 90, blue, 1.8) +
              l(v, y - r, ...B, blue, 2) +
              bead(...B, 11, 'azure') +
              dash(A[0] + 12, y - h, 318, y - h, teal) +
              rise(316, y - h, y, 'h', teal)
            : '')
        )
      }
    ),
    scene(
      '小车冲向静止物块，碰后整体进入右侧粗糙面。',
      '碰撞前两者等质量。车速为 4 m/s，粗糙面的动摩擦因数为 0.20。',
      '粘连时先守恒动量。2m v = m × 4 m/s，得共速 2 m/s。',
      '滑停时减速度大小 μg = 2 m/s²。用碰后共速求得滑行距离为 1 m。',
      (s) =>
        rail(12, 118, 166) +
        platform(166, 118, 348, 'sand') +
        rep(18, (i) => l(166 + 10 * i, 118, 170 + 10 * i, 114, gray, 1.4)) +
        cart(51, 118, 'jade', 'm', 1) +
        crate(143, 118, 44, 38, 'sand', 'm') +
        ray(55, 62, 117, 62) +
        label(86, 46, '4 m/s', teal, 16) +
        (s
          ? label(143, 66, '静止', edge) +
            label(270, 157, 'μ = 0.20', brick) +
            dash(166, 80, 166, 136, brick, 1.8) +
            l(169, 136, 346, 136, brick, 1.8)
          : '') +
        (s > 1
          ? cart(208, 118, 'jade', '', 0.83) +
            crate(250, 118, 35, 33, 'sand') +
            ray(205, 69, 236, 69, blue) +
            label(221, 56, '2 m/s', blue, 16)
          : '') +
        (s === 3
          ? dash(166, 30, 166, 80, brick) +
            dash(332, 30, 332, 118, brick) +
            span(166, 332, 30, '1 m', brick, -10) +
            ray(307, 95, 277, 95, brick) +
            label(293, 82, 'f', brick, 15)
          : '')
    )
  )

  function boardStage(s, relative) {
    if (s < 2) {
      // 甲乙的速度用同一标尺。加速度另画在物体和板上，避免把不同量直接比较。
      const speed = relative ? 6 : 4
      return (
        rail(10, 122, 350) +
        shelf(53, 103, 327, 19, 'sand') +
        crate(75, 103, 43, 34, 'jade', relative ? '' : 'm') +
        ray(77, 53, 77 + 18 * speed, 53) +
        rep(speed - 1, (i) => l(95 + 18 * i, 49, 95 + 18 * i, 57, teal, 1.6)) +
        label(77 + 9 * speed, 37, speed + ' m/s', teal, 15) +
        label(253, 89, '板初静止', edge) +
        (s
          ? relative
            ? ray(67, 89, 16, 89, brick) +
              label(37, 72, '6', brick, 16) +
              ray(131, 112, 165, 112, blue) +
              label(186, 117, '4', blue, 16) +
              label(183, 157, '加速度大小 / (m·s⁻²)', edge)
            : span(75, 298, 141, '相对滑动 2 m', teal) + label(228, 117, 'm', ink)
          : '')
      )
    }
    if (relative)
      return (
        axes(53, 138, 334, 15, 't / s', 'v相对 / (m·s⁻¹)', 42, 30) +
        p('M53 48H53L305 138H53Z', teal, 2.1, s === 3 ? '#ffdbaa' : fog) +
        t(32, 53, '6', edge, 16) +
        label(232, 48, '斜率 −10 m/s²', teal) +
        t(289, 159, '0.6', blue) +
        (s === 3 ? label(139, 119, '1.8 m', brick, 17) : '')
      )
    return (
      axes(44, 141, 337, 19, 't / s', 'v / (m·s⁻¹)', 42, 26) +
      f('M44 141L254 89V141Z', s === 3 ? '#ffd7a8' : '#d5f2ed') +
      l(44, 37, 254, 89, teal, 2.6) +
      l(44, 141, 254, 89, blue, 2.6) +
      dash(44, 89, 254, 89) +
      dash(254, 89, 254, 141) +
      graphDot(254, 89) +
      t(27, 42, '4') +
      t(27, 94, '2') +
      t(254, 159, '1') +
      label(282, 95, '共速', teal) +
      label(164, 52, '块', teal) +
      label(215, 129, s === 3 ? '板 1 m' : '板', s === 3 ? brick : blue, 15)
    )
  }
  duet(
    'P31-2',
    '板的位移与块相对板的位移',
    '在地面上标出板和滑块各自的起点、终点。两题要求的距离分别从哪里量起？',
    scene(
      '物体以 4 m/s 滑上静止的等质量长木块。两图速度箭头每格代表 1 m/s。',
      '地面光滑。相对滑动 2 m 时两者刚好共速，求板对地的位移。',
      '动量守恒给出共速 2 m/s。两条速度线之间的三角形面积是 2 m，历时 1 s。',
      '板对地的位移取蓝线下方面积，等于 1 × 2 ÷ 2 = 1 m。',
      (s) => boardStage(s, false)
    ),
    scene(
      '滑块以 6 m/s 从静止木板的左端滑上。用与甲图相同的速度标尺。',
      '向右为正。滑块的加速度向左，板的加速度向右，两者大小分别为 6 和 4 m/s²。',
      '相对加速度为 −6 − 4 = −10 m/s²。相对速度从 6 m/s 降到零，历时 0.6 s。',
      '相对位移取相对速度曲线下方的面积，等于 6 × 0.6 ÷ 2 = 1.8 m。',
      (s) => boardStage(s, true)
    )
  )
  function cutString(s, low) {
    const scale = low ? 32.5 : 21,
      x = 113,
      y = 143,
      cy = low ? y - 3 * scale : 76,
      R = low ? 1.2 * scale : 38
    const h = low ? 1.8 : 5,
      b = y - h * scale,
      speed = low ? 5 : 4,
      T = Math.sqrt(h / 5),
      distance = speed * T * scale
    return (
      bay(y) +
      shelf(5, y, 355, 8, 'sand') +
      arc(x, cy, R, 0, 360, gray, 1.6, '4 4') +
      l(x, cy, x, b, edge, 2.2) +
      bead(x, cy, 5, 'slate') +
      bead(x, b, 8, 'clay') +
      ray(x + 10, b, x + 10 + speed * 14, b, teal) +
      label(x + 57, b - 10, speed + ' m/s', teal, 15) +
      (low
        ? label(137, 42, '钉', ink) +
          rise(48, cy, y, '3 m', edge, -8) +
          rise(88, cy, b, '', edge) +
          label(55, 36, '1.2 m', edge, 14) +
          dash(73, 40, 88, cy, edge)
        : rise(53, b, y, '5 m', edge, -8)) +
      (s ? dash(x, b, 291, b) + dash(x, b, x, y) + rise(285, b, y, s > 1 && low ? '1.8 m' : 'h', blue) : '') +
      (s > 1
        ? curve((t) => [x + speed * scale * t, b + 5 * t * t * scale], 0, T, brick, 2.3, 48) +
          graphDot(x + distance, y, brick) +
          label(235, low ? 107 : 78, low ? '0.6 s' : '1 s', brick, 15)
        : '') +
      (s === 3 ? span(x, x + distance, 151, low ? '3.0 m' : '4 m', brick, 15) : '')
    )
  }
  duet(
    'P31-3',
    '圆周上两个断绳位置',
    '标出绳断时球心的位置，再向下画到落地的水平面。图中哪些高度是从钉子量的？',
    scene(
      '球在竖直圆周最高点断绳，初速度沿水平切线。',
      '落点比断绳点低 5 m。虚线从球心量到落地水平面。',
      '竖直初速度为零。由 5 = ½ × 10 × t² 得 t = 1 s。',
      '水平方向不受力，速度保持 4 m/s。射程为 4 × 1 m = 4 m。',
      (s) => cutString(s, false)
    ),
    scene(
      '球绕钉转动，运动到最低点时断绳。',
      '从钉量到地面是 3 m，钉与球心相距 1.2 m。找出抛出点。',
      '实际下落高度为 3 − 1.2 = 1.8 m。由自由落体关系求出用时 0.6 s。',
      '水平位移为 5 × 0.6 m = 3.0 m。若直接用钉高，会多算一段半径。',
      (s) => cutString(s, true)
    )
  )
  duet(
    'P32-1',
    '离子加速次数与磁场中的弦',
    '把加速区和弯转区分开。在圆弧上分别标出需保持不变的量和已知的长度关系。',
    scene(
      '正离子逐次经过相同的加速电压。比较第一次和第四次后的弯转。此处叉号只标磁场方向。',
      '要求两次弯转半径相同。每次都经过电压 U，磁场强弱待定。',
      '四次加速共做功 4qU。离子从静止出发，动能增至四倍，速率增至两倍。图中叉号仍只标方向。',
      '由 r = mv/(qB) 可知，半径不变时 B 与 v 成正比。叉号密度加倍，表示 B₄ = 2B₁。',
      (s) =>
        rep(2, (i) => {
          const y = 66 + i * 76
          return (
            field(199, y - 56, 94, 66, true, s === 3 && i ? 8 : 4, 3) +
            rep(
              i ? 4 : 1,
              (j) => panel(53 + 32 * j, y - 24, 6, 19, 'ochre') + panel(53 + 32 * j, y + 5, 6, 13, 'ochre')
            ) +
            bead(28, y, 6, 'clay') +
            (s > 1
              ? dash(35, y, 199, y, gray) + ray(199 - (i ? 74 : 37), y, 199, y, teal)
              : ray(35, y, 199, y, teal)) +
            arcArrow(199, y - 47, 47, 90, 0, brick, 2.4) +
            label(109, y - 28, i ? '第 4 次' : '第 1 次', edge) +
            (s ? dash(199, y - 47, 199, y) + label(185, y - 38, 'r', blue, 16) : '') +
            (s > 1 ? label(176, y - 10, i ? '2v' : 'v', teal, 16) : '') +
            label(323, y - 16, i ? (s === 3 ? '2B₁' : 'B₄ ？') : 'B₁', s === 3 ? brick : edge, 15)
          )
        })
    ),
    scene(
      '正离子经过磁场中的一段劣弧。两端是入射点 A 和出射点 B。',
      '题给弦 AB 的长度恰好为轨道半径 r。',
      '连接圆心与两个端点，三条边都是 r，因此圆心角为 60°。',
      '匀速圆周运动中，用时占比等于圆心角占比。60°/360° = 1/6。',
      (s) => {
        const x = 104,
          y = 22,
          R = 112,
          A = [x, y + R],
          B = xy(x, y, R, 30)
        return (
          f(`M58 ${134 + 46 / Math.sqrt(3)}L335 ${134 - 231 / Math.sqrt(3)}V165H58Z`, ice) +
          rep(7, (i) => flux(167 + 27 * i, 149, true, 4, blue)) +
          rep(4, (i) => flux(253 + 24 * i, 112, true, 4, blue)) +
          ray(28, 134, 104, 134) +
          arc(x, y, R, 90, 30, brick, 2.8) +
          rayAt(...B, 76, -60, teal) +
          point(...A) +
          point(...B) +
          label(95, 157, 'A', teal) +
          label(B[0] + 19, B[1] + 8, 'B', teal) +
          (s ? l(...A, ...B, edge, 2) + label(144, 101, 'r', edge, 16) : '') +
          (s > 1
            ? l(x, y, ...A, blue, 1.9) +
              l(x, y, ...B, blue, 1.9) +
              point(x, y, blue) +
              label(87, 25, 'O', blue) +
              label(89, 83, 'r', blue, 16) +
              label(164, 40, 'r', blue, 16) +
              arc(x, y, 28, 30, 90, teal, 2) +
              label(129, 66, '60°', teal)
            : '') +
          (s === 3
            ? rep(6, (i) => arc(288, 31, 20, 30 + i * 60 + 4, 90 + i * 60 - 4, i ? gray : brick, i ? 2 : 4)) +
              label(288, 68, 't = T / 6', brick, 17)
            : '')
        )
      }
    )
  )
  function bars(s, towards) {
    const x = 83,
      u = 268
    return (
      field(19, 45, 321, 83, true, 10, 3, [
        [16, 41, 76, 129],
        [281, 72, 333, 97],
      ]) +
      rep(2, (i) => rail(towards ? 20 : x - 6, 41 + 78 * i, 340, 8)) +
      (s > 1
        ? r(x + 6, 49, u - x - 12, 70, '#f6ebcf') +
          rep(12, (i) => flux(105 + (i % 6) * 28, 68 + Math.floor(i / 6) * 32, true, 4, blue))
        : '') +
      panel(x - 6, towards ? 36 : 41, 12, towards ? 98 : 86, towards ? 'ochre' : 'slate') +
      panel(u - 6, 36, 12, 98, 'clay') +
      ray(x, 29, x + (towards ? 70 : 28), 29, teal) +
      ray(u, 29, u + (towards ? -28 : 70), 29, brick) +
      label(x + 20, 19, towards ? '5 m/s' : '2 m/s', teal) +
      label(u + 14, 19, towards ? '2 m/s' : '5 m/s', brick) +
      (s ? rise(31, 46, 123, '0.5 m', blue, 8) + label(305, 91, '2 T', blue) : '') +
      (s === 3
        ? rep(2, (i) => {
            const a = i ? u : x,
              z = a + (i ? (towards ? -28 : 70) : towards ? 70 : 28)
            return (
              dash(z, 33, z, 130, i ? brick : teal, 2.3) +
              ray(a, i ? 104 : 67, z, i ? 104 : 67, i ? brick : teal)
            )
          })
        : '') +
      (s > 1
        ? span(
            x,
            u,
            142,
            s === 3
              ? towards
                ? '2 × 0.5 × 7 = 7 V'
                : '2 × 0.5 × 3 = 3 V'
              : towards
                ? '间距缩小 5 + 2 m/s'
                : '间距增大 5 − 2 m/s',
            brick,
            21
          )
        : '')
    )
  }
  duet(
    'P32-2',
    '平行导轨上的两种相对运动',
    '过一小段相同的时间，按速度箭头移动回路的两边。两边的间距各怎样变化？',
    scene(
      'U 形框与金属棒向右同向运动，左端是框的一部分。',
      '框的速率为 2 m/s，棒的速率为 5 m/s。轨距为 0.5 m，磁场垂直纸面。',
      '闭合区域的宽度变化率由棒相对框的速度决定，取 5 − 2 = 3 m/s。',
      '虚线是经过同一小段时间后的边界。磁通量变化率大小为 B L |Δv| = 2 × 0.5 × 3 V = 3 V。',
      (s) => bars(s, false)
    ),
    scene(
      '两根金属棒在同一对导轨上相向靠近。',
      '两棒的速度方向相反。轨距为 0.5 m，磁感应强度为 2 T。',
      '两棒之间的闭合区域变窄，每秒缩短 5 + 2 = 7 m。',
      '虚线表示相向移动后的边界。用面积变化率的大小乘磁感应强度，得到 2 × 0.5 × 7 V = 7 V。',
      (s) => bars(s, true)
    )
  )

  function slope(s, inverse) {
    const y = inverse ? 86 : 35
    return (
      axes(44, 139, 339, 15, inverse ? 'm' : '1/m', inverse ? '1/a' : 'a', 42, 24) +
      l(44, 139, 304, y, teal, 2.7) +
      (inverse
        ? l(44, 139, 250, 36, blue, 2.6, '7 4') + label(258, 29, '甲', blue) + label(320, 90, '乙', teal)
        : '') +
      (s
        ? rep(3, (i) => {
            const k = (i + 1) / 4
            return (
              graphDot(44 + 260 * k, 139 + (y - 139) * k) +
              (inverse ? graphDot(44 + 260 * k, 139 - 130 * k, blue) : '')
            )
          }) + label(100, 39, 'F 恒定', edge)
        : '') +
      (s > 1
        ? dash(109, 139 + (y - 139) / 4, 239, 139 + (y - 139) / 4, brick, 1.8) +
          dash(239, 139 + (y - 139) / 4, 239, 139 + (y - 139) * 0.75, brick, 1.8) +
          label(
            inverse ? 118 : 125,
            inverse ? 65 : 70,
            s === 3 ? (inverse ? 'k = 1/F' : 'k = F') : inverse ? '1/a = m/F' : 'a = F · (1/m)',
            brick,
            16
          )
        : '') +
      (s === 3
        ? (inverse
            ? span(44, 239, 134, '', blue) +
              dash(239, 139 - 130 * 0.75, 239, 125.75, blue, 2.1) +
              graphDot(239, 139 - 130 * 0.75, blue)
            : corner(239, 113, -10, -10, brick) + ray(109, 113, 239, 61, teal)) +
          label(290, 126, inverse ? 'F乙更大' : '单位 N', brick, 15)
        : '')
    )
  }
  duet(
    'P33-1',
    '同一次实验的两种坐标',
    '圈出两图中取倒数的量。分别写出纵、横坐标的单位，再判断斜率的单位。',
    scene(
      '以质量的倒数为横坐标，加速度为纵坐标，直线过原点。',
      '沿横轴向右，1/m 变大，实验中合力保持不变。',
      '把 a = F/m 写成 a = F · (1/m)。斜率取纵坐标增量除以横坐标增量。',
      '斜率就是水平合力 F。单位为 (m/s²)/(kg⁻¹) = N。',
      (s) => slope(s, false)
    ),
    scene(
      '以总质量为横坐标，以加速度的倒数为纵坐标。两组数据得到两条直线。',
      '每组实验各自保持合力不变。在相同的 m 处比较两条线。',
      '将 a = F/m 两边取倒数，得 1/a = m/F。斜率对应 1/F。',
      '乙线较平缓，斜率更小，对应的合力反而更大。',
      (s) => slope(s, true)
    )
  )
  function resistanceGraph(s, meter) {
    const b = meter ? 97 : 112,
      k = meter ? 0.25 : 0.5,
      y = b - 160 * k
    if (!s)
      return (
        link('M112 44H39V127H321V44H128') +
        source(120, 44) +
        res(238, 44, meter ? '定值电阻' : '2 Ω', 58) +
        (meter
          ? galv(94, 127, 'A', 16)
          : panel(74, 110, 40, 34, 'jade') + r(77, 113, 34, 20, '#193541') + t(94, 128, 'I', mint, 14)) +
        res(235, 127, '电阻箱 R', 72, 'slate') +
        label(123, 23, 'E，r', blue, 15) +
        label(99, 91, meter ? '内阻未知' : '理想传感器', teal)
      )
    return (
      axes(53, 142, 337, 16, 'R / Ω', '1/I / A⁻¹', 30, 20) +
      l(53, b, 293, y, teal, 2.5) +
      graphDot(53, b, brick) +
      end(37, b + 5, meter ? 'b' : '1.50', brick, 14) +
      label(220, 26, meter ? 'k = 0.25 V⁻¹' : 'k = 0.50 V⁻¹', teal, 15) +
      (s > 1
        ? dash(113, b - 40 * k, 263, b - 40 * k, brick) +
          dash(263, b - 40 * k, 263, b - 140 * k, brick) +
          (s === 3
            ? meter
              ? graphDot(113, b - 40 * k, teal) +
                graphDot(263, b - 140 * k, teal) +
                corner(263, b - 40 * k, -8, -8, brick)
              : mark(53, b, 8, brick) + rep(3, (i) => r(66, 62 + i * 10, 18, 8, i ? blue : brick))
            : '') +
          label(118, 55, 'k = 1/E', teal, 15) +
          label(
            193,
            129,
            s === 3
              ? meter
                ? 'E = 4 V'
                : 'r = 3 Ω − 2 Ω = 1 Ω'
              : meter
                ? 'b 含电表内阻'
                : 'b = (2 Ω + r) / E',
            brick,
            15
          )
        : '')
    )
  }
  duet(
    'P33-2',
    '电阻箱与电流倒数图线',
    '沿回路列出所有串联电阻。调节电阻箱时，哪些电阻不变，哪些阻值还未知？',
    scene(
      '电池、2 Ω 保护电阻、电阻箱与理想电流传感器串联。',
      '纵轴为 1/I。截距为 1.50 A⁻¹，斜率为 0.50 V⁻¹。',
      '由闭合电路欧姆定律得 1/I = R/E + (2 Ω + r)/E。截距除以斜率是固定电阻之和。',
      '1.50/0.50 = 3 Ω。每格表示 1 Ω。扣除蓝色两格的保护电阻后，电池内阻为 1 Ω。',
      (s) => resistanceGraph(s, false)
    ),
    scene(
      '定值电阻和电流表串联，电流表内阻固定、未知。',
      '图线斜率为 0.25 V⁻¹。纵截距没有给数值，图中记作 b。',
      '只有电阻箱的阻值随横坐标改变，固定的各项均在截距里，斜率为 1/E。',
      '电动势为斜率的倒数，E = 1/0.25 V = 4 V。',
      (s) => resistanceGraph(s, true)
    )
  )
})()
;
// contrasts-chemistry.js
'use strict'
// 器皿按原美术系统构造。球棍模型上的字母与颜色同时标示元素，图例和箭头仅表示题中所问的过程。
const duetChem = (() => {
  const {
    ink,
    edge,
    white,
    ivory,
    teal,
    ice,
    sun,
    brick,
    orange,
    p,
    r,
    t,
    g,
    f,
    label,
    rep,
    bead,
    crisp,
    pixels,
    panel,
    strip,
    ray,
    arrow,
    bond,
    droplet,
    tube,
    chip,
    pal,
  } = duetInk
  const whiteSalt = ['#4c686f', '#91b0b8', '#bad0d2', '#dde8e3', '#f3faf6', '#ffffff']
  // 只压暗有白色字样的面板，保留原图元的边框、高光和阴影。
  const darkSlate = pal('slate').map((color, i) => (i === 2 ? '#426572' : color))
  function pipette(x, y, c = 'water', k = 1, turn = 0) {
    return g(
      x,
      y,
      panel(-7, -52, 14, 21, 'clay') +
        panel(-5, -33, 10, 19, 'slate') +
        r(-3, -30, 6, 15, '#e5f6fa') +
        r(-2.8, -24, 5.6, 10, inkLab.wash(c)) +
        p('M-4 -14L-1.6 -8H1.6L4 -14', edge, 1.7, ice) +
        droplet(0, 2, c, 0.82),
      turn,
      k
    )
  }
  function powder(x, y, w = 44, c = whiteSalt) {
    const a = pal(c)
    return g(
      x,
      y,
      pixels((q) => {
        for (let i = 0; i < w; i += 2) {
          const h = Math.max(2, 2 * Math.round(7 - 12 * Math.abs(i / w - 0.5) + ((i * 17) % 7) / 3))
          q(a[1], i - w / 2, -h, 2, h)
          q(a[3 + (i % 3)], i - w / 2, -h + 2, 2, Math.max(1, h - 3))
        }
      })
    )
  }
  function heat(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        f('M-12 0v-6h2v-7h3v-7h3v-5h2v-7h4v7h3v6h3v7h3v5h2v7Z', orange) +
          f('M-8 0v-6h3v-6h3v-7h3v4h3v5h2v5h2v5Z', sun) +
          r(-3, -6, 5, 6, ice)
      ) + panel(-15, 0, 30, 7, 'slate'),
      0,
      k
    )
  }
  function weigh(x, y, text, content = '', k = 1) {
    return g(
      x,
      y,
      strip(-41, -29, 82, 9) +
        panel(-51, -20, 102, 28, 'slate') +
        r(-44, -15, 70, 18, '#173d44') +
        t(-9, -1, text, '#c7ffe4', 14) +
        bead(38, -6, 6, 'jade') +
        content,
      0,
      k
    )
  }
  const port = (d) => p(d, '#305865', 7.2) + p(d, '#adced0', 4.6) + p(d, '#f5faf5', 2)
  const atom = (x, y, el, z = 13, c) =>
    bead(
      x,
      y,
      z,
      c ||
        {
          O: 'clay',
          N: 'azure',
          C: 'slate',
          S: 'ochre',
          H: whiteSalt,
          Cl: 'jade',
          Br: 'sand',
          I: 'iris',
          F: 'jade',
          P: 'rose',
        }[el] ||
        'slate'
    ) + (el ? label(x, y + Math.min(5, z * 0.37), el, ink, Math.max(12.5, Math.min(16, z + 1))) : '')
  // 节点由元素、位置与显示半径定义，键仅在显式给出的原子对之间绘制。
  function balls(nodes, edges, show = true) {
    return (
      edges
        .map(([a, b, n, c]) => bond(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], n, c || edge, 5, 2.6))
        .join('') +
      nodes
        .map(([x, y, e, z, c]) => (show ? atom(x, y, e, z, c) : bead(x, y, z || 12, c || 'slate')))
        .join('')
    )
  }
  const bottle = (x, y, name, c = 'water', k = 1) =>
    g(
      x,
      y,
      panel(-12, -78, 24, 13, 'slate') +
        p('M-9 -65V-57L-24 -48V-4L-20 0H20L24 -4V-48L9 -57V-65Z', edge, 2, '#eefafa') +
        r(-22, -42, 44, 38, inkLab.wash(c)) +
        r(-20, -45, 3, 34, white) +
        r(17, -41, 3, 35, '#bcd6d5') +
        chip(-25, -36, 50, 25, ivory) +
        label(0, -19, name, edge, 13),
      0,
      k
    )
  function cloudy(x, y, w, h, c = white) {
    return rep(Math.ceil((w * h) / 51), (i) =>
      r(x + ((17 * i + 3 * i * i) % (w - 3)), y + ((29 * i + 7 * i * i) % (h - 3)), i % 2 ? 2 : 3, 2, c)
    )
  }
  const ion = (x, y, text, c = teal, z = 16) => label(x, y + 5, text, c, z)
  const react = (x, y, u, msg = '', c = teal) =>
    ray(x, y, u, y, c) + (msg ? label((x + u) / 2, y - 10, msg, c, 14) : '')
  const equilibrium = (x, y, u, c = teal) =>
    arrow(x, y - 3, u, y - 3, c, 1.9, 7) + arrow(u, y + 3, x, y + 3, c, 1.9, 7)
  function gridSalt(x, y, n, m, a = 22, c = 'iris', d = 'jade', size = 8) {
    return rep(n * m, (i) =>
      bead(
        x + (i % n) * a,
        y + Math.floor(i / n) * a,
        ((i % n) + Math.floor(i / n)) % 2 ? size : size * 0.77,
        ((i % n) + Math.floor(i / n)) % 2 ? c : d
      )
    )
  }
  const dropTest = (x, y, liquid = 'water', drop = 'water', inside = '', w = 42, h = 69) =>
    tube(x, y, liquid, h, w, 0.62, inside) + pipette(x, y - h - 12, drop, 0.82)
  const focusBox = (x, y, w, h, c = brick) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, c, 1.8, 'none', '5 3')
  const stem = (x, y, name, c = ink) => label(x, y, name, c, 16)
  return {
    ...duetInk,
    darkSlate,
    pipette,
    powder,
    heat,
    weigh,
    port,
    atom,
    balls,
    bottle,
    cloudy,
    ion,
    react,
    gridSalt,
    dropTest,
    equilibrium,
    focusBox,
    stem,
    whiteSalt,
  }
})()
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    mint,
    ice,
    blue,
    sea,
    brick,
    orange,
    sun,
    plum,
    pal,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    curve,
    xy,
    panel,
    shelf,
    split,
    link,
    galv,
    lamp,
    vessel,
    tube,
    conical,
    volumetric,
    bubbles,
    sediment,
    droplet,
    bench,
    strip,
    polygon,
    skeleton,
    bond,
    shells,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    ringAt,
    point,
    cross,
    pipette,
    powder,
    heat,
    weigh,
    port,
    atom,
    balls,
    bottle,
    cloudy,
    ion,
    react,
    gridSalt,
    dropTest,
    equilibrium,
    focusBox,
    whiteSalt,
  } = duetChem

  duet(
    'C01-1',
    '雾中的光和受热的竹材',
    '把观察到的现象和检测出的物质分开记录。两次观察分别提供了什么证据？',
    scene(
      '从光束侧面观察由小水滴组成的雾，雾中出现一条亮路。',
      '观察者的视线与光束方向不同。注意能使眼睛看到这条亮路的光。',
      '沿途的小水滴使一部分光偏离原方向。到达眼睛的光来自不同水滴。',
      '亮路能证明光发生了散射。仅凭光路不能说明有新物质生成。',
      (s) =>
        r(0, 0, 360, 174, '#163949') +
        tint(0.22, f('M46 65L348 47V104L46 82Z', '#baf9de')) +
        rep(58, (i) => {
          const x = 55 + ((i * 107) % 290),
            y = 16 + ((i * 47) % 105)
          // 给最后一层的散射光标记留出净空，切换时保持雾滴不动。
          if (x > 236 && x < 298 && y > 103) return ''
          return dot(x, y, (i % 3) + 1, i % 4 ? '#548795' : '#80c3bc')
        }) +
        panel(8, 58, 38, 29, 'slate') +
        panel(39, 54, 12, 37, 'ochre') +
        r(50, 66, 291, 13, '#f8da74') +
        r(49, 70, 292, 4, '#fffbd8') +
        rep(3, (i) => bead(113 + 67 * i, 72, 5, 'azure')) +
        p('M156 146Q180 123 204 146Q180 169 156 146Z', ice, 2, ivory) +
        dot(180, 145, 8, blue) +
        dot(180, 144, 4, ink) +
        dot(177, 141, 2, white) +
        (s
          ? arrow(69, 40, 138, 40, sun, 2, 8) + t(105, 29, '入射方向', sun) + t(245, 151, '侧面观察', ice)
          : '') +
        (s > 1 ? rep(3, (i) => ray(113 + 67 * i, 80, 178 + i * 2, 133, mint)) : '') +
        (s === 3 ? t(267, 123, '散射光', mint, 16) + arrow(235, 117, 219, 101, mint, 1.6, 6) : '')
    ),
    scene(
      '隔绝空气加热竹材，检测产物里有小分子气体和焦油。',
      '分别记录原料成分和产物成分。仅对比颜色或尺寸够用吗？',
      '把气体和焦油与加热前的原料比对，两者在原料中都没有检出。',
      '出现原来不存在的物质，是判定化学变化的证据。',
      (s) =>
        rep(3, (i) =>
          g(
            39 + i * 16,
            96 - (i % 2) * 9,
            panel(-6, -43, 12, 47, 'jade') + rep(3, (j) => r(-7, -37 + j * 16, 14, 3, '#609354')),
            i * 4 - 10
          )
        ) +
        label(55, 126, '竹材', teal) +
        react(86, 78, 157, '隔绝空气') +
        heat(124, 117, 0.82) +
        conical(205, 125, '#79523c', 1.05) +
        panel(192, 41, 26, 13, 'sand') +
        vessel(306, 123, 58, 63, 0.43, 'water', bubbles(37, 51, 6), false) +
        port('M206 56V27H295V112') +
        bench(126, 206, 147) +
        label(207, 155, '焦油', brick) +
        label(303, 155, '气体', blue) +
        (s ? focusBox(20, 31, 70, 76, teal) + label(51, 23, '加热前', edge) : '') +
        (s > 1
          ? p('M256 54L218 96M267 54L299 84', brick, 1.6, 'none', '4 3') + label(263, 50, '原料中无', brick)
          : '') +
        (s === 3 ? mark(204, 109, 19) + mark(306, 89, 22) : '')
    )
  )
  duet(
    'C01-2',
    '两种酸与碳酸盐固体',
    '圈出两幅图里未溶的固体。滴入的两种酸在水中主要以什么形式存在？',
    scene(
      '把食醋滴到含碳酸钙的水垢上。',
      '沿着水垢与液体接触的表面看，分别确认碳酸钙的状态和酸的种类。',
      '难溶固体与弱电解质都保留化学式。每个碳酸根需要两个质子。',
      '反应物写 CaCO₃ + 2CH₃COOH。产物中的可溶乙酸钙要写成离子。',
      (s) =>
        vessel(
          78,
          133,
          111,
          72,
          0.56,
          'water',
          sediment(4, 69, 103, 17, '#f7f5e9') + bubbles(43, 51, 5) + bubbles(64, 56, 5)
        ) +
        bench(133, 136, 10) +
        pipette(78, 48, 'acid', 0.78) +
        label(185, 28, '食醋', teal, 15) +
        dash(95, 37, 160, 25) +
        label(79, 164, '水垢', edge) +
        (s
          ? start(165, 67, s > 1 ? '弱酸保留分子' : 'CH₃COOH 溶液', teal) +
            start(165, 111, s > 1 ? '固体保留化学式' : 'CaCO₃ 固体', edge) +
            dash(118, 120, 159, 107) +
            dash(89, 52, 159, 63)
          : '') +
        (s > 1 ? focusBox(155, 48, 115, 26, teal) + focusBox(155, 92, 132, 26, edge) : '') +
        (s === 3
          ? p('M276 61H313V127M293 105H313', brick, 1.6) +
            ray(313, 115, 313, 134, brick) +
            label(248, 153, 'CaCO₃ + 2CH₃COOH', brick, 16)
          : '')
    ),
    scene(
      '向含有碳酸银沉淀的试管中加入足量稀硝酸。',
      '管底是难溶的碳酸银。滴入的硝酸在水中主要以哪种形式存在？',
      '硝酸完全电离，硝酸根在两侧相同。碳酸银沉淀保留化学式。',
      '反应物写 Ag₂CO₃ + 2H⁺，生成 2Ag⁺、CO₂ 和 H₂O。两侧总电荷都是 +2。',
      (s) =>
        dropTest(
          65,
          150,
          'water',
          'acid',
          sediment(-14, -6, 28, 13, '#f5db95', '#bc9746') + bubbles(2, -26, 4),
          53,
          81
        ) +
        start(103, 35, '稀 HNO₃', teal, 16) +
        dash(83, 47, 100, 34) +
        start(101, 145, 'Ag₂CO₃', edge, 15) +
        (s === 1
          ? dash(89, 96, 184, 71, teal) +
            start(192, 76, '酸在水中的形态？', teal, 15) +
            focusBox(98, 124, 70, 31, gray)
          : '') +
        (s > 1
          ? ion(174, 75, 'H⁺', brick, 17) +
            ion(279, 75, 'NO₃⁻', blue, 17) +
            dash(86, 95, 156, 79) +
            dash(194, 75, 245, 75)
          : '') +
        (s > 1 ? focusBox(247, 60, 64, 31, gray) + label(277, 111, '两侧相同', gray) : '') +
        (s === 3 ? ray(174, 95, 174, 136, brick) + label(262, 148, 'Ag₂CO₃ + 2H⁺', brick, 16) : '')
    )
  )

  duet(
    'C01-3',
    '卤离子进入两种不同的溶液',
    '在每组反应物里找出可能交换电子的两种微粒。它们得失电子的能力如何比较？',
    scene(
      '常温下，向氯化钠溶液滴入少量溴水。',
      '比较溴单质与氯离子。若发生置换，产物须包含氯单质。',
      '同族向下，卤素单质的氧化性减弱。氯气在溴的上方。',
      '自发置换的方向是 Cl₂ 氧化 Br⁻。Br₂ 不能把 Cl⁻ 大量氧化成 Cl₂。',
      (s) =>
        pipette(63, 53, '#e89846', 0.87) +
        vessel(64, 133, 82, 64, 0.64, 'water') +
        bench(134, 102, 13) +
        start(91, 34, '溴水', brick, 15) +
        label(65, 161, 'NaCl 溶液', teal) +
        (s
          ? balls(
              [
                [184, 38, 'Br', 15],
                [224, 38, 'Br', 15],
              ],
              [[0, 1]]
            ) +
            ion(206, 112, 'Cl⁻', teal, 18) +
            dash(105, 108, 188, 111)
          : '') +
        (s > 1
          ? ray(267, 122, 267, 31, edge) +
            label(304, 51, 'Cl₂', teal, 17) +
            label(304, 111, 'Br₂', brick, 17) +
            label(300, 22, '氧化性', edge)
          : '') +
        (s === 3 ? cross(206, 77, 8) + label(217, 153, '不能大量置换', brick) : '')
    ),
    scene(
      '向含三价铁离子的溶液中加入碘化钾溶液。',
      '先写出混合前两份溶液中的离子。哪些元素的化合价可能改变？',
      '一个碘离子可交出一个电子。两个碘离子生成一个碘分子，两份 Fe³⁺ 各得一个电子。',
      '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂。没有出现沉淀也可能发生氧化还原。',
      (s) =>
        s < 2
          ? dropTest(87, 146, 'ferric', 'water', '', 52, 78) +
            start(128, 40, 'KI 溶液', edge) +
            start(128, 126, '含 Fe³⁺', brick) +
            (s
              ? ion(265, 43, 'K⁺', gray, 16) +
                ion(307, 43, 'I⁻', plum, 18) +
                ion(285, 126, 'Fe³⁺', brick, 18) +
                focusBox(242, 23, 90, 40, plum) +
                focusBox(254, 105, 62, 40, brick)
              : '')
          : rep(2, (i) => {
              const y = 45 + 75 * i
              return (
                ion(38, y, 'I⁻', plum, 18) +
                ray(63, y, 129, y, plum) +
                bead(94, y, 5, 'azure') +
                label(94, y - 14, 'e⁻', blue, 15) +
                ion(159, y, 'Fe³⁺', brick, 17) +
                (s === 3 ? ion(316, y, 'Fe²⁺', teal, 17) : '')
              )
            }) +
            (s === 3
              ? react(190, 81, 222) +
                balls(
                  [
                    [253, 62, 'I', 15],
                    [253, 100, 'I', 15],
                  ],
                  [[0, 1]]
                ) +
                label(253, 142, 'I₂', plum, 17)
              : label(262, 86, '各得 1 e⁻', teal, 16))
    )
  )
  const sulfur = (x, y) =>
    balls(
      [
        [x, y, 'S', 15],
        [x - 32, y + 19, 'O', 13],
        [x + 32, y + 19, 'O', 13],
      ],
      [
        [0, 1, 2],
        [0, 2, 2],
      ]
    )
  duet(
    'C01-4',
    '同一份二氧化硫遇到不同反应物',
    '沿两条反应路线追踪同一个硫原子。反应前后它分别与哪些元素结合？',
    scene(
      '一氧化碳和二氧化硫反应，得到二氧化碳和单质硫。',
      '以 1 mol SO₂ 为基准。对照反应前后硫和碳各自的化合价。',
      '一个硫从 +4 降到 0，要得到四个电子。一个碳从 +2 升到 +4，给出两个电子。',
      '把两个 CO 的电子合起来才够，一摩尔 SO₂ 要消耗两摩尔 CO。',
      (s) =>
        sulfur(66, 37) +
        balls(
          [
            [50, 119, 'C', 14],
            [85, 119, 'O', 13],
          ],
          [[0, 1, 3]]
        ) +
        react(125, 50, 217) +
        react(125, 119, 217) +
        atom(271, 49, 'S', 15) +
        balls(
          [
            [232, 119, 'O', 13],
            [271, 119, 'C', 14],
            [310, 119, 'O', 13],
          ],
          [
            [0, 1, 2],
            [1, 2, 2],
          ]
        ) +
        (s
          ? ringAt(66, 37, 18, teal) +
            ringAt(271, 49, 18, teal) +
            ringAt(50, 119, 17, brick) +
            ringAt(271, 119, 17, brick) +
            label(67, 86, '1 mol SO₂', edge) +
            label(67, 155, 'CO', edge) +
            label(271, 86, '单质硫', edge) +
            label(271, 155, 'CO₂', edge)
          : '') +
        (s > 1
          ? label(169, 36, '+4 → 0', teal, 16) +
            label(169, 105, '+2 → +4', brick, 16) +
            rep(4, (i) => bead(146 + i * 15, 65, 5, 'azure')) +
            rep(2, (i) => bead(161 + i * 15, 134, 5, 'azure')) +
            label(125, 69, 'e⁻', blue, 13) +
            label(125, 138, 'e⁻', blue, 13)
          : '') +
        (s === 3
          ? bead(146, 134, 5, 'azure') + bead(191, 134, 5, 'azure') + label(169, 160, 'CO × 2', brick, 15)
          : '')
    ),
    scene(
      '酸性高锰酸钾吸收二氧化硫，产物有硫酸根与二价锰离子。',
      '分别圈出硫和锰的初、末状态。题目按 1 mol SO₂ 计。',
      '硫从 +4 升到 +6，锰从 +7 降到 +2。蓝点表示一个硫原子失去或一个锰原子得到的电子。',
      '每摩尔 SO₂ 失去 2 mol 电子。要让得失相等，SO₂ 与 MnO₄⁻ 的反应量之比为 5∶2。',
      (s) =>
        conical(62, 140, s === 3 ? '#faedf1' : 'perm', 1.06, bubbles(-6, -9, 4)) +
        port('M12 38H60V122') +
        label(42, 23, 'SO₂', edge, 16) +
        label(66, 162, '酸性溶液', plum) +
        ion(151, 45, 'SO₂', edge, 17) +
        ion(299, 45, 'SO₄²⁻', blue, 17) +
        react(178, 45, 259) +
        ion(151, 117, 'MnO₄⁻', plum, 16) +
        ion(299, 117, 'Mn²⁺', plum, 16) +
        react(190, 117, 262, '', plum) +
        (s ? focusBox(124, 25, 53, 40, teal) + focusBox(264, 25, 70, 40, teal) : '') +
        (s > 1
          ? label(220, 29, '+4 → +6', brick) +
            label(222, 102, '+7 → +2', teal) +
            rep(2, (i) => bead(211 + 16 * i, 55, 4.3, 'azure')) +
            rep(5, (i) => bead(199 + 13 * i, 128, 4.3, 'azure'))
          : '') +
        (s === 3 ? label(216, 77, '失去 2 e⁻', brick, 15) + label(225, 153, '5 × 2 = 2 × 5', edge) : '')
    )
  )
  duet(
    'C02-1',
    '两种钠盐的溶液和无水固体',
    '按试管逐一核对原料。加入碱溶液和直接加热固体，分别要观察什么现象？',
    scene(
      '分别取碳酸钠与碳酸氢钠溶液，准备加入同一种碱。',
      '加入足量氢氧化钡，两管都能得到 Ba²⁺ 和 OH⁻。',
      '右管的 HCO₃⁻ 先与 OH⁻ 反应生成 CO₃²⁻。此时两管都含有碳酸根。',
      'Ba²⁺ 与 CO₃²⁻ 结合，两个试管都出现白色 BaCO₃ 沉淀。',
      (s) =>
        rep(2, (i) => {
          const x = 60 + 240 * i
          return (
            (s ? pipette(x, 53, 'water', 0.82) : '') +
            tube(
              x,
              139,
              'water',
              74,
              45,
              0.62,
              s === 3 ? sediment(-15, -6, 30, 16, '#f9faf2', '#aac0bf') + cloudy(-16, -39, 32, 23) : ''
            ) +
            label(x, 161, i ? 'NaHCO₃' : 'Na₂CO₃', edge, 15)
          )
        }) +
        label(180, 28, 'Ba(OH)₂', teal, 17) +
        (s ? rep(2, (i) => dash(80 + i * 199, 44, 137 + i * 86, 24)) : label(180, 94, '两份溶液', edge, 16)) +
        (s ? label(180, 62, 'Ba²⁺ 和 OH⁻', blue, 16) : '') +
        (s > 1
          ? ray(275, 95, 242, 95, teal) +
            label(180, 91, 'HCO₃⁻ + OH⁻', teal) +
            label(180, 118, '→ CO₃²⁻ + H₂O', teal)
          : '') +
        (s === 3 ? label(180, 147, '均有 BaCO₃ ↓', brick, 15) : '')
    ),
    scene(
      '无水碳酸钠和碳酸氢钠分别受热，比较固体的热稳定性。',
      '两份固体在相同条件下加热，检验产生的气体能否使澄清石灰水变浑浊。',
      '在这里的加热条件下，碳酸氢钠分解。碳酸钠保持稳定。',
      '2NaHCO₃ 分解成 Na₂CO₃、CO₂ 和 H₂O。右侧产生的 CO₂ 能使石灰水变浑浊。',
      (s) =>
        rep(2, (i) => {
          const x = 80 + i * 195
          return (
            p(`M${x - 41} 87q7 22 41 22t41 -22Z`, edge, 2.2, '#d6e5e4') +
            powder(x, 88, 50) +
            (s ? heat(x, 144, 0.89) : '') +
            label(x, 165, i ? 'NaHCO₃' : 'Na₂CO₃', edge, 15) +
            (s ? label(x, 23, '相同温度', brick) : '')
          )
        }) +
        split(177, 15, 140) +
        (s > 1
          ? label(81, 60, '稳定', teal) + rep(2, (i) => ray(260 + i * 28, 68, 260 + i * 28, 34, blue))
          : '') +
        (s === 3
          ? vessel(201, 119, 37, 53, 0.66, '#c8dadb', cloudy(5, 21, 28, 28)) +
            p('M250 35H201V60', blue, 1.6, 'none', '4 3') +
            label(232, 51, 'CO₂', blue) +
            label(318, 51, 'H₂O', brick) +
            label(318, 126, 'Na₂CO₃', edge, 13) +
            dash(288, 114, 282, 107, gray)
          : '')
    )
  )

  duet(
    'C02-2',
    '水溶液和潮湿空气中的次氯酸盐',
    '把次氯酸根所在的环境圈起来。两种情境中有哪些微粒或物质可能和它反应？',
    scene(
      '次氯酸钠溶于水，所得溶液呈碱性。',
      '只考虑电离和水解。先分开 Na⁺ 与 ClO⁻，再观察水分子。',
      'ClO⁻ 从水分子接受一个质子，生成 HClO，原来的水分子留下 OH⁻。',
      'ClO⁻ + H₂O ⇌ HClO + OH⁻。水解使溶液中 OH⁻ 浓度增大。',
      (s) =>
        vessel(58, 135, 86, 84, 0.68, 'water') +
        bench(136, 108, 6) +
        label(57, 98, 'NaClO', edge, 15) +
        balls(
          [
            [249, 66, 'O', 15],
            [224, 86, 'H', 11],
            [274, 86, 'H', 11],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) +
        (s ? ion(56, 120, 'Na⁺', blue, 13) + ion(154, 86, 'ClO⁻', teal, 18) + dash(100, 97, 131, 88) : '') +
        (s > 1 ? mark(224, 86, 14) + ray(207, 86, 180, 86, brick) + label(189, 64, 'H⁺', brick, 16) : '') +
        (s === 3
          ? label(153, 141, 'HClO', teal, 16) +
            label(264, 141, 'OH⁻', brick, 17) +
            ray(153, 104, 153, 122) +
            ray(264, 102, 264, 122, brick)
          : '')
    ),
    scene(
      '漂白粉置于潮湿空气中。关注其中的 Ca(ClO)₂ 与适量二氧化碳、水的反应。',
      '题目已给出一种产物是 CaCO₃。标出钙离子和两个次氯酸根。',
      'CO₂ 和水提供的碳酸组分与钙生成沉淀，两个次氯酸根各接受一个质子。',
      '每个 ClO⁻ 生成一个 HClO。检查氯的化合价，反应前后均为 +1。',
      (s) =>
        p('M13 104Q22 131 69 131T125 104Z', edge, 2, ice) +
        powder(69, 105, 79) +
        label(69, 152, 'Ca(ClO)₂', edge, 16) +
        droplet(46, 42, 'water', 1.45) +
        ray(46, 57, 46, 79, blue) +
        label(93, 39, 'CO₂', teal, 16) +
        ray(93, 51, 93, 77) +
        react(130, 103, 169) +
        label(s ? 302 : 222, 136, 'CaCO₃ ↓', edge, 16) +
        (s
          ? rep(2, (i) => focusBox(169 + i * 92, 30, 60, 31, teal) + ion(199 + 92 * i, 45, 'ClO⁻')) +
            ion(194, 131, 'Ca²⁺', blue, 15) +
            react(219, 131, 259, '', blue)
          : '') +
        (s > 1
          ? rep(2, (i) => {
              const x = 199 + i * 92
              return label(x, 22, 'H⁺', brick) + ray(x, 63, x, 78, brick)
            })
          : '') +
        (s === 3
          ? rep(
              2,
              (i) =>
                l(175 + 92 * i, 101, 222 + 92 * i, 101, brick, 2.2) +
                label(199 + 92 * i, 94, 'HClO', brick, 16)
            )
          : '')
    )
  )
  duet(
    'C02-3',
    '最简式单元和分子里的粒子',
    '看清计数对象是氮原子还是质子。图中的一份最简式和一个分子各含多少个？',
    scene(
      '两种物质混合后总质量为 13.5 g，最简式都是 CHN。',
      '把一份最简式单元中的三种原子分开计数，图中圆球不表示连接顺序。',
      '一摩尔 CHN 单元的质量为 (12 + 1 + 14) g。每份单元含一个氮原子。',
      '13.5 ÷ 27 = 0.50。最简式单元的物质的量也是氮原子的物质的量，均为 0.50 mol。',
      (s) =>
        weigh(74, 122, '13.5 g', powder(0, -29, 66)) +
        bench(131, 136, 6) +
        label(72, 45, '两种物质', edge) +
        (s
          ? ['C', 'H', 'N']
              .map(
                (el, i) =>
                  atom(169 + 68 * i, 70, el, 17) +
                  (s > 1 ? label(169 + 68 * i, 112, ['12', '1', '14'][i], edge, 16) : '')
              )
              .join('') + span(167, 307, 31, '一份 CHN', teal, -9)
          : label(245, 81, '最简式 CHN', teal, 17)) +
        (s > 1 ? mark(305, 70, 22) : '') +
        (s === 3
          ? p('M152 115v6h170v-6M237 121v10', teal, 1.9) + label(238, 150, '13.5 / 27 = 0.50 mol', brick, 15)
          : '')
    ),
    scene(
      '标准状况下有 2.24 L 甲烷。右侧显示一个甲烷分子的空间投影。',
      '气体摩尔体积取 22.4 L/mol。先分清分子数、原子数和质子数。',
      '一个碳核有 6 个质子，四个氢核各有 1 个。一个分子共有 10 个质子。',
      '2.24 / 22.4 = 0.10 mol 甲烷。质子总量为 0.10 × 10 mol = 1.0 mol。',
      (s) => {
        const H = [
          [250, 27],
          [202, 90],
          [286, 112],
          [273, 56],
        ]
        return (
          panel(23, 34, 99, 99, 'slate') +
          r(28, 39, 89, 89, ice) +
          panel(24, 24, 97, 14, 'slate') +
          label(72, 77, 'CH₄', edge, 17) +
          label(72, 102, '2.24 L', teal, 16) +
          (s
            ? rep(10, (i) => l(28, 43 + i * 9, 28 + (i % 5 ? 6 : 12), 43 + i * 9, edge, 1.4)) +
              dash(72, 133, 72, 141, edge) +
              label(75, 156, '22.4 L/mol', edge)
            : '') +
          p('M250 79L250 27M250 79L202 90', edge, 2.2) +
          f('M250 79L281 117L292 107Z', gray) +
          rep(6, (i) =>
            l(
              254 + i * 3 - 1 - i * 0.6,
              75 - i * 3 - 1 - i * 0.6,
              254 + i * 3 + 1 + i * 0.6,
              75 - i * 3 + 1 + i * 0.6,
              edge,
              1.6
            )
          ) +
          H.map(([x, y]) => atom(x, y, 'H', 11)).join('') +
          atom(250, 79, 'C', 14) +
          (s > 1
            ? H.map(([x, y]) => ringAt(x, y, 13, blue)).join('') +
              ringAt(250, 79, 16, brick) +
              label(193, 38, 'C 核 6', brick) +
              label(310, 33, 'H 核 1', blue)
            : '') +
          (s === 3
            ? rep(10, (i) => bead(176 + i * 14 + (i >= 6 ? 12 : 0), 136, 5, i < 6 ? 'clay' : 'azure')) +
              label(250, 162, '0.10 × 10 = 1.0 mol', brick, 15)
            : '')
        )
      }
    )
  )
  // 比较氧原子个数时只画分子构型，不给一氧化氮、四氧化二氮强加单一的局域键级。
  function oxides(s, mixed) {
    const left = mixed
      ? [
          [80, 46, 'N'],
          [47, 63, 'O'],
          [113, 63, 'O'],
        ]
      : [
          [60, 59, 'N'],
          [101, 59, 'O'],
        ]
    const right = mixed
      ? [
          [237, 55, 'N'],
          [275, 55, 'N'],
          [213, 27, 'O'],
          [213, 83, 'O'],
          [299, 27, 'O'],
          [299, 83, 'O'],
        ]
      : [
          [219, 59, 'N'],
          [257, 59, 'N'],
          [295, 59, 'O'],
        ]
    return (
      balls(
        left,
        mixed
          ? [
              [0, 1],
              [0, 2],
            ]
          : [[0, 1]]
      ) +
      balls(
        right,
        mixed
          ? [
              [0, 1],
              [0, 2],
              [0, 3],
              [1, 4],
              [1, 5],
            ]
          : [
              [0, 1],
              [1, 2],
            ]
      ) +
      label(80, 107, mixed ? 'NO₂' : 'NO', edge, 16) +
      label(255, 107, mixed ? 'N₂O₄' : 'N₂O', edge, 16) +
      (s
        ? span(
            75,
            255,
            123,
            s === 3 ? (mixed ? 'n(O) = (0.40 + 2x) mol' : 'n(O) = 0.20 mol') : '分子合计 0.20 mol',
            s === 3 ? brick : edge,
            28
          )
        : '') +
      (s > 1
        ? [...left, ...right]
            .filter((a) => a[2] === 'O')
            .map(([x, y]) => mark(x, y, 16))
            .join('')
        : '')
    )
  }
  duet(
    'C02-4',
    '两组氮氧化物的混合比例',
    '在每个分子里逐个圈出氧原子。保持分子总数不变，换掉一个分子会怎样？',
    scene(
      '隔绝空气混合 NO 与 N₂O。图中连线只表示原子相连，不表示键级。',
      '两种分子合计 0.20 mol，混合比例未知。逐个分子数氧。',
      '两个分子各含一个氧原子。若 NO 有 x mol，则 N₂O 有 (0.20 − x) mol。',
      '氧原子合计为 [x + (0.20 − x)] mol，未知比例消去，结果为 0.20 mol。',
      (s) => oxides(s, false)
    ),
    scene(
      '气态 NO₂ 与 N₂O₄ 混合。图中只标连接关系，不表示键级。',
      '两种分子合计 0.20 mol，设其中 N₂O₄ 是 x mol。',
      'NO₂ 每个分子含 2 个氧，N₂O₄ 含 4 个。两部分要分别乘系数。',
      '2(0.20 − x) + 4x = 0.40 + 2x。氧原子的物质的量随组成改变，不能唯一确定。',
      (s) => oxides(s, true)
    )
  )
  duet(
    'C02-5',
    '容量瓶的规格与瓶壁上的水',
    '把所需体积对应到容量瓶的刻线。瓶里原有的水，在最后读数时算在哪一部分？',
    scene(
      '称取无水碳酸钠，配制指定浓度的溶液。容量瓶的刻线给出溶液总体积。',
      '已知质量 1.0600 g、摩尔质量 106 g/mol 和目标浓度 0.0500 mol/L。',
      '先用质量除以摩尔质量，得到溶质 0.01000 mol。再用 V = n/c。',
      '0.01000 ÷ 0.0500 = 0.200 L，应选择 200 mL 容量瓶。',
      (s) =>
        weigh(70, 111, '1.0600 g', powder(0, -29, 50)) +
        label(71, 44, 'Na₂CO₃', edge, 16) +
        volumetric(297, 135, 'water', 1.06) +
        bench(136, 105, 243) +
        (s
          ? dash(241, 48, 283, 48, brick) +
            ringAt(297, 48, 16, brick) +
            dash(142, 28, 240, 48, teal) +
            label(82, 155, '106 g/mol', edge) +
            label(202, 24, '0.0500 mol/L', teal, 15)
          : '') +
        (s > 1 ? label(194, 72, '0.01000 mol', teal, 15) + react(141, 105, 241, 'V = n/c') : '') +
        (s === 3
          ? l(288, 48, 306, 48, brick, 2.4) +
            dash(297, 65, 297, 136, brick, 1.6) +
            label(294, 163, '200 mL', brick, 16)
          : '')
    ),
    scene(
      '容量瓶洗净后，内壁仍有几滴蒸馏水。',
      '溶质全部转移，恢复室温后再加水到刻线。比较最终液面而非补加水量。',
      '左瓶的残留水计入最终体积。放大图中，弯月面最低点恰在刻线上。',
      '溶质 n 没有损失，最终 V 由刻线固定，因此 c = n/V 不变。',
      (s) =>
        volumetric(66, 140, '#f1fcfb', 1, 27, false) +
        droplet(49, 116, 'water', 0.7) +
        droplet(76, 110, 'water', 0.62) +
        label(66, 164, '瓶壁有水', blue) +
        (s ? react(111, 87, 163, '定容') + volumetric(206, 140) + dash(187, 58, 242, 58, brick) : '') +
        (s > 1
          ? dash(219, 58, 264, 28) +
            dash(219, 58, 264, 90) +
            r(271, 24, 50, 68, ice) +
            f('M271 24H321V43Q296 73 271 43Z', '#f8fbf5') +
            p('M271 43Q296 73 321 43', teal, 2) +
            p('M271 24V92M321 24V92', edge, 2.4) +
            l(259, 58, 334, 58, brick, 1.7) +
            point(296, 58, brick, 3)
          : '') +
        (s === 3
          ? mark(296, 58, 10, brick) +
            l(206, 101, 248, 129, teal, 1.6) +
            label(285, 129, 'n、V 不变', teal, 15) +
            label(286, 155, 'c 不变', brick, 16)
          : '')
    )
  )

  duet(
    'C03-1',
    '溴化钠中的杂质与两种铁盐',
    '先写出铁的价态，再看铁周围连着什么。试剂能接触到哪一种含铁微粒？',
    scene(
      '检验溴化钠溶液中是否混有 Fe²⁺，其他金属离子的干扰已经排除。',
      '样品中一定有 Br⁻。先分清要检验的杂质和原来就有的离子。',
      '用铁氰化钾检验 Fe²⁺。加银盐还会检出本来就存在的 Br⁻，不能据此判断。',
      '加入 K₃[Fe(CN)₆] 后出现蓝色沉淀，才是这里检出 Fe²⁺ 的直接证据。',
      (s) =>
        bottle(52, 126, 'NaBr') +
        bench(128, 92, 5) +
        react(91, 85, 142) +
        tube(
          173,
          135,
          'water',
          82,
          43,
          0.59,
          s === 3 ? sediment(-14, -7, 28, 16, '#1559a0', '#113d7a') + cloudy(-16, -39, 32, 24, '#26549b') : ''
        ) +
        (s
          ? dash(196, 109, 219, 109, teal) +
            focusBox(7, 138, 83, 26, blue) +
            label(49, 155, '含 Br⁻', blue) +
            label(260, 115, '待检 Fe²⁺', teal, 16)
          : label(224, 91, '取样', edge)) +
        (s > 1
          ? pipette(173, 42, '#f2c554', 0.68) +
            start(202, 37, 'K₃[Fe(CN)₆]', edge, 16) +
            label(274, 77, '排除 Br⁻ 干扰', gray)
          : '') +
        (s === 3 ? label(257, 149, '蓝色沉淀', blue, 16) + dash(190, 125, 215, 143, blue) : '')
    ),
    scene(
      '把 KSCN 溶液分别滴入硫酸铁溶液和铁氰化钾溶液。',
      '两份样品中铁均为 +3 价。注意化学式中的方括号。',
      '左管可以提供游离 Fe³⁺，右管的铁处在稳定的铁氰根内部。',
      '只有硫酸铁溶液会立即出现 Fe³⁺ 与 SCN⁻ 形成的红色。',
      (s) =>
        dropTest(66, 130, s === 3 ? '#bd3a30' : 'ferric', 'water', '', 46, 68) +
        dropTest(289, 130, '#edbe4d', 'water', '', 46, 68) +
        label(66, 157, 'Fe₂(SO₄)₃', edge, 15) +
        label(289, 157, 'K₃[Fe(CN)₆]', edge, 15) +
        label(180, 27, 'KSCN', teal, 16) +
        dash(86, 40, 144, 24) +
        dash(271, 40, 216, 24) +
        (s
          ? rep(2, (i) => dash(89 + i * 170, 69, 128 + i * 101, 54, teal)) +
            label(179, 59, '铁均为 +3 价', edge)
          : '') +
        (s > 1
          ? ion(126, 94, 'Fe³⁺', brick, 16) +
            ion(212, 94, '[Fe(CN)₆]³⁻', plum, 15) +
            focusBox(166, 76, 92, 36, plum)
          : '') +
        (s === 3 ? label(130, 132, '显红色', brick) + label(221, 132, '不显红色', edge) : '')
    )
  )
  function skate(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        f('M-36 -80H9V-49H18V-44H25V-38H38V-33H54V-29H61V-22H66V-12H-38V-31H-34Z', ink) +
          f('M-32 -76H5V-45H13V-39H21V-34H33V-29H47V-25H56V-20H61V-16H-32Z', '#49767a') +
          f('M-26 -71H0V-43H6V-38H13V-33H22V-29H30V-25H-26Z', '#709c9b') +
          r(-32, -79, 39, 6, '#b0ddcf') +
          r(-38, -18, 102, 4, '#d58738') +
          rep(4, (i) => r(-6 + i * 6, -54 + i * 6, 12, 3, ivory)) +
          rep(2, (i) => r(-23 + i * 60, -13, 8, 12, edge)) +
          r(-43, -2, 108, 7, ink) +
          r(-42, 0, 105, 3, '#99c6cc') +
          r(64, -9, 6, 10, ink) +
          r(65, -10, 4, 8, light) +
          r(-39, 1, 43, 1, white)
      ),
      0,
      k
    )
  }
  duet(
    'C03-2',
    '不锈钢成分与冰刀的选材依据',
    '把材料的成分、硬度和受热时的表现分栏。两题各给了哪一栏的证据？',
    scene(
      '一块不锈钢材料以铁为主，还含有铬、镍等元素。',
      '截取一小块材料来观察，球的颜色标示不同成分，数量不代表实际配比。',
      '除铁之外还有其他元素，而且材料整体仍具有金属特性。',
      '成分和整体性质同时符合合金的定义，因此不锈钢属于合金。',
      (s) =>
        rep(3, (i) => strip(14 + i * 13, 98 - i * 17, 101, 21, 'slate')) +
        rep(3, (i) => r(43 + i * 13, 102 - i * 17, 48, 2, white)) +
        label(78, 147, '不锈钢', edge, 16) +
        dash(113, 66, 170, 21) +
        dash(112, 102, 170, 125) +
        rep(20, (i) =>
          bead(
            187 + (i % 5) * 32,
            30 + Math.floor(i / 5) * 29,
            13,
            i === 5 || i === 17 ? 'ochre' : i === 8 ? 'jade' : 'slate'
          )
        ) +
        (s
          ? ['Fe', 'Cr', 'Ni']
              .map(
                (e, i) =>
                  bead(168 + 62 * i, 145, 7, ['slate', 'ochre', 'jade'][i]) +
                  start(179 + 62 * i, 150, e, edge, 14)
              )
              .join('')
          : '') +
        (s > 1 ? focusBox(13, 59, 130, 66, teal) + label(78, 25, '金属特性', teal, 15) : '') +
        (s === 3 ? mark(187, 59, 16) + mark(283, 59, 16) + label(81, 52, '合金', brick, 16) : '')
    ),
    scene(
      '冰刀刃用的钢材比纯铁更硬。图中放大的是刃口。',
      '题目只比较了硬度。还需判断能否据此比较两种材料的熔点。',
      '硬度看抵抗局部变形的能力，熔点要观察发生熔化时的温度。',
      '两种性质需要分别测量。已知合金钢较硬，熔点高低仍不能确定。',
      (s) =>
        r(10, 124, 143, 14, ice) +
        rep(7, (i) => l(18 + i * 17, 136, 28 + i * 17, 127, white, 1.6)) +
        skate(59, 118, 1.13) +
        dash(119, 123, 182, 89) +
        dash(122, 118, 186, 22) +
        strip(179, 70, 141, 23, 'slate') +
        (s
          ? p('M230 19H270V34L250 70L230 34Z', edge, 2, '#9cb8c2') +
            ray(210, 20, 210, 59, brick) +
            label(249, 118, '硬度更高', teal, 15)
          : label(250, 56, '刃口', edge)) +
        (s > 1 ? heat(175, 150, 0.8) + label(250, 151, s === 3 ? '熔点未知' : '熔点另测', brick, 15) : '') +
        (s === 3 ? cross(315, 144, 7, brick) : '')
    )
  )
  duet(
    'C04-1',
    '改变质量数和改变电荷',
    '把质子、中子和核外电子分成三列。换原子核与形成离子时，哪几列需要重算？',
    scene(
      '观察两个中性氢原子，质量数分别为 2 和 3。',
      '两者的原子序数都是 1，核外总电荷与核电荷抵消。',
      '用质量数减质子数求中子数。两核各有一个质子，分别配有一个和两个中子。',
      '电子数与质子数都相同。两者相差一个中子，属于氢的不同核素。',
      (s) =>
        rep(2, (i) => {
          const x = 87 + 186 * i
          return (
            label(x, 23, i ? '³H' : '²H', edge, 18) +
            ringAt(x, 86, 44, light) +
            (s
              ? bead(x + 44, 86, 6, 'azure') +
                label(x, 146, s === 3 ? (i ? '2 个中子' : '1 个中子') : 'Z = 1', s === 3 ? brick : teal, 15)
              : '') +
            (s > 1
              ? bead(x - 9, 86 + i * 5, 9, 'clay') +
                bead(x + 9, 86 + i * 5, 9, 'slate') +
                (i ? bead(x, 76, 9, 'slate') + (s === 3 ? mark(x, 76, 12, brick) : '') : '')
              : bead(x, 86, 13, 'ochre'))
          )
        }) +
        (s > 1
          ? bead(159, 53, 6, 'clay') +
            start(171, 58, '质子', brick, 14) +
            bead(159, 102, 6, 'slate') +
            start(171, 107, '中子', edge, 14)
          : split(180))
    ),
    scene(
      '一个氧 18 原子变为带两个单位负电荷的氧离子。',
      '质量数保持 18，原子序数为 8，比对成离子前后的电荷。',
      '原子核没有变，核内中子数为 18 − 8。负电荷来自新得到的两个电子。',
      '氧离子有 10 个中子、10 个电子。电子层排布为 2、8。',
      (s) =>
        label(78, 25, '¹⁸O', edge, 18) +
        label(278, 25, '¹⁸O²⁻', teal, 18) +
        (s ? shells(78, 86, 8, [2, 6], 45) : ringAt(78, 86, 45, light) + bead(78, 86, 14, 'slate')) +
        react(142, 86, 215, s > 1 ? '得 2 e⁻' : '') +
        (s > 1
          ? shells(278, 86, 8, [2, 8], 45, 'azure')
          : ringAt(278, 86, 45, light) + bead(278, 86, 14, 'slate')) +
        (s ? label(79, 155, 'A = 18，Z = 8', edge) : '') +
        (s === 3
          ? rep(2, (i) => ringAt(...xy(278, 86, 45, 22.5 + 180 * i), 7.6, brick)) +
            label(265, 155, '中子 10　电子 10', brick, 15)
          : '')
    )
  )
  function radius(s, ionPair) {
    return (
      rep(2, (i) => {
        const x = 80 + i * 200,
          pop = ionPair ? [2, 8] : [2, i ? 6 : 4],
          z = ionPair ? 11 + 2 * i : 6 + 2 * i
        return (
          label(x, 24, ionPair ? (i ? 'Al³⁺' : 'Na⁺') : i ? 'O' : 'C', edge, 18) +
          (s
            ? shells(x, 89, z, pop, s === 3 ? (i ? 35 : 50) : 44, i ? 'azure' : 'jade')
            : bead(x, 88, 15, 'slate') +
              ringAt(x, 88, 25, light) +
              ringAt(x, 88, 46, light) +
              (ionPair
                ? rep(i ? 3 : 1, (j) => {
                    const u = x + (j - i) * 16
                    return l(u - 5, 149, u + 5, 149, brick, 2) + l(u, 144, u, 154, brick, 2)
                  })
                : '')) +
          (s > 1 ? label(x, 159, '核电荷 +' + z, edge, 14) : '')
        )
      }) +
      (s ? label(180, 42, ionPair ? '均为 10 e⁻' : '同一周期', teal) : '') +
      (s > 1 ? react(137, 88, 224, '核电荷增大', blue) : '') +
      (s === 3 ? label(179, 128, ionPair ? 'Na⁺ > Al³⁺' : 'C > O', brick, 16) : '')
    )
  }
  duet(
    'C04-2',
    '同周期的原子与等电子离子',
    '给四个粒子补上核电荷数和核外电子数。同组里，哪些条件相同？',
    scene(
      '比较碳、氧两个第二周期原子。作答前的圆圈只标电子层数，不按半径绘制。',
      '新增电子进入同一电子层。数一数电子，再比较核电荷。',
      '同周期从碳到氧，核电荷增大，新增电子的屏蔽不能完全抵消增强的吸引。',
      '氧的电子云收缩得更多，碳原子半径较大。图中仅表示大小次序。',
      (s) => radius(s, false)
    ),
    scene(
      '比较 Na⁺ 和 Al³⁺。作答前的电子层示意不表示真实半径。',
      '两者都有 10 个电子，内层 2 个、外层 8 个。',
      '相同电子层结构下，比较对电子的吸引。铝核有 13 个质子，钠核只有 11 个。',
      '钠核吸引较弱，Na⁺ 半径较大。图中半径只表示相对大小。',
      (s) => radius(s, true)
    )
  )
  duet(
    'C04-3',
    '两种固体中的带电粒子',
    '在两种固体中各选一颗带电粒子。接通电源后，哪些粒子有条件离开原位？',
    scene(
      '常温下观察无缺陷的 NaF 晶体。大小不同的球表示交替排列的两种离子。',
      '晶体中的正、负离子只能在各自平衡位置附近振动。',
      '导电要求电荷能沿电场方向或其反方向持续迁移，局部振动无法完成跨位置输运。',
      '圈内离子受晶格束缚，无法沿图示晶行定向移动，晶体几乎不导电。熔化后有可自由迁移的离子。',
      (s) =>
        gridSalt(42, 34, 6, 4, 31, 'jade', 'iris', 13) +
        bead(246, 46, 10, 'iris') +
        start(265, 51, 'Na⁺', plum, 16) +
        bead(246, 87, 13, 'jade') +
        start(265, 92, 'F⁻', teal, 16) +
        (s
          ? mark(104, 96, 18) +
            arrow(94, 118, 114, 118, brick, 1.6, 6, '', true) +
            label(139, 160, '原位振动', brick)
          : '') +
        (s > 1 ? dash(130, 96, 228, 96, brick, 2) + cross(208, 96, 7) : '') +
        (s === 3
          ? rep(4, (i) => ringAt(73 + 31 * i, 65, 14, teal)) + label(275, 140, '难以导电', brick, 15)
          : '')
    ),
    scene(
      '特殊固态水中，含氧负离子构成固定骨架，氢离子可以穿过骨架。',
      '骨架不随外场移动。观察相邻位置之间有哪些空隙可供粒子通过。',
      '外电场向右，带正电的 H⁺ 可以沿电场方向迁移。',
      '负离子保持在骨架位置，移动的氢离子仍可传递电荷，形成电流。',
      (s) =>
        rep(
          3,
          (j) =>
            l(42, 50 + j * 45, 318, 50 + j * 45, light, 2.3) +
            rep(6, (i) => bead(42 + i * 55, 50 + j * 45, 13, 'clay'))
        ) +
        rep(4, (i) => bead(70 + 55 * i, i % 2 ? 117 : 73, 6, 'azure')) +
        (s
          ? bead(40, 19, 8, 'clay') +
            start(54, 24, '固定骨架', edge) +
            bead(161, 19, 6, 'azure') +
            start(175, 24, 'H⁺', blue)
          : '') +
        (s > 1
          ? react(239, 25, 331, '', brick) +
            label(226, 29, 'E', brick, 16) +
            ray(81, 73, 157, 73, blue) +
            ray(243, 117, 304, 117, blue)
          : '') +
        (s === 3 ? ray(190, 73, 285, 73, blue) + label(180, 164, 'H⁺ 迁移传递电荷', blue, 15) : '')
    )
  )

  duet(
    'C05-1',
    '两种溶液褪色后的证据',
    '两管溶液都褪了色。接着做的加热和离子检验，各补充了什么证据？',
    scene(
      '品红溶液通入二氧化硫后褪色，加热后重新变红。',
      '按时间顺序观察，尤其留意停止通气并加热后的颜色。',
      '品红与 SO₂ 作用形成不稳定的无色物质。受热时该物质分解。',
      '最初的红色重现，符合这种可逆的漂白过程。',
      (s) =>
        rep(3, (i) => {
          const x = 49 + 129 * i
          return (
            tube(x, 120, i === 1 ? 'water' : '#d63965', 83, 42, 0.61, i === 1 ? bubbles(3, -25, 4) : '') +
            label(x, 159, ['品红', '褪色', '复红'][i], i === 1 ? edge : brick, 15)
          )
        }) +
        react(77, 74, 150, 'SO₂') +
        react(206, 74, 277, '加热', brick) +
        heat(307, 140, 0.59) +
        (s ? mark(307, 95, 27) : '') +
        (s > 1
          ? dash(178, 29, 178, 71, gray) + mark(178, 87, 14, teal) + label(177, 24, '不稳定的无色物质', edge)
          : '') +
        (s === 3
          ? p('M281 113Q173 148 83 113', teal, 2.1) +
            arrow(97, 118, 79, 112, teal, 2, 7) +
            label(251, 143, '恢复', teal)
          : '')
    ),
    scene(
      '酸性高锰酸钾溶液通入二氧化硫后褪色，并检出 Mn²⁺。',
      '观察反应前后锰的存在形式，先确定锰有没有得失电子。',
      '锰从 +7 降到 +2，每个锰得到 5 个电子。电子由二氧化硫中的硫提供。',
      '图中电子数按单个原子计。每个硫从 +4 升到 +6，失去两个电子，SO₂ 被氧化，表现还原性。',
      (s) =>
        conical(63, 133, 'perm', 1.23) +
        conical(294, 133, '#fff4f5', 1.23) +
        bench(134, 98, 13) +
        bench(134, 98, 244) +
        label(64, 161, '酸性 KMnO₄', plum) +
        label(294, 161, '检出 Mn²⁺', edge) +
        react(111, 94, 243, '通入 SO₂') +
        (s
          ? dash(64, 33, 64, 44, plum) +
            dash(294, 33, 294, 44, teal) +
            focusBox(30, 6, 68, 27, plum) +
            focusBox(260, 6, 68, 27, teal) +
            label(64, 26, 'MnO₄⁻', plum, 16) +
            label(294, 26, 'Mn²⁺', teal, 16)
          : '') +
        (s > 1
          ? react(104, 23, 253, '', plum) +
            label(178, 48, '+7 → +2', plum, 16) +
            rep(5, (i) => bead(133 + i * 22, 22, 5, 'azure'))
          : '') +
        (s === 3
          ? rep(2, (i) => bead(117 + i * 15, 116, 6, 'azure')) +
            label(189, 120, 'S　+4 → +6', brick) +
            label(177, 147, '还原剂', brick, 15)
          : '')
    )
  )
  function redGas(x, y, w, h) {
    return (
      tint(0.34, r(x, y, w, h, '#bc5433')) +
      rep(40, (i) => r(x + ((i * 23) % (w - 5)), y + ((i * 43) % (h - 4)), 3 + (i % 3), 2, '#c7805f'))
    )
  }
  duet(
    'C05-2',
    '红棕色气体出现的先后顺序',
    '给红棕色出现的时刻做个标记。气体刚生成时，周围有没有可能参与反应的物质？',
    scene(
      '密闭容器里，铜和稀硝酸反应，瓶内曾出现红棕色。',
      '气体先离开溶液，再遇到瓶内少量空气。把两个位置分开。',
      '稀硝酸被铜还原，直接生成无色 NO。余氧能继续氧化 NO。',
      '先有 NO，后有 2NO + O₂ → 2NO₂。红棕色属于后一步的产物。',
      (s) =>
        vessel(
          76,
          138,
          101,
          102,
          0.44,
          'cu',
          redGas(5, 6, 91, 49) + strip(20, 80, 59, 13, 'clay') + bubbles(29, 75, 4) + bubbles(60, 74, 4),
          false
        ) +
        panel(21, 29, 110, 12, 'slate') +
        bench(138, 123, 15) +
        label(76, 164, 'Cu + 稀硝酸', edge) +
        (s
          ? dash(114, 65, 162, 43) +
            start(172, 52, '余留空气', edge) +
            dash(110, 108, 162, 121) +
            start(172, 126, '直接生成的气体', edge)
          : '') +
        (s > 1
          ? label(232, 155, 'NO', blue, 17) + ray(154, 111, 154, 60, blue) + start(172, 88, '遇到 O₂', teal)
          : '') +
        (s === 3
          ? rep(2, (i) => {
              const x = 277 + i * 48
              return balls(
                [
                  [x, 66, 'N', 7, 'azure'],
                  [x - 13, 59, 'O', 7, 'clay'],
                  [x + 13, 59, 'O', 7, 'clay'],
                ],
                [
                  [0, 1],
                  [0, 2],
                ],
                false
              )
            }) + label(244, 25, '2NO + O₂ → 2NO₂', brick, 15)
          : '')
    ),
    scene(
      '浓硝酸受光照分解，产物中有水、氧气和一种红棕色气体。',
      '从同一个分解过程追踪氢、氧、氮三种元素的去向。',
      '水和氧气都不含氮，红棕色产物中的氮由 +5 降到 +4。',
      '4HNO₃ → 4NO₂ + O₂ + 2H₂O。此处 NO₂ 由分解直接产生。',
      (s) =>
        bead(37, 31, 15, 'ochre') +
        rep(3, (i) => ray(55 + i * 7, 20 + i * 15, 88 + i * 7, 45 + i * 15, orange)) +
        bottle(114, 139, 'HNO₃', '#f5e4a2', 1.16) +
        label(51, 69, '光照', brick) +
        ray(152, 93, 218, 43, brick) +
        ray(152, 93, 218, 93, teal) +
        ray(152, 93, 218, 143, teal) +
        redGas(229, 15, 109, 47) +
        label(s === 3 ? 250 : 283, 45, s === 3 ? '4NO₂' : '红棕色气体', brick, 15) +
        (s === 3
          ? balls(
              [
                [306, 31, 'N', 10],
                [286, 44, 'O', 9],
                [326, 44, 'O', 9],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            )
          : '') +
        (s
          ? balls(
              [
                [292, 93, 'O', 11],
                [322, 93, 'O', 11],
              ],
              [[0, 1, 2]]
            ) +
            balls(
              [
                [307, 135, 'O', 11],
                [287, 151, 'H', 9],
                [327, 151, 'H', 9],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            ) +
            label(246, 99, 'O₂', teal, 17) +
            label(246, 149, s === 3 ? '2H₂O' : 'H₂O', blue, 17)
          : '') +
        (s > 1 ? focusBox(225, 11, 117, 55, brick) + label(157, 25, 'N　+5 → +4', edge) : '') +
        (s === 3 ? label(108, 164, '4HNO₃', brick, 16) : '')
    )
  )
  duet(
    'C05-3',
    '氨气的收集与除水',
    '收集时比较氨气和空气，干燥时考虑氨气和干燥剂。两次分别要看哪些性质？',
    scene(
      '一支干燥试管用来排空气收集氨气。先横放示意，管口方向待判断。',
      '导管需要伸到靠近试管底部。选择方向时比较气体与空气在相同条件下的密度。',
      '氨气密度小于空气。倒置试管，让氨气在试管上部聚集，空气由下方排出。',
      '管口朝下，导管接近封闭端。氨气极易溶于水，不能用排水法收集。',
      (s) =>
        s < 2
          ? g(261, 87, tube(0, 0, 'water', 165, 64, 0), -90) +
            port('M29 123V87H226') +
            label(48, 64, 'NH₃', teal, 17) +
            (s
              ? mark(227, 87, 17) +
                label(226, 30, '靠近管底', edge) +
                dash(227, 42, 227, 66) +
                label(110, 148, '管口方向待定', blue)
              : '')
          : g(129, 25, tube(0, 0, 'water', 111, 71, 0), 180) +
            rep(18, (i) => dot(105 + ((i * 23) % 50), 49 + ((i * 13) % 54), 2.1, '#53ac9a')) +
            port('M33 147H119V45') +
            ray(69, 147, 100, 147) +
            label(52, 131, 'NH₃', teal, 16) +
            ray(148, 87, 148, 157, gray) +
            label(183, 155, '空气', edge) +
            label(253, 48, 'ρ氨 < ρ空气', teal, 16) +
            label(247, 86, '排空气收集', edge) +
            (s === 3 ? label(259, 120, '管口朝下', brick, 17) + dash(172, 135, 228, 125, brick) : '')
    ),
    scene(
      '含水蒸气的氨气通过一段干燥管，目标是只除掉水。',
      '进气有 NH₃ 和 H₂O。选择管内药品时，要同时考虑吸水性和与氨气的反应。',
      '氨气呈碱性，不能选会与它反应的酸性干燥剂。碱石灰能吸水并保留氨。',
      '选用碱石灰。水留在干燥剂中，出口得到干燥的氨气。',
      (s) =>
        p('M12 74H73L94 50H255L276 74H348V94H276L255 118H94L73 94H12Z', edge, 2.2, '#e9f7f7') +
        rep(21, (i) => bead(109 + (i % 7) * 22, 64 + Math.floor(i / 7) * 20, 9, whiteSalt)) +
        rep(2, (i) => r(90 + i * 167, 57, 6, 54, '#b9d2cd')) +
        react(20, 84, 66) +
        react(286, 84, 335) +
        label(50, 52, '湿氨气', teal) +
        label(175, 145, s > 1 ? '碱石灰' : '候选干燥剂', edge, 16) +
        (s
          ? droplet(24, 87, 'water', 0.79) + dash(54, 102, 54, 94, blue) + label(53, 133, 'NH₃ + H₂O', blue)
          : '') +
        (s > 1
          ? label(180, 28, '吸水且不消耗氨', teal, 15) + droplet(142, 86, 'water') + droplet(204, 80, 'water')
          : '') +
        (s === 3
          ? rep(2, (i) => ringAt(142 + 62 * i, 86 - i * 6, 13, blue)) +
            label(313, 56, 'NH₃', teal, 17) +
            label(314, 118, '干燥', brick)
          : '')
    )
  )
  duet(
    'C05-4',
    '发光芯片与传光纤芯',
    '在芯片和光纤的剖面上分别圈出衬底与纤芯。题目问的是哪一层的组成？',
    scene(
      '黄光 LED 的发光层下面是单晶硅衬底。先找出题目要判断的那一层。',
      '衬底支撑上方发光材料，两层的组成需要分别判断。',
      '放大局部，中心硅原子和周围四个硅原子相连，网络向空间延伸。',
      '单晶硅是由硅原子通过共价键构成的单质晶体。',
      (s) =>
        rep(3, (i) => ray(63 + i * 39, 56, 47 + i * 55, 14, orange)) +
        strip(24, 60, 161, 13, 'ochre') +
        strip(24, 73, 161, 15, 'jade') +
        strip(20, 88, 169, 44, 'slate') +
        rep(8, (i) => r(30 + i * 20, 132, 9, 13, edge)) +
        label(105, 81, '发光层', edge) +
        label(104, 116, '单晶硅衬底', edge, 15) +
        (s ? focusBox(17, 85, 175, 50) + dash(193, 85, 232, 35) + dash(193, 132, 232, 147) : '') +
        (s > 1
          ? balls(
              [
                [279, 79, 'Si', 16],
                [253, 39, 'Si', 14],
                [319, 56, 'Si', 14],
                [239, 104, 'Si', 14],
                [307, 118, 'Si', 14],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ]
            )
          : '') +
        (s === 3
          ? rep(4, (i) => {
              const [u, v] = [
                [253, 39],
                [319, 56],
                [239, 104],
                [307, 118],
              ][i]
              return dash(
                u + 0.34 * (u - 279),
                v + 0.34 * (v - 79),
                u + 0.69 * (u - 279),
                v + 0.69 * (v - 79),
                teal,
                2.2
              )
            }) + label(274, 155, '单质晶体', brick, 16)
          : '')
    ),
    scene(
      '光信号通过石英光纤的纤芯传播。图中剖开护套，展示内部层次。',
      '区分纤芯和外层。题目问的是石英玻璃纤芯的主要成分。',
      '局部结构中氧连接两个硅，硅与四个氧相连，图中只展开一个中心周围的连接。',
      '每个桥氧由两个硅共享，氧与硅的个数比为 2∶1。纤芯以高纯 SiO₂ 为主。',
      (s) =>
        strip(14, 58, 91, 65, 'sand') +
        strip(28, 65, 122, 51, 'slate') +
        strip(42, 74, 142, 33, 'azure') +
        r(43, 84, 143, 12, '#cbf6f0') +
        p('M45 91L65 85L104 95L144 85L181 94', brick, 2.1) +
        label(61, 146, '护套', edge) +
        (s ? label(152, 48, '纤芯', blue, 16) + dash(150, 54, 150, 87) + mark(177, 91, 12) : '') +
        (s > 1
          ? rep(4, (i) => l(...xy(278, 84, 37, 45 + 90 * i), ...xy(278, 84, 62, 45 + 90 * i), edge, 2)) +
            balls(
              [[278, 84, 'Si', 15], ...polygon(278, 84, 37, 4, 45).map(([x, y]) => [x, y, 'O', 12])],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ]
            ) +
            label(278, 24, '桥氧共享', teal)
          : '') +
        (s === 3
          ? rep(4, (i) => {
              const [x, y] = xy(278, 84, 37, 45 + 90 * i)
              return ringAt(x, y, 14, blue)
            }) + label(278, 154, '高纯 SiO₂', brick, 16)
          : '')
    )
  )

  duet(
    'C06-1',
    '断开一根键与完成一次燃烧',
    '沿反应箭头核对两端的微粒。给出的数字是微粒的相对能量，还是某一步的能量变化？',
    scene(
      'HOO 断开 O—O 键，变为 HO 和 O。三种气态微粒共用一个能量基准。',
      '图中数值均为相对能量，单位是 kJ/mol。末态有两种微粒。',
      '把两个末态能量相加得 288 kJ/mol。图中以同一零点标出 10 和 288。',
      '右端两段分别表示 39 和 249。末态减初态得 +278 kJ/mol，断键需要吸收能量。',
      (s) =>
        s < 2
          ? balls(
              [
                [23, 90, 'H', 11],
                [49, 65, 'O'],
                [89, 73, 'O'],
              ],
              [
                [0, 1],
                [1, 2],
              ]
            ) +
            react(120, 76, 176, '断键') +
            balls(
              [
                [202, 81, 'H', 11],
                [231, 63, 'O'],
                [317, 74, 'O'],
              ],
              [[0, 1]]
            ) +
            label(274, 79, '+', edge, 18) +
            label(58, 33, 'HOO', edge, 16) +
            label(216, 33, 'HO', edge, 16) +
            label(317, 33, 'O', edge, 16) +
            (s
              ? dash(74, 48, 64, 94, brick, 2) +
                label(60, 126, '10', blue, 16) +
                label(216, 126, '39', teal, 16) +
                label(317, 126, '249', teal, 16) +
                label(180, 156, '相对能量 / (kJ·mol⁻¹)', edge)
              : '')
          : arrow(37, 149, 37, 16, edge, 1.8, 7) +
            l(37, 149, 328, 149, gray, 1.3) +
            l(63, 145, 139, 145, blue, 3) +
            l(215, 33.8, 309, 33.8, teal, 3) +
            label(100, 129, 'HOO  10', blue) +
            label(260, 22, '39 + 249', teal, 16) +
            dash(140, 145, 181, 145) +
            dash(181, 33.8, 215, 33.8) +
            ray(181, 145, 181, 33.8, brick) +
            label(252, 60, 'HO + O', edge) +
            (s === 3
              ? r(313, 33.8, 10, 99.6, teal) +
                r(313, 133.4, 10, 15.6, blue) +
                l(311, 133.4, 325, 133.4, ivory, 1.8) +
                label(250, 101, '+278 kJ/mol', brick, 16)
              : label(98, 59, '相同零点', edge))
    ),
    scene(
      '完全燃烧要经历断旧键和成新键两个能量变化过程。',
      '按一份反应计。断键吸热 1 350 kJ，成键放热 1 870 kJ。',
      '按体系记号向上为吸收，向下为放出。两箭头长度按给出的能量成比例。',
      '1 350 − 1 870 = −520 kJ。体系能量降低，净放热 520 kJ。',
      (s) =>
        s < 2
          ? heat(68, 118, 2.45) +
            label(69, 159, '燃料和氧气', edge) +
            react(129, 84, 232, '燃烧', brick) +
            rep(3, (i) => bead(273 + i * 22, 58 + (i % 2) * 30, 11, ['azure', 'clay', 'jade'][i])) +
            label(293, 159, '气态产物', edge) +
            (s
              ? ray(147, 62, 147, 35, brick) +
                ray(221, 90, 221, 108, blue) +
                label(193, 25, '断键吸收 1 350 kJ', brick) +
                label(193, 126, '成键放出 1 870 kJ', blue)
              : '')
          : l(21, 110, 112, 110, edge, 2.5) +
            l(112, 29, 232, 29, edge, 2.5) +
            l(232, 141.2, 338, 141.2, edge, 2.5) +
            ray(112, 110, 112, 29, brick) +
            ray(232, 29, 232, 141.2, blue) +
            label(61, 68, '+1 350', brick, 15) +
            label(288, 76, '−1 870', blue, 15) +
            label(173, 19, '断键后', edge) +
            label(66, 132, '反应物', edge) +
            label(287, 163, '生成物', edge) +
            (s === 3
              ? dash(112, 110, 232, 110) +
                ray(166, 110, 166, 141.2, brick) +
                label(165, 161, '−520 kJ', brick, 15)
              : '')
    )
  )
  duet(
    'C06-2',
    '锌筒与尿素电池的外电路',
    '找到连接两极的外导线。根据电极材料或产物，能判断哪一端发生了什么变化吗？',
    scene(
      '锌锰干电池正在放电。外壳为锌筒，中心为碳棒，外部接有用电器。',
      '锌筒逐渐变薄，电解质中出现 Zn²⁺。区分外导线和电解质。',
      'Zn → Zn²⁺ + 2e⁻。锌失电子，锌筒是负极。',
      '电子从锌筒出发，经用电器流向正极。电解质中由离子传递电荷。',
      (s) =>
        r(86, 62, 132, 81, '#e7cc98') +
        r(125, 62, 57, 80, '#856f59') +
        p('M80 56V146H224V56', edge, 10) +
        p('M80 56V146H224V56', '#a5bcc2', 5) +
        panel(145, 45, 17, 82, 'slate') +
        panel(137, 41, 33, 9, 'ochre') +
        strip(86, 54, 57, 9) +
        strip(165, 54, 53, 9) +
        link('M80 56V23H97M127 23H153V41') +
        lamp(112, 23, true, 15) +
        end(63, 97, '锌筒', edge) +
        start(245, 81, '碳棒', edge) +
        dash(164, 68, 237, 77) +
        (s ? ion(106, 116, 'Zn²⁺', blue, 14) + ray(86, 84, 115, 84, blue) : '') +
        (s > 1
          ? label(44, 59, '负极', brick) +
            mark(80, 84, 10, brick) +
            p('M80 111H46V157H97', brick, 1.6, 'none', '4 3') +
            label(186, 166, 'Zn → Zn²⁺ + 2e⁻', brick, 15)
          : '') +
        (s === 3
          ? ray(80, 48, 80, 23, brick) +
            ray(128, 23, 152, 23, brick) +
            label(43, 28, 'e⁻', brick, 16) +
            label(218, 26, '电子沿导线移动', teal)
          : '')
    ),
    scene(
      '尿素电池放电。电极 1 生成氮气，电极 2 使六价铬转化为三价铬。',
      '沿两条反应线分别读氮和铬的化合价，外导线连接两个反应位置。',
      '氮从 −3 升到 0，失电子。铬从 +6 降到 +3，得电子。',
      '电子由电极 1 经外电路到电极 2。比较的是放电时的电子流向。',
      (s) =>
        vessel(180, 137, 300, 74, 0.68, 'water', '', false) +
        r(181, 88, 145, 45, '#f8d79c') +
        strip(175, 65, 10, 71, 'slate') +
        strip(60, 43, 23, 81, 'slate') +
        strip(277, 43, 23, 81, 'slate') +
        link('M71 43V23H165M195 23H288V43') +
        galv(180, 23) +
        label(72, 59, '1', edge, 16) +
        label(288, 59, '2', edge, 16) +
        label(129, 111, s ? 'N −3 → 0' : '尿素', teal, 14) +
        label(229, 111, s ? 'Cr +6 → +3' : '含铬离子', brick, 13) +
        label(104, 159, '氮气', edge) +
        label(256, 159, '三价铬', edge) +
        (s ? bubbles(91, 84, 3) + focusBox(86, 92, 86, 28, teal) + focusBox(186, 92, 85, 28, brick) : '') +
        (s > 1
          ? ray(71, 95, 71, 68, brick) +
            ray(289, 68, 289, 95, blue) +
            label(119, 81, '失电子', brick) +
            label(231, 81, '得电子', blue)
          : '') +
        (s === 3
          ? ray(80, 23, 151, 23, brick) +
            ray(205, 23, 276, 23, brick) +
            label(121, 46, 'e⁻', brick) +
            label(246, 46, 'e⁻', brick)
          : '')
    )
  )
  function epoxide(x, y) {
    return (
      p(`M${x - 22} ${y + 15}l22 -37l22 37Z`, edge, 2.4) +
      atom(x, y - 22, 'O', 11) +
      l(x - 22, y + 15, x - 33, y + 25, edge, 2) +
      l(x + 22, y + 15, x + 33, y + 25, edge, 2)
    )
  }
  function carbonate(x, y) {
    const b = polygon(x, y, 33, 5)
    return (
      skeleton(b) +
      bond(x, y - 33, x, y - 57, 2) +
      atom(x, y - 65, 'O', 11) +
      [1, 4].map((i) => atom(...b[i], 'O', 11)).join('') +
      rep(2, (i) => l(...b[2 + i], ...xy(x, y, 45, 54 + i * 72), edge, 2))
    )
  }
  duet(
    'C06-3',
    '同向的速率比与相反方向的速率',
    '给题中的两个速率分别添一支反应箭头。两支箭头指向同一侧，还是相反的两侧？',
    scene(
      '可逆反应 2A ⇌ B。一次正向转化中，反应物与产物的计量数为 2 和 1。',
      '已知的是正向消耗 A 和正向生成 B 的速率。两条信息都指向右侧。',
      '正向每消耗两份 A 就产生一份 B。即使逆向速率很小，这一比例仍成立。',
      '逆向速率未知，不能由正向的 2∶1 判断反应是否平衡。',
      (s) =>
        atom(59, 65, 'A', 19, 'jade') +
        atom(103, 65, 'A', 19, 'jade') +
        atom(274, 65, 'B', 22, 'azure') +
        equilibrium(135, 65, 235, edge) +
        label(82, 111, '2A', teal, 17) +
        label(274, 111, 'B', blue, 17) +
        (s ? react(76, 25, 276, '', teal) + label(176, 48, '正向', teal) : '') +
        (s > 1
          ? rep(2, (i) => panel(56 + i * 26, 130, 24, 11, 'jade')) +
            panel(262, 130, 24, 11, 'azure') +
            label(176, 140, '2 ∶ 1', edge, 16)
          : '') +
        (s === 3
          ? arrow(235, 92, 134, 92, brick, 2.1, 7, '4 3') +
            label(180, 113, '？', brick, 16) +
            label(176, 163, '逆向速率未知', brick)
          : '')
    ),
    scene(
      'CO₂ 与环氧化物可逆地生成环状碳酸酯。图中只画参与反应的环，伸出的短线接其余基团。',
      '三个计量数均为 1。一个速率指向消耗 CO₂，另一个指向消耗环状碳酸酯。',
      '正向每消耗一份 CO₂ 就生成一份酯，逆向同时消耗等量的酯。',
      '两条相反方向的速率相等，组成保持不变，达到动态平衡。',
      (s) =>
        label(38, 85, 'CO₂', edge, 17) +
        label(77, 85, '+', edge, 17) +
        epoxide(122, 79) +
        carbonate(290, 97) +
        (s
          ? ray(169, 66, 238, 66, teal) +
            ray(238, 98, 169, 98, brick) +
            label(204, 53, '正向', teal) +
            label(204, 121, '逆向', brick)
          : equilibrium(169, 81, 235)) +
        (s > 1
          ? focusBox(11, 65, 56, 29, teal) +
            dash(38, 40, 38, 63, teal) +
            label(68, 32, '消耗 1 份', teal) +
            label(290, 156, '消耗 1 份', brick) +
            dash(290, 130, 290, 140, brick)
          : '') +
        (s === 3
          ? r(49, 129, 69, 5, teal) + r(49, 137, 69, 5, brick) + label(125, 162, '净变化为 0', teal, 15)
          : '')
    )
  )

  function carbons(x, y, count, step, accent = -1) {
    return rep(count, (i) => {
      const X = x + step * i,
        Y = y - (i % 2) * 16
      return (
        (i ? l(X - step, y - ((i + 1) % 2) * 16, X, Y, edge, 2.5) : '') +
        bead(X, Y, 7, i >= accent && accent >= 0 ? 'ochre' : 'slate')
      )
    })
  }
  duet(
    'C07-1',
    '烃链的断裂和脱氢',
    '核对变化前后的碳原子和氢原子。碳链的长度与碳原子间的连接方式各有何变化？',
    scene(
      '一分子 C₁₀H₂₂ 裂解成两分子烃。图中只画碳骨架，省略氢原子。',
      '其中一分子是 C₈H₁₈。原料只有碳和氢，产物也只含这两种元素。',
      '分别比较两个分子式。总碳数减 8，总氢数减 18。',
      '另一分子有 2 个碳、4 个氢，分子式为 C₂H₄。两边都满足原子守恒。',
      (s) =>
        carbons(35, 53, 10, 31, s > 1 ? 8 : -1) +
        label(176, 23, 'C₁₀H₂₂', edge, 16) +
        ray(163, 66, 163, 92, teal) +
        label(198, 85, '裂解', teal) +
        (s
          ? carbons(24, 123, 8, 25) +
            label(113, 154, 'C₈H₁₈', edge, 16) +
            label(225, 122, '+', edge, 20) +
            (s === 3
              ? bond(272, 116, 312, 116, 2) +
                bead(272, 116, 8, 'ochre') +
                bead(312, 116, 8, 'ochre') +
                label(292, 154, 'C₂H₄', brick, 17)
              : label(286, 123, '另一种烃', edge))
          : label(163, 127, '两种烃', edge, 16)) +
        (s > 1 ? focusBox(263, 22, 69, 47, brick) + label(291, 87, '10 − 8', brick) : '')
    ),
    scene(
      '丙烷发生催化脱氢，产物是一分子丙烯和一分子氢气。',
      '比较丙烷和丙烯的分子式，三个碳仍在同一条碳链上。',
      '丙烯结构是 CH₂=CH—CH₃。相邻碳之间出现碳碳双键。',
      '加聚时双键中的 π 键打开，原来的两个双键碳都进入主链，甲基成为侧基。',
      (s) =>
        s < 2
          ? label(101, 42, 'CH₃—CH₂—CH₃', edge, 17) +
            carbons(55, 91, 3, 46) +
            react(174, 65, 246, '催化') +
            label(293, 47, '丙烯', teal, 16) +
            label(293, 93, '+ H₂', blue, 16) +
            (s
              ? label(101, 140, 'C₃H₈', edge, 16) +
                label(295, 140, 'C₃H₆', teal, 16) +
                react(157, 135, 242, '失去 H₂')
              : '')
          : label(52, 61, 'CH₂', edge, 17) +
            bond(74, 55, 106, 55, 2, brick, 6, 2.7) +
            label(125, 61, 'CH', edge, 17) +
            l(141, 55, 168, 55, edge, 2.1) +
            label(192, 61, 'CH₃', edge, 17) +
            focusBox(69, 39, 43, 32) +
            label(91, 25, '双键', brick) +
            (s === 3
              ? ray(237, 59, 237, 97, teal) +
                rep(2, (i) => {
                  const x = 90 + i * 111
                  return (
                    l(x - 34, 116, x - 19, 116, edge, 2) +
                    label(x, 122, 'CH₂', teal, 16) +
                    l(x + 19, 116, x + 41, 116, edge, 2) +
                    label(x + 57, 122, 'CH', teal, 16) +
                    l(x + 71, 116, x + 77, 116, edge, 2) +
                    l(x + 51, 127, x + 51, 139, edge, 1.8) +
                    start(x + 45, 158, 'CH₃', edge, 15)
                  )
                }) +
                l(278, 116, 295, 116, edge, 2)
              : label(265, 113, '丙烯', edge, 17))
    )
  )
  function ester(x, y, group, s) {
    return (
      label(x, y + 5, 'R', edge, 16) +
      l(x + 12, y, x + 36, y, edge, 2) +
      label(x + 49, y + 5, 'C', edge, 16) +
      bond(x + 49, y - 12, x + 49, y - 32, 2) +
      atom(x + 49, y - 46, 'O', 12) +
      l(x + 60, y, x + 82, y, edge, 2) +
      atom(x + 96, y, 'O', 12) +
      l(x + 109, y, x + 132, y, edge, 2) +
      start(x + 139, y + 5, group, s ? brick : edge, 16)
    )
  }
  duet(
    'C07-2',
    '酯的结构与接收装置',
    '先在酯的结构中找出两个氧，再看接收装置。要追踪的是原子的来源，还是蒸气的去向？',
    scene(
      '羧酸直接酯化，目标酯为 R—COOCH₃。图中展开了两个氧的位置。',
      '起始酸的结构为 R—COOH。找到产物中不在羰基上的那个氧。',
      '沿酯的单键氧向右读出甲基。保留这段 O—CH₃ 并给氧补一个氢。',
      '得到 CH₃OH，所以应配甲醇。与酸酯化时还生成一分子水。',
      (s) =>
        ester(80, 83, 'CH₃', s > 1) +
        label(47, 24, '目标酯', edge) +
        (s ? label(155, 144, '原料酸 R—COOH', edge, 16) + dash(176, 100, 176, 124, teal) : '') +
        (s > 1 ? focusBox(159, 60, 106, 45) + dash(151, 43, 151, 112, brick, 1.8) : '') +
        (s === 3
          ? p('M240 105v9h55', blue, 1.8) +
            ray(295, 114, 295, 128, blue) +
            label(301, 86, '补 H', blue, 16) +
            label(292, 147, 'HO—CH₃', brick, 16)
          : '')
    ),
    scene(
      '酯化蒸气进入接收装置，右侧盛饱和碳酸钠溶液。导管末端位置待定。',
      '蒸气中还含乙醇和乙酸。虚线给出液面位置，比较它与管口的高度。',
      '乙醇溶解、乙酸被吸收时，管内压强可能下降。空气间隙可阻断倒吸液柱。',
      '把普通导管口置于液面上方并靠近液面，保留一小段空气间隙。',
      (s) =>
        conical(65, 139, 'water', 1.14) +
        panel(51, 48, 28, 14, 'sand') +
        vessel(277, 137, 94, 84, 0.5, 'water') +
        bench(138, 118, 216) +
        port('M66 67V24H277V' + (s > 1 ? '82' : '47')) +
        ray(118, 24, 176, 24) +
        label(63, 160, '反应端', edge) +
        label(276, 164, '饱和 Na₂CO₃', edge) +
        (s < 2 ? dash(277, 50, 277, 114, gray, 2.1) + label(294, 77, '？', edge, 21) : '') +
        (s ? label(161, 50, '酯、乙酸、乙醇', edge) + dash(210, 95, 338, 95, blue, 1.7) : '') +
        (s > 1 ? rise(304, 82, 95, '', brick) + label(165, 98, '压强可能下降', blue) : '') +
        (s === 3
          ? label(171, 127, '留空气间隙', brick, 15) + dash(218, 121, 278, 88, brick) + mark(277, 83, 10)
          : '')
    )
  )
  function glyceride(s) {
    if (s === 3)
      return (
        rep(3, (i) => {
          const y = 33 + i * 43
          return (
            label(44, y + 6, i === 1 ? 'CH' : 'CH₂', edge, 16) +
            (i < 2 ? l(44, y + 13, 44, y + 31, edge, 2) : '') +
            l(65, y, 83, y, edge, 2) +
            label(99, y + 6, 'OH', teal, 16) +
            label(204, y + 5, ['R₁', 'R₂', 'R₃'][i], edge, 15) +
            l(221, y, 238, y, edge, 2) +
            start(244, y + 6, 'COONa', brick, 16)
          )
        }) +
        label(151, 82, '+', edge, 20) +
        label(71, 157, '甘油', teal, 15) +
        label(249, 157, '三份脂肪酸钠', brick, 15)
      )
    return (
      rep(3, (i) => {
        const y = 43 + 54 * i
        return (
          label(45, y + 6, i === 1 ? 'CH' : 'CH₂', edge, 16) +
          (i < 2 ? l(45, y + 13, 45, y + 41, edge, 2) : '') +
          l(66, y, 84, y, edge, 2) +
          atom(98, y, 'O', 12) +
          l(112, y, 142, y, edge, 2) +
          bond(155, y - 10, 155, y - 19, 2, edge, 4) +
          label(155, y + 5, 'C', edge, 16) +
          label(155, y - 24, 'O', brick, 14) +
          l(166, y, 188, y, edge, 2) +
          label(207, y + 5, ['R₁', 'R₂', 'R₃'][i], edge, 15) +
          (s > 1 ? dash(129, y - 15, 122, y + 16, brick, 2.4) : '')
        )
      }) +
      (s ? label(288, 38, 'NaOH', teal, 17) + heat(288, 96, 1.15) : '') +
      (s > 1 ? label(287, 122, '三处水解', brick, 15) : '')
    )
  }
  duet(
    'C07-3',
    '大豆油制皂与蚕丝去渍',
    '在大豆油和带油渍的蚕丝上标出碱液能接触的物质。哪些要转化，哪些需要保留？',
    scene(
      '大豆油中的油脂含三条脂肪酸链。图中 R₁、R₂、R₃ 表示各条链的烃基。',
      '在热碱作用下生成高级脂肪酸钠。沿着甘油骨架找三个相同的连接部位。',
      '每条脂肪酸链都借助一个酯基与甘油骨架相连。碱性条件下酯键水解。',
      '一份油脂完全皂化产生一份甘油和三份高级脂肪酸钠，后者是肥皂的有效成分。',
      glyceride
    ),
    scene(
      '蚕丝织物上有油渍，拟用热苏打溶液浸洗。',
      '注意溶液温度和苏打的化学式，还要分别考虑油渍与纤维的材质。',
      '碳酸钠水解使溶液显碱性。热碱有利于去油，但蚕丝的主体是蛋白质。',
      '长时间浸洗可能损伤蛋白质纤维。能去掉油渍，不能保证织物完好。',
      (s) =>
        vessel(
          78,
          122,
          120,
          72,
          0.73,
          'water',
          rep(5, (i) =>
            curve((a) => [22 + a, 30 + i * 6 + 4 * Math.sin(a / 11)], 0, 73, '#658f93', 1.8, 23)
          ) + (s === 3 ? '' : rep(3, (i) => bead(52 + i * 10, 36 + (i % 2) * 7, 8, 'ochre'))),
          false
        ) +
        (s ? heat(78, 157) : '') +
        label(77, 31, '热苏打溶液', edge) +
        dash(113, 82, 178, 36) +
        dash(113, 106, 178, 138) +
        rep(8, (i) =>
          curve(
            (a) => [179 + a, 48 + i * 10 + 4 * Math.sin(a / 9 + i)],
            0,
            s === 3 && i % 3 === 0 ? 74 : 142,
            i % 2 ? teal : sea,
            2.3,
            55
          )
        ) +
        (s < 3
          ? rep(5, (i) => bead(242 + i * 12, 65 + ((i * 17) % 36), 9, 'ochre'))
          : rep(3, (i) => l(253, 48 + i * 30, 265, 38 + i * 30, brick, 2))) +
        (s ? label(250, 27, s > 1 ? '蛋白质纤维' : 'Na₂CO₃ + 水', teal, 16) : '') +
        (s === 2 ? focusBox(226, 49, 85, 67, brick) + ray(151, 139, 192, 111, brick) : '') +
        (s > 1 ? label(250, 152, s === 3 ? '纤维可能受损' : '碱性环境', brick, 16) : '')
    )
  )

  function filterSalt(x, y) {
    return g(
      x,
      y,
      vessel(28, 130, 81, 54, 0.36, 'water') +
        p('M-60 0H48L-1 53V88L-10 95V53Z', edge, 1.9, ice) +
        p('M-46 10L-6 49L34 10Z', '#8ca9aa', 1.5, ivory) +
        f('M-33 20H21L-6 46Z', '#9d7047') +
        rep(7, (i) => r(-25 + i * 6, 24 + (i % 3) * 3, 3, 3, '#d6ab66')) +
        l(-43, 4, -11, 38, white, 2.1) +
        droplet(-9, 101, 'water', 0.58)
    )
  }
  duet(
    'C08-1',
    '粗盐里的泥沙和盐水里的离子',
    '过滤前后，泥沙、食盐和可溶性杂质各在哪里？第二种盐水还引入了哪些离子？',
    scene(
      '只混有泥沙的粗盐已经加水溶解，正在过滤。目标是得到食盐晶体。',
      '把滤纸上的残留物和下方烧杯中的滤液分开追踪。',
      '泥沙不溶，留在滤纸上。溶解的 NaCl 随水通过滤纸，目标在滤液中。',
      '转移滤液并蒸发部分水，得到食盐晶体。只取滤渣会丢掉目标物。',
      (s) =>
        filterSalt(81, 14) +
        bench(145, 106, 57) +
        (s
          ? dash(96, 43, 177, 34) +
            start(185, 39, s > 1 ? '泥沙' : '滤渣', edge) +
            dash(142, 130, 182, 130) +
            start(189, 135, s > 1 ? 'NaCl 溶液' : '滤液', teal, 15)
          : label(243, 77, '溶解后过滤', edge, 16)) +
        (s > 1
          ? mark(74, 44, 17, brick) +
            ray(75, 68, 75, 108, teal) +
            label(173, 94, 'Na⁺、Cl⁻', teal, 15) +
            dash(172, 101, 128, 127, teal)
          : '') +
        (s === 3
          ? ray(261, 119, 287, 85, teal) +
            p('M250 63Q255 84 293 84T336 63Z', edge, 2, ice) +
            powder(294, 62, 54) +
            label(295, 29, '蒸发结晶', brick)
          : '')
    ),
    scene(
      '盐水里原有钙、镁离子和硫酸根。加过钡盐和碱，准备补加最后一种试剂。',
      '已加的氯化钡过量，氢氧化钠适量。留心除杂时新引入的离子。',
      '剩余的 Ca²⁺ 和过量的 Ba²⁺ 都能和 CO₃²⁻ 形成沉淀。',
      '最后加 Na₂CO₃，一并除去钙和过量的钡，再过滤。顺序不能颠倒。',
      (s) =>
        vessel(72, 137, 113, 94, 0.73, 'water', sediment(4, 91, 105, 15, '#f6f5ed')) +
        bench(138, 133, 6) +
        label(71, 29, '待过滤的盐水', edge) +
        ion(70, 84, 'Ca²⁺', teal) +
        (s
          ? dash(94, 106, 152, 33, blue) +
            ion(70, 113, 'Ba²⁺', blue) +
            start(156, 37, 'BaCl₂ 过量', blue) +
            start(156, 63, 'NaOH 适量', edge)
          : label(237, 93, '再加何种试剂？', edge, 16)) +
        (s > 1
          ? ray(131, 85, 174, 107, teal) + ray(131, 124, 174, 107, blue) + ion(221, 106, 'CO₃²⁻', brick, 17)
          : '') +
        (s === 3
          ? pipette(306, 89, 'water', 0.85) +
            label(302, 117, 'Na₂CO₃', brick) +
            label(238, 154, 'CaCO₃ ↓   BaCO₃ ↓', teal, 15)
          : '')
    )
  )
  duet(
    'C08-2',
    '从浸渣和分段损失追踪回收量',
    '给每条物料流标上追踪的元素。题中给的是剩下的量，还是传到下一个环节的比例？',
    scene(
      '原料 5.0 g，浸出后残渣 3.0 g。两份样品都按氧化铝折算。',
      '每条长度表示该份样品总质量，各自的深色段标出其中氧化铝所占比例。',
      '原料中 Al₂O₃ 为 5.0 × 30% = 1.50 g。残渣中为 3.0 × 8% = 0.24 g。',
      '进入溶液 1.26 g，除以原料所含 1.50 g 得浸出率 84%。',
      (s) =>
        rep(2, (i) => {
          const y = 37 + i * 66,
            w = i ? 144 : 240,
            part = w * (i ? 0.08 : 0.3)
          return (
            end(72, y + 17, i ? '残渣' : '原料', edge) +
            r(84, y, w, 21, '#bdd6d6') +
            l(84, y + 22, 84 + w, y + 22, edge, 1.5) +
            label(84 + w - 26, y + 16, i ? '3.0 g' : '5.0 g', edge) +
            (s
              ? r(84, y, part, 21, i ? brick : teal) +
                dash(84 + part, y, 84 + part, y - (i ? 13 : 8), edge) +
                start(
                  i ? 110 : 90,
                  y - 11,
                  i ? (s > 1 ? '8% → 0.24 g' : '8%') : s > 1 ? '30% → 1.50 g' : '30%',
                  i ? brick : teal
                )
              : '')
          )
        }) +
        (s > 1
          ? dash(156, 58, 156, 73, teal) +
            dash(95.52, 77, 95.52, 100, brick) +
            r(84, 70, 11.52, 8, brick) +
            r(95.52, 70, 60.48, 8, teal) +
            start(229, 78, '同一质量刻度', teal, 14)
          : '') +
        (s === 3
          ? span(95.52, 156, 64, '', teal) + label(194, 156, '(1.50 − 0.24) / 1.50 = 84%', brick, 16)
          : '')
    ),
    scene(
      '追踪同一批硫原子从投入到进入硫酸的过程。其余步骤无损失。',
      '第一段损失 2%，第二段转化的是进入该段的 97%。',
      '先假设投入 100 mol 硫。第一段保留 98 mol，第二段的基数就是这 98 mol。',
      '以投入的纯硫为基数，连续两段的保留率相乘，98% × 97% = 95.06%。',
      (s) =>
        powder(46, 103, 51, 'ochre') +
        shelf(14, 103, 79, 7, 'sand') +
        panel(141, 45, 70, 75, 'slate') +
        r(149, 52, 54, 52, '#e0efef') +
        rep(4, (i) => l(150, 59 + i * 12, 201, 71 + i * 12, i % 2 ? teal : gray, 3)) +
        conical(308, 122, 'water', 1.05) +
        react(71, 83, 133) +
        react(216, 83, 266) +
        label(46, 135, '纯硫', edge) +
        label(308, 145, 'H₂SO₄', edge) +
        (s
          ? p('M99 83V52H80', brick, 1.9) +
            ray(88, 52, 71, 52, brick) +
            point(99, 83, brick, 3.5) +
            dash(245, 37, 245, 83, teal) +
            point(245, 83, teal, 3.5) +
            label(94, 30, '损失 2%', brick) +
            label(245, 30, '转化 97%', teal)
          : '') +
        (s > 1
          ? label(43, 71, '100 mol', teal) +
            label(176, 144, '98 mol', teal) +
            r(43, 154, 270, 7, '#d4e1df') +
            r(43, 154, 270 * (s === 3 ? 0.9506 : 0.98), 7, teal) +
            r(43 + 270 * 0.98, 154, 270 * 0.02, 7, brick)
          : '') +
        (s === 3
          ? r(43 + 270 * 0.9506, 154, 270 * 0.0294, 7, orange) + label(315, 30, '95.06%', brick, 16)
          : '')
    )
  )
  function packet(x, y, c, name) {
    return g(
      x,
      y,
      panel(-41, -40, 82, 85, c) +
        rep(2, (i) => rep(11, (j) => r(-37 + 7 * j, -36 + i * 70, 4, 6, pal(c)[4]))) +
        chip(-37, -22, 74, 48, ivory) +
        label(0, 7, name, edge, 14)
    )
  }
  duet(
    'C08-3',
    '食品使用范围与包装内的材料',
    '圈出食品类别和包装的使用环境。判断能否使用这两种材料，各要查哪些信息？',
    scene(
      '一种防腐剂在某类肉制品里获准限量使用。现在换成另一类食品。',
      '两种包装里拟用的是同一物质。已知的许可条件来自左边这类食品。',
      '把食品类别、许可范围、允许用量放在同一行核对。原有条件只适用于对应类别。',
      '应先查目标食品类别的许可范围与限量，再判断能否使用。',
      (s) =>
        packet(65, 76, 'jade', '肉制品') +
        packet(293, 76, 'ochre', '另一类食品') +
        label(179, 51, '同种防腐剂', edge) +
        (s
          ? dash(109, 48, 133, 48, teal) +
            dash(224, 48, 249, 48, brick) +
            focusBox(9, 131, 113, 25, teal) +
            label(65, 149, '已知允许限量用', teal) +
            label(293, 149, '待查', brick)
          : '') +
        (s > 1
          ? l(126, 95, 233, 95, gray, 1.4) +
            label(179, 88, '食品类别', teal) +
            label(179, 111, '使用限量', blue)
          : '') +
        (s === 3 ? cross(179, 136, 7) + label(179, 166, '不可照搬', brick) : '')
    ),
    scene(
      '比较一种强吸水材料与普通食品包装的使用要求。图中为材料性质示意。',
      'P₂O₅ 吸水能力强。还要考虑小包破损、材料与水接触时会怎样。',
      '接触水时放出大量热，生成物有腐蚀性。吸水能力只说明作用强弱。',
      '即使吸湿效果好，遇水放热和腐蚀风险也使其不适合作普通食品干燥剂。',
      (s) =>
        packet(69, 76, 'slate', 'P₂O₅') +
        droplet(180, 40, 'water', 1.6) +
        ray(179, 63, 179, 91, blue) +
        powder(180, 122, 62) +
        shelf(141, 122, 220, 7, 'slate') +
        (s ? label(68, 153, '强吸水性', edge) + dash(109, 86, 157, 106, gray) : '') +
        (s > 1
          ? rep(3, (i) =>
              curve((a) => [209 + i * 10 + 3 * Math.sin(a / 4), 106 - a], 0, 36, brick, 2.1, 27)
            ) +
            label(284, 60, '强烈放热', brick) +
            label(288, 104, '产物有腐蚀性', brick)
          : '') +
        (s === 3
          ? ringAt(111, 35, 17, brick) +
            l(99, 47, 123, 23, brick, 3) +
            label(239, 155, '不宜用于食品包装', brick, 15)
          : '')
    )
  )
})()
;
// contrasts-equilibrium.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    ice,
    blue,
    sea,
    brick,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    xy,
    arc,
    panel,
    link,
    vessel,
    conical,
    sediment,
    burette,
    bench,
    strip,
    bond,
    scene,
    duet,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    point,
    bay,
    graphDot,
    pipette,
    powder,
    heat,
    atom,
    balls,
    bottle,
    ion,
    react,
    equilibrium,
    focusBox,
    darkSlate,
    whiteSalt,
  } = duetChem

  // 能量坐标的零点可平移，图中相对高度始终按标出的能量差换算。
  duet(
    'C09-1',
    '一个共用峰顶与分步反应的低谷',
    '在峰顶和峰两侧标上能量。两道题要量的高度分别从哪一点起，到哪一点止？',
    scene(
      '同一步反应沿两个方向都要经过同一个过渡态。',
      '两段高度分别从各自的起点量到峰顶，图中单位为 kJ/mol。',
      '从反应物先升 42.4，再向生成物降 139.9。两段共用峰顶，净变化量取差。',
      'ΔH = 42.4 − 139.9 = −97.5 kJ/mol，末态比初态低。',
      (s) => {
        const top = 29,
          L = top + 0.79 * 42.4,
          R = top + 0.79 * 139.9
        return (
          p(`M19 ${L}H70C127 ${L} 125 ${top} 174 ${top}S227 ${R} 285 ${R}H343`, teal, 2.8) +
          label(174, 19, '过渡态', teal) +
          label(58, L + 23, '反应物', edge) +
          label(297, R + 22, '生成物', edge) +
          (s
            ? dash(45, top, 309, top) +
              ray(52, L, 52, top, blue) +
              ray(304, R, 304, top, brick) +
              label(86, 51, '42.4', blue, 15) +
              label(276, 80, '139.9', brick, 15)
            : '') +
          (s > 1 ? dash(75, L, 200, L, edge) + dash(159, R, 280, R, edge) + ray(166, L, 166, R, brick) : '') +
          (s === 3
            ? r(201, top, 6, L - top, blue) +
              r(201, L, 6, R - L, brick) +
              l(200, L, 208, L, ivory, 1.8) +
              label(121, 111, '−97.5', brick, 16)
            : '')
        )
      }
    ),
    scene(
      '沿反应进程先到达中间体，再越过下一步脱水反应的过渡态。',
      '以相同零点量能量。低谷在 −1.10 eV，后一个峰在 +1.59 eV。',
      '该步从中间体起算。跨过零点要把零点两边的高度都计入。',
      '正向活化能为 1.59 − (−1.10) = 2.69 eV。',
      (s) => {
        const Y = (e) => 91 - 36 * e,
          hi = Y(1.59),
          lo = Y(-1.1)
        return (
          p(`M15 64C56 12 62 ${lo} 110 ${lo}S160 ${hi} 211 ${hi}S252 119 339 119`, teal, 2.8) +
          label(112, 155, '中间体', edge) +
          label(211, 21, '过渡态', edge) +
          dash(16, 91, 341, 91, gray) +
          t(22, 84, '0', gray) +
          (s
            ? graphDot(110, lo, blue) +
              graphDot(211, hi, brick) +
              label(57, 122, '−1.10', blue) +
              label(273, 23, '+1.59', brick)
            : '') +
          (s > 1 ? dash(110, lo, 309, lo) + dash(211, hi, 309, hi) + ray(307, lo, 307, hi, brick) : '') +
          (s === 3
            ? r(316, hi, 10, 91 - hi, brick) +
              r(316, 91, 10, lo - 91, blue) +
              l(314, 91, 328, 91, ivory, 1.8) +
              label(265, 157, '2.69 eV', brick, 16)
            : '')
        )
      }
    )
  )
  duet(
    'C09-2',
    '燃料的两条路径与方程式组合',
    '对齐两条路径的起点和终点。再核对方程式合并后的反应量与题目所求是否一致。',
    scene(
      '同样一份甲烷和氧气，可以燃烧，也可以通过燃料电池反应。',
      '两条路径起点处的物质和用量相同，终点都是二氧化碳气体和液态水。',
      '在相同温压下，反应焓只取决于始态和终态，沿途输出热和电功的方式可以不同。',
      '两条路径的 ΔH 相同。若水的状态改变，才需要另计相变焓。',
      (s) =>
        label(61, 75, 'CH₄ + 2O₂', edge, 15) +
        label(62, 102, '1 mol CH₄', teal) +
        ray(114, 76, 164, 39, brick) +
        ray(199, 40, 241, 77, brick) +
        ray(114, 99, 157, 135, blue) +
        ray(212, 135, 244, 99, blue) +
        heat(181, 48, 1.04) +
        panel(164, 121, 43, 27, darkSlate) +
        r(174, 114, 6, 8, teal) +
        r(194, 114, 6, 8, brick) +
        t(175, 140, '−', white, 15) +
        t(195, 140, '+', white, 15) +
        label(297, 76, s ? 'CO₂(g)' : 'CO₂', edge, 16) +
        label(297, 103, s ? '2H₂O(l)' : '2H₂O', blue, 16) +
        (s ? focusBox(251, 52, 94, 67, blue) : '') +
        (s > 1 ? focusBox(12, 52, 100, 67, teal) + label(182, 80, '同始末态', teal) : '') +
        (s === 3
          ? point(112, 87, teal) +
            point(251, 87, blue) +
            p('M112 87H135M227 87H251', edge, 2.3) +
            label(182, 106, 'ΔH 相同', brick)
          : '')
    ),
    scene(
      '三个已知反应焓分别记作 a、b、c。把三式按给定系数组合。',
      '第二式反向并扩大三倍。组合式对应 4 mol 液态肼。',
      '反应焓与方程式同向缩放。第二条箭头反过来后贡献 −3b。',
      '四摩尔的焓变是 a − 3b + c。每摩尔液态肼的反应焓还要除以 4。',
      (s) =>
        rep(3, (i) => {
          const y = 30 + i * 52
          return (
            label(31, y + 5, '式' + (i + 1), edge) +
            react(i === 1 && s ? 161 : 58, y, i === 1 && s ? 58 : 161, '', i === 1 ? brick : teal) +
            label(185, y + 5, i === 1 && s > 1 ? '−3b' : ['a', 'b', 'c'][i], i === 1 ? brick : teal, 17)
          )
        }) +
        (s
          ? label(108, 72, '反向 × 3', brick) +
            p('M219 30H230V135H219M230 82H246', edge, 2) +
            label(293, 56, '4 mol', edge, 16)
          : '') +
        (s > 1
          ? rep(4, (i) => r(258 + i * 18, 24, 15, 8, teal)) +
            focusBox(163, 68, 46, 26, brick) +
            label(293, 84, 'a − 3b + c', teal, 16)
          : '') +
        (s === 3
          ? mark(265, 28, 11, brick) +
            l(252, 91, 334, 91, brick, 1.8) +
            label(293, 111, '4', brick, 16) +
            label(293, 150, '每摩尔', brick)
          : '')
    )
  )
  function calorimeter(x, y, insulated) {
    return g(
      x,
      y,
      (insulated ? panel(-65, -81, 130, 87, 'sand') : '') +
        vessel(0, 0, 114, 76, 0.67, 'water', '', false) +
        panel(-59, -81, 118, 9, 'slate') +
        strip(-11, -117, 12, 89, 'slate') +
        r(-7, -111, 4, 79, ivory) +
        r(-7, -99, 4, 67, brick) +
        bead(-5, -28, 6, 'clay') +
        rep(6, (i) => r(-10, -111 + 6 * i, 4, 1, edge)) +
        p('M29 -99V-19H13', gray, 3)
    )
  }
  duet(
    'C09-3',
    '量热杯中温升的来源',
    '画出量热杯的边界。哪些热量可能穿过杯壁，杯内又同时发生了哪些过程？',
    scene(
      '强酸与强碱起始温度相同。量热杯的侧壁和杯底没有有效保温层。',
      '比较反应放出的热量与温度计记录的溶液温升。留意杯壁边界。',
      '反应放热后有一部分热量散失到外界，溶液吸收的热量小于反应放热量。',
      '上方虚线表示无热损时的温度。用偏小的温升计算，放热量的大小偏小。写成负的反应焓时，数值更接近零。',
      (s) =>
        calorimeter(106, 135, false) +
        label(250, 36, '同温混合', edge, 16) +
        (s ? focusBox(46, 64, 121, 76) + label(257, 81, '侧壁和底部', edge) + dash(168, 78, 208, 78) : '') +
        (s > 1
          ? ray(46, 91, 13, 91, brick) +
            ray(106, 136, 106, 165, brick) +
            ray(168, 116, 208, 116, brick) +
            label(257, 122, '向外散热', brick)
          : '') +
        (s === 3
          ? dash(73, 36, 124, 36, blue) +
            dash(78, 25, 121, 25, gray) +
            arrow(130, 25, 130, 36, blue, 1.6, 5) +
            label(258, 156, 'ΔT 偏小', blue, 16)
          : '')
    ),
    scene(
      '碳酸钠固体直接加入酸溶液，量热杯保温良好。',
      '题给固体溶于水也放热。读数覆盖从加入固体到反应结束的全过程。',
      '温度计记录两部分贡献。第一部分是溶解放热，第二部分是目标反应的放热。',
      '忽略散热与稀释热时，应从总放热量中扣除溶解热。全部归给反应会偏大。',
      (s) =>
        calorimeter(93, 148, true) +
        powder(199, 48, 54) +
        strip(162, 48, 75, 6, 'slate') +
        label(199, 21, 'Na₂CO₃', edge, 15) +
        ray(166, 42, 132, 60, teal) +
        label(94, 125, '酸溶液', edge) +
        (s
          ? dash(203, 55, 232, 72, brick) + point(203, 55, brick) + label(268, 79, '溶解放热', brick, 15)
          : '') +
        (s > 1
          ? label(268, 116, '反应放热', teal, 15) +
            p('M217 66H205V119H217', edge, 1.8) +
            label(188, 98, '+', edge, 17)
          : '') +
        (s === 3
          ? focusBox(218, 59, 108, 28, brick) +
            label(299, 48, '需扣除', brick, 14) +
            label(266, 152, '合计值偏大', brick, 16)
          : '')
    )
  )

  duet(
    'C10-1',
    '锌与盐酸、纳米铁与水样',
    '把各组实验的温度、浓度或投料量并排写下。要检验某一个因素，哪些条件应相同？',
    scene(
      '两组相同的锌粒分别与不同浓度的盐酸反应，比较刚开始的放氢速率。',
      '温度、锌粒质量和表面积相同，只改变盐酸浓度。',
      '等体积内用蓝点示意氢离子相对数目。稀释后，靠近锌表面的反应机会变少。',
      '起始放氢速率下降。浓度减半并不能单凭方程式推出速率恰好减半。',
      (s) =>
        rep(2, (i) => {
          const x = 84 + 191 * i
          return (
            vessel(
              x,
              121,
              115,
              76,
              0.78,
              'acid',
              rep(3, (j) => bead(29 + 27 * j, 63, 10, 'slate')) +
                (s > 1
                  ? rep(i ? 6 : 12, (j) => point(19 + ((j * 37) % 82), 27 + ((j * 13) % 22), blue, 3.1))
                  : ''),
              false
            ) + label(x, 31, i ? '0.50 mol/L' : '1.0 mol/L', edge, 15)
          )
        }) +
        bench(122, 333, 14) +
        (s
          ? rep(2, (i) => focusBox(43 + 191 * i, 95, 81, 25, teal)) +
            dash(125, 107, 232, 107, teal) +
            label(
              180,
              155,
              s === 3 ? '稀释后初始速率下降' : '等温、等量、锌表面积相同',
              s === 3 ? brick : edge,
              15
            )
          : '') +
        (s === 3 ? ray(178, 50, 178, 103, brick) : '')
    ),
    scene(
      '同一批水样等体积分为甲、乙、丙三份，温度相同。',
      '每份水样有两个可变条件，分别记录 pH 和投入的纳米铁质量。',
      '要单独研究投铁量，先筛出 pH 相同的一对，再检查铁的用量是否不同。',
      '甲和乙的 pH 均为 5，铁的质量分别为 2 mg 与 8 mg，只有一个变量不同。',
      (s) =>
        rep(3, (i) => {
          const x = 62 + 118 * i
          return (
            label(x, 22, '甲乙丙'[i], edge, 16) +
            vessel(
              x,
              96,
              81,
              52,
              0.71,
              'water',
              s
                ? rep(i === 1 ? 8 : 2, (j) => bead(15 + ((j * 23) % 55), 42 - (j % 3) * 7, 3.6, 'slate'))
                : '',
              false
            ) +
            (s
              ? label(x, 122, i === 2 ? 'pH 7' : 'pH 5', teal, 15) +
                label(x, 151, i === 1 ? '8 mg' : '2 mg', edge, 15)
              : '')
          )
        }) +
        bench(96, 323, 19) +
        (s > 1 ? focusBox(26, 104, 190, 26, teal) : '') +
        (s === 3 ? focusBox(26, 133, 190, 26, brick) + arrow(92, 145, 149, 145, brick, 1.8, 7, '', true) : '')
    )
  )
  function fractions(s, propane) {
    const a = propane ? 'C₃H₈' : 'H₂',
      b = propane ? 'H₂S' : 'HI',
      n = propane ? 3 : 1,
      m = propane ? 1 : 2
    if (s < 2) {
      const hydrogen =
        balls(
          [
            [38, 78, 'H', 10],
            [63, 78, 'H', 10],
          ],
          [[0, 1]]
        ) +
        balls(
          [
            [232, 78, 'H', 10],
            [258, 78, 'I', 13],
          ],
          [[0, 1]]
        )
      const carbon =
        balls(
          [
            [30, 86, 'C', 10],
            [52, 69, 'C', 10],
            [74, 86, 'C', 10],
          ],
          [
            [0, 1],
            [1, 2],
          ]
        ) +
        balls(
          [
            [215, 88, 'H', 9],
            [236, 69, 'S', 12],
            [257, 88, 'H', 9],
          ],
          [
            [0, 1],
            [1, 2],
          ]
        )
      return (
        label(
          180,
          23,
          propane ? '3C₃H₈ + SO₂ ⇌ 3C₃H₆ + H₂S + 2H₂O' : 'H₂ + I₂ ⇌ 2HI',
          edge,
          propane ? 15 : 17
        ) +
        panel(10, 43, 340, 68, 'slate') +
        r(15, 48, 330, 58, ice) +
        (propane ? carbon : hydrogen) +
        label(111, 84, a, teal, 16) +
        label(309, 84, b, blue, 16) +
        label(79, 133, '初始 1 mol', edge) +
        label(276, 133, '初始 0 mol', edge) +
        (s
          ? dim(139, 78, 199, 78, edge, 4) +
            label(169, 69, '平衡时', edge) +
            label(180, 161, '两者摩尔分数相等', brick, 14)
          : label(179, 160, propane ? '丙烷只画碳骨架' : '只追踪 H₂ 和 HI', gray, 14))
      )
    }
    const step = 240 / (m + n)
    return (
      label(182, 23, '同一混合物，分数相等即物质的量相等', edge, 14) +
      end(55, 63, a, teal, 15) +
      end(55, 112, b, blue, 15) +
      rep(n + m, (i) => panel(70 + i * step, 43, step - 2, 26, i < m ? 'jade' : 'slate')) +
      rep(m, (i) => panel(70 + i * step, 92, step - 2, 26, 'azure')) +
      dash(70 + m * step, 36, 70 + m * step, 126, brick, 1.7) +
      label(70 + (m * step) / 2, 62, propane ? '1−3x' : '1−x', edge, 15) +
      label(70 + (m + n / 2) * step, 62, propane ? '消耗 3x' : '消耗 x', edge, 14) +
      label(70 + (m * step) / 2, 111, propane ? 'x' : '2x', edge, 15) +
      (s === 3 ? dim(70 + m * step, 80, 310, 80, brick, 4) : '') +
      label(
        180,
        153,
        s === 3
          ? propane
            ? '3x = 3/4 = 75%'
            : 'x = 1/3，转化率 1/3'
          : propane
            ? '1 − 3x = x'
            : '1 − x = 2x',
        s === 3 ? brick : teal,
        16
      )
    )
  }
  duet(
    'C10-2',
    '平衡时两种物质的摩尔分数',
    '圈出平衡时摩尔分数相等的两种物质。它们的起始量和反应计量数各是多少？',
    scene(
      '氢气和碘各 1 mol，起初没有 HI。比较氢气和 HI。',
      '平衡时两者摩尔分数相等。注意 H₂ 与 HI 前的计量数。',
      '设消耗 x mol 氢气，平衡时 H₂ 为 (1 − x) mol、HI 为 2x mol。两条彩色段等长。',
      '解 1 − x = 2x 得 x = 1/3。初始氢气 1 mol，转化率为 1/3。',
      (s) => fractions(s, false)
    ),
    scene(
      '初始丙烷和 SO₂ 各 1 mol，没有产物。跟踪丙烷和 H₂S。',
      '平衡时丙烷与 H₂S 的摩尔分数相等，丙烷只画碳骨架，注意二者的计量数。',
      '设生成 x mol 硫化氢，则消耗丙烷 3x mol。平衡时二者的物质的量相等。',
      '由 1 − 3x = x 得 x = 0.25。要算的是丙烷的转化率，3x = 75%。',
      (s) => fractions(s, true)
    )
  )
  function pressure(s, argon) {
    function chamber(x, after) {
      const w = 114,
        h = after && !argon ? 40 : 80,
        y = 119 - h
      return (
        r(x, y, w, h, ice) +
        p(`M${x} 31V119h114V31`, edge, 3.6) +
        panel(x, y - 8, w, 9, 'slate') +
        rep(8, (j) =>
          bead(
            x + 17 + (j % 4) * 26,
            y + h * (j < 4 ? 0.26 : 0.73),
            6,
            ['jade', 'azure', 'clay', 'ochre'][j % 4]
          )
        ) +
        (after && argon ? rep(3, (j) => bead(x + 25 + j * 30, 79, 6, 'iris')) : '') +
        label(x + 57, 138, after ? (argon ? 'V 不变' : 'V / 2') : 'V', edge, 14)
      )
    }
    if (!s)
      return (
        chamber(18, false) +
        label(244, 42, '原气相平衡', edge, 16) +
        label(244, 77, argon ? 'CO₂ + 4H₂' : '4HCl + O₂', teal, 17) +
        equilibrium(218, 96, 269) +
        label(244, 124, argon ? 'CH₄ + 2H₂O' : '2Cl₂ + 2H₂O', blue, 17) +
        (argon
          ? bead(173, 152, 6, 'iris') + label(254, 157, '待充入的 Ar', plum)
          : label(242, 157, '水为气态', edge))
      )
    return (
      chamber(19, false) +
      chamber(226, true) +
      (argon
        ? label(179, 46, 'Ar', plum, 16) + ray(144, 57, 213, 57, plum)
        : dash(228, 39, 339, 39, gray, 1.6) +
          ray(281, 22, 281, 66, brick) +
          dim(349, 79, 349, 119, brick, 4)) +
      label(180, 19, '恒温', edge) +
      (s > 1
        ? label(180, 86, argon ? '原分压' : '各分压', teal) +
          label(180, 111, argon ? '不变' : '× 2', teal, 16) +
          r(147, 119, 33, 7, gray) +
          r(147, 131, argon ? 33 : 66, 7, teal) +
          dash(180, 117, 180, 142, edge)
        : '') +
      (s === 3
        ? (argon
            ? rep(3, (j) => mark(251 + 30 * j, 79, 8, plum)) + label(283, 21, '总压增大', plum, 14)
            : rep(5, (i) => r(148 + 12 * i, 42, 10, 10, i === 4 ? brick : teal)) +
              rep(4, (i) => r(148 + 12 * i, 29, 10, 10, teal)) +
              label(178, 64, '消去 2⁴', blue, 13)) +
          label(179, 165, argon ? 'Q = K，平衡不移动' : 'Q = K × 2⁴ / 2⁵，正向移动', brick, 15)
        : '')
    )
  }
  duet(
    'C10-3',
    '压缩容器与注入氩气',
    '先停在操作刚完成的一刻。容器体积、气体总量和反应物的量分别发生了什么变化？',
    scene(
      '氯化氢与氧气反应的混合气体已经达到平衡。图中小球代表气体组分的示意取样。',
      '恒温压缩到一半体积，水保持气态。比较刚压缩后、还来不及反应的瞬间。',
      '各组分分压同时加倍。生成物系数和为 4，反应物系数和为 5。',
      '图中每格代表一个因子 2。分母比分子多一格，Q 变为原来的 2⁴/2⁵ = 1/2，故 Q 小于 K，反应向正方向进行。',
      (s) => pressure(s, false)
    ),
    scene(
      '甲烷化反应已达平衡。在固定体积的容器中充入氩气，紫色球代表氩。',
      '温度和容器体积没有改变。分清混合气体总压与原有每种气体的分压。',
      '原组分的量和容器体积均不变，由 pᵢ = nᵢ RT/V 可知各自分压不变。',
      '氩不参与反应，Q 仍等于 K。虽然总压增大，化学平衡不移动。',
      (s) => pressure(s, true)
    )
  )
  function flaskGas(x, y, deep) {
    const c = deep ? '#aa4925' : '#dfa080'
    return g(
      x,
      y,
      p('M-13 -67V-35A42 42 0 1 0 13 -35V-67Z', edge, 2, deep ? '#e4a389' : '#fae4d9') +
        rep(31, (i) => {
          const a = i * 137
          return dot(...xy(0, 4, 6 + ((i * 19) % 30), a), 1 + (i % 2), c)
        }) +
        arc(0, 4, 37, 173, 233, white, 3.2) +
        panel(-17, -74, 34, 12, 'sand')
    )
  }
  duet(
    'C10-4',
    '升温后的合成氨与气体解离',
    '分别标出两条反应中吸热的方向。升温后，要观察哪一种物质的量或颜色？',
    scene(
      '平衡混合物中，氮气与氢气可逆地合成氨。',
      '保持总压和初始投料不变，只比较温度提高后的新平衡。正反应放热。',
      '合成氨放热，氨分解吸热。升温时，平衡向逆反应方向移动。',
      '平衡向左移动，氨的平衡物质的量减少。达到平衡的快慢是另一个问题。',
      (s) =>
        rep(2, (i) => atom(35 + 35 * i, 63, 'N', 13)) +
        bond(49, 63, 56, 63, 3, edge, 4) +
        label(102, 68, '+', edge, 17) +
        rep(3, (i) =>
          balls(
            [
              [135, 32 + i * 32, 'H', 10],
              [163, 32 + i * 32, 'H', 10],
            ],
            [[0, 1]]
          )
        ) +
        equilibrium(193, 63, 242) +
        label(297, 69, '2NH₃', teal, 18) +
        label(57, 112, 'N₂', blue, 15) +
        label(151, 128, '3H₂', edge, 15) +
        (s ? label(281, 27, '正向放热', brick) + heat(224, 151, 0.96) : '') +
        (s > 1 ? ray(321, 94, 207, 94, blue) + label(290, 118, '逆向吸热', blue) : '') +
        (s === 3 ? focusBox(249, 45, 91, 34, blue) + label(132, 157, '氨的平衡量减少', brick) : '')
    ),
    scene(
      '密闭定容烧瓶中有处于平衡的 N₂O₄ 和 NO₂。右侧代表升温后的同一烧瓶。',
      '正向解离吸热。烧瓶容积不变，右图先遮去待判断的颜色。',
      '升温使平衡向生成 NO₂ 的方向移动，定容时 NO₂ 浓度增大。',
      'NO₂ 带红棕色，新平衡的颜色较深。判断依据是定容时浓度的增大。',
      (s) =>
        flaskGas(70, 103, false) +
        (s === 3
          ? flaskGas(286, 103, true)
          : p('M273 36V68A42 42 0 1 0 299 68V36Z', edge, 2, '#e3ecea') +
            panel(269, 29, 34, 12, 'sand') +
            label(286, 117, '？', gray, 21)) +
        label(178, 22, 'N₂O₄ ⇌ 2NO₂', edge, 16) +
        react(126, 85, 232, '升温', brick) +
        (s
          ? rep(3, (i) => ray(264 + i * 22, 160, 264 + i * 22, 151, brick)) +
            label(178, 115, '正向吸热', brick)
          : '') +
        (s > 1 ? ray(137, 39, 217, 39, teal) + label(178, 143, 'NO₂ 增多', teal) : '') +
        (s === 3 ? label(74, 166, '颜色较浅', edge) + label(178, 166, '颜色加深', brick) : '')
    )
  )

  duet(
    'C11-1',
    '加水与加入强酸',
    '比较加入的是纯水还是盐酸。要比较的是电离的比例、离子浓度，还是两种微粒之比？',
    scene(
      '25 ℃ 时，一份乙酸溶液用纯水稀释到原体积的十倍。',
      '每格代表原来的一份体积。稀释只加水，乙酸的分析总量保持不变。',
      '弱酸稀释后电离的比例增加，但总体积增幅更大。要区分电离比例和单位体积的氢离子数。',
      '电离度增大，c(H⁺) 减小。温度不变，Kₐ 不变。',
      (s) =>
        vessel(58, 96, 18, 56, 0.7, 'water', '', false) +
        label(58, 26, '0.10 mol/L', teal) +
        react(102, 67, 151, '加水') +
        vessel(
          253,
          96,
          180,
          56,
          0.7,
          'water',
          s ? rep(9, (i) => l(18 + i * 18, 18, 18 + i * 18, 53, sea, 1.2, '3 3')) : '',
          false
        ) +
        label(253, 26, '稀释至 10V', teal) +
        (s ? label(58, 117, 'V', edge) + span(164, 342, 108, '10V', edge, 19) : '') +
        (s > 1
          ? focusBox(164, 58, 16, 36, brick) +
            focusBox(50, 58, 16, 36, teal) +
            (s === 3 ? ray(25, 161, 25, 135, teal) + ray(322, 135, 322, 161, brick) : '') +
            label(74, 154, s === 3 ? '电离度增大' : '电离比例', teal, 16) +
            label(253, 154, s === 3 ? 'c(H⁺) 减小' : '单位体积内 H⁺', brick, 16)
          : '')
    ),
    scene(
      '二元弱酸的第二步电离忽略，用盐酸把溶液调到 pH = 3。',
      'H⁺ 有不止一个来源。题目给出第一步电离常数 1.3 × 10⁻⁷。',
      '第一步平衡满足 c(HA⁻)/c(H₂A) = Kₐ₁/c(H⁺)。由 pH 直接得到 c(H⁺) = 10⁻³ mol/L。',
      '把 1.3 × 10⁻⁷ 除以 10⁻³，浓度比约为 1.3 × 10⁻⁴。',
      (s) =>
        vessel(64, 137, 92, 73, 0.65, 'acid') +
        pipette(64, 51, 'acid', 0.81) +
        label(64, 122, 'H₂A', edge, 16) +
        start(93, 31, 'HCl', brick) +
        label(64, 159, 'pH = 3', teal, 15) +
        end(216, 53, 'H₂A ⇌', edge, 17) +
        label(237, 53, 'H⁺', edge, 17) +
        start(259, 53, '+ HA⁻', edge, 17) +
        (s ? label(232, 85, 'Kₐ₁ = 1.3 × 10⁻⁷', blue, 16) + dash(134, 31, 218, 31, brick) : '') +
        (s > 1
          ? focusBox(223, 33, 29, 27, brick) +
            p('M106 151H127V113H144', teal, 1.8, 'none', '4 3') +
            label(229, 119, 'c(H⁺) = 10⁻³ mol/L', teal, 15)
          : '') +
        (s === 3
          ? p('M314 79h14v35h-14M328 114v31h-20', brick, 1.7) + label(230, 151, '比值 1.3 × 10⁻⁴', brick, 16)
          : '')
    )
  )
  duet(
    'C11-2',
    '铵盐与醋酸盐溶于水',
    '先把盐拆成阴、阳离子。分别追溯它们来自哪种酸和碱，再观察溶液的酸碱性。',
    scene(
      '氯化铵溶于水，25 ℃ 时测得溶液呈酸性。',
      '先读电离得到的两种离子，再找哪个粒子还能与水反应。',
      'NH₄⁺ 与水反应，生成一水合氨和 H⁺。Cl⁻ 不参与这一步水解。',
      '铵根水解使氢离子浓度增大。酸性的直接来源是这一步水解。',
      (s) =>
        powder(58, 62, 47) +
        strip(25, 61, 66, 7) +
        label(58, 29, 'NH₄Cl', edge, 16) +
        vessel(197, 139, 142, 80, 0.68, 'water', '', false) +
        ray(101, 51, 141, 79, blue) +
        bench(140, 171, 112) +
        (s
          ? dash(144, 86, 163, 94, teal) +
            dash(147, 85, 235, 94, gray) +
            ion(164, 109, 'NH₄⁺', teal) +
            ion(235, 109, 'Cl⁻', edge)
          : label(194, 116, '水', blue, 16)) +
        (s > 1
          ? mark(164, 108, 24) +
            ray(164, 81, 164, 47, teal) +
            label(240, 25, 'NH₄⁺ + H₂O', teal, 16) +
            label(249, 54, '⇌ NH₃·H₂O + H⁺', edge, 15)
          : '') +
        (s === 3
          ? dash(305, 58, 305, 94, brick) + ray(305, 78, 305, 101, brick) + label(311, 119, 'H⁺ 增多', brick)
          : '')
    ),
    scene(
      '常温下乙酸钠溶于水，忽略空气中二氧化碳的影响。',
      '溶液中有 Na⁺ 和 CH₃COO⁻。观察水中氢、氧的去向。',
      '乙酸根接受水分子给出的质子，生成乙酸。相应的水分子留下 OH⁻。',
      '乙酸根水解使溶液显碱性，c(OH⁻) 大于 c(H⁺)。',
      (s) =>
        bottle(53, 126, '乙酸钠') +
        label(62, 154, 'CH₃COONa', edge) +
        balls(
          [
            [246, 62, 'O', 14],
            [220, 82, 'H', 11],
            [272, 82, 'H', 11],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) +
        (s
          ? dash(80, 78, 113, 41, gray) +
            dash(80, 86, 108, 82, teal) +
            ion(150, 81, 'CH₃COO⁻', teal) +
            ion(140, 36, 'Na⁺', gray)
          : label(173, 81, '加入水中', teal)) +
        (s > 1
          ? mark(220, 82, 14) +
            ray(210, 58, 175, 58, brick) +
            label(181, 38, 'H⁺', brick) +
            label(161, 120, 'CH₃COOH', teal, 15) +
            label(270, 120, 'OH⁻', brick, 16)
          : '') +
        (s === 3 ? focusBox(239, 99, 64, 29, brick) + label(231, 155, 'c(OH⁻) > c(H⁺)', brick, 16) : '')
    )
  )
  ;(duet(
    'C11-3',
    '四种含磷微粒与溶液中的电荷',
    '甲图逐个数出每种微粒里的磷原子，乙图逐个标出离子电荷。两道等式分别在统计什么？',
    scene(
      '磷酸二氢钠水溶液中的磷以四种微粒形式存在。',
      '按磷元素列物料守恒。分别看化学式里的 P 和右上角的电荷。',
      '每种微粒都只带一个磷原子。一个橙色圆球代表一个 P，与离子电荷无关。',
      '每个 1 都是对应浓度的系数。将四种微粒的浓度直接相加得到总磷浓度。',
      (s) =>
        label(179, 26, 'NaH₂PO₄ 溶液', edge, 16) +
        ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻']
          .map((name, i) => {
            const x = 47 + i * 88
            return (
              l(179, 35, x, 61, light, 1.7) +
              label(x, 79, name, edge, 15) +
              (s
                ? l(x - 31, 86, x + 31, 86, gray, 1.3) +
                  label(x, 105, '电荷 ' + ['0', '−1', '−2', '−3'][i], gray, 13)
                : '') +
              (s > 1 ? atom(x, 131, 'P', 12, 'ochre') : '') +
              (s === 3 ? p('M' + (x - 16) + ' 145v3h32v-3', teal, 1.8) + label(x, 164, '1', brick, 16) : '')
            )
          })
          .join('')
    ),
    scene(
      '吸收氯气后的溶液中，题目给出五种带电粒子。',
      '把题中等式的两边与粒子清单逐项核对。观察每个化学式所带的电荷。',
      'Na⁺、H⁺ 在正电荷一边。Cl⁻、ClO⁻ 与 OH⁻ 都要计入负电荷一边。',
      '右边要补 c(OH⁻)。水仍可电离，不能把氢氧根这一项直接删掉。',
      (s) =>
        s < 2
          ? vessel(179, 110, 300, 83, 0.82, 'water', '', false) +
            ['Na⁺', 'Cl⁻', 'H⁺', 'OH⁻', 'ClO⁻'].map((a, i) => ion(64 + 57 * i, 74, a, edge, 16)).join('') +
            (s
              ? dash(31, 120, 329, 120, gray) +
                label(179, 145, 'c(Na⁺) + c(H⁺) = c(Cl⁻) + c(ClO⁻) + ？', edge, 14)
              : '')
          : label(74, 31, '正电荷浓度', blue, 16) +
            label(249, 31, '负电荷浓度', brick, 16) +
            focusBox(12, 45, 124, 60, blue) +
            focusBox(161, 45, 187, 60, brick) +
            ['Na⁺', 'H⁺', 'Cl⁻', 'ClO⁻', 'OH⁻']
              .map((a, i) => ion([41, 106, 189, 252, 316][i], 75, a, i < 2 ? blue : brick, 17))
              .join('') +
            [74, 220, 282].map((x) => label(x, 80, '+', edge, 16)).join('') +
            label(149, 80, '=', edge, 17) +
            (s === 3 ? o(316, 75, 24, 'none', brick, 2.1) + dash(316, 104, 316, 131, brick) : '') +
            label(
              179,
              148,
              s === 3 ? 'c(Na⁺) + c(H⁺) = c(Cl⁻) + c(ClO⁻) + c(OH⁻)' : '分别累加两侧的电荷浓度',
              edge,
              14
            )
    )
  ),
    duet(
      'C11-4',
      '半中和时的电荷与指定 pH 下的分数',
      '看两幅图中的色条。加入量的一半和微粒所占的分数，各以什么为总量？',
      scene(
        '用氢氧化钠滴定一元酸 HA，加入量恰好达到理论中和量的一半。',
        '此时溶液仍呈酸性。半量指加入的碱，酸碱性来自实际离子浓度。',
        '由电荷守恒，c(A⁻) − c(Na⁺) = c(H⁺) − c(OH⁻)。酸性意味着右边为正。',
        '差值为正，所以 c(A⁻) > c(Na⁺)。这里要判断严格大小，不能把近似相等当作相等。',
        (s) =>
          burette(53, 9, 74, 0.37, true, 'water', true) +
          conical(53, 159, 'water', 0.86) +
          label(51, 148, 'HA', edge, 15) +
          (s < 2
            ? r(114, 46, 210, 17, '#d7e4e2') +
              panel(114, 46, 105, 17, 'jade') +
              dim(219, 39, 219, 70, brick, 5) +
              label(219, 28, 'NaOH 加入量 1/2', teal, 16) +
              label(320, 83, '全量', edge) +
              (s
                ? dash(78, 133, 134, 113, brick) +
                  point(78, 133, brick) +
                  focusBox(137, 95, 160, 33, brick) +
                  label(217, 117, '溶液仍显酸性', brick, 15)
                : '')
            : label(214, 24, '电荷守恒', edge, 16) +
              label(214, 51, 'c(A⁻) − c(Na⁺) =', teal, 16) +
              label(214, 80, 'c(H⁺) − c(OH⁻)', brick, 16) +
              p('M150 87V93H278V87M214 93V101', brick, 1.8) +
              label(214, 119, '酸性时差值为正', brick, 15) +
              (s === 3
                ? focusBox(116, 130, 195, 33, teal) + label(214, 153, 'c(A⁻) > c(Na⁺)', teal, 17)
                : ''))
      ),
      scene(
        '在 pH = 6 处读取弱碱 B 和共轭酸 BH⁺ 的分布。色带表示同一总量中的两部分。',
        'B 占 0.88，BH⁺ 占 0.12。同一溶液内分数之比也是浓度之比。',
        'BH⁺ ⇌ B + H⁺，故 Kₐ = c(H⁺) × c(B)/c(BH⁺)。此处 c(H⁺) 为 10⁻⁶ mol/L。',
        '以 0.12 为一格，0.88 占七又三分之一格。Kₐ = 10⁻⁶ × 0.88 / 0.12，约为 7.3 × 10⁻⁶。',
        (s) =>
          label(180, 23, 'pH = 6', edge, 16) +
          panel(26, 54, 308 * 0.12, 27, 'ochre') +
          panel(26 + 308 * 0.12, 54, 308 * 0.88, 27, 'jade') +
          label(44, 74, 'BH⁺', edge, 14) +
          label(198, 73, 'B', edge, 17) +
          (s
            ? dim(26, 49, 62.96, 49, brick, 3) +
              dim(62.96, 49, 334, 49, teal, 3) +
              label(45, 42, '0.12', brick, 15) +
              label(249, 42, '0.88', teal, 15)
            : '') +
          (s > 1
            ? label(65, 118, 'BH⁺', brick, 17) +
              equilibrium(102, 112, 163) +
              label(197, 118, 'B', teal, 17) +
              label(228, 118, '+', edge, 16) +
              label(268, 118, 'H⁺', teal, 17) +
              dash(44, 82, 65, 100, brick) +
              dash(197, 82, 197, 100, teal)
            : '') +
          (s === 3
            ? rep(7, (i) => l(62.96 + 36.96 * i, 82, 62.96 + 36.96 * i, 89, teal, 1.55)) +
              l(321.68, 82, 321.68, 89, teal, 1.55) +
              l(334, 82, 334, 89, teal, 1.55) +
              label(178, 153, 'Kₐ = 10⁻⁶ × 0.88 / 0.12 ≈ 7.3 × 10⁻⁶', brick, 16)
            : '')
      )
    ))
  duet(
    'C11-5',
    '沉淀开始时刻与除杂区间',
    '在同一条轴上标出沉淀界点。各界点指刚出现沉淀，还是离子已降到规定的浓度？',
    scene(
      '向含二价金属离子的溶液中逐渐加入 F⁻，追踪 MF₂ 刚开始析出的条件。',
      '忽略副反应。核对一个化学式单元中 M 和 F 的数目。',
      '沉淀刚出现时，离子积恰好等于 Kₛₚ。氟离子的浓度以二次方计。',
      '解 c(M²⁺) c²(F⁻) = Kₛₚ，只取正根，得 c(F⁻) = √[Kₛₚ / c(M²⁺)]。',
      (s) =>
        pipette(61, 53, 'water', 0.84) +
        vessel(61, 137, 83, 70, 0.71, 'water', s > 1 ? sediment(20, 66, 46, 6) : '', false) +
        label(61, 117, 'M²⁺', teal, 16) +
        label(96, 40, 'F⁻', blue, 17) +
        (s
          ? ion(180, 51, 'M²⁺', teal, 17) +
            ion(245, 51, 'F⁻', blue, 17) +
            ion(301, 51, 'F⁻', blue, 17) +
            span(166, 313, 71, 'MF₂', edge)
          : label(234, 81, '刚开始沉淀', edge, 16)) +
        (s > 1 ? label(231, 120, 'Kₛₚ = c(M²⁺) c²(F⁻)', teal, 16) : '') +
        (s === 3
          ? focusBox(222, 30, 101, 34, blue) + label(217, 153, 'c(F⁻) = √[Kₛₚ / c(M²⁺)]', brick, 16)
          : '')
    ),
    scene(
      '改变 pH 除铁，要求铜在溶液中保留。两个界点分别来自不同标准。',
      '3.2 是铁已除净的界点，4.2 是铜开始沉淀的界点。',
      '铁已除净允许取临界值，用实心点。铜尚未开始沉淀必须排除临界值，用空心点。',
      '同时满足两个条件的区间为 3.2 ≤ pH < 4.2。',
      (s) =>
        arrow(17, 93, 339, 93, edge, 1.8, 7) +
        label(333, 118, 'pH', edge) +
        rep(14, (i) => l(31 + 21 * i, 87, 31 + 21 * i, 99, gray, 1.2)) +
        label(94, 119, '3.2', teal, 16) +
        label(199, 119, '4.2', brick, 16) +
        (s
          ? label(94, 29, '铁已除净', teal) +
            label(225, 58, '铜开始沉淀', brick) +
            dash(94, 38, 94, 85, teal) +
            dash(199, 65, 199, 85, brick)
          : '') +
        (s > 1 ? point(94, 93, teal, 6) + o(199, 93, 5.5, ivory, brick, 2.4) : '') +
        (s === 3 ? l(100, 93, 192, 93, teal, 5) + label(173, 154, '3.2 ≤ pH < 4.2', teal, 17) : '')
    )
  )

  duet(
    'C12-1',
    '锰的价态与银表面的固体层',
    '分别跟踪一个锰原子和一个银原子。核对化合价后，再看哪些物质留在电极表面。',
    scene(
      '镁锰干电池放电时，MnO₂ 转化为 Mn₂O₃。只比较两种固体中的锰。',
      '已知的是消耗 1 mol MnO₂。观察一份产物中有几个锰。',
      '锰从 +4 降为 +3，每个锰只需得到一个电子。图中按两个锰配对。',
      '两摩尔 MnO₂ 得两摩尔电子。按题设折算，一摩尔 MnO₂ 得一摩尔电子。',
      (s) =>
        label(73, 33, 'MnO₂', edge, 17) +
        label(287, 33, 'Mn₂O₃', edge, 17) +
        react(130, 85, 228) +
        rep(2, (i) => atom(69, 69 + i * 35, 'Mn', 15, 'iris') + atom(266 + i * 41, 86, 'Mn', 15, 'iris')) +
        (s
          ? focusBox(47, 48, 45, 42, brick) +
            label(72, 146, '取 1 mol', brick) +
            span(247, 327, 116, '含两个锰', edge)
          : '') +
        (s > 1
          ? label(177, 55, '+4 → +3', teal, 16) + rep(2, (i) => bead(161 + i * 32, 85, 6, 'azure'))
          : '') +
        (s === 3
          ? rep(2, (i) =>
              p(
                'M' + (161 + i * 32) + ' 78V' + (62 + i * 7) + 'H' + (266 + i * 41) + 'V70',
                blue,
                1.45,
                'none',
                '4 3'
              )
            ) +
            label(180, 118, '各得 1 e⁻', blue) +
            label(184, 160, '1 mol e⁻', brick, 16)
          : '')
    ),
    scene(
      '放电时氯离子与电极表面的银结合，形成附着的 AgCl 固体层。',
      '氯从溶液进入固体，银由 0 价变为 +1 价。把电子和物质去向分开。',
      '银失去电子，故放电时是负极。氯离子进入电极表面的固体，带入了质量。',
      'Ag + Cl⁻ → AgCl + e⁻。电子离开，固体总质量增加。',
      (s) =>
        vessel(85, 139, 137, 89, 0.7, 'water', '', false) +
        strip(47, 23, 37, 102, 'slate') +
        label(65, 45, 'Ag', edge, 16) +
        rep(7, (i) => bead(87, 71 + i * 8, 5, whiteSalt)) +
        label(121, 112, 'Cl⁻', teal, 16) +
        dash(90, 75, 185, 40) +
        start(191, 42, 'AgCl 附着层', edge, 16) +
        (s ? ray(136, 90, 96, 90, teal) + start(192, 82, 'Ag　0 → +1', teal, 16) : '') +
        (s > 1
          ? ray(69, 21, 151, 21, brick) +
            label(164, 26, 'e⁻', brick, 16) +
            start(192, 116, '失电子，负极', brick)
          : '') +
        (s === 3
          ? rep(6, (i) => bead(95, 75 + i * 8, 5, whiteSalt)) + start(191, 151, 'Cl⁻ 并入，增重', blue, 16)
          : '')
    )
  )
  duet(
    'C12-2',
    '充电中的固体电极和流动电解液',
    '先把题目描述的反应标成充电或放电，再看各电极旁的微粒在充电时去了哪里。',
    scene(
      '锂电池充电，磷酸铁锂一侧脱出 Li⁺，电极材料变为 FePO₄。',
      '题目给出的是充电时的变化。先检查锂离子和电子是否需要一起离开。',
      'LiFePO₄ → FePO₄ + Li⁺ + e⁻，其中铁由 +2 变为 +3。该电极失去电子。',
      '充电时氧化发生在阳极，电子被电源正极抽走，应接直流电源正极。',
      (s) =>
        panel(33, 46, 86, 92, 'slate') +
        rep(4, (i) => strip(38, 52 + i * 22, 77, 13, 'jade')) +
        rep(3, (i) => bead(78, 69 + i * 22, 5, 'ochre')) +
        label(78, 160, 'LiFePO₄', edge, 15) +
        ray(125, 79, 196, 79, teal) +
        ion(214, 79, 'Li⁺', teal, 17) +
        label(274, 116, 'FePO₄', edge, 16) +
        (s
          ? link('M76 45V22H224') +
            panel(225, 10, 105, 34, 'slate') +
            label(277, 32, s === 3 ? '电源正极' : '电源 ？', edge, 15)
          : '') +
        (s > 1
          ? ray(107, 22, 194, 22, brick) +
            label(155, 47, 'e⁻', brick, 16) +
            label(198, 145, 'Fe　+2 → +3', teal)
          : '') +
        (s === 3 ? mark(225, 22, 10) + label(306, 151, '阳极', brick, 16) : '')
    ),
    scene(
      '全铁液流电池分成两个反应区。先把题中给出的放电方向标在两边。',
      '左侧放电从 Fe 到 Fe²⁺，右侧从 Fe³⁺ 到 Fe²⁺。充电时要把两条反应都倒过来。',
      '左侧 Fe²⁺ 得电子沉积为铁，右侧 Fe²⁺ 失电子变为 Fe³⁺。膜阻止铁离子跨区。',
      '虽一侧还原、另一侧氧化，两边都消耗 Fe²⁺，在体积不变时浓度都减小。',
      (s) =>
        vessel(180, 129, 318, 85, 0.73, 'water', '', false) +
        strip(174, 39, 12, 92, 'slate') +
        strip(32, 34, 14, 86, 'slate') +
        strip(315, 34, 14, 86, 'slate') +
        label(180, 24, s > 1 ? '充电' : s ? '放电已知，求充电' : '放电', edge, 16) +
        rep(2, (i) => {
          const x = 66 + 150 * i
          return (
            ion(x, 89, i ? 'Fe³⁺' : 'Fe', i ? brick : edge) +
            ion(x + 74, 89, 'Fe²⁺', teal) +
            (s > 1 ? ray(x + 51, 89, x + 21, 89, i ? brick : blue) : ray(x + 20, 89, x + 50, 89, teal)) +
            (s === 1 ? focusBox(x + 53, 70, 44, 37, teal) : '') +
            (s > 1 ? label(x + 36, 57, i ? '失 1 e⁻' : '得 2 e⁻', i ? brick : blue) : '') +
            (s === 3 ? ray(x + 74, 102, x + 74, 124, teal) + label(x + 32, 155, 'c(Fe²⁺) 减小', teal) : '')
          )
        })
    )
  )
  duet(
    'C12-3',
    '电子总量与各产物分得的电量',
    '把通过电极的总电量分给各条产物路线。生成一摩尔不同产物，各需要多少电子？',
    scene(
      '阴极上硝酸根被还原为氨，只有这一种还原产物。',
      '有 0.80 mol 电子参加反应。一个硝酸根和一个氨分子各有一个氮。',
      '氮由 +5 降至 −3。每得到一个氨分子，要转移八个电子。',
      '用电子量除以每摩尔氨所需的电子量，0.80/8 = 0.10 mol。',
      (s) =>
        strip(111, 27, 17, 113, 'slate') +
        label(118, 159, '阴极', edge) +
        ion(48, 83, 'NO₃⁻', blue, 18) +
        ray(76, 83, 103, 83, blue) +
        ray(137, 83, 262, 83, teal) +
        ion(301, 83, 'NH₃', teal, 18) +
        (s ? label(210, 29, '0.80 mol e⁻', edge, 16) + dash(127, 35, 154, 27) : '') +
        (s > 1
          ? rep(8, (i) => bead(145 + i * 15, 56, 5, 'azure')) +
            label(61, 121, 'N　+5', blue) +
            label(301, 121, 'N　−3', teal)
          : '') +
        (s === 3 ? focusBox(134, 45, 128, 22, teal) + label(224, 150, '0.80 ÷ 8 = 0.10 mol', brick, 15) : '')
    ),
    scene(
      '二氧化碳电还原同时生成乙烯与甲酸根。横带表示通过的全部电量。',
      '乙烯分到 24%，甲酸根分到 8%。灰段表示未分给这两种产物的电量。',
      '把总电量看作 100 mol 电子。每 12 mol 电子生成 1 mol 乙烯，每 2 mol 电子生成 1 mol 甲酸根。',
      '乙烯与甲酸根的量之比是 (24/12)∶(8/2) = 2∶4 = 1∶2。',
      (s) =>
        r(30, 28, 300, 22, light) +
        r(30, 28, 72, 22, teal) +
        r(102, 28, 24, 22, '#c76a35') +
        label(233, 44, '其他', edge) +
        label(69, 85, 'C₂H₄', teal, 16) +
        label(224, 85, 'HCOO⁻', brick, 16) +
        (s
          ? label(64, 21, '24%', teal) +
            label(116, 21, '8%', brick) +
            dash(67, 52, 67, 69, teal) +
            dash(114, 51, 218, 68, brick)
          : '') +
        (s > 1
          ? l(66, 28, 66, 50, white, 2.2) +
            rep(3, (i) => l(108 + 6 * i, 28, 108 + 6 * i, 50, white, 1.5)) +
            label(68, 114, '24 / 12', teal, 16) +
            label(222, 114, '8 / 2', brick, 16) +
            label(146, 114, '∶', edge, 17)
          : '') +
        (s === 3
          ? rep(2, (i) => bead(59 + i * 15, 132, 5, 'jade')) +
            rep(4, (i) => bead(200 + i * 15, 132, 5, 'clay')) +
            label(150, 163, '2 ∶ 4 = 1 ∶ 2', blue, 17)
          : '')
    )
  )
  function seaBed() {
    return (
      bay(91) +
      r(0, 91, 360, 83, '#c6e7ed') +
      rep(33, (i) =>
        r(6 + ((i * 47) % 334), 96 + ((i * 19) % 71), 3 + (i % 7) * 2, 2, i % 2 ? '#96c8d8' : '#dcf3ef')
      )
    )
  }
  duet(
    'C12-4',
    '钢与不同金属接触的海水环境',
    '从钢材沿接触处走到另一块金属，再看两者浸入的液体。换掉金属后，谁更活泼？',
    scene(
      '海水中，钢制船壳下方紧贴一块锌。两种金属直接接触。',
      '锌块与钢壳导通，海水能提供离子通路。先比较两种金属的活泼性。',
      '锌比铁活泼，在接触处向钢壳提供电子。它是牺牲阳极。',
      'Zn → Zn²⁺ + 2e⁻。锌被消耗，钢壳受到保护。',
      (s) =>
        seaBed() +
        panel(116, 24, 75, 43, 'jade') +
        rep(3, (i) => panel(125 + i * 20, 33, 15, 13, 'azure')) +
        panel(105, 18, 97, 8, 'slate') +
        crisp(
          f('M28 62H286V72H276V82H266V92H256V102H243V112H65V105H55V95H46V85H37V75H28Z', ink) +
            f('M35 67H279V72H270V82H259V92H247V102H235V106H69V100H60V90H52V80H43V73H35Z', '#607f86') +
            r(49, 79, 210, 5, '#e69c5e')
        ) +
        strip(125, 111, 65, 16, 'slate') +
        label(157, 125, 'Zn', edge, 14) +
        label(203, 79, '钢壳', edge) +
        (s ? dash(187, 121, 239, 129, edge) + label(283, 135, '紧密接触', edge) : '') +
        (s > 1 ? ray(155, 107, 155, 69, brick) + label(126, 87, 'e⁻', brick, 16) : '') +
        (s === 3
          ? ray(122, 122, 96, 134, blue) +
            label(69, 134, 'Zn²⁺', blue, 14) +
            label(158, 158, 'Zn → Zn²⁺ + 2e⁻', brick, 16)
          : '')
    ),
    scene(
      '海水中裸露的钢桩接上铜片，没有其他外加保护。',
      '钢与铜经导线相连，且都与海水接触。比较两种金属失电子的难易。',
      '铁比铜更易失电子。电子从钢桩经导线流向铜片，铜表面发生还原。',
      '钢桩成为负极，铁持续被氧化。与未连接时相比，腐蚀加快。',
      (s) =>
        seaBed() +
        strip(63, 29, 55, 134, 'slate') +
        strip(251, 55, 39, 92, 'clay') +
        link('M89 29V15H270V55') +
        label(90, 67, '钢桩', edge, 16) +
        label(270, 82, '铜', brick, 16) +
        (s
          ? point(89, 29, teal) +
            point(270, 55, teal) +
            dash(118, 114, 251, 114, blue, 1.8) +
            label(184, 135, '海水导电', blue)
          : '') +
        (s > 1
          ? ray(121, 15, 230, 15, brick) +
            label(181, 40, 'e⁻', brick, 16) +
            label(180, 77, 'Fe → Fe²⁺', brick, 15)
          : '') +
        (s === 3
          ? rep(9, (i) => r(100 + ((i * 7) % 16), 99 + ((i * 13) % 53), 4, 5, '#a55a37')) +
            label(176, 160, '钢桩腐蚀加快', brick, 15)
          : '')
    )
  )
})()
;
// contrasts-structure.js
'use strict'
;(() => {
  const {
    ringAt,
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    plum,
    lilac,
    num,
    rep,
    p,
    l,
    ellipse,
    g,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    panel,
    split,
    vessel,
    tube,
    droplet,
    bench,
    strip,
    polygon,
    skeleton,
    ring,
    bond,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    point,
    axes,
    corner,
    heat,
    atom,
    balls,
    bottle,
    ion,
    react,
    equilibrium,
    focusBox,
  } = duetChem

  // 轨道格以相反箭头表示相反自旋。先单占再配对，移去的电子只留在答后示意中。
  function orbital(x, y, n, count, emphasis = -1) {
    return rep(n, (i) => {
      const u = x + i * 31
      return (
        p(`M${u} ${y}h29v35h-29Z`, i === emphasis ? brick : edge, 1.7, i === emphasis ? warm : ice) +
        (count > i ? arrow(u + 9, y + 29, u + 9, y + 6, teal, 2, 7) : '') +
        (count > i + n ? arrow(u + 20, y + 6, u + 20, y + 29, blue, 2, 7) : '')
      )
    })
  }
  function iron(s, cation) {
    const shown = s > 1
    return (
      label(67, 27, cation ? 'Fe → Fe²⁺' : 'Fe　Z = 26', edge, 16) +
      panel(17, 54, 81, 55, 'slate') +
      label(57, 75, '[Ar]', edge, 16) +
      label(57, 100, '18 e⁻', edge, 14) +
      label(196, 47, '3d', teal, 16) +
      label(307, 47, '4s', blue, 16) +
      orbital(119, 64, 5, shown ? 6 : 0) +
      orbital(293, 64, 1, shown && !cation ? 2 : 0) +
      (!shown
        ? cation
          ? rep(2, (i) => bead(144 + i * 21, 136, 6, 'azure')) +
            ray(184, 136, 219, 136, brick) +
            label(267, 141, '失去 2 e⁻', brick, 15)
          : label(217, 157, s ? '先按规则分配' : '待填的轨道', gray, 14)
        : '') +
      (s === 1
        ? cation
          ? focusBox(112, 54, 219, 53, teal) + label(226, 22, '从哪一层移去？', edge)
          : rep(8, (i) => bead(133 + i * 24, 126, 6, 'azure')) +
            label(230, 21, '剩余 26 − 18 个电子', edge, 14)
        : '') +
      (s > 1
        ? cation
          ? ray(300, 104, 300, 127, brick) +
            ray(315, 104, 315, 127, brick) +
            rep(2, (i) => bead(300 + i * 15, 136, 5, 'azure')) +
            label(186, 126, '移去 4s 电子', brick)
          : span(118, 272, 110, '五个轨道', teal) + span(293, 323, 110, '一个轨道', blue)
        : '') +
      (s === 3
        ? focusBox(113, 58, 166, 47, teal) +
          (!cation ? focusBox(287, 58, 40, 47, blue) : '') +
          label(158, 159, cation ? '[Ar] 3d⁶　共 24 e⁻' : '[Ar] 3d⁶ 4s²', brick, 16)
        : '')
    )
  }
  duet(
    'C13-1',
    '铁原子及其二价离子',
    '先扣除 [Ar] 所代表的内层电子。铁原子和二价铁离子各有多少个电子需要排入图中的轨道？',
    scene(
      '铁的原子序数为 26。[Ar] 代表内部 18 个电子，右侧是要填写的价层轨道。',
      '先从总电子数中扣掉 [Ar] 的 18 个。3d 有五个轨道，4s 有一个轨道。',
      '基态铁的 4s 轨道排两个电子，3d 五个轨道先各排一个，再将第六个配对。',
      '3d 有 6 个、4s 有 2 个，价电子排布为 3d⁶4s²，连同内层共 26 个。',
      (s) => iron(s, false)
    ),
    scene(
      '基态 Fe 原子形成 Fe²⁺。先对照甲图，想一想电子总数如何变化。',
      '总共少两个电子，注意主量子数不同的 3d 和 4s 轨道。',
      '形成 Fe²⁺ 时先移走最外层的两个 4s 电子，3d 的占据情况不变。',
      '剩下 [Ar]3d⁶，电子总数为 18 + 6 = 24，与二价阳离子的电荷吻合。',
      (s) => iron(s, true)
    )
  )
  function ionisation(s, third) {
    if (!s)
      return (
        rep(2, (i) => {
          const x = 90 + 180 * i,
            z = third ? 12 + i : 8 + i
          return (
            duetChem.shells(x, 79, z, third ? [2, 8, 2 + i] : [2, 6 + i], 48, i ? 'azure' : 'jade') +
            label(x, 19, (third ? ['Mg', 'Al'] : ['O', 'F'])[i], edge, 16) +
            label(x, 156, (third ? ['3s²', '3s²3p¹'] : ['2s²2p⁴', '2s²2p⁵'])[i], edge, 16)
          )
        }) + split(180, 17, 154)
      )
    return (
      rep(2, (i) => {
        const y = 29 + i * 67,
          paired = third ? (i ? 1 : 0) : 4 + i
        return (
          label(37, y + 24, (third ? ['Mg', 'Al'] : ['O', 'F'])[i], edge, 17) +
          orbital(78, y, 1, 2, third && !i && s > 1 ? 0 : -1) +
          orbital(143, y, 3, paired, s > 1 && (i || !third) ? 0 : -1) +
          label(285, y + 23, (third ? ['3s²', '3s²3p¹'] : ['2s²2p⁴', '2s²2p⁵'])[i], edge, 15) +
          (s > 1 ? ray(third && !i ? 93 : 158, y - 3, third && !i ? 93 : 158, y - 22, brick) : '')
        )
      }) +
      label(third && s > 1 ? 64 : 90, 19, third ? '3s' : '2s', teal) +
      label(201, 19, third ? '3p' : '2p', teal) +
      (s === 3
        ? focusBox(10, third ? 29 : 96, 54, 35, brick) +
          label(179, 157, third ? '第一电离能　Mg > Al' : '第一电离能　F > O', brick, 16)
        : '')
    )
  }
  duet(
    'C13-2',
    '移走的第一个电子在哪个亚层',
    '把最外层电子逐格填好。每组从左往右多出的那个电子，分别落在哪个亚层？',
    scene(
      '氧与氟都在第二周期。按所给排布，将 2s 和 2p 的电子填入轨道格。',
      '两者都有出现电子配对的 2p 轨道。注意它们的核电荷数不同。',
      '都从有一对电子的 2p 轨道移走一个电子。氟的核电荷更大，束缚更强。',
      '氟原子移走第一个电子更难，第一电离能大于氧。',
      (s) => ionisation(s, false)
    ),
    scene(
      '比较镁和铝的最外层，图中分别列出 3s 和 3p 轨道。',
      '镁只有填满的 3s，铝还多出一个 3p 电子。',
      '铝先移去能量较高的 3p 电子，镁要打破全充满的 3s 排布。',
      '铝的 3p 电子较易失去，镁的第一电离能反而更大。',
      (s) => ionisation(s, true)
    )
  )
  const lone = (x, y, a = 0) =>
    g(x, y, ellipse(0, 0, 17, 11, lilac, plum, 1.4) + dot(-5, 0, 3, plum) + dot(5, 0, 3, plum), a)
  function domains(s, water) {
    const el = water ? 'O' : 'S',
      side = water ? 'H' : 'O'
    if (s < 2)
      return (
        atom(69, 80, el, 21) +
        label(69, 127, '中心原子', edge) +
        split(120, 25, 123) +
        atom(170, 50, side, 14) +
        atom(213, 50, side, 14) +
        label(285, 56, '相连原子', edge) +
        (s
          ? lone(171, 113) + (water ? lone(216, 113) : '') + label(285, 118, '孤电子对', plum)
          : label(216, 120, water ? 'H₂O' : 'SO₂', teal, 19))
      )
    const x = 117,
      y = 88,
      a = water ? 52.25 : 60
    const left = xy(x, y, 68, 90 + a),
      right = xy(x, y, 68, 90 - a)
    return (
      (water
        ? f('M117 88L65 50L78 36Z', '#a18dc5') +
          rep(6, (i) =>
            l(
              123 + i * 8 - i * 0.94,
              81 - i * 7 - i * 0.94,
              123 + i * 8 + i * 0.94,
              81 - i * 7 + i * 0.94,
              plum,
              1.9
            )
          ) +
          lone(69, 41, 36) +
          lone(170, 40, -36)
        : l(117, 79, 117, 27, plum, 2.5) + lone(117, 26)) +
      balls(
        [
          [x, y, el, 17],
          [...left, side, 13],
          [...right, side, 13],
        ],
        [
          [0, 1, water ? 1 : 2],
          [0, 2, water ? 1 : 2],
        ]
      ) +
      label(269, 56, water ? '2 成键 + 2 孤对' : '2 成键 + 1 孤对', edge, 15) +
      label(269, 87, water ? '四面体排列' : '平面三角形', teal, 16) +
      (s === 3
        ? arc(x, y, 35, 90 - a, 90 + a, brick, 2.2) +
          label(269, 126, water ? '4 域，V 形' : '3 域，V 形', brick, 16)
        : '')
    )
  }
  duet(
    'C14-1',
    '成键方向与孤电子对',
    '在中心原子旁分别标出相连的原子和孤电子对。题目要看哪些位置的空间分布？',
    scene(
      'SO₂ 中硫与两个氧相连。先把相连原子列在一旁，不预设电子域的空间排布。',
      '中心硫还带一对孤电子。把成键方向和孤电子对分别记录。',
      '每个多重键只占一个方向。两个成键方向加一个孤对，共三个电子域，呈平面三角形排布。',
      '电子域构型是平面三角形。只看原子位置时，SO₂ 分子为 V 形。',
      (s) => domains(s, false)
    ),
    scene(
      'H₂O 的中心为氧，和两个氢相连。先读组成，再判断构型。',
      '中心氧还带两对孤电子。图中一组紫色双点表示一对孤电子。',
      '两个成键方向加两对孤电子，共四个电子域。楔形和虚楔表示伸向纸面前后。',
      '电子域按四面体排列。只看两个氢和一个氧，分子构型为 V 形。',
      (s) => domains(s, true)
    )
  )
  duet(
    'C14-2',
    '两条含碳支路与重复的氢',
    '从每个候选碳原子出发，顺着四根单键向外看。有没有两条支路的组成和连接完全相同？',
    scene(
      '苯丙氨酸甲酯中，考察连接氨基的碳。平面图只表达连通关系。',
      '从指定的碳出发，沿四根单键分别看到 H、NH₂ 和两条含碳支路。',
      '继续看两条含碳支路。左侧经过 CH₂ 连到苯环，右侧羰基碳直接连氧。',
      '四个基团各不相同，连接氨基的碳是手性碳。',
      (s) =>
        ring(51, 83, 34, [0, 2, 4], ink, ink, 0) +
        l(85, 83, 108, 83, edge, 2) +
        label(128, 89, 'CH₂', edge, 16) +
        l(147, 83, 173, 83, edge, 2) +
        label(187, 89, 'C', edge, 17) +
        l(199, 83, 222, 83, edge, 2) +
        start(228, 89, 'COOCH₃', edge, 16) +
        l(187, 70, 187, 41, edge, 2) +
        label(187, 31, 'NH₂', blue, 16) +
        l(187, 95, 187, 121, edge, 2) +
        label(187, 140, 'H', edge, 16) +
        (s ? mark(187, 83, 15) : '') +
        (s > 1 ? focusBox(102, 61, 51, 43, teal) + focusBox(224, 61, 83, 43, teal) : '') +
        (s === 3
          ? focusBox(160, 10, 54, 28, blue) +
            focusBox(171, 122, 32, 27, brick) +
            label(280, 137, '四种支路', brick, 16) +
            label(206, 69, '＊', brick, 13)
          : '')
    ),
    scene(
      '发光分子只在连接氮的两个乙基中含饱和碳，图中省略其余 sp² 碳骨架。',
      '分别检查每条乙基中的 CH₂ 和 CH₃。手性判断要求比较同一个碳的四个连接对象。',
      'CH₂ 上有两个相同的氢，CH₃ 上有三个。其余 sp² 碳也不满足四面体条件。',
      '下方小球数出一条乙基上各个碳所连的氢。所有饱和碳都带重复基团，手性碳数为 0。',
      (s) =>
        label(55, 86, '其余骨架', edge) +
        l(93, 81, 126, 81, edge, 2) +
        atom(140, 81, 'N', 14) +
        rep(2, (i) => {
          const y = 40 + i * 82
          return (
            l(152, 81, 184, y, edge, 2) +
            label(207, y + 6, 'CH₂', edge, 17) +
            l(229, y, 257, y, edge, 2) +
            label(286, y + 6, 'CH₃', edge, 17) +
            (s ? focusBox(181, y - 19, 131, 38, teal) : '') +
            (s > 1 ? rep(2, (j) => p('M' + (189 + j * 79) + ' ' + (y + 9) + 'v4h35v-4', brick, 1.8)) : '')
          )
        }) +
        (s === 3
          ? rep(2, (i) =>
              rep(i ? 3 : 2, (j) => bead(207 + i * 79 + (j - (i ? 1 : 0.5)) * 14, 151, 5.7, 'azure'))
            ) + label(244, 87, '手性碳 0 个', brick, 16)
          : '')
    )
  )
  function bent(x, y, heavy = false, tilt = 0) {
    const a = heavy ? 92 : 104.5
    return balls(
      [
        [x, y, heavy ? 'S' : 'O', 14],
        [...xy(x, y, 36, tilt), 'H', 10],
        [...xy(x, y, 36, tilt + a), 'H', 10],
      ],
      [
        [0, 1],
        [0, 2],
      ]
    )
  }
  duet(
    'C14-3',
    '汽化时分子之间的作用',
    '比较相邻分子时，先标出氢直接连着的原子，再核对每组分子的相对分子质量。',
    scene(
      '同一压强下比较 H₂O 与 H₂S 的沸点。两行各画出两个相邻分子。',
      '水的沸点远高于硫化氢。观察汽化时需要分开的究竟是哪两部分。',
      '上排的虚线从一个分子的氢指向相邻分子的氧，表示分子间氢键。',
      '水分子之间的氢键增加汽化所需的能量。汽化无需把 O—H 共价键拆开。',
      (s) =>
        bent(82, 39) +
        bent(208, 39, false, 5) +
        bent(82, 112, true) +
        bent(208, 112, true) +
        label(36, 43, 'H₂O', blue, 16) +
        label(36, 117, 'H₂S', edge, 16) +
        (s
          ? dim(262, 39, 262, 112, edge, 4) +
            point(262, 39, blue, 4.5) +
            point(262, 112, edge) +
            label(302, 48, '沸点较高', blue) +
            label(299, 121, '沸点较低', edge)
          : '') +
        (s > 1 ? dash(130, 39, 192, 39, brick, 2.5, '4 4') + label(162, 25, '氢键', brick, 15) : '') +
        (s === 3 ? ray(149, 87, 107, 87, teal) + ray(174, 87, 216, 87, teal) : '')
    ),
    scene(
      '同一压强下比较氯化氢和碘化氢，两个样品都没有典型分子间氢键。',
      '不要把分子内的 H—X 共价键与相邻分子的作用混在一起。',
      '碘化氢电子较多，电子云更易变形，分子之间的色散力更强。',
      '要让 HI 分子彼此分开需要更多能量，所以 HI 沸点高于 HCl。',
      (s) =>
        rep(2, (i) => {
          const y = 43 + i * 81
          return (
            label(24, y + 6, i ? 'HI' : 'HCl', edge, 16) +
            rep(2, (j) => {
              const x = 72 + j * 142
              return (
                (s > 1
                  ? ellipse(x + 20, y, i ? 55 : 46, i ? 29 : 23, i ? lilac : fog, i ? plum : teal, 1.2)
                  : '') +
                balls(
                  [
                    [x, y, 'H', 10],
                    [x + 40, y, i ? 'I' : 'Cl', i ? 19 : 15],
                  ],
                  [[0, 1]]
                )
              )
            }) +
            (s ? dash(137, y, 197, y, i && s > 1 ? plum : gray, i && s > 1 ? 3 : 1.6, '4 4') : '')
          )
        }) +
        (s > 1 ? label(312, 93, '色散力', plum) : '') +
        (s === 3
          ? ray(161, 105, 124, 105, brick) +
            ray(172, 105, 209, 105, brick) +
            label(309, 123, '较强', brick, 16)
          : '')
    )
  )

  function carbonSheet(x, y) {
    const R = 21,
      vertices = new Map()
    const project = ([a, b]) => [x + a + 0.42 * b, y + 0.55 * b]
    const hex = rep(8, (i) => {
      const row = Math.floor(i / 4)
      const coords = polygon(((i % 4) + row * 0.5) * Math.sqrt(3) * R, 1.5 * row * R, R).map(project)
      coords.forEach((pt) => vertices.set(pt.map(num).join(), pt))
      return skeleton(coords, [], edge, 4, 2)
    })
    return hex + [...vertices.values()].map((pt) => bead(...pt, 3.8, 'slate')).join('')
  }
  duet(
    'C15-1',
    '碳原子的空间骨架与层片',
    '沿碳原子之间的键走一遍。金刚石中的一条路径和石墨层内、层间的路径有何不同？',
    scene(
      '金刚石中每个碳与四个近邻相连。粗楔和虚楔分别表示朝前和向后的键。',
      '聚焦中央碳。四条键各连着一个近邻，近邻还继续连向网络其他部分。',
      '每个碳的四个价电子都参与了成键，成键电子受到共价网络束缚。',
      '常温下缺乏足够的可移动载流子，所以金刚石难导电。',
      (s) => {
        const pts = [
          [42, 42],
          [160, 30],
          [53, 128],
          [173, 123],
        ]
        return (
          rep(4, (i) => {
            const [x, y] = pts[i],
              a = i % 2 ? 0 : 180
            return rep(2, (j) => l(x, y, ...xy(x, y, 29, a - 42 + j * 84), gray, 2))
          }) +
          l(105, 81, 42, 42, edge, 2.6) +
          l(105, 81, 160, 30, edge, 2.6) +
          f('M105 81L47 121L59 135Z', edge) +
          rep(7, (i) =>
            l(113 + i * 9 - i * 0.6, 86 + i * 5.5 + i, 113 + i * 9 + i * 0.6, 86 + i * 5.5 - i, edge, 2.2)
          ) +
          pts.map(([x, y]) => bead(x, y, 12, 'slate')).join('') +
          atom(105, 81, 'C', 16) +
          label(279, 36, '金刚石', edge, 16) +
          (s ? mark(105, 81, 23) + label(278, 72, '四个近邻', teal) : '') +
          (s > 1
            ? pts.map(([x, y]) => point(105 + (x - 105) * 0.52, 81 + (y - 81) * 0.52, brick, 4)).join('') +
              label(278, 103, '价电子参与成键', brick)
            : '') +
          (s === 3
            ? pts.map(([x, y]) => ringAt(105 + (x - 105) * 0.52, 81 + (y - 81) * 0.52, 7.6, brick)).join('') +
              label(279, 142, '常温难导电', edge, 15)
            : '')
        )
      }
    ),
    scene(
      '石墨的每层由碳原子连成连续的六元环网络。上下两层彼此平行。',
      '层内靠共价键连接，而相邻层之间的作用力较弱。',
      '沿层面移动时，层内的六元环仍连成一片，主要改变层间的相对位置。',
      '相邻片层易相对滑动，因而能用作润滑材料。',
      (s) =>
        carbonSheet(49, 110) +
        carbonSheet(s === 3 ? 81 : 56, 46) +
        label(280, 48, '石墨层片', edge, 16) +
        (s
          ? rep(3, (i) => dash(59 + i * 54, 74, 53 + i * 54, 99, blue, 1.5, '3 4')) +
            label(282, 89, '层间作用弱', blue)
          : '') +
        (s > 1 ? ray(53, 20, 178, 20, brick) + ray(177, 157, 52, 157, brick) : '') +
        (s === 3 ? label(281, 139, '相对滑动', brick, 16) : '')
    )
  )
  const cell = (art, inner = false) =>
    group(art, 'data-crystal="cell"' + (inner ? ' data-face-sites="interior"' : ''))
  // V 位于各面的内部，不能把两个点合并成一个面心。对面采用相同切向分数坐标。
  function faceSites(at) {
    return rep(12, (i) => {
      const axis = Math.floor(i / 4),
        q = [0, 0, 0]
      q[axis] = Math.floor((i % 4) / 2)
      q[(axis + 2) % 3] = 0.5
      q[(axis + 1) % 3] = i % 2 ? 0.75 : 0.25
      return group(
        dot(...at(q), 6.4, white) + bead(...at(q), 5.4, 'clay'),
        `data-site="2" data-coord="${q.join(' ')}" data-material="1"`
      )
    })
  }
  duet(
    'C15-2',
    '晶胞中的顶点、体心和面内位置',
    '逐类点亮球心，把顶点、面内和体内的位点分开记录。每个位点由几个晶胞共有？',
    scene(
      '只标出氢化镁晶胞中的 Mg²⁺。球心表示占位，投影不表示真实轴比。',
      '核对八个顶点和一个体心。可以单独突出一类位置再数。',
      '顶点由八个晶胞共享。绿色八小格各为 1/8，蓝色整条对应一个体心。',
      '顶点折合 8 × 1/8 = 1，体心另有 1，合计 2 个 Mg²⁺。',
      (s) => {
        const { rack, atoms, at } = inkCrystal.layout(28, 150, 104)
        return (
          cell(rack + atoms(['jade', null, null, 'jade'], { radius: 9 })) +
          inkCrystal.key(214, 36, 'Mg²⁺', 'jade', 16) +
          (s
            ? mark(...at([0.5, 0.5, 0.5]), 14) +
              mark(...at([0, 0, 0]), 14) +
              start(203, 72, '8 顶点 + 1 体心', edge, 15)
            : '') +
          (s > 1
            ? rep(8, (i) => r(202 + i * 7.5, 82, 6.5, 8, teal)) +
              r(278, 82, 60, 8, blue) +
              start(202, 111, '顶点各计 1/8', teal)
            : '') +
          (s === 3
            ? dim(202, 121, 262, 121, teal, 3) +
              dim(278, 121, 338, 121, blue, 3) +
              start(203, 150, '1 + 1 = 2', brick, 17)
            : '')
        )
      }
    ),
    scene(
      '硅钒化合物晶胞的 Si 在顶点和体心，V 在各个面内，每面有两个。',
      '切换位点可以区分面内的 V 与顶点、体心的 Si。V 不在棱上。',
      '顶点每个计 1/8，体心计 1。面内位点由两个晶胞共享，每个 V 计 1/2。',
      'Si 折合 2 个，V 折合 6 个。化为最简整数比，得 V₃Si。',
      (s) => {
        const { rack, at, atoms } = inkCrystal.layout(22, 156, 109)
        return (
          cell(rack + faceSites(at) + atoms(['azure', null, null, 'azure'], { radius: 7.4 }), true) +
          inkCrystal.key(198, 32, 'Si　顶点和体心', 'azure', 14) +
          inkCrystal.key(198, 60, 'V　每面 2 个', 'clay', 14) +
          (s ? ringAt(...at([0.25, 0.5, 0]), 8, brick) + ringAt(...at([0.75, 0.5, 0]), 8, brick) : '') +
          (s > 1
            ? start(188, 88, 'Si　8 × ⅛ + 1', blue) +
              start(188, 121, 'V　6 × 2 × ½', brick) +
              rep(2, (i) => r(189 + i * 24, 94, 22, 6, blue)) +
              rep(6, (i) => r(189 + i * 24, 127, 10, 6, brick) + r(201 + i * 24, 127, 10, 6, brick))
            : '') +
          (s === 3
            ? rep(2, (i) => dim(189 + i * 72, 139, 259 + i * 72, 139, teal, 3)) +
              label(261, 164, '6 ∶ 2 → V₃Si', teal, 16)
            : '')
        )
      }
    )
  )
  duet(
    'C15-3',
    '晶胞质量和非直角底面的体积',
    '一张图给出粒子数，另一张图给出菱形底面和高度。所求量各要用哪些信息和单位？',
    scene(
      '立方晶胞折合有 8 个钠原子和 4 个氦原子。右侧按数量列出，不表示空间占位。',
      '钠与氦的相对原子质量分别取 23 和 4。题目求的是一个晶胞的质量。',
      '下方的质量条分成钠与氦两段。一摩尔晶胞的质量为 (8 × 23 + 4 × 4) g = 200 g。',
      '用 200 g 除以阿伏加德罗常数的数值，得到一个晶胞的质量。',
      (s) => {
        const { rack } = inkCrystal.layout(18, 128, 84)
        return (
          rack +
          span(18, 102, 142, 'a') +
          rep(2, (i) => {
            const y = 37 + i * 52
            return (
              label(170, y + 5, i ? 'He' : 'Na', edge, 16) +
              rep(i ? 4 : 8, (j) => bead(199 + j * 18, y, i ? 6 : 8, i ? 'azure' : 'ochre')) +
              (s
                ? dim(192, y + 14, i ? 259 : 332, y + 14, teal, 3) +
                  label(232, y + 32, i ? '4 × 4' : '8 × 23', teal)
                : '')
            )
          }) +
          (s === 3 ? ray(151, 119, 118, 95, brick) + label(74, 88, '1 个', teal, 15) : '') +
          (s > 1
            ? r(155, 129, 184 * 0.92, 7, '#cf9643') +
              r(155 + 184 * 0.92, 129, 184 * 0.08, 7, blue) +
              label(242, 159, s === 3 ? 'm = (200 / Nₐ) g' : 'M = 200 g/mol', brick, 16).replace(
                'Nₐ',
                'N<tspan font-size="12" dy="4">A</tspan><tspan dy="-4"> </tspan>'
              )
            : '')
        )
      }
    ),
    scene(
      '左图为菱形底面正视图，右图单独给出柱体的垂直高度。题设长度都用纳米。',
      '底面的两邻边长都是 a，夹角为 120°。垂直于底面的柱高是 c。',
      '菱形的高为 a sin 120°，底面积为 a² sin 120°。再乘柱高 c。',
      '1 nm = 10⁻⁷ cm，体积单位换算因子为 10⁻²¹。体积为 a²c sin 120° × 10⁻²¹ cm³。',
      (s) => {
        const x = 64,
          y = 115,
          a = 88,
          h = (a * Math.sqrt(3)) / 2
        return (
          p(`M${x} ${y}h${a}l${-a / 2} ${-h}h${-a}Z`, teal, 2.1, fog) +
          arc(x, y, 23, -120, 0, teal, 1.8) +
          label(77, 83, '120°', teal) +
          label(112, 134, 'a', edge, 16) +
          label(25, 82, 'a', edge, 16) +
          p('M213 115V25H301V115Z', blue, 2, ice) +
          span(213, 301, 121, 'a', edge, 16) +
          rise(318, 25, 115, 'c', blue) +
          (s
            ? corner(213, 115, 10, -10) +
              l(x, y, x + a, y, teal, 3.3) +
              l(x, y, x - a / 2, y - h, teal, 3.3) +
              label(86, 24, '菱形底面', teal) +
              label(257, 79, '侧视', blue)
            : '') +
          (s === 3
            ? rep(6, (i) => {
                const u = (i + 0.5) / 6
                return l(
                  i === 2 || i === 3 ? 98 : x - (u * a) / 2,
                  y - u * h,
                  x + a - (u * a) / 2,
                  y - u * h,
                  '#80b8aa',
                  1.5
                )
              }) + l(301, 25, 301, 115, brick, 3.1)
            : '') +
          (s > 1
            ? dash(x + a / 2, y - h, x + a / 2, y, brick, 2.1) +
              corner(x + a / 2, y, 9, -9) +
              label(178, 165, s === 3 ? 'a²c sin 120° × 10⁻²¹ cm³' : '底面积 a² sin 120°', brick, 15)
            : '')
        )
      }
    )
  )

  function cellDistance(s, body) {
    const { at, rack, atoms, diag } = inkCrystal.layout(25, 136, 89)
    const from = [0, 0, 0],
      end = [0.5, 0.5, body ? 0.5 : 0],
      via = [0.5, 0.5, 0]
    return (
      cell(
        rack +
          (s > 1 ? diag(body, light) : '') +
          (s ? l(...at(from), ...at(end), brick, 3) : '') +
          (s > 1
            ? dash(...at(from), ...at([0.5, 0, 0]), blue, 2) +
              dash(...at([0.5, 0, 0]), ...at(via), blue, 2) +
              (body ? dash(...at(via), ...at(end), blue, 2) : '')
            : '') +
          atoms(body ? ['slate', null, null, 'clay'] : ['jade', null, 'jade'], { radius: 6.5 })
      ) +
      span(25, 114, 149, body ? '0.30a' : 'a', edge, 18) +
      label(253, 34, body ? '中心与顶点' : '顶点与相邻面心', edge, 16) +
      (s
        ? mark(...at(end), 10) + mark(...at(from), 10) + label(254, 68, body ? '小立方体' : '同一个面', teal)
        : '') +
      (s > 1 ? label(254, 101, body ? '三向各 0.15a' : '两向各 a / 2', blue, 15) : '') +
      (s === 3
        ? corner(...at([0.5, 0, 0]), -8, -8, blue) +
          (body ? l(...at(from), ...at(via), teal, 1.85) + point(...at(via), teal, 3.2) : '') +
          label(255, 140, body ? 'd = 0.15√3 a' : 'd = √2 a / 2', brick, 17)
        : '')
    )
  }
  duet(
    'C15-4',
    '立方体里的两段距离',
    '先在立方体中连起题目指定的两点。哪条线段落在一个面上，哪条穿过了内部？',
    scene(
      '镍原子位于立方晶胞的顶点和面心。取左下顶点和前面的面心。',
      '标出的两个球心处在同一个正方形面内。边长为 a。',
      '在面内沿两个垂直方向各走 a/2，深度不变。距离是面对角线的一半。',
      'd² = (a/2)² + (a/2)²，故 d = √2 a / 2。',
      (s) => cellDistance(s, false)
    ),
    scene(
      '小立方体边长为 0.30a，比较中心与左下顶点。',
      '起点在三条棱的交点，终点在立方体内部。不要把小单元的边长当成 a。',
      '从顶点到中心，沿互相垂直的三个方向各走 0.15a。',
      'd² = 3(0.15a)²，所以 d = 0.15√3 a。',
      (s) => cellDistance(s, true)
    )
  )
  duet(
    'C15-5',
    '配体提供的原子与配离子电荷',
    '各圈出一个完整配体。它连到中心的原子有几个，整个配体又带多少电荷？',
    scene(
      '一个 Pt 配合物中有一分子二胺、一个草酸根和两个羟基配体。连线简图只用于计数。',
      '二胺提供两个 N，草酸根提供两个 O，两个羟基各提供一个 O。',
      '从 Pt 向外逐条数直接配位的原子。要分别计入同一配体的两个配位点。',
      '配位数为 2 + 2 + 1 + 1 = 6。完整配体共四个，按种类只有三种。',
      (s) => {
        if (!s)
          return (
            atom(66, 80, 'Pt', 24, 'slate') +
            label(66, 130, '中心原子', edge, 15) +
            p('M150 35H136V142H150M136 87H116', gray, 2) +
            rep(3, (i) => {
              const y = 35 + i * 52
              return (
                panel(162, y - 16, 99, 32, ['jade', 'iris', 'clay'][i]) +
                label(211, y + 6, ['二胺', '草酸根', '羟基'][i], edge, 16) +
                rep(i === 2 ? 2 : 1, (j) => bead(289 + 29 * j, y, 10, ['jade', 'iris', 'clay'][i]))
              )
            })
          )
        const pts = [
          [62, 49],
          [64, 118],
          [182, 49],
          [182, 118],
          [122, 26],
          [122, 142],
        ]
        return (
          p('M62 49Q12 84 64 118', teal, 4) +
          p('M182 49Q232 84 182 118', plum, 4) +
          (s > 1 ? pts.map(([x, y]) => l(122, 84, x, y, edge, 2.2)).join('') : '') +
          atom(122, 84, 'Pt', 19, 'slate') +
          pts
            .map(([x, y], i) =>
              s ? atom(x, y, i < 2 ? 'N' : 'O', 13) : bead(x, y, 12, i < 2 ? 'azure' : 'clay')
            )
            .join('') +
          label(48, 26, '二胺', teal) +
          label(194, 26, '草酸根', plum) +
          label(274, 61, '羟基 × 2', edge) +
          (s ? label(275, 99, '双齿配体 × 2', teal) : '') +
          (s === 3
            ? pts.map(([x, y]) => point(122 + (x - 122) * 0.56, 84 + (y - 84) * 0.56, brick, 3.3)).join('') +
              label(268, 132, '2 + 2 + 1 + 1', edge) +
              label(269, 160, '配位数 6', brick, 16)
            : '')
        )
      }
    ),
    scene(
      '配离子 [Fe(CN)₅(NO)]²⁻ 中有五个 CN 配体和一个 NO 配体。图中只表示连接与计数，角度不表示空间构型。',
      '按本题约定，NO 计作 +1，每个 CN 计作 −1。括号外给出整体电荷。',
      '设铁的形式氧化数为 x。把五个负电荷和一个正电荷计入内界电荷和。',
      'x − 5 + 1 = −2，解得 x = +2。配位原子总数不能代替配体净电荷。',
      (s) =>
        rep(6, (i) => {
          // 五个氰根均以碳端配位，亚硝酰基以氮端配位。电荷标在完整配体的图例里。
          const angle = -90 + i * 60,
            inside = xy(92, 87, 37, angle),
            outside = xy(92, 87, 67, angle)
          return (
            l(92, 87, ...inside, edge, 2.2) +
            bond(...inside, ...outside, 3, edge, 3.2, 1.5) +
            atom(...inside, i ? 'C' : 'N', 10.5) +
            atom(...outside, i ? 'N' : 'O', 10.5)
          )
        }) +
        atom(92, 87, 'Fe', 15, 'ochre') +
        p('M24 6H14V168H24M160 6H170V168H160', edge, 2) +
        label(185, 19, '2−', edge, 15) +
        label(266, 24, '整体 −2', edge, 16) +
        label(224, 49, s ? 'CN⁻ × 5' : 'CN × 5', teal, 15) +
        label(307, 49, s ? 'NO⁺ × 1' : 'NO × 1', brick, 15) +
        (s
          ? focusBox(76, 5, 32, 61, brick) +
            label(266, 76, s === 1 ? '按配体计电荷' : '5 × (−1) + 1', teal, 15)
          : '') +
        (s > 1
          ? rep(6, (i) => {
              const x = 211 + i * 22
              return (
                l(x - 5, 92, x + 5, 92, i === 5 ? brick : teal, 2.4) +
                (i === 5 ? l(x, 87, x, 97, brick, 2.4) : '')
              )
            }) + label(266, 119, 'x − 5 + 1 = −2', edge, 15)
          : '') +
        (s === 3 ? mark(92, 87, 19) + label(266, 147, 'Fe　+2', brick, 17) : '')
    )
  )
  duet(
    'C16-1',
    '从元素比例到连接方式',
    '把燃烧产物中的碳和氢追溯到样品，再逐一数出两种候选结构中的各类原子。',
    scene(
      '纯烃完全燃烧，得到等物质的量的二氧化碳和水。',
      '两个产物各有 0.20 mol，来源于烃的两种元素分别进入了哪种产物？',
      '每个 CO₂ 给出一个碳的计数，每个 H₂O 给出两个氢的计数。',
      '碳、氢分别为 0.20 和 0.40 mol，得到最简式 CH₂，分子式的倍数未知。',
      (s) =>
        heat(56, 108, 1.6) +
        label(55, 141, '纯烃', edge, 15) +
        ray(83, 78, 154, 42) +
        ray(83, 93, 154, 128) +
        balls(
          [
            [178, 42, 'O'],
            [212, 42, 'C'],
            [246, 42, 'O'],
          ],
          [
            [0, 1, 2],
            [1, 2, 2],
          ]
        ) +
        balls(
          [
            [210, 108, 'O'],
            [182, 130, 'H', 11],
            [238, 130, 'H', 11],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) +
        (s
          ? dash(263, 42, 273, 42, edge) +
            dash(253, 128, 273, 128, edge) +
            dim(344, 43, 344, 125, edge, 4) +
            label(304, 47, '0.20 mol', edge) +
            label(304, 129, '0.20 mol', edge)
          : '') +
        (s > 1 ? mark(212, 42, 17) + mark(182, 130, 15) + mark(238, 130, 15) : '') +
        (s === 3
          ? p('M172 145v3h76v-3', brick, 1.7) + label(180, 164, 'C ∶ H = 1 ∶ 2　最简式 CH₂', brick, 15)
          : '')
    ),
    scene(
      '两个候选物为环氧丙烷和丙酮。样品最简式为 C₃H₆O。',
      '相对分子质量为 58。下方三段分别是碳、氢、氧对最简式相对质量的贡献。',
      '两个候选物均有三个碳、六个氢、一个氧。左侧氧在三元环内，右侧氧构成羰基。',
      '分子式相同，连接方式不同。仅凭元素组成和分子质量不能区分二者。',
      (s) =>
        label(178, 23, s ? '3 × 12 + 6 + 16 = 58' : '最简式 C₃H₆O', edge, 16) +
        split(180, 36, 110) +
        (s === 1 ? r(64, 154, 144, 8, gray) + r(208, 154, 24, 8, teal) + r(232, 154, 64, 8, brick) : '') +
        label(88, 136, '环氧丙烷', edge) +
        label(265, 136, '丙酮', edge) +
        (s > 1
          ? p('M65 97L91 51L118 97H65L29 80', edge, 2.5) +
            atom(91, 51, 'O', 13) +
            p('M216 108L266 82L316 108', edge, 2.5) +
            bond(266, 82, 266, 45, 2) +
            atom(266, 45, 'O', 13)
          : rep(2, (i) => bottle(89 + i * 176, 111, '样品', 'water', 0.91))) +
        (s === 3 ? mark(91, 51, 16) + mark(266, 45, 16) + label(179, 163, '同分异构体', brick, 15) : '')
    )
  )
  duet(
    'C16-2',
    '质谱峰和氢谱积分',
    '指出质谱的横坐标和氢谱的积分范围。每张图给出的数字，是峰的位置还是峰的面积？',
    scene(
      '古酒中一种有机成分的质谱。只标出题目已确认的分子离子峰。',
      '分子离子峰出现在 m/z = 46，对应一个单位正电荷。峰高不表示分子质量。',
      '单电荷分子离子的 z = 1，所以 m/z 的数值反映分子的相对质量。',
      '可得到相对分子质量约为 46。这个数值不能唯一确定分子结构。',
      (s) =>
        axes(40, 134, 338, 15, 'm/z', '相对强度', 50, 25) +
        rep(
          5,
          (i) =>
            l(40 + i * 50, 134, 40 + i * 50, 140, gray, 1.5) +
            (i ? t(40 + i * 50, 157, String(10 * i), edge, 13) : '')
        ) +
        l(270, 134, 270, 40, teal, 3.1) +
        label(270, 155, '46', teal, 15) +
        (s ? mark(270, 40, 9) + label(195, 41, '分子离子', teal) + label(208, 74, 'z = 1', edge, 16) : '') +
        (s > 1
          ? ray(285, 47, 285, 133, brick) +
            (s === 3 ? ringAt(270, 151, 14, brick) : '') +
            label(139, 104, s === 3 ? '相对分子质量 ≈ 46' : 'm/z = 46', brick, 16)
          : '')
    ),
    scene(
      '氢谱中有三组信号，峰位只示意先后。题中已排除重叠与交换干扰。',
      '彩色折线示意积分的台阶高度。三组积分之比为 3∶2∶1。',
      '按同一比例读每一段的积分增量。看的是峰面积，不是最高点。',
      '三组信号支持三类氢，相对个数为 3∶2∶1。不能仅由此确定分子总质量。',
      (s) =>
        arrow(337, 134, 23, 134, edge, 1.7, 7) +
        label(72, 158, '化学位移 δ', edge) +
        rep(3, (i) => {
          const x = 79 + i * 101,
            h = [70, 51, 71][i],
            width = (109 * (3 - i)) / h
          return curve((a) => [x + a, 134 - h * Math.exp(-((a / width) ** 2))], -27, 27, blue, 1.9, 100)
        }) +
        (s
          ? p('M35 99H57L101 57H159L201 29H260L302 15H327', teal, 2.2) +
            label(43, 79, '3', teal, 16) +
            label(147, 48, '2', teal, 16) +
            label(247, 22, '1', teal, 16)
          : '') +
        (s > 1
          ? rep(3, (i) => dim(112 + 99 * i, [99, 57, 29][i], 112 + 99 * i, [57, 29, 15][i], brick, 4))
          : '') +
        (s === 3
          ? rep(3, (i) => rep(3 - i, (j) => r(122 + 99 * i, [99, 57, 29][i] - 13 - j * 14, 8, 12, brick))) +
            label(240, 160, '三类氢　3 ∶ 2 ∶ 1', brick, 15)
          : '')
    )
  )

  function separatingFunnel(s) {
    const outline = 'M84 13V28C38 51 59 86 88 104V133H96V104C125 86 146 51 100 28V13'
    return (
      p(outline, edge, 2, '#effafa') +
      f('M65 48H119Q124 58 122 69H62Q60 58 65 48Z', s > 1 ? '#c8ecf4' : '#e1e9ea') +
      f('M62 69H122Q118 84 95 104V116H89V104Q66 84 62 69Z', s > 1 ? '#f3dfa5' : '#d6e2e4') +
      l(62, 69, 122, 69, edge, 1.5) +
      p(outline, edge, 2) +
      l(78, 13, 106, 13, edge, 3) +
      panel(79, 110, 26, 11, 'slate') +
      g(92, 115, strip(-8, -2, 16, 5, 'ochre'), s === 3 ? 90 : 0) +
      (s < 3 ? panel(79, 5, 26, 10, 'sand') : '') +
      vessel(92, 167, 71, 27, s === 3 ? 0.42 : 0, '#f3dfa5', '', false) +
      (s === 3 ? droplet(92, 140, '#f3dfa5', 0.64) : '')
    )
  }
  duet(
    'C16-3',
    '浸取后的过滤和洗涤后的分层',
    '先标出要保留的物质在哪一相。两次分离的对象是固体与液体，还是两种不相混的液体？',
    scene(
      '黄花蒿经石油醚浸取，得到植物残渣和含青蒿素的液体。',
      '青蒿素已溶于石油醚，植物残渣不溶。先标出过滤前的两种状态。',
      '不溶残渣被滤纸截留，溶解的青蒿素随石油醚通过滤纸。',
      '要保留滤液，再把青蒿素与溶剂分离。单靠过滤得不到纯青蒿素。',
      (s) =>
        vessel(
          61,
          118,
          88,
          63,
          0.73,
          '#eae6ab',
          rep(10, (i) =>
            g(15 + ((i * 23) % 59), 24 + ((i * 17) % 32), r(-6, -2, 13, 5, i % 2 ? pine : teal), i * 31)
          )
        ) +
        bench(119, 109, 6) +
        label(61, 153, '浸取物', edge) +
        react(119, 84, 168, '过滤') +
        vessel(234, 151, 90, 57, 0.43, '#f5edb3', '', false) +
        p('M140 18H256L204 70V103L194 110V70Z', edge, 2, ice) +
        p('M154 25L199 65L243 25Z', gray, 1.3, ivory) +
        rep(9, (i) => g(177 + i * 5, 34 + (i % 3) * 3, r(-5, -2, 11, 5, i % 2 ? teal : pine), i * 29)) +
        droplet(197, 117, '#f5edb3', 0.72) +
        (s
          ? label(66, 29, '石油醚', teal) +
            dash(66, 36, 67, 78) +
            label(296, 39, '植物残渣', edge) +
            dash(219, 36, 255, 36)
          : '') +
        (s > 1 ? ray(200, 49, 200, 88, blue) + label(302, 85, '溶解态', blue) : '') +
        (s === 3 ? label(234, 143, '留滤液', brick, 15) + mark(234, 138, 25) : '')
    ),
    scene(
      '粗溴苯经水洗后静置分层。两层先用相近的浅色表示，待判断组成。',
      '有机相密度为 1.49 g/cm³，水相为 1.05 g/cm³。溴苯主要在有机相。',
      '静置时密度较大的有机相在下层。色块只用来区分液层。',
      '打开上口通气，从下口放出下层溴苯。界面到达旋塞附近时换接收容器。',
      (s) =>
        separatingFunnel(s) +
        label(244, 22, '密度 / (g·cm⁻³)', edge) +
        (s === 1
          ? rep(2, (i) => {
              const x = 194 + i * 101,
                h = (i ? 1.05 : 1.49) * 52
              return (
                r(x - 22, 133 - h, 44, h, i ? '#c8ecf4' : '#f3dfa5') +
                l(x - 22, 133 - h, x + 22, 133 - h, i ? blue : teal, 2.1) +
                label(x, 126 - h, i ? '1.05' : '1.49', edge, 16) +
                label(x, 153, i ? '水相' : '有机相', edge)
              )
            }) + l(151, 133, 332, 133, gray, 1.8)
          : s > 1
            ? label(240, 61, '水相　1.05', blue, 16) + label(240, 97, '有机相　1.49', teal, 16)
            : label(234, 81, '静置分层', edge, 16)) +
        (s > 1 ? dash(118, 57, 181, 57, blue) + dash(105, 84, 173, 93, teal) : '') +
        (s === 3 ? ray(152, 110, 152, 148, brick) + label(250, 144, '从下口放出', brick, 16) : '')
    )
  )
  // 碳骨架的边按连接表绘制。高亮路径从起点到终点，不重复经过节点。
  function mainChain(s, short) {
    const nodes = short
      ? [
          [46, 99],
          [110, 64],
          [174, 99],
          [238, 64],
          [110, 25],
        ]
      : [
          [33, 84],
          [87, 54],
          [141, 84],
          [195, 54],
          [249, 84],
          [87, 17],
          [195, 114],
          [249, 144],
        ]
    const edges = short
      ? [
          [0, 1],
          [1, 2],
          [2, 3],
          [1, 4],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [1, 5],
          [3, 6],
          [6, 7],
        ]
    const route = short ? [0, 1, 2, 3] : [0, 1, 2, 3, 6, 7]
    return (
      edges.map(([a, b]) => l(...nodes[a], ...nodes[b], edge, 2.8)).join('') +
      (s > 1
        ? route
            .slice(1)
            .map((b, i) => l(...nodes[route[i]], ...nodes[b], teal, 6))
            .join('')
        : '') +
      nodes
        .map(
          ([x, y], i) =>
            bead(x, y, 11, s > 1 && route.includes(i) ? 'jade' : 'slate') +
            (s === 3 && route.includes(i) ? label(x, y + 5, String(route.indexOf(i) + 1), edge, 14) : '')
        )
        .join('') +
      (s
        ? short
          ? focusBox(26, 10, 232, 108, teal) + label(307, 102, '共 5 个碳', teal)
          : mark(33, 84, 17) + mark(249, 144, 17)
        : '') +
      (s === 3
        ? nodes.map(([x, y], i) => (route.includes(i) ? '' : ringAt(x, y, 15, brick))).join('') +
          (short ? label(181, 146, '2-甲基丁烷', brick, 16) : label(91, 136, '6 个连续的碳', brick, 15))
        : label(short ? 177 : 106, short ? 146 : 139, short ? '核对主链与总数' : '每个球代表一个碳', edge))
    )
  }
  duet(
    'C17-1',
    '主链的走向与模型的总碳数',
    '从不同端点出发描出连续碳链，每次都不重复经过同一个碳。哪些碳留在链外？',
    scene(
      '展开支链烷烃的碳骨架。球只代表碳原子，氢原子省略。',
      '从左端出发，终点在乙基支路的末端。沿键连续走，不重复经过同一个碳。',
      '走过第四个碳后向下转入乙基。未标绿的两个甲基都不在选取的主链上。',
      '这条路径有六个碳，余下两个甲基在 2、4 位，对应 2,4-二甲基己烷。',
      (s) => mainChain(s, false)
    ),
    scene(
      '模型有一处支链。核对标牌“2-甲基戊烷”是否与模型相符。',
      '模型中碳球总共五个。主链碳和支链碳都要算入总数。',
      '最长连续路径经过四个碳，剩下一碳形成甲基。编号从离支链近的一端开始。',
      '丁烷主链加一个甲基共五个碳，应标作 2-甲基丁烷。',
      (s) => mainChain(s, true)
    )
  )
  function doubleEnds(s, terminal) {
    // 双键碳按平面三角形展开。两端各留一条竖向比较通道，横向色带只在作答后出现。
    const a = 63,
      h = (a * Math.sqrt(3)) / 2
    return (
      (s > 1 && !terminal ? r(27, 9, 306, 37, fog) : '') +
      bond(149, 80, 211, 80, 2, edge, 7, 2.5) +
      rep(2, (i) => {
        const x = i ? 225 : 135,
          dx = i ? 1 : -1
        return (
          rep(2, (j) => {
            const u = x + (dx * a) / 2,
              v = 80 + (j ? h : -h)
            const group = j || (i && terminal) ? 'H' : i ? 'R′' : 'R'
            return (
              l(x, 80, u, v, edge, 2.1) +
              (group === 'H'
                ? atom(u, v, 'H', 11)
                : panel(u - 16, v - 12, 32, 24, 'jade') + label(u, v + 6, group, teal, 17)) +
              (s > 1 && i && terminal ? mark(u, v, 15) : '')
            )
          }) + atom(x, 80, 'C', 14)
        )
      }) +
      (s ? dash(180, 47, 180, 66, gray, 1.6) + dash(180, 94, 180, 137, gray, 1.6) : '') +
      (s > 1 ? (terminal ? label(180, 31, '右端', edge) : label(180, 32, '两条碳链', teal)) : '') +
      (s === 3
        ? (terminal ? p('M279 26h14v108h-14', brick, 2) : dash(114, 134.56, 245, 134.56, teal, 1.9)) +
          label(180, 164, terminal ? '两个 H 相同' : '碳链同侧，顺式', brick, 16)
        : '')
    )
  }
  duet(
    'C17-2',
    '末端双键与长链内部的双键',
    '分别看双键左、右两端，每一端接着哪两个基团？再看两条碳链位于双键的哪一侧。',
    scene(
      '把 R—CH=CH₂ 两端的原子和基团全部摊开。R 表示有机基团。',
      '先左右分开，只比较同一双键碳连接的那两个基团。',
      '右端连接两个相同的氢，交换上下位置也得不到另一个结构。',
      '右端不满足连接两种不同基团的条件，因此这条双键没有顺反异构。',
      (s) => doubleEnds(s, true)
    ),
    scene(
      '图中 R 与 R′ 是芥酸双键两端的碳链，题设给出它们位于同侧。',
      '两端碳各连一个氢和一条碳链。先看双键每一端，再看两条链的相对位置。',
      '两端各自的两个基团不同，可以比较顺反。绿色区域标出两条非氢碳链。',
      '两条碳链同侧，两个氢也同侧，因此是顺式构型。',
      (s) => doubleEnds(s, false)
    )
  )
  const phenyl = (x, y, z = 35) => ring(x, y, z, [0, 2, 4], ink, ink, 0)
  duet(
    'C17-3',
    '溴水振荡与液溴反应',
    '先核对用的是溴水还是液溴，再找催化剂。两图中，颜色和产物分别提供了哪些证据？',
    scene(
      '苯和甲苯分别与少量溴水振荡后静置，均为上层有色、水层颜色变浅。',
      '常温、避光、无催化剂。上层是密度较小的有机相。',
      '溴在两种有机相里都较易溶解，颜色主要转移到上层。',
      '两管现象都能用萃取解释，不能凭这一现象断定苯环上发生取代。',
      (s) =>
        rep(2, (i) => {
          const x = 60 + i * 236
          return (
            tube(
              x,
              139,
              '#fbf0db',
              108,
              53,
              0.51,
              r(-24, -84, 48, 28, '#e69246') + l(-24, -56, 24, -56, edge, 1.6)
            ) + label(x, 161, i ? '甲苯' : '苯', edge, 16)
          )
        }) +
        (s
          ? label(178, 28, '避光，无催化剂', edge) +
            label(179, 74, '有机相', brick) +
            label(179, 117, '水相', blue) +
            rep(
              2,
              (i) =>
                dash(89 + i * 146, 70, 139 + i * 128, 70, brick) +
                dash(89 + i * 146, 113, 139 + i * 128, 113, blue)
            )
          : '') +
        (s > 1 ? rep(2, (i) => ray(60 + i * 236, 109, 60 + i * 236, 62, brick)) : '') +
        (s === 3
          ? rep(2, (i) =>
              rep(2, (j) => {
                const x = 46 + i * 236 + 25 * j
                return bead(x, 74, 5, 'clay') + bead(x + 6, 65, 5, 'clay')
              })
            ) + label(178, 151, '都能萃取溴', teal, 15)
          : '')
    ),
    scene(
      '苯与液溴在溴化铁催化下反应，产物之一为溴苯。',
      '一分子溴有两个溴原子。把苯环上被取代的那个氢单独标出来。',
      '一个溴接到原来连氢的位置，另一个溴与离开的氢配对。',
      '另一个产物是 HBr。核对反应前后氢和溴的原子个数。',
      (s) =>
        phenyl(48, 54, 32) +
        l(80, 54, 97, 54, edge, 2.3) +
        atom(109, 54, 'H', 11) +
        balls(
          [
            [46, 128, 'Br', 16],
            [91, 128, 'Br', 16],
          ],
          [[0, 1]]
        ) +
        react(144, 78, 217, 'FeBr₃') +
        phenyl(265, 54, 32) +
        l(297, 54, 314, 54, edge, 2.1) +
        atom(331, 54, 'Br', 15) +
        (s ? mark(109, 54, 16) + mark(91, 128, 20) : '') +
        (s > 1
          ? dash(104, 111, 140, 87, teal) + mark(331, 54, 20, teal) + label(173, 120, '余下 H、Br', edge)
          : '') +
        (s === 3
          ? balls(
              [
                [262, 128, 'H', 11],
                [303, 128, 'Br', 16],
              ],
              [[0, 1]]
            ) + label(287, 163, 'HBr', brick, 16)
          : '')
    )
  )

  // 有机反应中，先用同一位置的碳骨架追踪原子，再在模型层标出键的改变。
  duet(
    'C18-1',
    '卤代烃遇到两种碱液',
    '在碳骨架上标出卤素的位置，再核对溶剂。反应后哪些键发生了变化，卤素去了哪里？',
    scene(
      '1,2,3-三氯丙烷与足量氢氧化钠水溶液反应，三处氯都被替换。',
      '按一个分子标记含氯的位置。注意每条 C—Cl 键与碳链的连接处。',
      '一个氯换成一个羟基，同一位置消耗一份 OH⁻，另生成一份 NaCl。',
      '三个位置各反应一次。每摩尔原料消耗 3 mol NaOH，碳链不变。',
      (s) =>
        label(178, 22, s > 1 ? '水解后的三碳骨架' : 'NaOH 水溶液', teal, 16) +
        rep(3, (i) => {
          const x = 66 + 114 * i
          return (
            (i ? l(x - 92, 60, x - 21, 60, edge, 2.6) : '') +
            ion(x, 60, i === 1 ? 'CH' : 'CH₂', ink, 19) +
            l(x, 74, x, 98, s > 1 ? teal : edge, 2.5) +
            (s > 1 ? ion(x, 113, 'OH', teal, 18) : atom(x, 114, 'Cl', 15)) +
            (s === 1 ? mark(x, 114, 21) : s === 2 ? label(x, 158, '1 份碱', brick, 15) : '')
          )
        }) +
        (s === 3
          ? rep(3, (i) => p('M' + (46 + 114 * i) + ' 126v6h40v-6', brick, 1.75)) +
            label(180, 157, '1 + 1 + 1 = 3 mol', brick, 18)
          : '')
    ),
    scene(
      '溴乙烷在 NaOH 的乙醇溶液中加热，生成乙烯。沿着溴原子追踪去向。',
      '溴与碳相连。图中展开邻碳的一个氢，另外四个氢仍写在 CH₂ 中。',
      '邻碳失去一个氢，溴所在的碳断开 C—Br 键，两碳间形成双键。',
      '溴以 Br⁻ 留在反应液中。要检验它，应取反应后的液体。',
      (s) =>
        label(102, 25, s > 1 ? '乙烯' : '溴乙烷', edge, 16) +
        ion(48, 76, 'CH₂', ink, 18) +
        ion(158, 76, 'CH₂', ink, 18) +
        bond(71, 76, 135, 76, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.6) +
        (s < 2
          ? l(48, 90, 48, 118, edge, 2) +
            l(158, 90, 158, 116, edge, 2) +
            atom(48, 132, 'H') +
            atom(158, 132, 'Br', 16)
          : label(106, 135, '生成 H₂O', teal, 16)) +
        (s === 1 ? mark(158, 132, 22) + mark(48, 132, 18) : '') +
        vessel(279, 118, 104, 68, 0.65, 'water', s === 3 ? ion(53, 43, 'Br⁻', brick, 18) : '', false) +
        panel(217, 119, 124, 22, 'slate') +
        r(229, 124, 55, 11, ice) +
        r(236, 128, 39, 3, teal) +
        bead(321, 130, 8, 'ochre') +
        label(279, 162, '水浴加热', edge) +
        label(280, 28, 'NaOH / 乙醇', teal, 15) +
        (s > 1 ? ray(191, 95, 230, 94, brick) : '') +
        (s === 3 ? mark(280, 93, 21) : '')
    )
  )
  function alcohol(x, y, benzyl, oxidized = false) {
    return (
      phenyl(x, y, 30) +
      l(x + 30, y, x + 54, y, edge, 2.3) +
      (benzyl
        ? ion(x + 76, y, oxidized ? 'CH' : 'CH₂', edge, 17) +
          bond(x + 96, y, x + 120, y, oxidized ? 2 : 1, oxidized ? brick : edge, 5, 2.2)
        : '') +
      ion(x + (benzyl ? 139 : 74), y, oxidized ? 'O' : 'OH', brick, 17)
    )
  }
  duet(
    'C18-2',
    '比较苯环与羟基之间的连接',
    '顺着羟基的氧向碳骨架看。它直接连着芳环，还是先遇到一个亚甲基？',
    scene(
      '上方为苯酚，下方为苯甲醇。两份样品各加氯化铁溶液。',
      '从两个 OH 分别向左看，哪一个氧紧挨着苯环上的碳？',
      '上方是酚羟基，能与 Fe³⁺ 形成有色配合物。下方氧与侧链饱和碳连接。',
      '出现特征显色的是苯酚。苯甲醇虽然也有苯环，却属于醇。',
      (s) =>
        rep(2, (i) => {
          const y = 44 + 86 * i
          return (
            alcohol(46, y, !!i) +
            tube(306, y + 30, s === 3 && !i ? '#a981cd' : '#f6ecc4', 59, 37, 0.57) +
            (s ? focusBox(i ? 99 : 68, y - 19, i ? 110 : 74, 38, teal) : '') +
            (s > 1
              ? (i ? l(105, y + 12, 141, y + 12, blue, 2.8) : l(77, y, 99, y, teal, 3.8)) +
                label(248, y + 5, i ? '醇' : '酚', i ? blue : teal, 17)
              : '')
          )
        }) + label(310, 88, 'FeCl₃', edge, 14)
    ),
    scene(
      '从苯甲醇的侧链开始，参照乙醇被氧化为乙醛的过程。',
      '把碳上的一个氢和羟基上的氢分别画出。CuO 只参与题设的一步氧化。',
      '氧和与它相连的碳各失去一个氢，原有的 C—O 单键变成双键。',
      '苯环保留，侧链从 —CH₂OH 变为 —CHO，产物为苯甲醛。',
      (s) =>
        phenyl(54, 84, 40) +
        l(94, 84, 133, 84, edge, 2.4) +
        ion(154, 84, 'CH', ink, 18) +
        bond(175, 84, 220, 84, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.5) +
        atom(236, 84, 'O', 15) +
        (s < 2
          ? l(154, 70, 154, 43, edge, 2) +
            atom(154, 29, 'H') +
            l(251, 84, 286, 84, edge, 2) +
            atom(300, 84, 'H')
          : '') +
        (s === 1 ? mark(154, 29, 19) + mark(300, 84, 19) : '') +
        (s > 1 ? mark(198, 84, 17, teal) + label(202, 38, '各去一个 H', brick, 16) : '') +
        (s === 3 ? focusBox(132, 60, 126, 48, brick) + l(192, 110, 192, 132, brick, 1.7) : '') +
        label(184, 154, s === 3 ? 'C₆H₅CHO' : 'CuO，加热', s === 3 ? brick : edge, 17)
    )
  )
  // α-D-吡喃葡萄糖。开链投影从上至下依次为醛基、四个手性碳和羟甲基。
  function glucose(s) {
    const pts = [
      [136, 81],
      [111, 118],
      [56, 118],
      [29, 81],
      [56, 46],
      [111, 46],
    ]
    return (
      skeleton(pts, [], edge, 4, 2.5) +
      atom(111, 46, 'O', 12) +
      rep(5, (i) => {
        const [x, y] = pts[i],
          d = i === 2 || i === 4 ? -1 : 1
        return (
          l(x, y, x, y + d * (i === 0 || i === 3 ? 22 : 21), edge, 2) +
          ion(x, y + d * 30, i === 4 ? 'CH₂OH' : 'OH', teal, 14)
        )
      }) +
      (s ? label(147, 69, '1', brick, 14) + label(45, 49, '5', brick, 14) : '') +
      (s < 2
        ? label(238, 78, '溶液中', edge, 16) +
          label(238, 107, '环状占多数', teal, 16) +
          (s ? focusBox(91, 29, 68, 65) : '')
        : dash(112, 59, 140, 45, brick, 2) +
          equilibrium(160, 86, 207) +
          l(282, 27, 282, 145, edge, 2) +
          ion(282, 18, 'CHO', brick, 16) +
          ion(282, 157, 'CH₂OH', edge, 15) +
          rep(4, (i) => {
            const y = 44 + i * 28
            return (
              l(253, y, 311, y, edge, 2.2) +
              ion(235, y, i === 1 ? 'HO' : 'H', i === 1 ? teal : ink, 15) +
              ion(329, y, i === 1 ? 'H' : 'OH', i === 1 ? ink : teal, 15)
            )
          }) +
          (s === 3
            ? focusBox(253, 5, 57, 26) + label(199, 24, '银镜反应', brick, 14) + ray(251, 17, 235, 17, brick)
            : ''))
    )
  }
  duet(
    'C18-3',
    '乙醛和环状葡萄糖的银镜实验',
    '圈出乙醛里参加反应的部位。葡萄糖在水中的结构是否只限于图示的环状形式？',
    scene(
      '取 0.010 mol 乙醛，与足量银氨溶液完全反应。',
      '乙醛中只有一处 —CHO。先圈出与同一个碳直接相连的氧和氢。',
      '醛基氧化为羧酸盐时转移两个电子。每个 Ag⁺ 只接收一个电子。',
      '每摩尔乙醛析出两摩尔银。0.010 mol × 2 = 0.020 mol。',
      (s) =>
        ion(40, 84, 'CH₃', edge, 18) +
        l(63, 84, 91, 84, edge, 2.4) +
        atom(107, 84, 'C', 15) +
        bond(107, 69, 107, 42, 2, edge, 6, 2.2) +
        atom(107, 28, 'O', 14) +
        l(122, 84, 152, 84, edge, 2.4) +
        atom(166, 84, 'H', 13) +
        label(105, 140, '0.010 mol', edge, 16) +
        (s ? focusBox(83, 8, 102, 102, teal) : '') +
        tube(
          310,
          139,
          'water',
          114,
          61,
          0.89,
          s === 3 ? rep(2, (i) => p('M' + (i ? 26 : -26) + ' -73v46', gray, 4)) : ''
        ) +
        (s > 1
          ? rep(
              2,
              (i) =>
                react(196, 51 + i * 49, 276, 'e⁻', blue) +
                ion(310, 51 + i * 49, s === 3 ? 'Ag' : 'Ag⁺', edge, 16)
            )
          : '') +
        (s === 3 ? label(268, 161, '0.020 mol Ag', brick, 16) : '')
    ),
    scene(
      '水溶液中的葡萄糖以环状结构为主。图示其中的 α 型，省略碳上的氢。',
      '从环内的氧出发，分清与它连接的 1 号和 5 号碳。注意“多数”的含义。',
      '环氧与 1 号碳间的键可断开，形成少量含醛基的链状葡萄糖。',
      '链状分子发生银镜反应后，环链平衡继续向开链方向移动，补充醛基。',
      glucose
    )
  )

  // 七叶亭用共用一条边的两个六元环构造。左侧 6、7 位各连一个羟基，右侧为内酯。
  // 用同一组颜色追踪开环新生的羟基和原有的羟基。计量示意省略钠离子。
  function openedLactone(aromatic, final) {
    if (!aromatic)
      return (
        p('M41 75L75 95L110 75L145 95L179 75', edge, 2.5) +
        ion(30, 70, 'HO', teal, 17) +
        ion(199, 70, 'COO⁻', brick, 17) +
        label(110, 126, '开环后的碳链', edge) +
        focusBox(12, 53, 37, 33, teal) +
        focusBox(174, 53, 53, 33, brick) +
        label(290, 45, '酯键水解', edge, 15) +
        label(288, 73, '1 份碱', brick, 16) +
        label(287, 108, '醇羟基', teal, 15) +
        (final
          ? dash(31, 87, 31, 151, teal) +
            start(42, 156, '保留 OH', teal, 14) +
            label(263, 151, '合计 1 mol', brick, 17)
          : '')
      )
    const x = 77,
      y = 86,
      z = 38,
      pts = polygon(x, y, z)
    return (
      ring(x, y, z, [1, 3, 5], edge, edge) +
      rep(2, (i) => {
        const [u, v] = pts[i ? 4 : 5]
        return (
          l(u, v, u - 15, v + (i ? 9 : -9), edge, 2.2) +
          ion(u - 25, v + (i ? 14 : -14), final ? '⁻O' : 'HO', blue, 16)
        )
      }) +
      l(...pts[1], 135, 53, edge, 2.3) +
      ion(146, 48, final ? 'O⁻' : 'OH', teal, 16) +
      l(...pts[2], 148, 127, edge, 2.4) +
      bond(148, 127, 186, 105, 2, edge, 5, 2.2) +
      l(186, 105, 186, 79, edge, 2.4) +
      start(180, 74, 'COO⁻', brick, 16) +
      focusBox(129, 32, 34, 31, teal) +
      label(289, 34, '酯键水解', edge, 15) +
      label(289, 60, '1 份碱', brick, 16) +
      label(289, 95, '酚羟基', teal, 15) +
      (final
        ? rep(2, (i) => r(258 + i * 17, 104, 14, 8, blue)) +
          r(292, 104, 14, 8, teal) +
          r(315, 104, 14, 8, brick) +
          label(270, 147, '1 + 3 = 4 mol', brick, 17)
        : label(286, 121, '原有 2 + 新生 1', edge, 14)) +
      label(99, 158, final ? '完全反应后' : '开环计量示意', edge, 14)
    )
  }
  function lactone(s, aromatic) {
    if (s > 1) return openedLactone(aromatic, s === 3)
    const x = aromatic ? 152 : 97,
      y = 87,
      z = aromatic ? 39 : 51
    const pts = polygon(x, y, z, aromatic ? 6 : 5),
      [a, b] = pts
    const ox = xy(...b, aromatic ? 35 : 38, aromatic ? -30 : -18)
    return (
      (aromatic
        ? ring(x - Math.sqrt(3) * z, y, z, [1, 3, 5], edge, edge) +
          rep(2, (i) => {
            const [u, v] = xy(x - Math.sqrt(3) * z, y, z, i ? 150 : 210)
            return (
              l(u, v, u - 16, v + (i ? 10 : -10), edge, 2.2) + ion(u - 29, v + (i ? 15 : -15), 'HO', blue, 15)
            )
          })
        : '') +
      skeleton(pts, aromatic ? [2] : [], edge, 5, 2.3, edge, aromatic ? [4] : []) +
      atom(...a, 'O', 12) +
      bond(...b, ...ox, 2, edge, 5, 2.1) +
      atom(...ox, 'O', 12) +
      (s ? mark((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, aromatic ? 8 : 12) : '') +
      label(277, 98, aromatic ? '七叶亭' : '内酯示例', edge, 16)
    )
  }
  duet(
    'C18-4',
    '两类内酯开环后羟基的位置',
    '标出原有的羟基和内酯中的氧。开环后新增的羟基分别连在哪一种碳原子上？',
    scene(
      '示例为只含一个酯基的内酯，开环后羟基连在饱和碳上。',
      '标记羰基碳与环内氧之间的单键，观察这个氧另一侧连着哪种碳。',
      '酯键皂化消耗一份碱。开环新生的醇羟基不再按酚羟基计量。',
      '每摩尔该内酯只需 1 mol NaOH。产物是羟基羧酸的钠盐，图中省略 Na⁺。',
      (s) => lactone(s, false)
    ),
    scene(
      '七叶亭的苯环上原有两个羟基，右侧是含氧的内酯环。',
      '酯键断开后，原先在环内的氧还连着芳环，题设说明会再生一个酚羟基。',
      '先按开环计一份碱。再数两个原有酚羟基与一个新生酚羟基。图示只为计量，不表示反应顺序。',
      '酯键开环用 1 份碱，原有的两个和新生的一个酚羟基再用 3 份。每摩尔七叶亭共需 4 mol NaOH，图中省略 Na⁺。',
      (s) => lactone(s, true)
    )
  )
  function protect(s, benzyl) {
    return (
      rep(3, (i) => {
        const y = 30 + i * 56
        return (
          (i ? ray(27, y - 40, 27, y - 17, gray) : '') +
          bead(27, y, 11, i === 1 ? 'ochre' : 'jade') +
          (benzyl ? ion(81, y, 'Ar', edge, 17) : ion(84, y, 'HO—R', edge, 17)) +
          l(benzyl ? 98 : 115, y, 135, y, edge, 2) +
          ion(153, y, benzyl ? 'O' : i === 1 ? 'NH' : 'NH₂', teal, 17) +
          (benzyl || i === 1
            ? l(170, y, 200, y, edge, 2) +
              start(207, y + 5, i === 1 ? (benzyl ? 'CH₂C₆H₅' : 'Boc') : 'H', i === 1 ? brick : ink, 17)
            : '') +
          (s > 0 && i === 1 ? focusBox(130, y - 20, benzyl ? 170 : 121, 40) : '') +
          (s > 1 && i !== 1 ? mark(benzyl ? 213 : 153, y, benzyl ? 20 : 24, teal) : '')
        )
      }) +
      (s === 3
        ? ray(318, 86, 318, 124, teal) +
          dash(benzyl ? 236 : 174, 30, 318, 30, teal) +
          dash(318, 30, 318, 86, teal) +
          end(346, 149, benzyl ? '恢复酚羟基' : '恢复氨基', teal, 15)
        : '')
    )
  }
  duet(
    'C18-5',
    '路线中先引入再脱去的基团',
    '在起始物、中间体和产物中追踪同一个氮或氧。哪一段路线改变了它所连的基团？',
    scene(
      '同一骨架上有羟基和氨基。沿合成路线只追踪两处官能团，R 代表其余骨架。',
      '中间步骤出现 Boc。看它与哪个原子相连，再对照首尾两行。',
      '氨基上的一个氢被 Boc 取代后，氨基暂时变成氨基甲酸酯，氮的反应性降低。',
      '经后续步骤恢复 —NH₂。引入 Boc 是为了使氨基在中途不干扰目标反应。',
      (s) => protect(s, false)
    ),
    scene(
      'Ar 表示芳基。路线从 Ar—OH 出发，末段重新得到这一处 Ar—OH。',
      '从中间行的氧向右追踪，辨认它连接的苄基。',
      '中间体含有 Ar—O—CH₂C₆H₅，该处已成醚，暂时没有 O—H 键。',
      '游离酚羟基暂时消失，脱去苄基后恢复。判断时只比较这一处氧。',
      (s) => protect(s, true)
    )
  )
  function sugar(x, y, fruit = false, size = 21) {
    const points = polygon(x, y, size, fruit ? 5 : 6, fruit ? -90 : 0)
    return (
      p('M' + points.map((a) => a.join(' ')).join('L') + 'Z', fruit ? brick : teal, 2.5, fruit ? warm : fog) +
      bead(x, y, size * 0.54, fruit ? 'ochre' : 'jade')
    )
  }
  duet(
    'C19-1',
    '淀粉与两种二糖的水解终点',
    '分别拆开长链和两个二糖。题目要辨认生成物的种类，还是比较其中某一种的数量？',
    scene(
      '从淀粉分子取一段，六边形代表相同的糖单元。两端还可继续延伸。',
      '题目限定完全水解。先标出相邻糖单元之间的连接。',
      '水解过程中可以出现麦芽糖。它还含有糖苷键，可以继续水解。',
      '继续水解到单糖，所得单元均为葡萄糖。这里画的是直链片段。',
      (s) =>
        dash(9, 46, 350, 46, edge, 2) +
        rep(5, (i) => sugar(48 + 66 * i, 46)) +
        (s
          ? rep(4, (i) => l(76 + i * 66, 58, 86 + i * 66, 34, brick, 2.6)) +
            label(182, 90, '完全水解', teal, 15)
          : '') +
        (s === 2
          ? l(67, 129, 131, 129, edge, 2) +
            sugar(67, 129) +
            sugar(131, 129) +
            label(244, 135, '还能继续水解', brick, 15)
          : '') +
        (s === 3
          ? rep(5, (i) => sugar(48 + 66 * i, 122, false, 17)) + label(181, 163, '葡萄糖', teal, 16)
          : '')
    ),
    scene(
      '取等物质的量的蔗糖和麦芽糖，每行用一对相连的球代表一份二糖。',
      '两种二糖各取一份，均完全水解。此时还不知道单糖的种类。',
      '六边形代表葡萄糖，五边形代表果糖。蔗糖水解得到两种单糖，麦芽糖只得到一种。',
      '只圈出葡萄糖，蔗糖一份、麦芽糖两份，所求比值为 1∶2。',
      (s) =>
        rep(2, (i) => {
          const y = 43 + i * 75
          return (
            label(35, y + 5, i ? '麦芽糖' : '蔗糖', edge, 15) +
            l(87, y, 135, y, edge, 3) +
            bead(87, y, 16, 'slate') +
            bead(135, y, 16, 'slate') +
            (s ? react(161, y, 216, '水解') : '') +
            (s > 1 ? sugar(248, y) + sugar(315, y, !i) : '') +
            (s === 3 ? mark(248, y, 27) + (i ? mark(315, y, 27) : '') : '')
          )
        }) + (s === 3 ? label(180, 162, '葡萄糖　1∶2', brick, 16) : '')
    )
  )
  function glycine(s) {
    return s < 2
      ? rep(2, (i) => {
          const y = 46 + 83 * i
          return (
            ion(43, y, 'H₂N', teal, 18) +
            l(65, y, 105, y, edge, 2) +
            ion(130, y, 'CH₂', edge, 18) +
            l(152, y, 204, y, edge, 2.1) +
            atom(220, y, 'C', 14) +
            bond(220, y - 12, 220, y - 24, 2, edge, 5, 2) +
            ion(220, y - 31, 'O', brick, 14) +
            l(235, y, 271, y, edge, 2.1) +
            ion(291, y, 'OH', brick, 17)
          )
        }) + (s ? focusBox(266, 28, 52, 36) + focusBox(17, 110, 54, 36) + dash(276, 64, 60, 110, teal) : '')
      : ion(34, 80, 'H₂N', teal, 17) +
          l(55, 80, 75, 80, edge, 2.2) +
          ion(96, 80, 'CH₂', edge, 17) +
          l(117, 80, 140, 80, edge, 2.2) +
          atom(155, 80, 'C', 14) +
          bond(155, 65, 155, 41, 2, edge, 5, 2.2) +
          atom(155, 28, 'O') +
          l(170, 80, 190, 80, brick, 3.2) +
          ion(208, 80, 'NH', brick, 17) +
          l(226, 80, 241, 80, edge, 2.2) +
          ion(262, 80, 'CH₂', edge, 17) +
          l(281, 80, 292, 80, edge, 2.2) +
          ion(323, 80, 'COOH', teal, 17) +
          focusBox(135, 8, 92, 95) +
          label(183, 125, '肽键', brick, 15) +
          (s === 3
            ? mark(34, 80, 24, teal) +
              focusBox(291, 60, 64, 40, teal) +
              label(181, 156, '游离氨基和羧基各 1 个', teal, 16)
            : '')
  }
  duet(
    'C19-2',
    '一条二肽和两条肽链',
    '先试着把两分子甘氨酸连起来，再标出胰岛素两条链的端点。哪些位置能形成肽键？',
    scene(
      '把两分子甘氨酸上下排开，分别找出氨基和羧基。',
      '题设只形成一个肽键。沿虚线找出将要连接的两个官能团。',
      '羧基脱去 OH，氨基脱去 H。两者合成一分子水，中间形成 —CO—NH—。',
      '沿二肽从左走到右。左端留一个游离氨基，右端留一个游离羧基。',
      glycine
    ),
    scene(
      '成熟胰岛素的两条链分别有 21、30 个残基。一个小球代表一个残基。',
      '只数沿主链连接相邻残基的键，分别看每条链的起点和终点。图中略去二硫键。',
      '每条链的第一个残基前没有肽键。两条开链分别有 20 个和 29 个肽键。',
      '20 + 29 = 49。两条链之间的二硫键没有算在主链肽键内。',
      (s) =>
        rep(2, (i) => {
          const n = i ? 30 : 21,
            y = 49 + i * 66
          return (
            start(28, y - 18, (i ? 'B 链　30' : 'A 链　21') + ' 个残基', edge) +
            rep(n - 1, (j) =>
              l(27 + j * 10.5, y, 37.5 + j * 10.5, y, s > 1 ? brick : edge, s > 1 ? 3.7 : 2.2)
            ) +
            rep(n, (j) => bead(27 + j * 10.5, y, 4.1, i ? 'azure' : 'jade')) +
            (s ? mark(27, y, 9) + mark(27 + 10.5 * (n - 1), y, 9) : '') +
            (s > 1 ? end(335, y - 18, i ? '30 − 1 = 29' : '21 − 1 = 20', brick, 15) : '')
          )
        }) +
        (s === 3
          ? rep(2, (i) => span(27, 27 + 10.5 * (i ? 29 : 20), 64 + 66 * i, '', teal)) +
            label(183, 157, '共 49 个肽键', teal, 17)
          : '')
    )
  )
  function nucleotide(s, deoxy) {
    // 图上顶部为环氧，右上、右下、左下、左上依次是 1′、2′、3′、4′。
    const ringPts = [
      [139, 44],
      [191, 77],
      [171, 122],
      [108, 122],
      [88, 77],
    ]
    return (
      skeleton(ringPts, [], edge, 3, 2.5) +
      atom(139, 44, 'O', 13) +
      l(88, 77, 68, 44, edge, 2.1) +
      ion(59, 36, 'CH₂', edge, 16) +
      l(108, 122, 108, 144, edge, 2) +
      ion(108, 155, 'OH', teal, 15) +
      l(171, 122, 171, 144, edge, 2) +
      ion(171, 155, deoxy ? 'H' : 'OH', brick, 15) +
      (s > 1 || deoxy
        ? l(191, 77, 234, 52, teal, 2.4) +
          panel(233, 33, 115, 33, 'jade') +
          label(290, 55, deoxy ? '胸腺嘧啶' : '碱基', ink, 16) +
          l(40, 36, 29, 36, edge, 2) +
          ion(20, 36, 'O', brick, 15) +
          l(20, 46, 20, 82, edge, 2) +
          atom(20, 95, 'P', 14) +
          label(25, 128, '磷酸', edge, 14)
        : ion(20, 36, 'HO', teal, 14) +
          l(33, 36, 41, 36, edge, 2) +
          l(191, 77, 225, 53, edge, 2) +
          ion(241, 51, 'OH', teal, 15)) +
      (s
        ? ringAt(171, 122, 6, brick) +
          ringAt(108, 122, 6, teal) +
          (deoxy ? l(237, 72, 341, 72, teal, 2.2) : focusBox(37, 24, 45, 23, teal)) +
          label(201, 97, '1′', edge) +
          label(194, 124, '2′', brick) +
          label(91, 120, '3′', edge) +
          label(77, 91, '4′', edge) +
          label(90, 22, '5′', edge)
        : '') +
      (deoxy
        ? (s > 1 ? focusBox(152, 138, 39, 32) + label(276, 110, '脱氧核糖', brick, 16) : '') +
          (s === 3
            ? ray(276, 115, 276, 133, teal) +
              ray(290, 73, 290, 91, teal) +
              dash(191, 154, 247, 154, brick) +
              label(276, 152, 'DNA', teal, 19)
            : '')
        : label(270, 105, s === 3 ? '核糖核苷酸' : '核糖', teal, 16) +
          (s === 3 ? ray(269, 113, 269, 133) + label(269, 156, 'RNA 链', edge, 16) : ''))
    )
  }
  duet(
    'C19-3',
    '核酸片段中的戊糖',
    '从戊糖开始找相连的其他部分。再放大糖的 2′ 位，看看这个位置和碱基各给了什么线索。',
    scene(
      '先画核糖的五个碳。省略部分氢和连接基团，只展开需要辨认的部位。',
      '从环内氧右侧的碳开始编号。核糖的第 5 个碳在环外。',
      '在糖的 1′ 位连接碱基，5′ 位经氧连磷酸。图中 P 简写磷酸其余部分。',
      '这三部分组成核糖核苷酸。许多核糖核苷酸依次连接构成 RNA。',
      (s) => nucleotide(s, false)
    ),
    scene(
      '图示核酸中一个单元的局部。P 代表磷酸中与糖氧相连的部分，图中只展开要辨认的部位。',
      '2′ 位接 H，另有胸腺嘧啶。对照 3′ 位的 OH 看两处差别。',
      '2′ 位少一个氧，戊糖为脱氧核糖。胸腺嘧啶提供第二条线索。',
      '两条线索共同支持 DNA。仅凭磷酸基团不能区分 DNA 与 RNA。',
      (s) => nucleotide(s, true)
    )
  )

  function vinyl(s, styrene) {
    return (
      (s < 2
        ? p('M90 23H77V150H90M270 23H283V150H270', gray, 2.1) +
          label(298, 154, 'n', edge, 15) +
          l(43, 54, 101, 54, edge, 2.3) +
          l(236, 54, 317, 54, edge, 2.3)
        : '') +
      ion(124, 54, 'CH₂', edge, 19) +
      ion(216, 54, 'CH', edge, 19) +
      bond(148, 54, 196, 54, s > 1 ? 2 : 1, s > 1 ? teal : edge, 6, 2.7) +
      l(216, 69, 216, 88, edge, 2.3) +
      (styrene ? ring(216, 115, 27, [0, 2, 4]) : atom(216, 104, 'Cl', 15)) +
      (s ? focusBox(96, 34, 147, 40, teal) : '') +
      (s > 1 ? label(170, 24, '恢复双键', teal, 15) : '') +
      (s === 3
        ? ringAt(216, styrene ? 115 : 104, styrene ? 34 : 21, brick) +
          dash(147, 114, styrene ? 181 : 195, 114, brick) +
          label(99, 119, styrene ? '苯环保留' : 'CH₂=CHCl', brick, 17)
        : '')
    )
  }
  duet(
    'C20-1',
    '唱片材料和聚苯乙烯的链节',
    '把链节括号两端延伸出去。哪些碳在连续主链上，哪些原子或基团挂在主链旁？',
    scene(
      '唱片材料的重复链节中，氯接在主链的第二个碳上。',
      '沿穿过括号的键找出两个主链碳。氯原子在主链外。',
      '撤去与左右链节相连的键，让两个主链碳之间恢复双键。',
      '氯仍接在原来的碳上。单体为 CH₂=CHCl，氯乙烯。',
      (s) => vinyl(s, false)
    ),
    scene(
      '聚苯乙烯的主链旁连着苯环，括号表示链节的重复范围。',
      '横向找出与相邻链节连接的两个碳，再看苯环与主链有几处连接。',
      '从链节反推单体，两个主链碳间恢复双键，苯环中的键保持原样。',
      '单体是苯乙烯。加聚时改变的是苯环侧链上的碳碳双键。',
      (s) => vinyl(s, true)
    )
  )
  duet(
    'C20-2',
    '缩聚链的端基和酯键水解',
    '给相邻乳酸分子的连接处做记号。沿另一条聚酯主链走，哪一段结构夹在两个酯基之间？',
    scene(
      '把十个乳酸分子依次排开。每个小球代表一个带羟基和羧基的乳酸分子。',
      '缩合后仍为一条开链，两端分别保留羟基和羧基。',
      '数相邻小球间的接头。每新增一个酯键，就从相邻两个分子脱去一分子水。',
      '十个片段只需连接九次，脱去 9 分子水。若首尾再连，才会多一次缩合。',
      (s) =>
        label(180, 29, 'HOCH(CH₃)COOH  × 10', teal, 17) +
        (s
          ? l(27, 83, 333, 83, edge, 3) + label(27, 61, 'HO', teal, 15) + label(330, 61, 'COOH', brick, 15)
          : '') +
        rep(10, (i) => bead(27 + 34 * i, 83, 10, 'jade')) +
        (s > 1
          ? rep(9, (i) => {
              const x = 44 + 34 * i
              return point(x, 83, brick, 3.5) + dash(x, 90, x, 110, brick) + droplet(x, 119, 'water', 1)
            })
          : '') +
        (s === 3 ? p('M34 128v6h292v-6M180 134v8', teal, 1.8) + label(182, 159, '10 − 1 = 9', brick, 18) : '')
    ),
    scene(
      '截取聚酯主链的一段。把两个羰基展开，顺着主链从左读到右。',
      '只水解两侧标出的酯键。先确定哪些氧随中间的碳链一起保留。',
      '在两侧酰氧键处断开，中间片段的两个氧各接一个氢。',
      '补氢后的分子为 HOCH₂CH₂OH。两个端羟基都可参与缩聚。',
      (s) =>
        ion(149, 83, 'CH₂', edge, 18) +
        ion(211, 83, 'CH₂', edge, 18) +
        l(171, 83, 189, 83, edge, 2.1) +
        rep(2, (i) => {
          const x = i ? 265 : 95,
            d = i ? 1 : -1
          return (
            l(x - 15 * d, 83, x - 32 * d, 83, edge, 2.4) +
            atom(x, 83, 'O', 14) +
            (s < 2
              ? l(x + d * 14, 83, x + d * 39, 83, edge, 2.1) +
                atom(x + d * 54, 83, 'C', 14) +
                l(x + d * 68, 83, x + d * 86, 83, edge, 2.1) +
                bond(x + d * 54, 66, x + d * 54, 41, 2, edge, 5, 2.3) +
                atom(x + d * 54, 27, 'O') +
                (s === 1 ? l(x + d * 21, 97, x + d * 32, 69, brick, 3.1) : '')
              : l(x + d * 14, 83, x + d * 39, 83, teal, 2.4) +
                atom(x + d * 52, 83, 'H') +
                mark(x + d * 52, 83, 19, teal))
          )
        }) +
        (s > 1 ? label(180, 35, '两端各补一个 H', teal, 16) : '') +
        (s === 3
          ? rep(2, (i) => focusBox(19 + i * 224, 53, 98, 60, teal)) + label(180, 147, 'HOCH₂CH₂OH', brick, 18)
          : '')
    )
  )
})()
;
// contrasts-practice.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    ice,
    blue,
    sea,
    brick,
    orange,
    honey,
    plum,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    dash,
    dim,
    curve,
    xy,
    panel,
    cloud,
    vessel,
    tube,
    conical,
    bubbles,
    sediment,
    burette,
    droplet,
    bench,
    scene,
    duet,
    bead,
    mark,
    span,
    start,
    ray,
    rayAt,
    ringAt,
    point,
    cross,
    axes,
    darkSlate,
    powder,
    heat,
    weigh,
    port,
    atom,
    balls,
    ion,
    react,
    gridSalt,
    equilibrium,
    focusBox,
  } = duetChem

  duet(
    'C21-1',
    '称量沉淀和加热失重',
    '分别写下两次称量的对象。天平上哪些组分一直存在，哪些在沉淀或加热过程中改变了？',
    scene(
      '左盘称含杂质的二水合氯化钡，右盘称由样品中的钡得到的纯净干燥沉淀。',
      '左盘水合盐的摩尔质量为 244 g/mol，右盘硫酸钡为 233 g/mol。',
      '每个化学式单位都含一个钡。用 0.4660 除以 233，得到 0.002000 mol。',
      '质量条末端的橙色表示杂质。纯水合盐有 0.002000 × 244 = 0.4880 g，占原样品质量的 97.6%。',
      (s) =>
        rep(2, (i) => {
          const x = 67 + i * 225
          return (
            weigh(
              x,
              98,
              i ? '0.4660 g' : '0.5000 g',
              powder(0, -29, 54) + (!i ? bead(-8, -39, 4, 'sand') : '')
            ) +
            label(x, 25, i ? 'BaSO₄' : 'BaCl₂·2H₂O', edge, 16) +
            (s
              ? dash(x, 109, x, 116, teal) +
                l(x - 39, 136, x + 39, 136, teal, 1.4) +
                label(x, 131, i ? '233 g/mol' : '244 g/mol', teal, 15)
              : '')
          )
        }) +
        react(131, 74, 229, '沉淀') +
        (s === 3 ? r(24, 32, 250 * 0.976, 6, teal) + r(24 + 250 * 0.976, 32, 250 * 0.024, 6, brick) : '') +
        (s > 1
          ? ray(231, 102, 129, 102, blue) +
            label(181, 127, 'Ba　1∶1', brick, 14) +
            label(180, 160, s === 3 ? '0.4880 ÷ 0.5000 = 97.6%' : 'n(Ba) = 0.002000 mol', brick, 16)
          : '')
    ),
    scene(
      '纯水合盐 A·nH₂O 受热，只失去结晶水。条带总长代表加热前的总质量。',
      '失去的质量约占原来的 12%。无水部分 A 的摩尔质量为 262 g/mol。',
      '按一摩尔水合盐计算，水占 18n 克，整体是 262 + 18n 克。',
      '解得 n ≈ 1.98。结晶水数取最接近的整数 2。',
      (s) =>
        panel(30, 65, 300, 28, darkSlate) +
        r(294, 67, 36, 24, sea) +
        (s === 3
          ? rep(2, (i) => droplet(300 + 19 * i, 38, 'water', 1.16))
          : rep(3, (i) => curve((a) => [300 + i * 11 + 2 * Math.sin(a / 3), 53 - a], 0, 34, blue, 1.7, 20))) +
        t(156, 84, s ? 'A　262 g/mol' : '无水部分 A', white, 16, 'middle', 650) +
        (s ? label(246, 36, '约 12%', blue, 16) + ray(290, 61, 290, 28, blue) : '') +
        (s > 1 ? label(180, 125, '18n / (262 + 18n) ≈ 0.12', teal, 16) : span(30, 330, 107, '原质量')) +
        (s === 3 ? label(185, 156, 'n ≈ 1.98 → 2', brick, 17) : '')
    )
  )
  function kiln(x, y) {
    return g(
      x,
      y,
      crisp(
        r(-29, -70, 58, 68, edge) +
          r(-26, -67, 52, 62, '#c28257') +
          rep(
            5,
            (i) =>
              r(-26, -65 + i * 12, 52, 2, '#905946') +
              rep(3, (j) => r(-26 + (((i % 2) * 8 + j * 17) % 51), -63 + i * 12, 2, 10, '#844e34'))
          ) +
          panel(-21, -97, 42, 28, 'sand') +
          panel(-25, -103, 50, 8, 'slate') +
          panel(-35, -78, 70, 10, 'slate') +
          panel(-37, -8, 74, 9, 'slate') +
          f('M-19 -9V-36h5v-6h28v6h5v27Z', '#563d36') +
          heat(0, -13, 0.75)
      )
    )
  }
  duet(
    'C22-1',
    '燃料中的碳和窑炉中的两路碳源',
    '沿反应箭头追踪碳原子。各有几路碳源？最后要报告的是质量还是物质的量？',
    scene(
      '燃料里含 12 kg 碳，氧气充足。要按生成的二氧化碳实际质量报告。',
      '一个氧气分子含两个氧原子。对照反应前后的碳原子个数。',
      '每摩尔碳生成一摩尔二氧化碳。碳的摩尔质量为 12 g/mol，二氧化碳为 44 g/mol。',
      '12 kg × 44/12 = 44 kg。多出的 32 kg 来自氧气。',
      (s) =>
        atom(42, 76, 'C', 18) +
        ion(79, 76, '+', edge, 19) +
        balls(
          [
            [112, 76, 'O', 15],
            [157, 76, 'O', 15],
          ],
          [[0, 1, 2]]
        ) +
        react(185, 76, 226, '燃烧') +
        balls(
          [
            [245, 76, 'O', 14],
            [291, 76, 'C', 16],
            [337, 76, 'O', 14],
          ],
          [
            [0, 1, 2],
            [1, 2, 2],
          ]
        ) +
        label(43, 32, '12 kg', edge, 16) +
        (s ? mark(42, 76, 24) + mark(291, 76, 23) : '') +
        (s > 1
          ? r(33, 102, 30, 5, teal) +
            r(232, 102, 30, 5, teal) +
            r(262, 102, 80, 5, brick) +
            label(48, 125, '12 g/mol', teal, 15) +
            label(287, 125, '44 g/mol', teal, 15)
          : '') +
        (s === 3
          ? r(94, 102, 80, 5, brick) +
            label(134, 125, '32 g/mol', brick, 15) +
            label(181, 157, '12 × 44/12 = 44 kg', brick, 17)
          : '')
    ),
    scene(
      '石灰窑同时消耗石灰石和燃料。两路含碳物料都要沿气路追踪到回收装置之前。',
      '石灰石中 CaCO₃ 为 0.90 kmol，燃料碳为 0.60 kmol，均完全反应。',
      '分解与燃烧均按一个碳原子对应一个 CO₂ 计量，分别得到 0.90 和 0.60 kmol。',
      '汇合两路气体，回收前共有 1.50 kmol CO₂。',
      (s) =>
        kiln(178, 139) +
        cloud(169, 20, 0.85, '#b6ccca') +
        cloud(195, 10, 0.7, '#c2d7d4') +
        powder(52, 61, 59) +
        powder(52, 134, 59, 'slate') +
        label(54, 28, 'CaCO₃', edge, 16) +
        label(54, 105, '燃料碳', edge, 16) +
        ray(90, 51, 143, 79) +
        ray(90, 122, 142, 116, brick) +
        (s
          ? r(92, 85, 42, 5, teal) +
            r(92, 144, 28, 5, brick) +
            label(54, 78, '0.90 kmol', teal, 14) +
            label(54, 155, '0.60 kmol', brick, 14)
          : '') +
        port('M202 37H319V53') +
        label(286, 83, 'CO₂', edge, 18) +
        (s > 1
          ? r(232, 91, 60, 7, teal) + r(292, 91, 40, 7, brick) + label(283, 118, '0.90 + 0.60', teal, 15)
          : '') +
        (s === 3 ? dim(232, 127, 332, 127, teal, 3) + label(284, 149, '1.50 kmol', brick, 17) : '')
    )
  )
  function phProbe(x, s) {
    return g(
      x,
      0,
      vessel(0, 132, 90, 72, 0.65, 'water', '', false) +
        p('M-5 40H5V108Q0 117 -5 108Z', edge, 1.8, white) +
        r(-3, 73, 6, 25, '#bad5dd') +
        panel(-7, 40, 14, 20, 'slate') +
        panel(-34, 7, 68, 36, 'jade') +
        r(-28, 12, 56, 23, '#e3efe4') +
        label(0, 29, s > 1 ? '≈ 7' : 'pH', ink, 16)
    )
  }
  duet(
    'C23-1',
    '单次测量能支持怎样的结论',
    '记录仪器直接测到了什么，再圈出想判断的结论。两者之间还缺少什么证据？',
    scene(
      '两份无色盐溶液等浓度。酸度计只显示酸碱性，先保留两份未知读数。',
      '两份溶液分别是 KCl 和 NaNO₃，温度相同，均处在常温下。',
      '两种盐的离子都没有明显水解。常温下两杯溶液的 pH 都接近 7。',
      '读数相近，不能据此可靠区分。要另选能反映离子种类的检验。',
      (s) =>
        phProbe(70, s) +
        phProbe(286, s) +
        bench(133, 319, 18) +
        (s
          ? dim(118, 86, 239, 86, teal, 4) +
            dash(70, 86, 115, 86, teal) +
            dash(243, 86, 286, 86, teal) +
            label(69, 163, 'KCl', teal, 16) +
            label(286, 163, 'NaNO₃', teal, 16) +
            label(176, 111, '等浓度', edge)
          : '') +
        (s > 1 ? span(113, 243, 28, '近中性', teal, 18) : '') +
        (s === 3 ? l(109, 57, 245, 57, brick, 1.7) + label(177, 74, '难以区分', brick, 16) : '')
    ),
    scene(
      '用铁锅烹调后取一份菜样，研究人员在这份样品中检出少量铁。',
      '图中只有一份检测结果。原料、锅具、烹调后样品是三个不同的对象。',
      '若没有同种原料的对照，就不能把检出的铁唯一归因于锅具。',
      '这份样品含有可检出的铁。吸收与补铁效果还需要另外的证据。',
      (s) =>
        g(
          82,
          88,
          crisp(
            f('M-61 0h122v8h-6v10h-9v9h-10v8h-16v4h-40v-4h-16v-8h-10v-9h-9v-10h-6Z', ink) +
              f('M-56 2H56v6h-6v9h-8v8h-14v6h-56v-6h-14v-8h-8V8h-6Z', gray) +
              rep(14, (i) =>
                g(
                  -41 + ((i * 23) % 84),
                  -((i * 7) % 17),
                  r(-7, -4, 15, 8, [teal, pine, orange, honey][i % 4]),
                  i * 43
                )
              ) +
              panel(-64, -3, 128, 7, 'slate') +
              g(56, -1, panel(0, -5, 51, 10, 'sand'), -22)
          )
        ) +
        tube(302, 128, '#ecd9b6', 81, 43, 0.55) +
        react(189, 91, 268, '取样') +
        label(301, 30, '检出铁', teal, 16) +
        (s ? label(78, 40, '原料', teal, 15) + dash(78, 45, 78, 65) + label(81, 151, '铁锅', edge, 15) : '') +
        (s > 1
          ? dash(101, 35, 158, 35, teal) +
            p('M103 146H170V51', gray, 1.7, 'none', '5 3') +
            label(196, 40, '来源？', brick, 16)
          : '') +
        (s === 3 ? focusBox(266, 11, 73, 124, teal) + label(252, 157, '仅能确认样品含铁', brick, 15) : '')
    )
  )
  // 省略配位关系，用微粒数和价态代数和分别核算两种铁化合物。
  duet(
    'C24-1',
    '回收流程中铁和碲的价态',
    '先按化学式标出各元素的原子数。铁或碲的化合价总和是多少，平均到每个原子又是多少？',
    scene(
      '含铁组分从 Fe₂O₃ 变成 FeO(OH)。图中球只表示化学式中的组成。',
      '把 FeO(OH) 看成一个铁、一个 O²⁻ 和一个 OH⁻。两边各自电中性。',
      '左侧三个氧合计 −6，由两个铁平衡。右侧 O²⁻ 与 OH⁻ 合计 −3，由一个铁平衡。',
      '两边铁都为 +3 价，化合物改变并不必然伴随铁的价态改变。',
      (s) =>
        label(76, 29, 'Fe₂O₃', edge, 18) +
        label(284, 29, 'FeO(OH)', edge, 18) +
        react(153, 73, 207, '转化') +
        rep(2, (i) => atom(54 + 43 * i, 60, 'Fe', 16, 'sand')) +
        atom(284, 60, 'Fe', 16, 'sand') +
        rep(3, (i) => atom(35 + 41 * i, 104, s ? 'O²⁻' : 'O', 17, 'clay')) +
        atom(252, 104, s ? 'O²⁻' : 'O', 17, 'clay') +
        atom(313, 104, s ? 'OH⁻' : 'OH', 20, 'clay') +
        (s ? dim(17, 127, 134, 127, blue, 3) + dim(232, 127, 335, 127, blue, 3) : '') +
        (s > 1
          ? (s === 3
              ? rep(3, (i) => ringAt([54, 97, 284][i], 60, 18, brick))
              : focusBox(31, 38, 89, 43, teal) + focusBox(260, 38, 48, 43, teal)) +
            label(79, 151, s === 3 ? 'Fe　+3' : '2x − 6 = 0', brick, 17) +
            label(280, 151, s === 3 ? 'Fe　+3' : 'x − 2 − 1 = 0', brick, 17)
          : '')
    ),
    scene(
      '比较 Na₂Te 和 Na₂Te₂ 的化学式单位。上下两行钠的个数相同。',
      '每个钠计 +1。上行只有一个 Te，下行有两个 Te。图中用连线表示后一对碲。',
      '每行的两个钠合计 +2，余下部分总计 −2。下行的两个 Te 要共同分担。',
      'Te 的平均价态由 −2 升为 −1，氧化数升高，发生氧化。',
      (s) =>
        rep(2, (i) => {
          const y = 42 + i * 77
          return (
            label(42, y + 5, i ? 'Na₂Te₂' : 'Na₂Te', edge, 16) +
            rep(2, (j) => atom(107 + j * 46, y, s ? 'Na⁺' : 'Na', 17, 'azure')) +
            (i
              ? balls(
                  [
                    [210, y, 'Te', 17, 'iris'],
                    [259, y, 'Te', 17, 'iris'],
                  ],
                  [[0, 1]]
                )
              : atom(234, y, 'Te', 17, 'iris')) +
            (s ? dim(89, y + 22, 171, y + 22, blue, 3) : '') +
            (s > 1
              ? focusBox(185, y - 25, 98, 50) +
                label(318, y + 5, s === 3 ? (i ? '−1' : '−2') : '共 −2', brick, 15)
              : '')
          )
        }) +
        (s === 3
          ? ray(318, 59, 318, 97, brick) +
            dash(234, 94, 234, 144, plum) +
            label(180, 162, '每个 Te 平均升高 1 价', teal, 15)
          : '')
    )
  )
  function crystal(x, y, k = 1, blueSalt = true) {
    const c = blueSalt
      ? ['#175e86', '#328ac0', '#6ac4e7', '#acedfb']
      : ['#486e86', '#81a5b7', '#c2dfe3', '#f8ffff']
    return g(
      x,
      y,
      crisp(
        f('M-12 -6L0 -14L13 -6L10 8L-3 14L-14 5Z', c[0]) +
          f('M-10 -5L0 -12L10 -5L1 1Z', c[3]) +
          f('M-12 -3L0 3L-3 12L-12 4Z', c[1]) +
          f('M2 3L11 -3L8 7L-1 12Z', c[2]) +
          r(-6, -6, 7, 2, white)
      ),
      0,
      k
    )
  }
  duet(
    'C24-2',
    '过滤后的溶液与晶体表面',
    '先分清上清液、母液和晶体。哪一部分需要检测，哪一部分需要洗去，哪一部分要保留？',
    scene(
      '在 pH = 3 时过滤，取上清液检测其中的 Fe³⁺。固体与上清液分开观察。',
      '实验值为 2.7×10⁻⁶ mol/L。达标要求是不超过 1.0×10⁻⁵ mol/L。',
      '用 10⁻⁶ mol/L 作共同单位，在同一起点上标出 2.7 和上限 10。',
      '2.7 小于 10，所以残余铁离子浓度达标。不能由此推出滤渣已经洗净。',
      (s) =>
        vessel(64, 131, 90, 95, 0.77, '#f3f1db', sediment(4, 93, 82, 21, '#ae6038', '#89432a'), false) +
        label(62, 155, 'pH = 3', edge, 16) +
        p('M60 32V67L62 73H64L66 67V32Z', edge, 1.6, ice) +
        r(61, 45, 4, 22, '#f1df8d') +
        panel(57, 13, 12, 20, 'clay') +
        dash(85, 64, 145, 51) +
        start(150, 51, '上清液中的 Fe³⁺', edge, 16) +
        (s === 1
          ? l(162, 98, 322, 98, light, 1.6) +
            focusBox(31, 56, 65, 36, teal) +
            label(242, 89, '实测　2.7×10⁻⁶', teal, 16) +
            label(242, 122, '上限　1.0×10⁻⁵', brick, 16) +
            label(241, 150, '单位　mol/L', gray)
          : '') +
        (s > 1
          ? l(135, 101, 335, 101, edge, 2.2) +
            r(135, 92, 54, 9, teal) +
            label(136, 123, '0', edge) +
            point(189, 101, teal, 4.8) +
            label(189, 84, '2.7', teal, 15) +
            l(335, 79, 335, 110, brick, 2.5) +
            label(335, 73, '10', brick, 15) +
            (s === 3 ? span(189, 335, 113, '', teal) + point(335, 101, brick, 4) : '') +
            label(247, 143, s === 3 ? '2.7 < 10，达标' : '单位　10⁻⁶ mol/L', s === 3 ? teal : edge, 15)
          : '')
    ),
    scene(
      '蓝色五水硫酸铜晶体表面附有母液。现在必须用水洗涤。',
      '已知温度越高，溶解度越大。图线只表示变化趋势，没有给出具体数值。',
      '看低温端的溶解度，再比较接触水量。低温、少量的水可减少溶解损失。',
      '用少量冷水分次快速洗涤，让母液流走，并缩短晶体与水的接触时间。',
      (s) =>
        p('M14 94L78 138L142 94Z', edge, 2.3, ice) +
        p('M23 94L78 130L133 94Z', gray, 1.5, ivory) +
        rep(5, (i) => crystal(43 + 17 * i, 98, 0.7)) +
        rep(3, (i) => crystal(61 + 17 * i, 109, 0.72)) +
        crystal(78, 119, 0.65) +
        l(77, 138, 77, 159, edge, 5) +
        label(77, 27, 'CuSO₄·5H₂O', edge, 16) +
        (s
          ? axes(182, 119, 342, 24, '温度', '溶解度', 33, 23) + p('M182 102Q266 99 333 41', teal, 2.7)
          : '') +
        (s > 1 ? mark(205, 100, 11) + label(245, 77, '低温', brick, 14) + droplet(77, 63) : '') +
        (s === 3 ? droplet(53, 51) + droplet(102, 46) + label(209, 161, '少量冷水，分次快洗', teal, 15) : '')
    )
  )
  duet(
    'C24-3',
    '热母液与过饱和溶液',
    '标出两杯溶液中目标盐的位置。哪一杯已经有固体，它是不是想要的晶体？',
    scene(
      '热母液中已有固态杂盐，目标盐仍溶在热溶液中。',
      '降温时目标盐也易析出。先区分此刻的固体和溶液，再想下一步操作。',
      '趁热过滤，杂盐留在滤纸上，溶解的目标盐随热液通过。',
      '先保留热滤液，再冷却使目标盐析晶。过早降温可能混入固体杂盐。',
      (s) =>
        vessel(65, 116, 100, 79, 0.73, '#cbe8e3', sediment(6, 76, 88, 13, '#cfb07a', '#966e4b'), false) +
        heat(64, 156) +
        rep(3, (i) => p('M' + (36 + 26 * i) + ' 30q8 -5 1 -10t2 -10', gray, 1.4)) +
        (s < 2
          ? label(242, 65, '热母液', teal, 16) +
            label(245, 113, '已析出的杂盐', brick, 15) +
            (s ? dash(100, 74, 205, 61, teal) + dash(83, 109, 186, 108, brick) : '')
          : react(126, 80, 207, '趁热过滤') +
            vessel(278, 154, 101, 56, 0.48, '#cbe8e3', '', false) +
            p('M211 22H339L282 73V103L272 108V73Z', edge, 2, ice) +
            p('M225 29H325L277 68Z', gray, 1.4, ivory) +
            powder(277, 48, 45, 'sand') +
            droplet(277, 116) +
            (s === 3
              ? label(279, 145, '留滤液', teal, 15) +
                label(161, 145, '再降温', brick, 15) +
                ray(223, 141, 195, 141, brick)
              : ''))
    ),
    scene(
      '洁净的明矾过饱和溶液，静置后仍然澄清。图中小点示意分散的溶质。',
      '不再需要除去固体杂质。观察溶液里有没有可供晶体继续生长的表面。',
      '过饱和并不保证立刻成核。少量同种晶体可提供有序的表面。',
      '加入少量明矾晶种后，溶质可在表面继续排列，晶体逐渐长大。',
      (s) =>
        vessel(
          87,
          144,
          136,
          108,
          0.77,
          '#ceeae9',
          rep(28, (i) =>
            dot(12 + ((i * 31 + i * i * 7) % 110), 33 + ((i * 11 + i * i * 3) % 66), 2, '#619d9e')
          ),
          false
        ) +
        bench(144, 156, 9) +
        (s > 1
          ? crystal(85, 105, s === 3 ? 1.8 : 0.75, false) +
            dash(103, 106, 202, 84) +
            ringAt(265, 83, 58, gray) +
            gridSalt(239, 57, 4, 4, 17, 'azure', 'slate', 6) +
            (s === 3
              ? label(265, 162, '晶种表面生长', teal, 15) +
                rep(4, (i) => rayAt(...xy(85, 105, 43, i * 90 - 45), 16, i * 90 + 135, teal))
              : '')
          : label(265, 65, '已过饱和', edge, 16) +
            (s ? label(265, 103, '仍无晶体', blue, 16) + mark(85, 107, 25, gray) : ''))
    )
  )

  function scrub(s) {
    return (
      p('M152 41V51L129 67V133L135 140H225L231 133V67L208 51V41Z', edge, 2.1, ice) +
      r(131, 88, 98, 45, '#c9eded') +
      r(136, 132, 88, 6, '#b7e4e2') +
      l(131, 88, 229, 88, teal, 1.3) +
      r(136, 73, 3, 52, white) +
      panel(147, 34, 66, 13, 'sand') +
      port('M53 24H163V126') +
      port('M197 68V24H303') +
      ray(64, 24, 105, 24) +
      ray(243, 24, 285, 24) +
      bubbles(173, 124, 6) +
      label(35, 53, 'CO₂ +', edge, 15) +
      label(85, 53, 'HCl', edge, 15) +
      (s
        ? label(278, 48, '尽量保留', teal, 14) + label(277, 75, 'CO₂', teal, 16) + focusBox(67, 33, 37, 28)
        : '') +
      (s > 1
        ? start(17, 94, 'H⁺ + HCO₃⁻', brick, 15) +
          ray(60, 102, 60, 129, brick) +
          start(18, 146, 'H₂O + CO₂', teal, 15)
        : '') +
      (s === 3
        ? bubbles(199, 120, 6) +
          dash(215, 95, 253, 96, teal) +
          start(259, 101, '新生 CO₂', teal, 14) +
          label(221, 161, '饱和 NaHCO₃ 溶液', brick, 16)
        : '')
    )
  }
  duet(
    'C25-1',
    '混合气除杂与吸收后的称量',
    '沿气流和物料流追踪目标物。第一步想让谁通过，最后的称量物又来自哪种气体？',
    scene(
      '含少量 HCl 的 CO₂ 由长管进入洗气液，经液面上方的短管排出。',
      '先定清目标。除去 HCl，同时尽量让原来的 CO₂ 通过。',
      'HCl 溶入水后提供 H⁺，与 HCO₃⁻ 反应生成水和二氧化碳。',
      '可选饱和 NaHCO₃ 溶液。它又产生一部分 CO₂，不能直接用出口总量反推原量。',
      scrub
    ),
    scene(
      '气样中的 H₂S 先全部变为 CuS，再定量转为 CuO。图示物料关系，未画密闭系统与尾气处理。',
      '扣掉坩埚后为 1.584 g。题给 CuO 的摩尔质量是 80 g/mol。',
      '第一步追踪硫，第二步追踪铜。每一步的物质的量之比都是 1∶1。',
      '沿两次一一对应反推，H₂S 有 1.584 ÷ 80 = 0.0198 mol。',
      (s) =>
        label(42, 42, 'H₂S', edge, 17) +
        vessel(61, 130, 78, 60, 0.64, 'cu', sediment(7, 57, 64, 11, ink, gray) + bubbles(39, 45, 3), false) +
        port('M14 58H55V108') +
        label(62, 154, 'CuS', edge, 16) +
        react(113, 96, 211, '转化') +
        weigh(
          282,
          115,
          '1.584 g',
          p('M-30 -48H30L20 -30H-20Z', edge, 2, ivory) +
            powder(0, -34, 37, ['#11181b', '#12191b', '#253236', '#303c40', '#202c30', '#394749'])
        ) +
        label(283, 43, 'CuO', edge, 17) +
        (s
          ? dash(282, 123, 282, 130, teal) +
            // 沿显示屏外沿画框，避免压住质量单位 g 的下伸笔画。
            focusBox(236, 98, 74, 22, ivory) +
            label(285, 146, '80 g/mol', teal, 15)
          : '') +
        (s > 1
          ? dash(69, 35, 122, 25, blue) +
            dash(201, 56, 257, 40, brick) +
            label(158, 30, 'S　1∶1', blue, 15) +
            label(159, 61, 'Cu　1∶1', brick, 15)
          : '') +
        (s === 3 ? ray(212, 119, 112, 119, brick) + label(164, 152, '0.0198 mol', brick, 16) : '')
    )
  )
  duet(
    'C25-2',
    '直接滴定与剩余量回算',
    '从滴定管向前追溯，标准液用量对应待测物，还是对应样品反应后剩余的试剂？',
    scene(
      '测钢中硫，滴定用去标准液 10.00 mL。滴定管旁给出浓度。',
      '体积换成 0.01000 L。题给 1 mol IO₃⁻ 对应 3 mol S。',
      '由浓度乘体积得 n(IO₃⁻) = 2.000×10⁻⁵ mol，再乘三得到硫的物质的量。',
      '乘以 32 g/mol 得到 0.001920 g，换算为 1.920 mg。',
      (s) =>
        burette(50, 7, 80, 0.45, true) +
        conical(50, 162, '#e9d6a2', 0.84) +
        start(86, 28, '0.002000 mol/L', edge, 16) +
        start(86, 58, s ? '10.00 mL = 0.01000 L' : '10.00 mL', teal, 16) +
        (s
          ? atom(111, 101, 'IO₃⁻', 20, 'iris') +
            react(141, 101, 204, s > 1 ? '×3' : '对应') +
            rep(3, (i) => atom(230 + i * 41, 101, 'S', 15))
          : '') +
        (s > 1
          ? dim(214, 123, 328, 123, teal, 3) +
            (s === 3 ? ray(198, 123, 198, 133, brick) + label(286, 32, '32 g/mol', brick, 15) : '') +
            label(214, 155, s === 3 ? 'm(S) = 1.920 mg' : 'n(S) = 6.000×10⁻⁵ mol', brick, 16)
          : '')
    ),
    scene(
      '甲乙两份水样体积相同。初加氧化剂等量且过量，再滴定剩余氧化剂释放的碘。',
      '同一种滴定液分别用去 15 mL、10 mL。条长按体积画出，起点相同。',
      '用去的滴定液越多，表示原先剩余的氧化剂越多。初始量相同，消耗量与剩余量此消彼长。',
      '乙剩余的氧化剂更少，所以水样自身的耗氧量更大。',
      (s) =>
        label(48, 18, '等体积水样', edge, 14) +
        (s
          ? label(212, 18, '硫代硫酸钠滴定液用量', plum, 14)
          : label(165, 18, '等量氧化剂', edge, 14) + label(285, 18, '滴定液用量', plum, 14)) +
        rep(2, (i) => {
          const y = 53 + i * 60,
            volume = i ? 10 : 15,
            w = volume * 10
          return (
            label(20, y + 5, i ? '乙' : '甲', edge, 16) +
            conical(59, y + 20, '#c2e7ec', 0.62) +
            (s
              ? panel(98, y - 13, w, 26, 'iris')
              : ray(92, y, 120, y, edge) +
                droplet(145, y, '#eaaa36', 1.15) +
                label(179, y + 5, '过量', teal, 14) +
                ray(209, y, 238, y, edge)) +
            label(s ? 137 + w : 285, y + 5, volume + ' mL', edge, 16)
          )
        }) +
        (s > 1
          ? dash(98, 30, 98, 136, edge) +
            dim(198, 83, 248, 83, teal, 4) +
            label(295, 88, '多用 5 mL', teal, 14)
          : '') +
        (s === 3
          ? mark(20, 113, 14) + label(185, 159, '乙剩得少，耗氧量大', brick, 16)
          : s === 0
            ? label(180, 159, '用同一种滴定液测定释放的碘', plum, 14)
            : '')
    )
  )
  duet(
    'C25-3',
    '从颜色变化判断证据的范围',
    '从样品或制气瓶一路追到显色试剂。观察到的颜色变化，能唯一指向某种物质吗？',
    scene(
      '水果提取液与新制 Cu(OH)₂ 在碱性条件下加热，管底出现砖红色沉淀。',
      '原液颜色干扰已排除。区分新制试剂的颜色和加热后固体的颜色。',
      '砖红色固体通常为 Cu₂O，铜从 +2 降为 +1，说明样品中有成分能还原试剂。',
      '能确认有还原性成分。多种还原糖和其他物质也会产生这一现象。',
      (s) =>
        tube(58, 124, '#d5f0fa', 101, 47, 0.67, sediment(-17, -11, 34, 32, '#62bcde', blue)) +
        react(98, 73, 187, '加热') +
        heat(142, 117, 0.82) +
        tube(232, 124, '#fff3d4', 101, 47, 0.67, sediment(-17, -10, 34, 25, '#c85936', '#8c422b')) +
        (s
          ? rep(2, (i) => focusBox(28 + i * 174, 88, 60, 41, i ? brick : blue)) +
            label(56, 150, 'Cu(OH)₂', edge, 16) +
            label(230, 150, s > 1 ? 'Cu₂O' : '砖红色', brick, 16)
          : '') +
        (s > 1
          ? dash(259, 90, 288, 78, brick) +
            label(303, 50, 'Cu', edge, 15) +
            label(303, 77, '+2 → +1', brick, 15)
          : '') +
        (s === 3 ? point(232, 106, brick, 4) + label(306, 113, '有还原性', teal, 14) : '')
    ),
    scene(
      '大理石和稀盐酸制得的气体通入酸性高锰酸钾溶液，讨论褪色能说明什么。',
      '先辨认紫色来自哪种粒子，再单独考虑二氧化碳里碳的氧化数。',
      'CO₂ 中的碳已经是 +4 价，不能再把电子交给高锰酸根。',
      '褪色不能用于证实 CO₂。若确有褪色，应排查夹带杂质或其他还原性气体。',
      (s) =>
        conical(57, 132, 'acid', 1.12, powder(0, -3, 38)) +
        panel(42, 47, 30, 12, 'sand') +
        tube(278, 136, 'perm', 106, 58, 0.6, bubbles(-4, -24, 6, '#edd8f3')) +
        port('M57 49V17H267V114') +
        label(58, 157, '大理石 + 稀盐酸', edge, 13) +
        label(276, 159, '酸性 KMnO₄', plum, 14) +
        (s
          ? dash(152, 19, 152, 32, gray) +
            dash(309, 23, 298, 89, plum) +
            ion(152, 45, 'CO₂', edge, 16) +
            ion(309, 17, 'MnO₄⁻', plum, 14)
          : '') +
        (s > 1
          ? label(151, 79, 'C　+4', brick, 16) + ray(189, 72, 233, 72, gray) + cross(212, 72, 8, brick)
          : '') +
        (s === 3 ? focusBox(98, 92, 133, 40, teal) + label(166, 118, '另查还原性杂质', teal, 15) : '')
    )
  )

  duet(
    'C26-1',
    '钠的占位与锂离子空位',
    '把平均占位和局部替换分别记在图旁。换算到题设的份数后，总正电荷怎样核对？',
    scene(
      'NaₓWO₃ 中钠的平均占位数 x 为 0.70。上排用十个位置表示平均占位比例，下排按一个化学式单位计。',
      '十个单位含七个钠。回到一个化学式单位，Na 为 +1，O 为 −2，W 的平均价态待定。',
      '把每种元素对一个化学式单位的贡献相加。氧共 −6，钠贡献 +0.70。',
      '由 0.70 + v(W) − 6 = 0 得 +5.30。这是平均值。',
      (s) =>
        label(33, 37, 'Na', edge, 16) +
        rep(10, (i) => {
          const x = 72 + i * 29
          return i < 7 ? atom(x, 32, 'Na', 12, 'ochre') : ringAt(x, 32, 10, gray)
        }) +
        atom(95, 91, 'W', 21) +
        rep(3, (i) => atom(189 + 53 * i, 91, s ? 'O²⁻' : 'O', 18, 'clay')) +
        (s ? dim(59, 49, 259, 49, teal, 3) + label(175, 66, '7 / 10 = 0.70', teal, 15) : '') +
        (s > 1
          ? dim(171, 114, 313, 114, brick, 3) +
            (s === 3 ? mark(95, 91, 24, brick) : '') +
            label(181, 146, s === 3 ? 'v(W) = +5.30' : '0.70 + v(W) − 6 = 0', brick, 18)
          : '')
    ),
    scene(
      '在固态电解质中用两个 Ce⁴⁺ 替换两个 La³⁺，图中只列发生变化的局部位点。',
      '氧含量、其余元素的价态都固定。只允许通过 Li⁺ 的空位补偿。',
      '每个取代位点从 +3 变成 +4，两处共多出两个单位正电荷。',
      '空出两个原来被 Li⁺ 占据的位置，少两个正电荷，正好抵消变化。',
      (s) =>
        rep(2, (i) => {
          const x = 54 + i * 83
          return (
            atom(x, 35, 'La³⁺', 21, 'azure') +
            ray(x, 61, x, 107) +
            atom(x, 133, 'Ce⁴⁺', 21, 'iris') +
            (s > 1 ? bead(x - 14, 83, 5.5, 'ochre') + label(x + 23, 87, '+1', brick, 15) : '')
          )
        }) +
        dash(183, 17, 183, 152, light, 1.5) +
        (s
          ? label(266, 30, 'Li⁺ 占位示意', edge, 15) +
            rep(4, (i) => {
              const x = 227 + (i % 2) * 76,
                y = 68 + Math.floor(i / 2) * 49
              return s === 3 && i >= 2
                ? ringAt(x, y, 17, gray) + cross(x, y, 7, brick)
                : atom(x, y, 'Li⁺', 16, 'jade')
            })
          : '') +
        (s === 3 ? label(267, 156, '2 处空位', brick, 16) : '')
    )
  )
  function pathsToBalance(s) {
    return (
      (s < 2
        ? label(180, 23, '两次实验均达到平衡', edge, 15)
        : axes(36, 136, 337, 16, '时间', '反应物转化率', 40, 25)) +
      (s < 2
        ? rep(2, (i) => {
            const y = 61 + i * 48
            return (
              (s ? focusBox(157, y - 15, 111, 30, i ? blue : teal) : '') +
              label(
                212,
                y + 4,
                s ? (i ? '换催化剂后' : '换催化剂前') : '实验' + (i ? '乙' : '甲'),
                i ? blue : teal,
                15
              ) +
              bead(80, y, 13, i ? 'azure' : 'jade') +
              dash(100, y, 143, y, i ? blue : teal, 2)
            )
          }) +
          label(303, 91, '终值？', edge, 15) +
          label(180, 152, s ? '温度、压强、投料相同' : '比较最终组成', edge, 15)
        : rep(2, (i) =>
            curve(
              (u) => [36 + u, 136 - 91 * (1 - Math.exp(-u / (i ? 42 : 22)))],
              0,
              279,
              i ? blue : teal,
              2.75,
              110,
              i ? '6 3' : 'none'
            )
          ) +
          dash(37, 45, 320, 45, gray) +
          label(248, 32, '同温，K 不变', brick, 15)) +
      (s === 3 ? label(210, 102, '同一平衡组成', teal, 17) + mark(311, 45, 12) : '')
    )
  }
  duet(
    'C26-2',
    '更换催化剂与改变压强',
    '先找出两次比较的终点，再核对催化剂、温度和压强。各题允许改变哪些条件？',
    scene(
      '同一体系中有两条并行可逆反应。比较换催化剂前后，两次都等到平衡。',
      '温度、压强、投料相同，没有新增反应。两种颜色表示两次实验。',
      '两反应的平衡常数均不变，物料约束也相同。曲线示意同一反应物可能以不同速率接近平衡。',
      '达到平衡所需时间可以不同，最终组成相同。短时间测得的转化率不一定代表终值。',
      pathsToBalance
    ),
    scene(
      '二氧化硫与氧气可逆反应生成三氧化硫，正向放热。球只用来计数气体分子。',
      '按反应式取两份 SO₂、一份 O₂，与产物侧的两份 SO₃ 作比较。',
      '反应物气体合计三份，产物气体两份。恒温压缩有利于气体总物质的量减少的方向。',
      '恒温压缩使平衡右移，提高 SO₂ 平衡转化率。是否加压还要考虑能耗。',
      (s) =>
        rep(2, (i) => atom(43 + 59 * i, 73, 'SO₂', 21, 'ochre')) +
        atom(75, 126, 'O₂', 19, 'clay') +
        equilibrium(146, 96, 220) +
        label(183, 77, '放热', brick, 15) +
        rep(2, (i) => atom(265 + 59 * i, 96, 'SO₃', 22, 'jade')) +
        (s
          ? focusBox(15, 42, 117, 111, teal) +
            focusBox(238, 64, 113, 60, blue) +
            label(77, 28, s > 1 ? '3 份气体' : '2SO₂ + O₂', edge, 17) +
            label(292, 28, s > 1 ? '2 份气体' : '2SO₃', edge, 17)
          : '') +
        (s > 1 ? ray(139, 132, 232, 132, brick) : '') +
        (s === 3
          ? rep(3, (i) => r(142 + 26 * i, 32, 22, 8, i === 2 ? brick : teal)) +
            rep(2, (i) => r(142 + 26 * i, 46, 22, 8, teal)) +
            label(227, 160, '恒温压缩，右移', brick, 16)
          : '')
    )
  )
})()
;
// pairs.js
'use strict'
const pairOrders = [
  [1, 0, 2],
  [0, 1, 2],
  [2, 0, 1],
  [0, 2, 1],
  [2, 1, 0],
  [1, 2, 0],
]
function blankPair(previous = {}) {
  return {
    answers: [-1, -1, -1],
    weak: previous.weak || 0,
    rounds: previous.rounds || 0,
    best: previous.best || 0,
    day: today(),
    seed: Math.floor(Math.random() * 216),
  }
}
function validPairs(entries) {
  if (entries === undefined) return true
  if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return false
  return Object.entries(entries).every(
    ([id, x]) =>
      comparisons[id] &&
      x &&
      ['weak', 'best', 'rounds', 'day', 'seed'].every((k) => Number.isSafeInteger(x[k]) && x[k] >= 0) &&
      x.weak < 8 &&
      x.best <= 3 &&
      x.seed < 216 &&
      Array.isArray(x.answers) &&
      x.answers.length === 3 &&
      x.answers.every((n) => [-1, 0, 1, 2].includes(n)) &&
      (x.answers[2] === -1 || (x.answers.every((n) => n !== -1) && x.rounds > 0))
  )
}
function pendingComparisons() {
  const list = []
  for (const [id, rec] of Object.entries(db.pairs)) {
    const pair = comparisons[id],
      s = pair?.s
    if (s?.sub !== ss() || !rec.weak) continue
    pair.tasks.forEach((task, i) => {
      if (rec.weak & (1 << i))
        list.push({
          key: id + '~pair' + i,
          code: s.code,
          day: rec.day,
          kind: '真题对读',
          title: pairCaptions[id]?.[i] || task.caption,
          text: task.prompt,
          s,
          task,
          i,
          pair,
        })
    })
  }
  return list
}
// Notebook attempts clear a misconception independently. Never rewrite an earlier score.
function correctComparison(pair, i, k) {
  const rec = db.pairs[pair.id]
  if (!rec) return
  logStudy('check', k === pair.tasks[i].key, 1, pair.s.sub)
  if (k === pair.tasks[i].key) rec.weak &= ~(1 << i)
  rec.day = today()
  save()
}
function pairProgress(id) {
  const rec = db.pairs[id]
  const read = rec?.answers.filter((n) => n !== -1).length || 0
  return rec?.weak
    ? '待辨析'
    : read > 0 && read < 3
      ? '继续 ' + read + '/3'
      : rec?.rounds
        ? '已完成'
        : '未开始'
}
// 原题中有些小标题是解题后的概括。练习时只展示实验对象或情境。
const pairCaptions = {
  'C01-1': ['雾中光路', '隔绝空气加热竹材'],
  'C02-4': ['NO 与 N₂O', 'NO₂ 与 N₂O₄'],
  'C03-2': ['不锈钢材料', '冰刀刃的硬度'],
  'C06-3': ['A 和 B 的转化', '二氧化碳参与反应'],
  'C08-2': ['原料与浸出残渣', '分段制取硫酸'],
  'C09-3': ['量热杯的杯壁', '碳酸钠固体'],
  'C10-2': ['氢气与碘', '丙烷与二氧化硫'],
  'C11-3': ['磷酸二氢钠溶液', '吸收氯气后的溶液'],
  'C11-4': ['滴入氢氧化钠溶液', '溶液中的 B 和 BH⁺'],
  'C13-2': ['氧与氟', '镁与铝'],
  'C15-5': ['铂配合物', '铁配离子'],
  'C16-2': ['分子离子峰', '核磁共振氢谱'],
  'C17-1': ['支链烷烃', '核对模型标牌'],
  'C17-3': ['振荡后分层', '苯与液溴'],
  'C18-3': ['乙醛与银氨溶液', '水溶液中的葡萄糖'],
  'C18-4': ['一种内酯', '七叶亭'],
  'C18-5': ['氨基和羟基并存', '芳基上的含氧基团'],
  'C20-1': ['唱片材料', '带苯环的链节'],
  'C23-1': ['酸度计鉴别盐', '烹调后的菜样'],
  'C25-2': ['钢样中硫的质量', '两份水样的耗氧量'],
  'C26-2': ['更换催化剂', '改变生产条件'],
}
function pairQuestion(pair, i, ready) {
  const text = pair.tasks[i].prompt
  // 乙题有时会写出甲题要辨认的材料类别或电子排布。双答后恢复原文。
  if (ready || i !== 1) return text
  if (pair.id === 'C03-2') return text.replace('合金钢', '钢材')
  if (pair.id === 'C13-1') return '从甲题的基态 Fe 原子出发。' + text.slice(text.indexOf('。') + 1)
  return text
}
function pairHeading(pair) {
  return pairStudyOpen(pair.id) ? pair.title : comparisonPlates[pair.id].neutral
}
function pairLessonName(s) {
  // 甲题要求判断材料类别，双答前列表、搜索和课程入口都使用中性名称。
  return s.id === 'C03-2' && !pairStudyOpen(s.id) ? '材料成分与选材' : s.name
}
function pairDoor(s) {
  const pair = comparisons[s.id]
  if (!pair) return ''
  return btn(
    `<span><small>真题对读　·　${pairProgress(s.id)}</small><b>${esc(pairHeading(pair))}</b></span>${icon('arrow', 18)}`,
    'go:pairs/' + s.sub + '/' + s.id,
    'pair-door'
  )
}
function comparisonList() {
  return Object.values(comparisons)
    .filter((p) => p.s.sub === ss())
    .sort((a, b) => byFocus(a.s, b.s))
}
let compareFilter = 'all'
const compareSearch = { P: '', C: '' }
function pairsIndex() {
  const all = comparisonList()
  const done = all.filter((p) => db.pairs[p.id]?.rounds).length,
    weak = all.filter((p) => db.pairs[p.id]?.weak).length
  if (!weak && compareFilter === 'weak') compareFilter = 'all'
  const active = all
    .filter((p) => db.pairs[p.id]?.answers[2] === -1 && db.pairs[p.id].answers.some((k) => k !== -1))
    .sort((a, b) => db.pairs[b.id].day - db.pairs[a.id].day)[0]
  const lead =
    active || all.find((p) => db.pairs[p.id]?.weak) || all.find((p) => !db.pairs[p.id]?.rounds) || all[0]
  const start = lead
    ? action(
        active ? '继续对读' : weak ? '订正判断' : done === all.length ? '回看对读' : '开始对读',
        !active && weak ? 'go:errors/checks/' + ss() : 'go:pairs/' + ss() + '/' + lead.id
      )
    : ''
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '返回真题库', 'go:exams/' + ss(), 'text muted')}<small>完成 ${done} / ${all.length} 组</small></div>
 ${title(subjects[ss()] + '真题对读', '两道真题提炼出的条件判断，最后做一道迁移题。', start)}
 <div class="tools pair-tools"><div class="segments">${[
   ['all', '全部'],
   ['new', '未完成'],
   ['weak', '待辨析 ' + weak],
 ]
   .map(([id, text]) => btn(text, 'compareFilter:' + id, id === compareFilter ? 'active' : ''))
   .join('')}</div>
 <label class="search">${icon('search')}<input type="search" id="pairSearch" value="${esc(compareSearch[ss()])}" placeholder="考点、题干、年份、地区" aria-label="搜索考点、题干、年份与地区"></label>
 </div><section id="pairList"></section>`
  const refresh = () => {
    compareSearch[ss()] = $('pairSearch').value.slice(0, 120)
    const terms = compareSearch[ss()].trim().split(/\s+/).map(searchKey)
    const list = all.filter((pair) => {
      const { s, id, tasks } = pair
      const pass =
        compareFilter === 'weak' ? db.pairs[id]?.weak : compareFilter === 'new' ? !db.pairs[id]?.rounds : true
      if (!pass) return false
      // 未完成甲乙时，检索和页面采用同一份题干。迁移题、原题小标题和后续结论不参与匹配。
      const open = pairStudyOpen(id)
      const data = searchKey(
        [
          s.id,
          pairLessonName(s),
          s.ch.title,
          pairHeading(pair),
          comparisonPlates[id].neutral,
          comparisonPlates[id].question,
          ...(pairCaptions[id] || []),
          ...tasks
            .slice(0, open ? 3 : 2)
            .flatMap((t, i) => [
              t.item ? examLabel(t.item) : '',
              open ? t.caption : pairCaptions[id]?.[i] || t.caption,
              pairQuestion(pair, i, open),
            ]),
        ].join(' ')
      )
      return terms.every((term) => data.includes(term))
    })
    $('pairList').className = list.length ? 'pair-list' : ''
    $('pairList').innerHTML =
      list
        .map(({ s, id, tasks }) => {
          const refs = tasks.slice(0, 2).map(({ item }) => item.p.year + ' ' + item.p.region)
          const status = pairProgress(id)
          return btn(
            `${pixelArt(s.code, 37)}<span><small>${esc(pairLessonName(s))}</small><b>${esc(pairHeading(comparisons[id]))}</b><small>${esc(refs.join('　/　'))}</small></span><span class="pair-state ${db.pairs[id]?.weak ? 'rust' : ''}">${status === '未开始' ? '' : status}${icon('right', 16)}</span>`,
            'go:pairs/' + ss() + '/' + id,
            'surface pair-tile'
          )
        })
        .join('') || blank('没有匹配的题组', '换个关键词或查看全部对读。', '全部对读', 'resetCompare')
  }
  $('pairSearch').oninput = refresh
  refresh()
}
handlers.resetCompare = () => {
  compareSearch[ss()] = ''
  handlers.compareFilter('all')
}
handlers.compareFilter = (mode) => {
  compareFilter = mode
  pairsIndex()
}
handlers.restartPair = (id) => {
  if (!comparisons[id]) return
  comparisonInk.delete(id)
  db.pairs[id] = blankPair(db.pairs[id])
  save()
  render()
}
function showPair(pair) {
  const { id, s, tasks, rule } = pair
  document.title = plainMath(pairHeading(pair)) + ' · 真题对读 · 理化岛'
  const rec = db.pairs[id] || blankPair()
  const { answers, seed } = rec
  const order = (i) => pairOrders[Math.floor(seed / 6 ** i) % 6]
  const ready = () => answers[0] !== -1 && answers[1] !== -1
  const done = () => answers[2] !== -1
  const lessonName = pairLessonName(s)
  const step = (task, i) => `<section tabindex="-1" id="choice${i}" class="surface pair-step">
 <div class="pair-line"><span><i>${['甲', '乙', '丙'][i]}</i>${esc(ready() ? task.caption : pairCaptions[id]?.[i] || task.caption)}</span>${task.item ? `<small>${esc(examLabel(task.item))}</small>` : ''}</div>
 ${i < 2 ? `<div class="study-plate" data-duet="${id}" data-side="${i}">${pairLayers(pair, i, ready() ? 2 : 0, ready())}</div>` : ''}
 <h2>${esc(pairQuestion(pair, i, ready()))}</h2>
 ${probeOptions(task, order(i))}<div class="pair-reveal"></div>
 ${task.item ? `<div class="pair-refs">${examSource(task.item)}${workLink(task.item)}${answerLetters(task.item) ? originalDoor(task.item) : task.item.p.extra ? '<small>补充材料</small>' : chemistrySource(task.item)?.choice ? '<small>原题仅研读</small>' : ''}</div>` : ''}</section>`
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '全部真题对读', 'go:pairs/' + ss(), 'text muted')}${btn(icon('book', 16) + esc(lessonName), 'go:lesson/' + id, 'text', 'id="pairLesson"')}</div>
 <div class="pair-heading">${pixelArt(s.code, 48)}<div><h1>${esc(pairHeading(pair))}</h1><p aria-live="polite" aria-atomic="true">${esc(pairReading(id, ready() ? 2 : 0))}</p></div><div class="pair-guide"><div id="pairSteps" role="status"></div>${btn(icon('sheet', 16) + '对照两图', 'pairCompare:' + id, 'text pair-compare')}</div></div>
 <div class="pair-side">${step(tasks[0], 0)}${step(tasks[1], 1)}</div>
 <div id="pairWait" role="status"></div><div id="pairLast" hidden>
 <div class="pair-takeaway" tabindex="-1"></div>
 <div id="choice2"></div>
 <div id="pairOutcome" tabindex="-1"></div></div>`
  function select(i, k) {
    if ((i !== 2 && ready()) || (i === 2 && (!ready() || done()))) return
    answers[i] = k
    db.pairs[id] = rec
    rec.day = today()
    rec.when = Date.now()
    if (ready()) {
      const start = i === 2 ? 2 : 0
      for (let j = start; j <= (i === 2 ? 2 : 1); j++) {
        logStudy('pair', tasks[j].key === answers[j])
        if (tasks[j].key === answers[j]) rec.weak &= ~(1 << j)
        else rec.weak |= 1 << j
      }
      if (done()) {
        rec.rounds++
        rec.best = Math.max(rec.best, answers.filter((a, j) => tasks[j].key === a).length)
      }
    }
    save()
    paint(i)
  }
  function focus(node) {
    node.tabIndex = -1
    node.focus({ preventScroll: true })
    const box = node.getBoundingClientRect()
    if (box.top < 95 || box.bottom > innerHeight - 6)
      node.scrollIntoView({ block: box.height > innerHeight * 0.5 ? 'start' : 'center' })
  }
  function outcome() {
    const n = answers.filter((a, i) => a === tasks[i].key).length
    const all = comparisonList().filter((p) => p !== pair)
    const next =
      all.find((p) => p.s.code === s.code && !db.pairs[p.id]?.rounds) ||
      all.find((p) => !db.pairs[p.id]?.rounds) ||
      all[0]
    $('pairOutcome').innerHTML =
      `<div class="rowhead"><h2>${pixelArt(n === 3 ? 'flag' : 'pencil', 28)}本组答对 ${n} / 3</h2><small>完成 ${rec.rounds} 次　·　最好 ${rec.best} / 3</small></div>
   ${rec.weak ? `<p>答错的判断已存入错题本，可逐题重做。</p>` : ''}
   <div class="actions">${btn(icon('repeat', 16) + '重做本组', 'restartPair:' + id, 'text')}${rec.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : btn('练同类题', 'learn:' + id, 'btn')}${next ? action('下一组', 'go:pairs/' + ss() + '/' + next.id) : ''}</div>`
  }
  function paint(i = -1) {
    $('pairSteps').innerHTML =
      `<span>${answers.filter((n) => n !== -1).length} / 3</span>` +
      answers
        .map(
          (a, j) => `<i class="${a === -1 ? '' : ready() && a !== tasks[j].key ? 'miss' : 'progressed'}"></i>`
        )
        .join('')
    $('pairWait').hidden = ready()
    $('pairLast').hidden = !ready()
    if (ready() && !document.querySelector('.pair-takeaway h2')) {
      // 双答之前保留迁移题的位置，避免在文档中预先挂载后问及其选项。
      $('choice2').outerHTML = step(tasks[2], 2)
      const [a, b] = comparisonPlates[id].sides
      document.title = plainMath(pair.title) + ' · 真题对读 · 理化岛'
      if (lessonName !== s.name) $('pairLesson').innerHTML = icon('book', 16) + esc(s.name)
      document.querySelector('.pair-heading h1').innerHTML = esc(pair.title)
      document.querySelector('.pair-heading p').textContent = pairReading(id, 2)
      document.querySelector('.pair-takeaway').innerHTML = `${pixelArt('idea', 32)}<div><h2>两题差在哪</h2>
          <dl class="study-contrast">${[a, b]
            .map(
              (side, k) =>
                `<div><dt>${k ? '乙' : '甲'}</dt><dd>${esc(side.notes[1])}<strong>${esc(side.notes[2])}</strong></dd></div>`
            )
            .join('')}</dl>
          <p>${esc(rule)}</p></div>`
      if (i >= 0)
        for (const node of document.querySelectorAll('.pair-side .study-plate')) {
          const side = +node.dataset.side,
            section = node.closest('.pair-step')
          if (pairCaptions[id])
            section.querySelector('.pair-line span').lastChild.textContent = tasks[side].caption
          if (pairQuestion(pair, side, false) !== tasks[side].prompt)
            section.querySelector('h2').innerHTML = esc(tasks[side].prompt)
          studySwitch(node, pairLayers(pair, +node.dataset.side, 2, true))
        }
    }
    tasks.forEach((task, j) => {
      if (j === 2 && !ready()) return
      const el = $('choice' + j)
      if (j === 2 ? done() : ready()) {
        if (!el.querySelector('[data-forecast]:disabled')) {
          for (const button of el.querySelectorAll('[data-forecast]')) button.removeAttribute('aria-pressed')
          el.querySelector('.pair-reveal').innerHTML = markForecast(el, task, answers[j])
        }
      } else
        for (const button of el.querySelectorAll('[data-forecast]')) {
          const k = +button.dataset.forecast
          button.setAttribute('aria-pressed', String(answers[j] === k))
          button.onclick = () => select(j, k)
        }
    })
    if (i < 0 || ready()) keepStudyMeasures($('app'))
    if (!ready()) {
      const first = answers.findIndex((a) => a === -1)
      const wait = $('pairWait')
      wait.innerHTML = answers.some((n) => n !== -1)
        ? '<button class="text" type="button">已选好一题，继续答' +
          ['甲', '乙'][first] +
          '题' +
          icon('arrow', 15) +
          '</button>'
        : '<small>两图同步切换。甲乙都选好后，可对照模型和推导。</small>'
      if (wait.firstElementChild.matches('button'))
        wait.firstElementChild.onclick = () => focus($('choice' + first))
      if (i >= 0 && matchMedia('(max-width:800px)').matches) focus($('choice' + first))
    } else {
      if (done()) outcome()
      if (i === 2) focus($('choice2').querySelector('.pair-reveal'))
      else if (i >= 0) focus(document.querySelector('.pair-heading p'))
    }
  }
  paint()
}
pages.pairs = (sub, id) => {
  const pair = comparisons[id]
  if (pair?.s.sub === ss()) showPair(pair)
  else pairsIndex()
}
;
// expedition.js
'use strict'
// An independent, short trip. First answers are immutable. Correcting a mistake lights a lamp
// without converting the first answer or granting a training star.
function trekScope(sub, scope) {
  if (validScope(sub, scope)) return { name: rangeName(sub, scope), skills: rangeSkills(sub, scope) }
  if (typeof scope !== 'string' || !/^book\d+$/.test(scope)) return null
  const index = Number(scope.slice(4)),
    name = books[sub]?.[index]?.[0]
  if (name) return { name, skills: skills.filter((s) => s.sub === sub && !s.custom && s.ch.i === index) }
  return null
}
const trekRight = (item) => item.answer === changeTask(changes[item.id], item.i).key
const trekLit = (item) => trekRight(item) || item.correction === grounds[item.id].key
const trekCount = (trip) => trip.items.filter(trekLit).length
function validTreks(trips) {
  if (trips === undefined) return true
  if (!trips || Array.isArray(trips) || typeof trips !== 'object') return false
  return Object.entries(trips).every(([sub, t]) => {
    if (
      !['P', 'C'].includes(sub) ||
      !t ||
      !Array.isArray(t.items) ||
      !Number.isSafeInteger(t.pos) ||
      t.pos < 0 ||
      t.pos > t.items.length ||
      !Number.isSafeInteger(t.times) ||
      t.times < 0 ||
      !Number.isSafeInteger(t.day)
    )
      return false
    const pool = trekScope(sub, t.scope)
    if (
      !pool ||
      t.items.length < 2 ||
      t.items.length > 5 ||
      new Set(t.items.map((q) => q?.id)).size !== t.items.length
    )
      return false
    return t.items.every((item, j) => {
      if (!item || !pool.skills.some((s) => s.id === item.id)) return false
      const m = changes[item.id]
      if (!Number.isSafeInteger(item.i) || item.i < 0 || item.i >= (m.cases?.length || 1)) return false
      const base = changeTask(m, item.i),
        proof = grounds[item.id]
      const fits = (task, k) => Number.isInteger(k) && k >= 0 && k < task.options.length
      if (typeof item.repair !== 'boolean' || !Number.isInteger(item.mistakes) || item.mistakes < 0)
        return false
      if (
        (item.answer !== undefined && !fits(base, item.answer)) ||
        (item.correction !== undefined && !fits(proof, item.correction))
      )
        return false
      if (
        item.repair
          ? item.answer === undefined || trekRight(item)
          : item.correction !== undefined || item.mistakes > 0
      )
        return false
      if ((j < t.pos && !trekLit(item)) || (j > t.pos && item.answer !== undefined)) return false
      const task = item.repair ? proof : base
      return (
        Array.isArray(item.order) &&
        item.order.length === task.options.length &&
        new Set(item.order).size === item.order.length &&
        item.order.every((k) => fits(task, k))
      )
    })
  })
}
function pickTrip(sub, scope) {
  const pool = trekScope(sub, scope),
    yesterday = db.treks[sub],
    now = today()
  if (!pool || pool.skills.length < 2) throw Error('挑战范围无效')
  const candidates = shuffle(pool.skills).map((s) => {
    const m = changes[s.id],
      past = db.probes[s.id]
    const indices = shuffle(Array.from({ length: m.cases?.length || 1 }, (_, i) => i))
    const priority = (i) => (past?.weak & (1 << i) ? 2 : past?.seen & (1 << i) ? 0 : 1)
    const i = indices.sort((a, b) => priority(b) - priority(a))[0]
    const recent = yesterday?.items.some((it) => it.id === s.id && it.i === i)
    const score =
      (priority(i) === 2
        ? 600
        : past?.weak
          ? 410
          : priority(i) === 1
            ? 190
            : Math.min(150, (now - past.day) * 30)) +
      (s.qs.some(missed) ? 80 : 0) +
      (diagnosisOpen(s) ? 55 : 0) +
      (scope === bySkill[s.id].code ? 105 : 0) +
      (recent ? -135 : 0) +
      examScore(s) +
      Math.random() * 45
    return { s, i, score }
  })
  const items = []
  const rating = (x) => x.score - 96 * items.filter((item) => bySkill[item.id].code === x.s.code).length
  while (candidates.length && items.length < 5) {
    candidates.sort((a, b) => rating(b) - rating(a))
    const { s, i } = candidates.shift()
    items.push({
      id: s.id,
      i,
      order: shuffle(changes[s.id].options.map((_, i) => i)),
      repair: false,
      mistakes: 0,
    })
  }
  // Introduce earlier books first, keeping the varied order within a book.
  return {
    scope,
    items: items.sort((a, b) => bySkill[a.id].ch.i - bySkill[b.id].ch.i),
    pos: 0,
    times: yesterday?.times || 0,
    day: now,
  }
}
function otherTrip(trip) {
  return (
    trip &&
    db.scope[ss()] &&
    trip.scope !== currentScope() &&
    trip.items.some((item) => !scopeContains(bySkill[item.id].code))
  )
}
function trekLabel() {
  const trip = db.treks[ss()]
  if (otherTrip(trip)) return '原范围 · ' + trekCount(trip) + ' / ' + trip.items.length + ' 关'
  if (!trip) return '判断条件 · ' + Math.min(rangeSkills().length, 5) + ' 关'
  return trip.pos === trip.items.length
    ? '已点亮 · 查看回顾'
    : '接着走 · ' + trekCount(trip) + ' / ' + trip.items.length
}
function tripQuestion(item) {
  return item.repair ? grounds[item.id] : changeTask(changes[item.id], item.i)
}
function trekSettings(useCurrent = false) {
  const sub = ss(),
    trip = db.treks[sub],
    previous = trip.scope
  const active = trip.items.some((i) => i.answer !== undefined) && trekCount(trip) < trip.items.length
  const scopes = [
    ...new Set([currentScope(), 'first', 'comp', 'main', previous, ...books[sub].map((_, i) => 'book' + i)]),
  ].filter((scope) => scope !== 'book0')
  const old = useCurrent ? currentScope() : previous === 'book0' ? 'first' : previous
  pop(
    '选择挑战范围',
    `<label class="field">这一次想练什么？<select id="trekPool">
       ${scopes
         .map((v) => {
           const p = trekScope(sub, v)
           return `<option value="${esc(v)}"${v === old ? ' selected' : ''}>${v === currentScope() ? '当前范围 · ' : v.startsWith('book') ? '分册 · ' : ''}${esc(p.name)}（${p.skills.length} 个考点）</option>`
         })
         .join('')}</select></label>
       <p id="trekPreview" role="status"></p>
       ${active ? '<p class="trip-alert">换组会结束当前挑战，已提交的判断记录会保留。</p>' : ''}
       <div class="actions">${btn('返回', 'close', 'btn')}${btn('开始新一组' + icon('arrow', 16), 'newTrip', 'btn primary')}</div>`
  )
  const select = $('trekPool')
  select.onchange = () => {
    const { skills } = trekScope(sub, select.value)
    const n = skills.filter((s) => db.probes[s.id]?.weak).length
    $('trekPreview').textContent =
      `本组 ${Math.min(skills.length, 5)} 关。` +
      (n ? `优先抽取 ${n} 个待复习考点中的变式。` : '优先选还没做过的变式。') +
      '这项选择只影响灯塔挑战。'
  }
  select.onchange()
}
handlers.trekSettings = () => trekSettings()
handlers.tripCurrent = () => trekSettings(true)
handlers.newTrip = () => {
  const sub = ss()
  const scope =
    $('modal').open && $('trekPool') ? $('trekPool').value : db.treks[sub]?.scope || currentScope()
  db.treks[sub] = pickTrip(sub, scope)
  save()
  render()
}
handlers.trekReview = (n) => {
  const item = db.treks[ss()].items[+n]
  if (!item || item.answer === undefined) return
  const s = bySkill[item.id],
    m = changes[item.id]
  const review = (task, k) => `<div class="walk-record">${task.setup ? `<p>${esc(task.setup)}</p>` : ''}
        <strong>${esc(task.prompt)}</strong>
        <p class="trip-mark ${k === task.key ? 'correct' : ''}">${icon(k === task.key ? 'check' : 'x', 17)}你选了「${esc(task.options[k])}」</p>
        ${k !== task.key ? '<p class="trip-mark correct">' + icon('check', 17) + esc(task.options[task.key]) + '</p>' : ''}
        <p>${esc(task.explanation)}</p></div>`
  pop(
    s.name,
    review(changeTask(m, item.i), item.answer) +
      (item.correction !== undefined ? review(grounds[item.id], item.correction) : '') +
      (m.kind === 'curve' ? '<div id="walkCurve"></div>' : '') +
      `<div class="actions">${btn('知识讲解' + icon('book', 16), 'go:lesson/' + item.id, 'text')}${journalButton(item.id)}${btn('返回挑战', 'close')}</div>`
  )
  if ($('walkCurve')) mountCurve($('walkCurve'), m)
}

function trekResult(trip) {
  const first = trip.items.filter(trekRight).length,
    n = trip.items.length
  const weak = trip.items
    .filter((it) => !trekRight(it))
    .map((it) => bySkill[it.id])
    .sort(byFocus)
  const goal =
    weak[0] ||
    trip.items
      .map((it) => bySkill[it.id])
      .sort(byFocus)
      .find((s) => !complete(s)) ||
    bySkill[trip.items[0].id]
  return `<div class="walk-recap">
       <h2 id="taskStem" tabindex="-1">灯塔已点亮</h2>
       <p>首次答对 <strong>${first} / ${n}</strong> 关。${weak.length ? `${weak.length} 关经过纠偏。建议再练「${esc(goal.name)}」。` : '这组判断全部通过。可以进入四阶训练，试试独立列式。'}</p>
       <div class="trek-list">${trip.items
         .map((item, i) => {
           const s = bySkill[item.id],
             ok = trekRight(item)
           return btn(
             pixelArt(s.code, 28) +
               `<b>${esc(s.name)}</b><span class="${ok ? '' : 'repaired'}">${ok ? '一次答对' : '已纠偏'}</span>${icon('right', 15)}`,
             'trekReview:' + i,
             'walk-row'
           )
         })
         .join('')}</div>
       <div class="actions">${action(weak.length ? '去补练' : '进入四阶训练', 'learn:' + goal.id)}${btn('再挑战一组', 'newTrip', 'btn')}</div></div>`
}
pages.expedition = () => {
  const sub = ss(),
    scope = currentScope()
  let trip = db.treks[sub]
  if (!trip || !validTreks({ [sub]: trip })) {
    trip = db.treks[sub] = pickTrip(sub, scope)
    save()
  }
  const items = trip.items,
    n = items.length,
    area = trekScope(sub, trip.scope)
  $('app').innerHTML = `<div class="walk-head">
       <h1>${pixelArt('beacon', 35)}灯塔挑战</h1>
       ${btn(esc(area.name) + icon('down', 16), 'trekSettings', 'text choose-trek', 'aria-label="挑战范围，' + esc(area.name) + '"')}
       ${btn(icon('back', 16) + '学习台', 'go:home', 'text muted walk-back')}</div>
       ${otherTrip(trip) ? '<div class="trip-note">这组挑战沿用之前的范围。可以继续，也可以按新的学习进度另开一组。' + btn('按当前范围选题' + icon('right', 15), 'tripCurrent', 'text') + '</div>' : ''}
       <div class="trek-layout">
        <div class="walk-panel surface">
          <div class="trail-scene"><canvas aria-hidden="true" id="walkView"></canvas>${islandMotion.control()}</div>
          <div class="trip-state" id="walkScore"></div>
          <div class="trail-foot" id="walkFoot"></div>
        </div>
        <section class="surface next-station" id="walkTask"></section>
       </div>`
  const taskArea = $('walkTask')
  const move = lightWalk($('walkView'), n, trekCount(trip), sub === 'C')
  function progress() {
    const count = trekCount(trip)
    move(count)
    $('walkScore').innerHTML = `<div class="walk-status" role="status">已点亮 <b>${count} / ${n}</b></div>
        <div class="trip-pips" role="group" aria-label="查看已经作答的关卡">
          ${items
            .map((it, j) => {
              const state = trekLit(it) ? (trekRight(it) ? 'lit' : 'fixed') : j === trip.pos ? 'on' : ''
              return btn(
                state === 'lit' ? icon('check', 16) : state === 'fixed' ? icon('repeat', 16) : j + 1,
                'trekReview:' + j,
                'step-light ' + state,
                `aria-label="第 ${j + 1} 关，${trekLit(it) ? (trekRight(it) ? '首次答对' : '纠偏通过') : j === trip.pos ? '正在挑战' : '未到达'}"${it.answer === undefined ? ' disabled' : ''}`
              )
            })
            .join('')}
        </div>`
    $('walkFoot').innerHTML =
      count === n
        ? `${pixelArt('badge', 23)}<span>已完成 ${trip.times} 次${subjects[sub]}灯塔挑战</span>`
        : `${icon('bulb', 18)}<span>每关判断一次。答错就换道题，找对依据再出发。</span>`
  }
  function station(aim = false) {
    progress()
    const j = trip.pos,
      item = items[j]
    if (!item) taskArea.innerHTML = trekResult(trip)
    else {
      const task = tripQuestion(item)
      const picked = item.repair ? item.correction : item.answer
      taskArea.innerHTML = `<div class="trail-caption">
          <span>第 ${j + 1} 关 <i></i> ${item.repair ? '辨别依据' : task.setup ? '条件判断' : '模型判断'}</span>
          ${item.repair ? btn('回看原题', 'trekReview:' + j, 'text muted') : `<small>${subjects[sub]}</small>`}</div>
          ${task.setup ? `<p class="walk-given">${esc(task.setup)}</p>` : ''}
          <h2 id="taskStem" tabindex="-1">${esc(task.prompt)}</h2>
          ${probeOptions(task, item.order)}
          <div id="trailAnswer"></div>`
      const feedback = (k, fresh) => {
        const ok = task.key === k
        const label = ok ? (j === n - 1 ? '查看回顾' : '下一关') : item.repair ? '重新判断' : '换题纠偏'
        const reply = $('trailAnswer')
        reply.innerHTML =
          markForecast(taskArea, task, k) +
          `<div class="actions">
             ${btn(icon(changes[item.id].fn ? 'graph' : 'eye', 17) + (changes[item.id].fn ? '图中验证' : '回看题意'), 'trekReview:' + j, 'text')}
             <div class="spacer"></div><button type="button" class="btn primary" id="walkAdvance">${label}${icon('arrow', 17)}</button></div>`
        $('walkAdvance').onclick = () => {
          if (ok) trip.pos++
          else {
            item.repair = true
            delete item.correction
            item.order = shuffle([0, 1, 2])
          }
          save()
          station(true)
        }
        if (fresh) {
          reply.tabIndex = -1
          reply.focus({ preventScroll: true })
          if (reply.getBoundingClientRect().bottom > innerHeight - 12) reply.scrollIntoView({ block: 'end' })
        }
      }
      if (picked !== undefined) feedback(picked, false)
      else
        for (const b of taskArea.querySelectorAll('[data-forecast]')) {
          b.onclick = () => {
            if (!b.isConnected || b.disabled) return
            const k = Number(b.dataset.forecast)
            if (item.repair) {
              item.correction = k
              if (k !== task.key) item.mistakes++
            } else item.answer = k
            trip.day = today()
            trip.when = Date.now()
            if (trekCount(trip) === n) trip.times++
            probeRecord(changes[item.id], item.repair ? 5 : item.i, k)
            progress()
            feedback(k, true)
          }
        }
    }
    if (aim) {
      $('taskStem').focus({ preventScroll: true })
      const box = $('walkScore').getBoundingClientRect()
      if (
        box.top < 10 ||
        taskArea.getBoundingClientRect().top < 8 ||
        ($('walkView').getBoundingClientRect().top < 0 && matchMedia('(max-width:760px)').matches)
      ) {
        const target = matchMedia('(max-width:760px)').matches
          ? innerHeight >= 655 || !item
            ? $('walkView')
            : $('walkScore')
          : taskArea
        target.scrollIntoView({ block: 'start' })
      }
    }
  }
  station()
}
document.addEventListener('keydown', (e) => {
  if (
    route !== 'expedition' ||
    $('modal').open ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    e.target.closest('input,textarea,select,summary,a')
  )
    return
  const k = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(k)) {
    const i = 'ABCD'.includes(k) ? 'ABCD'.indexOf(k) : Number(k) - 1
    const button = $('walkTask')?.querySelectorAll('[data-forecast]')[i]
    if (button && !button.disabled) {
      e.preventDefault()
      button.click()
    }
  } else if (e.key === 'Enter' && !e.target.closest('button') && $('walkAdvance')) {
    e.preventDefault()
    $('walkAdvance').click()
  }
})
;
// scenes.js
'use strict'
// Scientific situations shown alongside the same numerical curve in a lesson.
// x is always the control value in the stated units. u is an optional playback fraction.
const modelArt = (() => {
  const { p, l, o, rep, g, arrow } = plateKit
  const {
    ink,
    teal,
    honey: gold,
    rust,
    gray,
    fog: pale,
    warm,
    blue,
    ice: sky,
    white,
    t,
    r,
    dot,
    crisp,
    chip,
  } = islandInk
  const fmt = changeFmt,
    rad = (deg) => (Math.PI * deg) / 180
  const bg = '#f5faf7',
    ground = '#bddad3',
    dim = '#365d63'
  // These are live SVGs. Write the material details at source so playback
  // never parses and rasterizes a temporary DOM before painting the frame.
  function readout(x, y, str, warmTone) {
    const rim = warmTone ? '#f7c59b' : '#addfcf',
      fill = warmTone ? '#fff0dd' : '#e1f6eb',
      accent = warmTone ? rust : teal
    return (
      crisp(
        chip(x, y - 14, 165, 30, rim, 3) +
          chip(x, y - 15, 165, 28, fill, 3) +
          r(x + 2, y - 9, 3, 16, rim) +
          r(x + 2, y - 9, 3, 6, accent) +
          r(x + 157, y + 8, 5, 2, rim)
      ) + t(x + 82.5, y + 4, str, accent, 13, 'middle', 650)
    )
  }
  const values = (a, b, y = 178) => readout(10, y, a, false) + readout(185, y, b, true)
  const title = (name, extra = '') =>
    t(13, 21, name, dim, 13, 'start', 650) + (extra ? t(347, 21, extra, dim, 13, 'end') : '')
  function floor(x, y, w) {
    return (
      crisp(
        r(x, y + 1, w, 5, '#cadbd6') +
          r(x, y + 5, w, 1, '#9fbcb6') +
          rep(
            Math.floor(w / 12),
            (i) => r(x + 12 * i + 3, y + 2, 7, 1, white) + r(x + 12 * i + 1, y + 2, 1, 4, '#91aea9')
          )
      ) + l(x, y, x + w, y, ink, 1.6)
    )
  }
  function segment(x, y, u, v, c = teal, w = 2.4) {
    const len = Math.hypot(x - u, y - v)
    if (len < 0.02) return ''
    return len > 8 ? arrow(x, y, u, v, c, w) : l(x, y, u, v, c, w)
  }
  function east(x, y, s, c = teal) {
    return segment(x, y, x + s, y, c)
  }
  function north(x, y, s, c = teal) {
    return segment(x, y, x, y - s, c)
  }
  function ball(x, y, col = teal, radius = 7) {
    const q = Math.max(1, radius * 0.22)
    return (
      o(x, y, radius, col, ink, 1.2) +
      crisp(
        r(x - q * 2, y - q * 2, q * 2, q, '#ffffffcc') +
          r(x - q * 2, y - q, q, q, '#ffffffb0') +
          r(x - q, y + q, q * 3, q, '#081d3728')
      )
    )
  }
  const wheel = (x, y, radius = 5) =>
    dot(x, y, radius, ink) +
    dot(x, y, radius * 0.65, '#8ba8ae') +
    dot(x, y, radius * 0.33, ink) +
    r(x - 1, y - 1, 1.5, 1.5, white)
  function cart(x, y, label, alt = false, w = 40) {
    const c = alt ? rust : teal,
      left = -w / 2,
      trim = alt ? '#f3b571' : '#83cbb7'
    return g(
      x,
      y,
      crisp(
        chip(left, -32, w, 25, ink, 3) +
          chip(left + 1.5, -30.5, w - 3, 21, trim, 2) +
          r(left + 3, -29, w - 6, 17, alt ? warm : pale) +
          r(left + 3, -29, w - 6, 2, white) +
          r(left - 1, -10, w + 2, 3, ink) +
          r(left, -10, w, 1, c) +
          r(left + 1, -9, 2, 2, trim) +
          r(-left - 3, -9, 2, 2, trim)
      ) +
        wheel(-w * 0.31, -5, 4.6) +
        wheel(w * 0.31, -5, 4.6) +
        t(0, -14.2, label, c, 14, 'middle', 650)
    )
  }
  function spring(x, y, u, n = 10) {
    const d = (u - x - 16) / (4 * n)
    return p('M' + x + ' ' + y + 'h8' + rep(n, () => `l${d} -7l${d * 2} 14l${d} -7`) + 'h8', teal, 1.7)
  }
  function bar(x, y, w, f, c) {
    const n = w * Math.max(0, Math.min(1, f))
    return (
      r(x, y, w, 9, '#deebe6') +
      r(x, y + 8, w, 1, '#c9dcd5') +
      r(x, y, n, 9, c) +
      r(x, y + 1, n, 2, '#ffffff55') +
      r(x, y + 7, n, 2, '#04182e25')
    )
  }
  function row(y, label, f, v, c = teal, w = 98) {
    return (
      t(14, y + 4, label, ink, 13, 'start') + bar(w, y - 5, 256 - w, f, c) + t(345, y + 4, v, c, 14, 'end')
    )
  }
  const dots = (x, y, n, step = 13, c = teal, cap = 12) =>
    rep(n, (i) => o(x + (i % cap) * step, y + Math.floor(i / cap) * step, step * 0.29, c, 'none'))
  const graph = (fn, n = 100, c = teal, w = 2, dash = 'none') =>
    p(
      'M' +
        rep(
          n + 1,
          (i) =>
            fn(i / n)
              .map((v) => Number(v.toFixed(2)))
              .join(' ') + ' '
        ),
      c,
      w,
      'none',
      dash
    )
  const dash = (x, y, u, v, c = gray) => l(x, y, u, v, c, 1.2, '4 4')
  function scene(id, name, note, fn, duration = 0) {
    if (probeScenes[id] || !changes[id]?.fn) throw Error('Invalid scene ' + id)
    const m = changes[id]
    probeScenes[id] = {
      title: name,
      note,
      duration,
      draw: (x, u = 1) => {
        const v = m.fn(x)
        return fieldPlate(
          name +
            '。' +
            m.x +
            fmt(x, m.xu) +
            '，' +
            m.y +
            fmt(v, m.yu) +
            '。' +
            (typeof note === 'function' ? note(x, u) : note),
          fn(x, v, u),
          205,
          bg
        )
      },
    }
  }
  return {
    ...plateKit,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    values,
    title,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    dots,
    graph,
    dash,
  }
})()
;
// scenes-motion.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  // Relative motion, graphs, falling motion
  scene(
    'P01-1',
    '参考系',
    '两车初始平齐。橙色箭头给出乙车眼中甲的运动方向。',
    (v, rel, u) => {
      const a = 50 + 16 * 8 * u,
        e = 50 + 16 * v * u
      return (
        title('地面观察 · 向东为正', fmt(u * 2, 's')) +
        floor(15, 70, 330) +
        floor(15, 121, 330) +
        cart(a, 70, '甲') +
        cart(e, 121, '乙', true) +
        dash(a, 72, a, 147) +
        dash(e, 124, e, 147, rust) +
        east(e, 141, a - e, rust) +
        values('甲对地位移 ' + fmt(16 * u, 'm'), '乙对地位移 ' + fmt(2 * v * u, 'm'))
      )
    },
    2600
  )
  scene('P01-2', '有向面积', '从 0 s 累加面积。比较第 2、4 秒末，位移读数相同，路程增加 2 m。', (v, vel) => {
    const x = 42 + 45 * v,
      y = 86 - vel * 9,
      dis = v * v - 6 * v
    const area =
      p(`M42 86V140L${min(x, 177)} ${max(y, 86)}V86Z`, 'none', 0, warm) +
      (v > 3 ? p(`M177 86L${x} ${y}V86Z`, 'none', 0, pale) : '')
    return (
      title('速度 / (m·s⁻¹)', '时间 / s') +
      area +
      arrow(32, 86, 333, 86, ink, 1.4) +
      l(42, 26, 42, 148, ink, 1.4) +
      t(32, 37, '6', dim, 12, 'end') +
      t(32, 144, '−6', dim, 12, 'end') +
      t(174, 103, '3', dim, 12) +
      t(311, 103, '6', dim, 12) +
      l(42, 140, 312, 32, teal, 2.3) +
      dash(x, 86, x, y) +
      o(x, y, 5, rust, white) +
      values('累计位移 ' + fmt(dis, 'm'), '路程 ' + fmt(v <= 3 ? -dis : dis + 18, 'm'))
    )
  })
  scene('P02-1', '计数点', '每条纸带从静止开始计时。只标三个计数点，纸带随间隔等比缩放。', (v, d) => {
    const first = 100 * v * v
    return (
      title('计数点 A、B、C', '相邻时间均为 ' + fmt(v, 's')) +
      b(16, 61, 328, 48, '#fcf7e9', '#dfd2b6', 2) +
      [36, 108, 324]
        .map(
          (x, i) =>
            o(x, 85, 3.5, ink) +
            t(x, 50, 'ABC'[i]) +
            dash(x, 92, x, 133) +
            t(x, 150, fmt(v * i, 's'), dim, 12)
        )
        .join('') +
      l(36, 126, 108, 126, teal, 2.7) +
      l(108, 126, 324, 126, rust, 2.7) +
      values('AB ' + fmt(first, 'cm'), 'BC ' + fmt(first + d, 'cm'))
    )
  })
  scene('P02-2', '追及', '两条平行线用同一把尺。第 6 秒后，后车停住。', (v, d) => {
    const front = 32 + 4.85 * (12 + 6 * v),
      behind = front - 4.85 * d,
      vs = max(12 - 2 * v, 0)
    return (
      title('竖虚线表示两车位置', '后车速度 ' + fmt(vs, 'm/s')) +
      floor(14, 71, 332) +
      floor(14, 125, 332) +
      cart(front, 71, '前', false, 32) +
      cart(behind, 125, '后', true, 32) +
      dash(front, 71, front, 148) +
      dash(behind, 125, behind, 148, rust) +
      p(`M${behind} 144v-8m0 4H${front}m0 -4v8`, ink, 1.5) +
      values(
        v < 3 ? '后车更快' : v === 3 ? '此时同速' : '前车更快',
        v === 3 ? '距离最小 3 m' : '相距 ' + fmt(d, 'm')
      )
    )
  })
  scene(
    'P02-3',
    '竖直上抛',
    '上下行轨迹分开画，实际运动沿同一直线。箭头表示速度。',
    (v, h, u) => {
      const sec = v * u,
        height = 20 * sec - 5 * sec * sec,
        speed = 20 - 10 * sec
      const x = sec <= 2 ? 113 : 247,
        y = 142 - 5.25 * height
      return (
        title('上升', '下降') +
        floor(32, 149, 296) +
        dash(113, 37, 113, 142) +
        dash(247, 37, 247, 142) +
        dash(80, 37, 280, 37) +
        t(180, 30, '20 m', dim, 12) +
        l(113, 142, 113, sec < 2 ? y : 37, teal, 2.7) +
        (sec > 2 ? l(247, 37, 247, y, rust, 2.7) : '') +
        north(x + 18, y + min(0, speed * 1.8), speed * 1.8, blue) +
        ball(x, y, sec <= 2 ? teal : rust, 7) +
        values('t = ' + fmt(sec, 's'), 'v = ' + fmt(speed, 'm/s'))
      )
    },
    2600
  )
  // Forces. Arrow directions follow the force on the object named in the caption.
  scene('P03-1', '弹簧', '右端弹力指向原长位置。弹簧恢复原长时，弹力为零。', (len, f) => {
    const x = 33 + len * 18,
      at = 33 + 12 * 18
    return (
      title('固定端', '右侧为自由端') +
      b(20, 44, 13, 92, ground, gray, 2) +
      dash(at, 34, at, 137) +
      t(at, 150, '原长位置', dim, 12) +
      spring(33, 91, x - 4, 13) +
      b(x - 4, 68, 8, 46, warm, rust, 2) +
      east(x, 58, at - x, rust) +
      values(
        (len < 12 ? '压缩 ' : len === 12 ? '未形变' : '拉伸 ') + (len !== 12 ? fmt(abs(len - 12), 'cm') : ''),
        '弹力 ' + fmt(f, 'N')
      )
    )
  })
  scene('P03-2', '受力图', '只画水平力，箭头按同一比例绘制。', (force, f) => {
    return (
      title(force <= 6 ? (force === 6 ? '刚好达到静摩擦上限' : '静止') : '开始相对滑动', '向右为正') +
      floor(22, 136, 316) +
      b(140, 68, 80, 68, pale, teal) +
      east(140, 101, -11 * f, rust) +
      east(220, 101, 11 * force, teal) +
      t(180, 107, '木块') +
      t(90, 78, 'f = ' + fmt(f, 'N'), rust, 13) +
      t(276, 78, 'F = ' + fmt(force, 'N'), teal, 13) +
      values('合力 ' + fmt(force - f, 'N'), force <= 6 ? '静摩擦' : '滑动摩擦')
    )
  })
  scene('P03-3', '吊灯', '绳的倾角变化时，两边拉力的竖直分量都保持 30 N。', (angle, force) => {
    const theta = rad(angle),
      len = 101,
      dx = len * sin(theta),
      dy = len * cos(theta)
    const y = 40 + dy
    return (
      title('两绳等长', '与竖直夹角 ' + fmt(angle, '°')) +
      floor(48, 31, 264) +
      l(180, 40, 180, y, ground, 1.4, '3 2') +
      [-1, 1]
        .map(
          (k) =>
            l(180 + k * dx, 40, 180, y, gray, 2) +
            o(180 + k * dx, 40, 3, ink) +
            segment(
              180,
              y,
              180 + k * min(88, force * 0.74) * sin(theta),
              y - min(88, force * 0.74) * cos(theta),
              teal,
              2.2
            )
        )
        .join('') +
      ball(180, y, gold, 10) +
      values('单绳 ' + fmt(force, 'N'), '竖直分量 30 N')
    )
  })
  scene('P04-1', '小车受力', '速度始终向右，合力向左时小车减速。', (force, a) => {
    return (
      title('小车质量 2 kg', '合力 ' + fmt(2 * a, 'N')) +
      floor(24, 133, 312) +
      cart(166, 133, '车', false, 62) +
      east(135, 114, -26, rust) +
      east(197, 114, force * 13) +
      t(86, 94, '阻力 2 N', rust, 13) +
      t(273, 94, '拉力 ' + fmt(force, 'N'), teal, 13) +
      east(166, 63, 26, blue) +
      t(166, 51, '速度方向', blue, 13) +
      values('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '向右加速' : a < 0 ? '向右减速' : '匀速向右')
    )
  })
  scene('P04-2', '电梯秤', '以乘客为研究对象。绿色是秤的支持力，橙色是重力。', (a, n) => {
    return (
      title('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '超重' : n === 0 ? '完全失重' : a < 0 ? '失重' : '平衡') +
      p('M104 37V143H256V37M104 37H256', gray, 2, bg) +
      b(135, 133, 90, 9, pale, teal, 2) +
      o(180, 69, 10, sky, dim) +
      p('M180 79V108M162 92L180 84L198 92M165 132L180 108L195 132', dim, 4.8) +
      north(130, 98, 0.068 * n, teal) +
      north(226, 98, -0.068 * 500, rust) +
      t(80, 93, 'N', teal) +
      t(282, 93, 'mg', rust) +
      values('支持力 ' + fmt(n, 'N'), '重力 500 N')
    )
  })
  scene('P04-3', '传送带', '点划线标出共速位置。带面标记与箱子间的距离反映相对滑动。', (sec, v) => {
    const x = sec < 2 ? sec ** 2 : 4 + 4 * (sec - 2)
    const shift = sec * 17 * 4
    return (
      title('带速 4 m/s', sec < 2 ? '加速' : '与带共速') +
      b(14, 104, 332, 32, '#dce7e3', ink, 16) +
      wheel(30, 120, 13) +
      wheel(330, 120, 13) +
      rep(11, (i) => b(26 + ((i * 28 + shift) % 308), 105, 8, 4, teal, 'none', 0)) +
      dash(104, 39, 104, 143) +
      b(19 + 17 * x, 72, 34, 31, warm, rust, 4) +
      east(36 + 17 * x, 59, 9 * v, rust) +
      t(104, 155, '4 m', dim, 12) +
      values('箱子位移 ' + fmt(x, 'm'), '相对滑动 ' + fmt(sec * 4 - x, 'm'))
    )
  })
  scene('P04-4', '板与物块', '只画各自的水平力。上下两支橙箭头是相互作用力。', (force, a) => {
    return (
      title('木板 3 kg，物块 1 kg', force <= 12 ? '相对静止' : '发生相对滑动') +
      floor(24, 141, 312) +
      b(58, 107, 162, 34, pale, teal) +
      b(108, 62, 52, 44, warm, rust) +
      t(134, 90, '块', rust) +
      east(160, 84, 6 * a, rust) +
      east(134, 122, -6 * a, rust) +
      east(220, 122, 6 * force) +
      t(268, 102, '拉力 ' + fmt(force, 'N'), teal, 13) +
      t(180, 50, '摩擦力 ' + fmt(a, 'N'), rust, 13) +
      values('板加速度 ' + fmt((force - a) / 3, 'm/s²'), '块加速度 ' + fmt(a, 'm/s²'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P05-1',
    '船与水流',
    '船头指向相对水的速度方向。虚线表示船对岸的航线。',
    (v, dt, u) => {
      const a = (Math.asin(v / 5) * 180) / PI,
        dx = (3 - v) * dt
      const boat = g(
        170 + dx * 0.86 * u,
        143 - 103 * u,
        p('M0 -14Q-10 -6 -7 10H7Q10 -6 0 -14Z', ink, 1.3, warm) + b(-3, -3, 6, 9, teal, 'none', 1),
        -a
      )
      return (
        title('向左偏 ' + fmt(a, '°'), '水流向右 3 m/s') +
        b(15, 29, 330, 126, pale, 'none', 4) +
        b(15, 40, 330, 103, sky, 'none', 1) +
        rep(4, (i) => east(38 + (i % 2) * 235, 71 + 41 * Math.floor(i / 2), 38, blue)) +
        l(170, 40, 170, 143, gray, 1, '2 3') +
        dash(170, 143, 170 + 0.86 * dx, 40, rust) +
        o(170, 40, 3, teal, white) +
        boat +
        values('渡河用时 ' + fmt(dt, 's'), '漂移 ' + fmt(dx, 'm'))
      )
    },
    3100
  )
  scene(
    'P05-2',
    '落点',
    '同一时刻比较平抛与自由落体。两球的竖直位移相等。',
    (h, d, u) => {
      const sec = Math.sqrt(h / 5)
      const path = (q) => [76 + d * q * 5.35, 39 + h * q * q * 5.35]
      const [x, y] = path(u)
      return (
        title('橙色 · 自由落体', '绿色 · 水平抛出') +
        floor(27, 47 + h * 5.35, 180) +
        dash(44, 39, 44, 39 + h * 5.35) +
        graph(path, 40, teal, 1.6, '3 3') +
        dash(44, y, x, y, gray) +
        ball(44, y, rust) +
        ball(x, y) +
        t(281, 64, '已过时间', dim, 13) +
        t(281, 87, fmt(sec * u, 's'), ink, 16) +
        t(281, 119, '水平位移 ' + fmt(d * u, 'm'), dim, 13) +
        values('到地面用时 ' + fmt(sec, 's'), '射程 ' + fmt(d, 'm'))
      )
    },
    2600
  )
  scene(
    'P05-3',
    '抛物线',
    '绿色实线随当前角度变化。灰色虚线是 45° 的参考轨迹。',
    (a, d, u) => {
      const vy = 10 * sin(rad(a)),
        sec = vy / 5
      const trajectory = (r) => [60 + 24 * d * r, 148 - 24 * (vy * sec * r - 5 * (sec * r) ** 2)]
      const [x, y] = trajectory(u)
      return (
        title('抛射角 ' + fmt(a, '°'), '飞行时间 ' + fmt(sec, 's')) +
        floor(30, 155, 300) +
        graph((r) => [60 + 240 * r, 148 - 240 * r * (1 - r)], 50, gray, 1.4, '4 4') +
        graph(trajectory, 50, teal) +
        ball(x, y, gold) +
        values('最高 ' + fmt((vy * vy) / 20, 'm'), '射程 ' + fmt(d, 'm'))
      )
    },
    2400
  )
  scene(
    'P06-1',
    '圆周',
    '慢放 1 s 的运动。圆点切向速度为绿色，向心加速度为橙色，箭头只示方向。',
    (n, a, u) => {
      const q = 2 * PI * n * u,
        x = 159 + 51 * cos(q),
        y = 91 - 51 * sin(q)
      return (
        title('转盘俯视', '慢放 · ' + fmt(u, 's')) +
        o(159, 91, 51, bg, gray, 1.3) +
        l(x, y, 159, 91, gray, 1) +
        o(159, 91, 3, ink) +
        (n > 0
          ? segment(x, y, x - 27 * sin(q), y - 27 * cos(q), teal) +
            segment(x, y, x - 32 * cos(q), y + 32 * sin(q), rust)
          : '') +
        ball(x, y, gold, 6) +
        values('转过 ' + fmt(n * u) + ' 转', '线速度 ' + fmt(PI * n, 'm/s'))
      )
    },
    5000
  )
  scene('P06-2', '顶点受力', '仅画小球的受力。杆力向上时为推力，向下时为拉力。', (v, f) => {
    return (
      title('顶点截面', '向下为正') +
      p('M53 140a69 69 0 0 1 138 0', gray, 1.2, 'none', '4 4') +
      l(122, 71, 122, 140, gray, 4) +
      o(122, 140, 3, ink) +
      north(107, 72, -24, rust) +
      north(137, 72, -2.4 * f, teal) +
      ball(122, 71, gold, 9) +
      t(33, 85, '重力', rust, 13) +
      t(270, 72, f < 0 ? '杆推小球' : f === 0 ? '杆力为零' : '杆拉小球', teal) +
      t(270, 99, '竖直合力向下', ink, 13) +
      values('重力 10 N', '径向合力 ' + fmt((v * v) / 0.9, 'N'))
    )
  })
  scene('P07-1', '距球心', '引力公式的距离从球心量起。绿色标半径，橙色标表面以上高度。', (x, ratio) => {
    const end = 70 + 49 * (1 + x)
    return (
      title('球心 O 到探测器', '以半径 R 为单位') +
      o(70, 94, 49, sky, blue) +
      p('M37 58l12 8 -2 14 21 8 7 23 -12 20 -11 -16 -10 -7 -5 -20 -13 -7', teal, 1.1, pale) +
      o(70, 94, 3, ink) +
      t(70, 113, 'O') +
      l(70, 94, 119, 94, teal, 2.4) +
      l(119, 94, end, 94, rust, 2.4) +
      t(95, 83, 'R', teal) +
      dash(119, 38, 119, 144) +
      b(end - 8, 86, 16, 16, warm, rust, 3) +
      b(end - 5, 69, 10, 14, blue, ink, 1) +
      b(end - 5, 105, 10, 14, blue, ink, 1) +
      values('球心距 ' + fmt(1 + x) + 'R', 'g/g₀ = ' + fmt(ratio))
    )
  })
  scene(
    'P07-2',
    '椭圆轨道',
    '近地点固定在 a₀。等时间内扫过的面积相等，靠近中心天体时运动更快。',
    (a, T, u) => {
      const rx = 15 * a,
        e = 1 - 1 / a,
        ry = rx * sqrt(1 - e ** 2),
        cx = 240 - 15 * (a - 1)
      // Newton iteration for Kepler's equation E - e sin E = M, 0 ≤ e ≤ 0.8.
      const M = 2 * PI * u
      let E = M
      for (let i = 0; i < 10; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E))
      const x = cx + rx * cos(E),
        y = 90 - ry * sin(E)
      return (
        title('一周轨道示意', '半长轴 ' + fmt(a) + 'a₀') +
        ellipse(cx, 90, rx, ry, bg, teal) +
        dash(cx - rx, 90, cx + rx, 90) +
        l(240, 90, x, y, rust, 1.4) +
        ball(240, 90, gold, 8) +
        ball(x, y, teal, 4) +
        t(240, 151, '中心天体在焦点', dim, 12) +
        values('近地点距离 a₀', '远地点距离 ' + fmt(2 * a - 1) + 'a₀')
      )
    },
    4900
  )
  scene('P08-1', '功率与力', '绿条表示牵引力，橙条表示阻力。在 20 m/s 处两者等长。', (v, f) => {
    return (
      title('恒功率行驶', '牵引功率 40 kW') +
      row(61, '牵引力', (f + 2) / 8, fmt(f + 2, 'kN')) +
      row(102, '阻力', 2 / 8, '2 kN', rust) +
      t(180, 142, v === 20 ? '牵引力刚好抵消阻力' : v < 20 ? '合力向前' : '合力向后', dim) +
      values('车速 ' + fmt(v, 'm/s'), '合力 ' + fmt(f, 'kN'))
    )
  })
  scene('P08-2', '功与面积', '从原点累加有符号面积。负功会抵消此前做的正功。', (s, E) => {
    const x = 46 + 39 * s,
      y = 83 - (6 - 2 * s) * 8
    return (
      title('合力 / N', '位移 / m') +
      p(`M46 83V35L${min(x, 163)} ${min(y, 83)}V83Z`, 'none', 0, pale) +
      (s > 3 ? p(`M163 83L${x} ${y}V83Z`, 'none', 0, warm) : '') +
      arrow(42, 83, 331, 83, ink, 1.3) +
      l(46, 28, 46, 151, ink, 1.3) +
      t(34, 39, '6', dim, 12, 'end') +
      t(34, 135, '−6', dim, 12, 'end') +
      t(154, 99, '3', dim, 12) +
      t(280, 75, '6', dim, 12) +
      l(46, 35, 319, 147, teal, 2) +
      dash(x, 83, x, y) +
      o(x, y, 5, rust, white) +
      values('合力功 ' + fmt(E - 12, 'J'), '动能 ' + fmt(E, 'J'))
    )
  })
  scene('P08-3', '能量转换', '取出发点下方 8 m 为零势能面。右边显示每千克物体的能量。', (h, v) => {
    return (
      title('沿固定斜面下滑', '机械能 80 J/kg') +
      l(25, 39, 179, 145, ink, 2.6) +
      dash(25, 145, 179, 145) +
      ball(31 + 18 * h, 33 + (18 * h * 106) / 154, gold, 7) +
      b(210, 45, 45, 92, pale, 'none', 0) +
      b(210, 45 + 11.5 * h, 45, 11.5 * (8 - h), teal, 'none', 0) +
      b(277, 45, 45, 92, warm, 'none', 0) +
      b(277, 45 + 11.5 * (8 - h), 45, 11.5 * h, rust, 'none', 0) +
      t(232, 154, '势能', teal, 13) +
      t(300, 154, '动能', rust, 13) +
      values('势能 ' + fmt(80 - 10 * h, 'J/kg'), '动能 ' + fmt(10 * h, 'J/kg'))
    )
  })
  scene('P08-4', '相对位移', '同一地面参考系下，从板的位移终点指向箱的位移终点。', (s, q) => {
    const end = 145 + 28 * s
    return (
      title('同一起点比较位移', '正方向向右') +
      dash(145, 32, 145, 128) +
      t(132, 46, '0', dim, 12) +
      east(145, 58, 168, teal) +
      east(145, 91, end - 145, rust) +
      t(224, 47, '箱子 6 m', teal, 13) +
      t(219, 84, '木板 ' + fmt(s, 'm'), rust, 13) +
      dash(end, 91, end, 139) +
      dash(313, 62, 313, 140) +
      east(end, 127, 313 - end, ink) +
      values('相对滑动 ' + fmt(6 - s, 'm'), '生热 ' + fmt(q, 'J'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P14-1',
    '碰墙',
    '同一时间尺度比较碰前与碰后的速度。向左的速度取负。',
    (s, I, u) => {
      const incoming = u < 0.5,
        vx = incoming ? 6 : -s
      const x = 285 + (u - 0.5) * vx * 82
      return (
        title(incoming ? '碰前' : '碰后', '墙对球的冲量 ' + fmt(I, 'N·s')) +
        b(298, 35, 13, 107, ground, gray, 1) +
        rep(9, (i) => l(299, 45 + i * 11, 310, 34 + i * 11, gray, 1.1)) +
        dash(32, 100, 286, 100) +
        ball(x, 100, gold, 12) +
        east(x, 71, vx * 18, incoming ? teal : rust) +
        values('初动量 3 kg·m/s', '末动量 ' + fmt(-0.5 * s, 'kg·m/s'))
      )
    },
    2200
  )
  scene(
    'P14-2',
    '碰撞回放',
    '两车等质量。分离速率是乙车速度减甲车速度。绿色条表示动能，橙色表示损失。',
    (dv, loss, u) => {
      const tau = (u - 0.5) * 2
      const arrived = tau >= 0
      const v1 = arrived ? 2 - dv / 2 : 4,
        v2 = arrived ? 2 + dv / 2 : 0
      const x1 = 160 + 29 * v1 * tau,
        x2 = 200 + 29 * v2 * tau
      const condition = dv === 0 ? '粘连' : dv === 4 ? '完全弹性' : '部分动能转化'
      const left = 330 * (1 - (arrived ? loss : 0) / 8)
      return (
        title((arrived ? '碰后' : '碰前') + ' · ' + condition, '总动量 4 kg·m/s') +
        floor(14, 102, 332) +
        cart(x1, 102, '甲') +
        cart(x2, 102, '乙', true) +
        east(x1 - 8, 60, 8 * v1) +
        east(x2 - 8, 60, 8 * v2, rust) +
        b(15, 120, left, 9, teal, 'none', 2) +
        b(15 + left, 120, 330 - left, 9, rust, 'none', 2) +
        t(15, 150, '动能 ' + fmt(8 - (arrived ? loss : 0), 'J'), teal, 13, 'start') +
        t(345, 150, '损失 ' + fmt(arrived ? loss : 0, 'J'), rust, 13, 'end') +
        values('甲 ' + fmt(v1, 'm/s'), '乙 ' + fmt(v2, 'm/s'))
      )
    },
    3100
  )
  scene(
    'P14-3',
    '人船位移',
    '岸边标线不动。人和船整体的水平质心位置始终不变。',
    (mass, shift, u) => {
      const boat = shift * 30 * u,
        man = boat + 180 * u
      const cm = 120 + (90 * mass) / (mass + 50)
      const x = 120 + man
      return (
        title('相对船行走 ' + fmt(6 * u, 'm'), '岸上视角') +
        b(10, 111, 340, 41, sky, 'none', 3) +
        rep(9, (i) => l(21 + 39 * i, 138 + (i % 2) * 6, 35 + 39 * i, 138 + (i % 2) * 6, '#acd4e1', 2)) +
        dash(120, 38, 120, 150) +
        dash(300, 38, 300, 150) +
        g(
          boat,
          0,
          p('M103 102H317L297 123H123Z', teal, 1.5, pale) +
            l(120, 102, 120, 110, teal) +
            l(300, 102, 300, 110, teal)
        ) +
        o(x, 58, 8, warm, rust) +
        p('M' + x + ' 67v20m0 -12l12 4m-12 -4l-11 3m11 9l-8 14m8 -14l10 14', rust, 3.3) +
        dash(cm, 33, cm, 143, teal) +
        o(cm, 134, 4, teal, white) +
        t(cm, 41, '质心', teal, 12) +
        values('人对岸 ' + fmt(man / 30, 'm'), '船对岸 ' + fmt(boat / 30, 'm'))
      )
    },
    2700
  )
  scene('P15-1', '弹簧振子', '绿色箭头表示回复力方向。此处位移可正可负，动能和势能都非负。', (x, kinetic) => {
    const at = 182 + 10 * x
    return (
      title('平衡位置为 0', '振幅 10 cm') +
      floor(18, 115, 324) +
      b(16, 52, 9, 68, ground, gray, 1) +
      [82, 182, 282]
        .map((a, i) => dash(a, 44, a, 122) + t(a, 144, ['−10 cm', '0', '+10 cm'][i], dim, 13))
        .join('') +
      spring(25, 94, at - 20) +
      b(at - 20, 75, 40, 39, warm, rust, 4) +
      east(at, 59, -x * 6, teal) +
      values('动能 ' + fmt(kinetic, '%'), '势能 ' + fmt(100 - kinetic, '%'))
    )
  })
  scene(
    'P15-2',
    '节拍对比',
    '两摆同时从小角度位置静止释放。演示的物理时间为 2 s。',
    (L, T, u) => {
      const pendulum = (x, len, period, c) => {
        const q = 0.14 * cos((2 * PI * 2 * u) / period)
        const xx = x + len * 63 * sin(q),
          yy = 38 + len * 63 * cos(q)
        return dash(x, 38, x, 147) + l(x, 38, xx, yy, c, 2) + o(x, 38, 3, ink) + ball(xx, yy, c, 8)
      }
      return (
        title('参考摆 0.25 m', '调节摆 ' + fmt(L, 'm')) +
        floor(30, 31, 300) +
        pendulum(94, 0.25, 1, teal) +
        pendulum(264, L, T, rust) +
        t(179, 83, fmt(2 * u, 's'), dim, 13) +
        values('周期 1 s', '周期 ' + fmt(T, 's'))
      )
    },
    3900
  )
  scene(
    'P16-1',
    '波形传播',
    '橙点固定在同一横坐标，黑色空心标记随同一波峰移动。',
    (sec, y, u) => {
      const time = u * sec
      const curve = (x) => [18 + 324 * x, 90 - 41 * cos((PI * ((324 * x - 30) / 34 - 2 * time)) / 2)]
      return (
        title('沿 x 正方向传播', '横向传播 ' + fmt(time * 2, 'm')) +
        arrow(15, 90, 346, 90, gray, 1.2) +
        dash(48, 32, 48, 148) +
        graph(curve, 240, teal, 2.1) +
        ball(48, 90 - 41 * cos(PI * time), rust, 6) +
        o(48 + 68 * time, 49, 9, 'none', ink, 1.4) +
        values('t = ' + fmt(time, 's'), '质点位移 ' + fmt(3 * cos(PI * time), 'cm'))
      )
    },
    3900
  )
  scene(
    'P16-2',
    '波列平移',
    '灰色是初始波形。绿点追踪同一个波峰，终态波形每隔一整个波长重合。',
    (n, speed, u) => {
      const d = (1 + 4 * n) * u
      const wave = (offset) => (x) => [17 + 326 * x, 92 - 34 * cos((PI * ((326 * x - 7) / 12 - offset)) / 2)]
      return (
        title('λ = 4 m', '已过 ' + fmt(0.5 * u, 's')) +
        l(13, 92, 347, 92, ground, 1.2) +
        graph(wave(0), 320, gray, 1.4, '4 4') +
        graph(wave(d), 320, teal, 2) +
        o(24 + 12 * d, 58, 5.5, teal, white, 1.5) +
        values('平移 ' + fmt(d, 'm'), '波速 ' + fmt(speed, 'm/s'))
      )
    },
    3900
  )
  scene('P16-3', '叠加', '上方两条曲线是同一点的两个分振动。下方曲线是同一时间轴上的合振动。', (d, A) => {
    const r = (x) => 2 * PI * 1.5 * x
    return (
      title('同频分振动', '合振幅 ' + fmt(A) + 'A') +
      l(24, 55, 336, 55, ground, 1.2) +
      l(24, 121, 336, 121, ground, 1.2) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x))], 100, teal) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x) + d * PI)], 100, rust, 2, '4 3') +
      graph((x) => [24 + x * 312, 121 - 16 * (sin(r(x)) + sin(r(x) + d * PI))], 100, blue, 2.4) +
      values('路程差 ' + fmt(d, 'm'), A < 0.001 ? '完全抵消' : A > 1.999 ? '完全加强' : '部分叠加')
    )
  })
  scene('P17-1', '光路', '实线为光路。把 45° 入射角与上方所示临界角比较，箭头不表示光强。', (n, C) => {
    const sine = n * sin(PI / 4),
      angle = Math.asin(min(sine, 1))
    return (
      b(15, 90, 330, 65, sky, 'none', 0) +
      l(15, 90, 345, 90, blue) +
      title('空气 n ≈ 1', '临界角 ' + fmt(C, '°')) +
      dash(180, 22, 180, 155) +
      t(29, 134, '介质 n = ' + fmt(n), blue, 13, 'start') +
      arrow(125, 145, 180, 90, teal, 2.3) +
      arrow(180, 90, 235, 145, rust, 2.3) +
      p('M180 114A24 24 0 0 1 163 107', teal, 1.3) +
      (sine <= 1 ? arrow(180, 90, 180 + 83 * sin(angle), 90 - 83 * cos(angle), teal, 2.4) : '') +
      t(192, 38, '法线', gray, 12, 'start') +
      values('入射角 45°', sine > 1 ? '全反射' : '折射角 ' + fmt((angle * 180) / PI, '°'))
    )
  })
  scene('P17-2', '条纹', '明纹之间的间距随屏距增大。括弧跨过五条亮纹，恰好覆盖四个间隔。', (L, step) => {
    const gap = step * 11
    const n = Math.ceil(152 / gap)
    return (
      title('屏上条纹 · 局部', '600 nm 单色光示意') +
      b(15, 40, 330, 67, '#322822', 'none', 4) +
      rep(2 * n + 1, (i) => {
        const x = 180 + gap * (i - n)
        if (abs(x - 180) + gap * 0.25 > 162) return ''
        return (
          b(x - gap * 0.23, 41, gap * 0.46, 65, '#995432', 'none', 0) +
          b(x - gap * 0.12, 41, gap * 0.24, 65, '#ffa247', 'none', 0)
        )
      }) +
      l(180 - 2 * gap, 123, 180 + 2 * gap, 123, ink) +
      rep(5, (i) => l(180 + (i - 2) * gap, 110, 180 + (i - 2) * gap, 128, ink, 1.3)) +
      t(180, 147, fmt(4 * step, 'mm'), ink, 14) +
      values('屏距 ' + fmt(L, 'm'), '条纹间距 ' + fmt(step, 'mm'))
    )
  })
})()
;
// scenes-fields.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const metal = (x, y, charge) =>
    o(
      x,
      y,
      27,
      charge < 0 ? sky : charge === 0 ? '#f1f4f1' : warm,
      charge < 0 ? blue : charge === 0 ? gray : rust
    ) + t(x, y + 5, (charge > 0 ? '+' : '') + fmt(charge), ink, 15)
  scene('P09-1', '接触分电', '先相加再平分。符号随电荷量变化，灰球为电中性。', (q, z) => {
    return (
      title('接触前 / nC', '分开后 / nC') +
      metal(50, 87, 6) +
      metal(121, 87, q) +
      arrow(166, 87, 194, 87, dim) +
      metal(235, 87, z) +
      metal(306, 87, z) +
      [50, 121, 235, 306].map((x, i) => t(x, 138, i % 2 ? '乙' : '甲', dim, 13)).join('') +
      values('电荷总量 ' + fmt(q + 6, 'nC'), '每球 ' + fmt(z, 'nC'))
    )
  })
  scene('P09-2', '距离与力', '以同号电荷为例，箭头只表示方向。下方标出距离和力与初值的比。', (r, F) => {
    const a = 180 - 2 * r,
      z = 180 + 2 * r
    return (
      title('排斥 · 等大反向', '两点电荷相距 ' + fmt(r, 'cm')) +
      particle(a, 80, '+', 12) +
      particle(z, 80, '+', 12) +
      east(a - 17, 80, -32, rust) +
      east(z + 17, 80, 32, rust) +
      l(a, 122, z, 122, teal) +
      l(a, 117, a, 127, teal) +
      l(z, 117, z, 127, teal) +
      t(180, 145, fmt(r, 'cm'), ink, 13) +
      values('r/r₀ = ' + fmt(r / 20), 'F/F₀ = ' + fmt(F / 9))
    )
  })
  scene(
    'P09-3',
    '场强合成',
    '观察点上方是左电荷的场，下方是右电荷的场。两分量各按数值标出，箭头只示方向。',
    (x, E) => {
      const xx = 48 + 44 * x
      return (
        title('两个正电荷', E === 0 ? '合场为零' : E > 0 ? '合场向右' : '合场向左') +
        dash(48, 89, 312, 89) +
        particle(48, 89, '+') +
        particle(312, 89, '+') +
        t(48, 120, '1 nC', rust, 13) +
        t(312, 120, '4 nC', rust, 13) +
        o(xx, 89, 5, ink) +
        dash(xx, 49, xx, 129) +
        east(xx, 57, 35, teal) +
        east(xx, 123, -35, blue) +
        t(xx, 146, 'P', ink, 13) +
        values('向右 ' + fmt(9 / x ** 2, 'N/C'), '向左 ' + fmt(36 / (6 - x) ** 2, 'N/C'))
      )
    }
  )
  scene('P10-1', '电势能', '取电势为零处的电势能为零。一个电子的电势能以 eV 计，数值与电势相反。', (v, w) => {
    const y = 92 - 5.3 * v,
      h = 92 + 5.3 * v
    return (
      title('电势 / V', '电势能 / eV') +
      dash(15, 92, 170, 92) +
      dash(190, 92, 345, 92) +
      l(34, 76.1, 81, 76.1, teal, 3) +
      l(108, y, 155, y, teal, 3) +
      l(206, 107.9, 253, 107.9, rust, 3) +
      l(280, h, 327, h, rust, 3) +
      t(57, 67, 'A', teal, 13) +
      t(132, y > 85 ? y + 19 : y - 9, 'B', teal, 13) +
      t(230, 127, 'A', rust, 13) +
      t(303, h > 80 ? h + 19 : h - 9, 'B', rust, 13) +
      values('UAB = ' + fmt(3 - v, 'V'), 'ΔEₚ = ' + fmt(-w, 'eV'))
    )
  })
  scene('P10-2', '平行板', '相同面积内的箭头疏密示意电场强弱。电源保持接通，板间电压不变。', (d, E) => {
    const top = 89 - 8 * d,
      bottom = 89 + 8 * d,
      count = Math.round(E * 2)
    return (
      title('连接理想电源', '12 V') +
      p('M63 ' + top + 'H36V79M36 98V' + bottom + 'H63', gray, 1.8) +
      l(23, 79, 49, 79, ink, 2.6) +
      l(29, 98, 43, 98, ink, 2.6) +
      t(16, 77, '+', rust, 13) +
      t(16, 103, '−', blue, 13) +
      b(63, top - 5, 221, 5, warm, rust, 1) +
      b(63, bottom, 221, 5, sky, blue, 1) +
      rep(count, (i) => north(68 + (211 * (i + 0.5)) / count, top + 2, top - bottom + 5, teal)) +
      l(306, top, 306, bottom, ink, 1.4) +
      l(300, top, 312, top, ink) +
      l(300, bottom, 312, bottom, ink) +
      t(328, 94, 'd', dim, 14) +
      values('板距 ' + fmt(d, 'mm'), '场强 ' + fmt(E, 'kV/m'))
    )
  })
  scene(
    'P10-3',
    '偏转轨迹',
    '以正电荷为例，沿电场方向弯曲。灰色虚线是加速电压为 50 V 时的参考轨迹。',
    (voltage, y, u) => {
      const curve = (shift) => (q) => [94 + 149 * q, 78 + shift * 3.725 * q * q]
      const [x, yy] = curve(y)(u)
      return (
        title('正电荷向右入射', '偏转区长 4 cm') +
        b(94, 33, 149, 5, warm, rust, 2) +
        b(94, 147, 149, 5, sky, blue, 2) +
        t(81, 39, '+', rust, 15) +
        t(81, 153, '−', blue, 15) +
        rep(4, (i) => north(112 + 37 * i, 44, -96, ground)) +
        dash(94, 78, 243, 78) +
        east(36, 78, 52, teal) +
        graph(curve(8), 45, gray, 1.4, '4 4') +
        graph(curve(y), 45, teal, 2.1) +
        ball(x, yy, gold, 6) +
        p('M255 78h9m-4 0v' + 3.725 * y + 'm-5 0h9', rust, 1.5) +
        t(297, 85 + y * 1.8625, 'y', rust) +
        values('电压 ' + fmt(voltage, 'V'), '偏移 ' + fmt(y, 'mm'))
      )
    },
    2400
  )
  scene('P11-1', '拉伸导线', '线长变成原来的 n 倍，直径变成原来的 1/√n，横截面积变成原来的 1/n。', (n, R) => {
    const wire = (y, len, r, c, f) =>
      b(36, y - r, len, 2 * r, f, c, 0) + ellipse(36, y, 6, r, f, c) + ellipse(36 + len, y, 6, r, f, c)
    return (
      title('金属丝体积不变', '电阻率不变') +
      wire(59, 92, 17, teal, pale) +
      wire(119, 92 * n, 17 / sqrt(n), rust, warm) +
      t(152, 64, '原长 L₀', teal, 13, 'start') +
      values('长度比 ' + fmt(n), '横截面积比 ' + fmt(1 / n))
    )
  })
  const meter = (x, y, k) => o(x, y, 15, white, ink, 1.7) + t(x, y + 5, k, ink)
  const resistor = (x, y, text, c = teal) =>
    b(x - 28, y - 11, 56, 22, c === teal ? pale : warm, c, 1) + t(x, y + 5, text, c, 13)
  scene('P11-2', '分流', '上支路是表头。满偏时两支路电压都为 0.1 V。', (i, r) => {
    return (
      title('表头满偏 1 mA', '总电流 ' + fmt(i, 'mA')) +
      p('M14 90H83V53H277V128H83V90M277 90H345') +
      o(83, 90, 3) +
      o(277, 90, 3) +
      meter(180, 53, 'G') +
      resistor(180, 128, 'R', rust) +
      east(26, 90, 32, ink) +
      east(95, 53, 44) +
      east(95, 128, 44, rust) +
      t(180, 90, '两端电压相等', dim, 13) +
      values('分流 ' + fmt(i - 1, 'mA'), 'R = ' + fmt(r, 'Ω'))
    )
  })
  scene('P11-3', '电表外接', '安培表在分支节点以外，读数包含电压表分流。量程和电源没有画出。', (r, R) => {
    return (
      title('外接法', 'Rx = 100 Ω') +
      p('M15 72H345M107 72V132H279V72') +
      meter(58, 72, 'A') +
      resistor(190, 72, 'Rx') +
      meter(190, 132, 'V') +
      o(107, 72, 3) +
      o(279, 72, 3) +
      east(118, 72, 31) +
      east(118, 132, 31, rust) +
      t(188, 47, '待测支路', teal, 13) +
      values('U/I = ' + fmt(R, 'Ω'), '低估 ' + fmt(100 - R, '%'))
    )
  })
  scene('P12-1', '能量分配', '输入功率等于机械功率与铜损之和。线圈电流越大，发热增长越快。', (i, P) => {
    return (
      title('输入与输出', '各条使用同一标尺') +
      row(54, '输入', i / 6, fmt(12 * i, 'W'), blue) +
      row(94, '机械输出', P / 72, fmt(P, 'W')) +
      row(134, '铜损', (i * i) / 36, fmt(2 * i * i, 'W'), rust) +
      values('工作电流 ' + fmt(i, 'A'), '效率 ' + fmt((100 * P) / (12 * i), '%'))
    )
  })
  scene(
    'P12-2',
    '内外电阻',
    '电流相同时，两个串联电阻分得的电压与电阻成正比。外电阻为零只作理论比较。',
    (r, P) => {
      const current = 6 / (2 + r)
      return (
        title('电动势 6 V', '内阻 2 Ω') +
        row(55, '内电压', current / 3, fmt(2 * current, 'V'), rust) +
        row(92, '外电压', (r * current) / 6, fmt(r * current, 'V')) +
        row(131, '输出功率', P / 4.5, fmt(P, 'W'), blue) +
        values('电流 ' + fmt(current, 'A'), '输出效率 ' + fmt((100 * r) / (r + 2), '%'))
      )
    }
  )
  scene('P12-3', '电压分配', '端电压与内阻两端电压的和始终等于电动势。', (i, v) => {
    return (
      title('电动势 = 端电压 + 内电压', 'E = 3 V') +
      b(30, 61, 100 * v, 39, teal, 'none', 3) +
      b(30 + 100 * v, 61, 100 * i, 39, rust, 'none', 3) +
      rep(
        7,
        (j) => l(30 + 50 * j, 105, 30 + 50 * j, 113, ink, 1.4) + t(30 + 50 * j, 134, fmt(j / 2), dim, 13)
      ) +
      values('端电压 ' + fmt(v, 'V'), '内电压 ' + fmt(i, 'V'))
    )
  })
  scene(
    'P13-1',
    '线圈转动',
    '绿线是线圈的侧视投影，橙箭头是选定的正法线方向，蓝箭头是磁场。',
    (angle, phi) => {
      const a = rad(angle)
      return (
        title('侧视图', '法线转角 ' + fmt(angle, '°')) +
        rep(3, (i) => east(53, 49 + 42 * i, 253, sky)) +
        east(50, 91, 265, blue) +
        t(325, 96, 'B', blue) +
        l(180 - 55 * sin(a), 91 + 55 * cos(a), 180 + 55 * sin(a), 91 - 55 * cos(a), teal, 4.4) +
        segment(180, 91, 180 + 59 * cos(a), 91 + 59 * sin(a), rust, 2.6) +
        ball(180, 91, gold, 4) +
        values(
          '磁通量 ' + fmt(phi, 'mWb'),
          abs(phi) < 1e-6 ? '磁场平行线圈面' : phi > 0 ? '正向穿过' : '反向穿过'
        )
      )
    }
  )
  scene('P13-2', '波长', '同一水平距离内，波长越短，波峰越密。竖直高度不代表单个光子能量。', (lambda, E) => {
    const waves = (y, w, c) => graph((x) => [24 + 312 * x, y - 18 * sin((2 * PI * x * 1600) / w)], 250, c, 2)
    return (
      title('参考光 620 nm', '观察光 ' + fmt(lambda, 'nm')) +
      dash(24, 62, 336, 62) +
      waves(62, 620, teal) +
      dash(24, 122, 336, 122) +
      waves(122, lambda, rust) +
      values('单个光子 ' + fmt(E, 'eV'), '光子数率比 ' + fmt(lambda / 620))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  function crosses(x, y, n, m, dx, dy) {
    return rep(n * m, (i) =>
      p(
        'M' + (x + dx * (i % n) - 3) + ' ' + (y + dy * Math.floor(i / n) - 3) + 'l6 6m0 -6l-6 6',
        '#abc6c2',
        1.35
      )
    )
  }
  scene('P18-1', '有效长度', '绿色为电流方向。橙色标出导线垂直于磁场的长度分量。', (angle, f) => {
    const q = rad(angle),
      x = 180 - 57 * cos(q),
      y = 94 + 57 * sin(q)
    return (
      title('B 水平向右', '电流夹角 ' + fmt(angle, '°')) +
      rep(3, (i) => east(45, 52 + 42 * i, 262, sky)) +
      segment(x, y, 360 - x, 188 - y, teal, 3.3) +
      dash(x, y, 68, y) +
      dash(360 - x, 188 - y, 68, 188 - y) +
      l(68, y, 68, 188 - y, rust, 2.5) +
      t(29, 98, 'L⊥', rust) +
      values('L⊥ = ' + fmt(f * 0.5, 'm'), '安培力 ' + fmt(f, 'N'))
    )
  })
  scene(
    'P18-2',
    '轨迹',
    '以正粒子、磁场垂直纸面向里为例。每次演示用同样的时间转过半圈。',
    (v, d, u) => {
      const r = 28.5 * d,
        x0 = 130,
        y = 93
      const curve = (s) => [x0 + r * sin(PI * s), y + r * cos(PI * s)]
      const [x, yy] = curve(u)
      return (
        title('沿右方进入', '× 磁场向里') +
        b(x0, 30, 208, 126, '#f1f8f5', 'none', 1) +
        crosses(153, 46, 6, 4, 34, 31) +
        l(x0, 30, x0, 156, blue, 1.8) +
        east(x0 - 49, y + r, 47, teal) +
        east(x0 - 2, y - r, -47, rust) +
        graph(curve, 90, teal, 2) +
        l(x0, y, x, yy, rust, 1.35) +
        ball(x, yy, gold, 5) +
        values('半径 ' + fmt(d / 2, 'm'), '过界间距 ' + fmt(d, 'm'))
      )
    },
    2500
  )
  scene(
    'P18-3',
    '两段磁场',
    '以正离子为例。选速区的电场力与磁场力平衡，分析区只受磁场力。',
    (B, r, u) => {
      const radius = r * 2.1,
        theta = PI * u
      return (
        title('Ⅰ　匀速直线', 'Ⅱ　匀速圆周') +
        b(15, 34, 155, 5, warm, rust, 2) +
        b(15, 149, 155, 5, sky, blue, 2) +
        crosses(26, 59, 5, 3, 31, 32) +
        east(25, 121, 146) +
        north(80, 120, 24, teal) +
        north(80, 120, -24, rust) +
        o(80, 120, 4, gold) +
        b(187, 30, 156, 123, '#f2f8f6', 'none', 1) +
        crosses(206, 44, 4, 4, 38, 32) +
        l(187, 30, 187, 153, gray, 1.6) +
        graph((q) => [187 + radius * sin(q * PI), 121 - radius + radius * cos(q * PI)], 90, teal, 2.3) +
        ball(187 + radius * sin(theta), 121 - radius + radius * cos(theta), gold, 5) +
        values('选出 ' + fmt(4 / B, 'km/s'), '半径 ' + fmt(r, 'cm'))
      )
    },
    2300
  )
  scene('P19-1', '电量与面积', '矩形面积为通过的电荷量。同一张图中虚线一直表示原来的条件。', (sec, I) => {
    const width = 278 * sec,
      h = 51 * I
    return (
      title('感应电流 / A', '时间 / s') +
      p('M41 142h' + width + 'v-' + h + 'H41Z', teal, 1.8, pale) +
      p('M41 91H96.6V142', rust, 1.7, 'none', '4 4') +
      arrow(41, 142, 338, 142, gray, 1.1) +
      arrow(41, 142, 41, 31, gray, 1.1) +
      t(30, 43, '2', dim, 12) +
      t(30, 95, '1', dim, 12) +
      t(95, 157, '0.2', dim, 12) +
      t(319, 157, '1', dim, 12) +
      values('电流 ' + fmt(I, 'A'), '通过电量 0.2 C')
    )
  })
  scene(
    'P19-2',
    '导轨与棒',
    '磁场向里，棒向右运动。棒中电流向上，安培力向左，两水平力用同一标尺。',
    (v, F) => {
      return (
        title('垂直纸面向里', '速度 ' + fmt(v, 'm/s')) +
        crosses(62, 59, 9, 4, 32, 22) +
        p('M335 42H25V142H335', ink, 2.5) +
        b(16, 66, 18, 50, white, ink, 0) +
        t(25, 97, 'R', ink, 12) +
        b(172, 35, 12, 113, pale, teal, 1) +
        east(184, 91, 78, teal) +
        east(172, 91, -39 * (2 - F), rust) +
        (v > 0 ? north(178, 121, 49, blue) : '') +
        t(290, 96, '牵引力', teal, 13) +
        values('安培力 ' + fmt(2 - F, 'N'), F === 0 ? '合力为零' : F > 0 ? '合力向右' : '合力向左')
      )
    }
  )
  scene('P19-3', '电流斜率', '橙线是原条件。相同的电流降幅在更短时间内完成，图线更陡。', (ms, V) => {
    return (
      title('线圈电流 / A', '时间 / ms') +
      arrow(40, 137, 335, 137, gray, 1.3) +
      arrow(40, 137, 40, 30, gray, 1.3) +
      t(25, 49, '4', dim, 12) +
      rep(5, (i) => t(40 + i * 70, 155, i * 10, dim, 12)) +
      l(40, 45, 180, 137, rust, 1.7, '4 3') +
      l(40, 45, 40 + 7 * ms, 137, teal, 2.5) +
      o(40 + 7 * ms, 137, 4, teal, white) +
      values('|ΔI/Δt| ' + fmt(4000 / ms, 'A/s'), '电动势 ' + fmt(V, 'V'))
    )
  })
  scene('P20-1', '等效发热', '画的是电流的平方。绿色区域面积与橙色虚线下的矩形面积相等。', (pct, I) => {
    const x = 44 + 2.72 * pct,
      y = 139 - 0.95 * pct
    return (
      title('电流平方 / A²', '一个周期') +
      b(44, 44, x - 44, 95, pale, teal, 0) +
      arrow(44, 139, 332, 139, gray, 1.4) +
      arrow(44, 139, 44, 30, gray, 1.4) +
      l(44, y, 316, y, rust, 2, '4 3') +
      t(32, 48, '16', dim, 12, 'end') +
      t(44, 155, '0', dim, 12) +
      t(316, 155, 'T', dim, 12) +
      values('通电 ' + fmt(pct, '%'), '均方值 ' + fmt(I ** 2, 'A²'))
    )
  })
  scene(
    'P20-2',
    '输电损耗',
    '在送端功率固定时观察电流和导线压降。横条按各自标出的量程绘制。',
    (voltage, power) => {
      const i = 100 / voltage
      return (
        title('输电线总电阻 4 Ω', '送端 100 kW') +
        row(54, '电流 / 50 A', i / 50, fmt(i, 'A'), blue, 113) +
        row(92, '压降 / 200 V', i / 50, fmt(4 * i, 'V'), teal, 113) +
        row(130, '线损 / 10 kW', power / 10, fmt(power, 'kW'), rust, 113) +
        values('线损占比 ' + fmt(power, '%'), '收到 ' + fmt(100 - power, 'kW'))
      )
    }
  )
  scene('P21-1', '电荷与场能', '极板符号随电压反向。磁场能与电场能相互转化，总和不变。', (sec, elec) => {
    const c = cos((PI * sec) / 4),
      sgn = c > 0 ? ['+', '−'] : ['−', '+']
    return (
      title('LC 回路', 't = ' + fmt(sec, 'μs')) +
      p('M68 80V44H156V60M68 106V148H156V134', gray, 1.9) +
      l(40, 80, 96, 80, ink, 3) +
      l(40, 106, 96, 106, ink, 3) +
      p('M156 60' + rep(5, () => 'a7.4 7.4 0 0 1 0 14.8'), teal, 2.2) +
      (abs(c) > 1e-9
        ? rep(
            3,
            (i) =>
              t(48 + 20 * i, 72, sgn[0], c > 0 ? rust : blue, 14) +
              t(48 + 20 * i, 127, sgn[1], c > 0 ? blue : rust, 14)
          )
        : '') +
      t(269, 65, abs(c) < 1e-9 ? '极板不带电' : c > 0 ? '上正下负' : '上负下正', dim, 13) +
      b(205, 83, 128, 17, pale, 'none', 4) +
      b(205, 83, 1.28 * elec, 17, teal, 'none', 3) +
      b(205 + 1.28 * elec, 83, 1.28 * (100 - elec), 17, rust, 'none', 3) +
      t(269, 126, '能量总量不变', dim, 13) +
      values('电场能 ' + fmt(elec, '%'), '磁场能 ' + fmt(100 - elec, '%'))
    )
  })
  scene(
    'P21-2',
    '雷达回波',
    '这里只演示波的往返，计时器需另计 2 μs 的固定延迟。',
    (sec, d, u) => {
      const target = 39 + d * 0.091
      const x = 39 + 2 * min(u, 1 - u) * (target - 39),
        y = u < 0.5 ? 72 : 116
      return (
        title('回波往返', '扣除延迟 ' + fmt(sec - 2, 'μs')) +
        b(22, 52, 17, 85, sky, blue) +
        b(target, 52, 16, 85, warm, rust) +
        east(39, 72, target - 39, teal) +
        east(target, 116, 39 - target, rust) +
        ball(x, y, gold, 6) +
        values('传播路程 ' + fmt(d * 2, 'm'), '目标距离 ' + fmt(d, 'm'))
      )
    },
    3000
  )
  scene('P22-1', '零点校正', '深绿色是与压力成正比的净输出，橙色是零点偏置。', (x, U) => {
    return (
      title('空载仍有输出', '灵敏度 0.05 V/N') +
      b(34, 58, 288, 33, ground, 'none', 3) +
      b(34, 58, 48, 33, rust, 'none', 3) +
      b(82, 58, x * 6, 33, teal, 'none', 3) +
      rep(
        7,
        (i) => l(34 + 48 * i, 97, 34 + 48 * i, 105, ink, 1.3) + t(34 + 48 * i, 126, fmt(0.4 * i), dim, 12)
      ) +
      t(180, 148, '输出电压 / V', dim, 12) +
      values('净信号 ' + fmt(U - 0.4, 'V'), '零点 0.4 V')
    )
  })
  scene('P22-2', '光敏开关', '电压表接在 3 kΩ 电阻两端。超过或达到阈值时开关闭合。', (r, v) => {
    return (
      title('光敏电阻串联分压', '触发电压 4 V') +
      p('M36 39V60M36 92V104M36 136V148M36 98H164V148H36', ink, 1.8) +
      b(27, 60, 18, 32, warm, rust, 0) +
      b(27, 104, 18, 32, pale, teal, 0) +
      arrow(73, 43, 52, 57, rust, 1.5) +
      arrow(81, 50, 60, 64, rust, 1.5) +
      t(71, 81, fmt(r, 'kΩ'), rust, 13, 'start') +
      t(78, 126, '3 kΩ', teal, 13) +
      o(164, 122, 15, white, ink) +
      t(164, 127, 'V') +
      o(265, 78, 23, v >= 4 ? '#ffdfa1' : '#edf1f0', v >= 4 ? rust : gray, 2) +
      p('M253 66l24 24m-24 0l24 -24', v >= 4 ? rust : gray, 1.8) +
      t(265, 134, v >= 4 ? '开关闭合' : '开关断开', v >= 4 ? rust : dim, 14) +
      values('读数 ' + fmt(v, 'V'), '阈值 4 V')
    )
  })
})()
;
// scenes-thermal.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P23-2',
    '油膜测量',
    '左边是同一块油膜的面积估计，右边示意由它反推的厚度。两个方向的比例尺不同。',
    (area, d) => {
      const radius = 52 * sqrt(area / 600)
      return (
        title('俯视 · 估算面积', '侧视 · 推算厚度') +
        b(16, 32, 148, 120, sky, 'none', 3) +
        o(90, 92, radius, warm, rust) +
        rep(11, (i) => l(20 + 14 * i, 32, 20 + 14 * i, 152, '#50757d3a', 1)) +
        rep(9, (i) => l(16, 36 + 14 * i, 164, 36 + 14 * i, '#50757d3a', 1)) +
        b(193, 118, 150, 34, sky, 'none', 2) +
        b(193, 118 - d * 35, 150, d * 35, warm, rust, 1) +
        t(267, 141, '水面', blue, 12) +
        values('面积 ' + fmt(area, 'cm²'), '厚度 ' + fmt(d, 'nm'))
      )
    }
  )
  scene(
    'P24-1',
    '定容气体',
    '同一容器、相同粒子数。箭头长度按方均根速率的相对大小示意，并非所有分子等速。',
    (temp, pressure) => {
      const ratio = sqrt(pressure / 100)
      return (
        title('体积不变', '温度 ' + fmt(temp + 273, 'K')) +
        b(27, 42, 174, 103, sky, blue, 5) +
        rep(12, (i) => {
          const angle = i * 1.934
          const x = 50 + (i % 4) * 42,
            y = 61 + Math.floor(i / 4) * 32
          return (
            segment(x, y, x + 13 * ratio * cos(angle), y + 13 * ratio * sin(angle), teal, 1.4) +
            o(x, y, 4, teal, white)
          )
        }) +
        o(276, 88, 42, bg, ink) +
        rep(9, (i) => {
          const q = rad(150 + 30 * i)
          return l(276 + 32 * cos(q), 88 + 32 * sin(q), 276 + 37 * cos(q), 88 + 37 * sin(q), gray, 1.5)
        }) +
        segment(
          276,
          88,
          276 + 30 * cos(rad(150 + 1.2 * pressure)),
          88 + 30 * sin(rad(150 + 1.2 * pressure)),
          rust,
          2.7
        ) +
        o(276, 88, 3, rust) +
        t(276, 113, 'p', dim) +
        values('温度 ' + fmt(temp + 273, 'K'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene(
    'P24-2',
    '限位活塞',
    '活塞先上升，碰到挡板后体积固定。此时继续升温，压强才会上升。',
    (T, pressure) => {
      const v = min(1.5, T / 300)
      const y = 148 - 60 * v
      return (
        title('挡板在 1.5 L 处', T < 450 ? '等压膨胀' : T === 450 ? '刚好触挡板' : '等容升压') +
        b(49, y, 132, 148 - y, pale, 'none', 0) +
        p('M48 33V149H182V33', ink, 2.5) +
        b(49, y - 9, 132, 9, warm, rust, 1) +
        l(115, y - 9, 115, 32, rust, 5) +
        b(48, 42, 17, 7, ink, 'none', 0) +
        b(165, 42, 17, 7, ink, 'none', 0) +
        dash(48, 88, 182, 88) +
        rep(12, (i) =>
          o(64 + (i % 4) * 34, y + (146 - y) * (0.22 + 0.29 * Math.floor(i / 4)), 3.7, teal, 'none')
        ) +
        t(267, 69, '临界温度', dim, 13) +
        t(267, 94, '450 K', ink, 17) +
        t(267, 129, T <= 450 ? 'p 不变' : 'p/T 不变', teal, 14) +
        values('体积 ' + fmt(v, 'L'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene('P24-3', '双面薄膜', '肥皂膜有前、后两个表面，每个表面都沿整条活动边施加拉力。', (cm, F) => {
    const width = cm * 8,
      left = 180 - width / 2
    return (
      title('固定边框', '两面拉力同向') +
      b(left, 45, width, 83, sky, 'none', 0) +
      p(`M${left} 148V43h${width}V148`, ink, 3) +
      b(left - 9, 124, width + 18, 8, warm, rust, 1) +
      (cm > 0
        ? north(180 - width * 0.2, 119, cm * 2, teal) + north(180 + width * 0.2, 119, cm * 2, blue)
        : '') +
      t(180, 153, '活动边 ' + fmt(cm, 'cm'), rust, 13) +
      values('单面 ' + fmt(F / 2, 'mN'), '总拉力 ' + fmt(F, 'mN'))
    )
  })
  scene('P25-1', '能量收支', '箭头指向气体就增加内能，指向外界就减少内能。', (w, dU) => {
    return (
      title('取气体为系统', w > 0 ? '膨胀做功' : w < 0 ? '外界压缩气体' : '无功交换') +
      b(121, 48, 118, 94, pale, teal, 10) +
      t(180, 87, '气体') +
      t(180, 112, 'ΔU = ' + fmt(dU, 'J'), teal, 14) +
      east(29, 95, 81, rust) +
      t(66, 75, '吸热 60 J', rust, 13) +
      (w ? east(w > 0 ? 248 : 332, 95, w > 0 ? 84 : -84, blue) : '') +
      t(292, 75, '功 ' + fmt(abs(w), 'J'), blue, 13) +
      values('Q = 60 J', 'W外 = ' + fmt(-w, 'J'))
    )
  })
  scene('P25-2', '热机一周', '热机回到初态，吸热的一部分转化为净输出功，其余排给冷源。', (heat, eff) => {
    return (
      title('热源供热 1000 J', '内能改变量为 0') +
      b(20, 64, 114, 34, warm, 'none', 0) +
      o(155, 81, 34, pale, teal, 1.8) +
      t(155, 86, '热机', teal) +
      p('M189 81H214V53H326', teal, (34 * eff) / 100) +
      p('M189 81H214V121H326', rust, 34 * (1 - eff / 100)) +
      t(270, 87, '输出功', teal, 13) +
      t(270, 153, '向冷源放热', rust, 13) +
      values('输出 ' + fmt(1000 - heat, 'J'), '放热 ' + fmt(heat, 'J'))
    )
  })
  scene(
    'P26-1',
    '能级跃迁',
    '纵轴表示能量，能级越高，相邻两层的间隔越小。只画 n = 2 到 10。',
    (n, E, u) => {
      const y = (k) => 31 + (13.6 / k ** 2) * 34
      const start = y(n),
        end = y(2)
      return (
        title('氢原子能级', 'n = ' + n + ' → 2') +
        rep(9, (i) =>
          l(
            36,
            y(i + 2),
            171,
            y(i + 2),
            [2, n].includes(i + 2) ? teal : '#b4c6c1',
            [2, n].includes(i + 2) ? 2 : 1
          )
        ) +
        t(28, y(2) + 5, '2', dim, 12, 'end') +
        t(28, y(3) + 5, '3', dim, 12, 'end') +
        t(28, y(4) + 5, '4', dim, 12, 'end') +
        north(117, start, start - end, rust) +
        o(117, u < 0.5 ? start : end, 5.5, blue, white) +
        graph((q) => [192 + 142 * q, 93 + 10 * sin(2 * PI * (q * E - 2 * u))], 100, rust, 1.9) +
        t(265, 67, '发射光子', rust, 13) +
        t(265, 132, fmt(1240 / E, 'nm'), dim, 13) +
        values('初态 ' + fmt(-13.6 / n ** 2, 'eV'), '末态 −3.4 eV')
      )
    },
    1500
  )
  scene(
    'P26-2',
    '能量去向',
    '单个光子能量先用于克服逸出功。剩下部分是光电子可能获得的最大初动能。',
    (E, U) => {
      return (
        title('入射光子', '逸出功固定 2 eV') +
        row(52, '光子能量', E / 6, fmt(E, 'eV'), blue) +
        b(21, 84, 318, 29, bg, 'none', 3) +
        b(21, 84, 106, 29, rust, 'none', 3) +
        b(127, 84, 53 * U, 29, teal, 'none', 3) +
        t(75, 142, '逸出功', rust, 13) +
        t(227, 142, '最大初动能', teal, 13) +
        values('最大动能 ' + fmt(U, 'eV'), '遏止电压 ' + fmt(U, 'V'))
      )
    }
  )
  scene(
    'P26-3',
    '物质波',
    '用相同的水平标尺比较波长。波形表示相位变化，并非电子飞行的路径。',
    (volt, ratio) => {
      return (
        title('参考 100 V', '当前 ' + fmt(volt, 'V')) +
        dash(22, 60, 338, 60) +
        dash(22, 124, 338, 124) +
        graph((x) => [22 + x * 316, 60 - 19 * sin(8 * PI * x)], 160, teal) +
        graph((x) => [22 + x * 316, 124 - 19 * sin((8 * PI * x) / ratio)], 250, rust) +
        values('动量比 ' + fmt(1 / ratio), '波长比 ' + fmt(ratio))
      )
    }
  )
  scene(
    'P27-1',
    '母核剩余',
    '每条竖线代表一次减半后留下的份额。色带显示剩余比例，适用于大量原子核。',
    (h, remain) => {
      return (
        title('初始母核总数为 100%', '半衰期 6 h') +
        b(22, 71, 316, 33, warm, 'none', 1) +
        b(22, 71, 3.16 * remain, 33, teal, 'none', 1) +
        rep(5, (i) => {
          const x = 22 + 316 / 2 ** i
          return l(x, 66, x, 109, ink, 1.1) + t(x, 56 - 18 * (i % 2), i * 6 + ' h', dim, 12)
        }) +
        t(180, 137, '每隔 6 h，绿色区域减半', dim, 13) +
        values('剩余 ' + fmt(remain, '%'), '已衰变 ' + fmt(100 - remain, '%'))
      )
    }
  )
  scene('P27-2', '结合能', '核子总数没有改变。总结合能越大，相应的总静质量就越小。', (e, q) => {
    return (
      title('总核子数 20', '结合能比较') +
      row(56, '反应前', 140 / 180, '140 MeV') +
      row(95, '反应后', (q + 140) / 180, fmt(q + 140, 'MeV'), rust) +
      t(180, 141, q > 0 ? '反应放能，静质量减少' : q < 0 ? '反应吸能，静质量增加' : '静质量总和不变', dim) +
      values('反应后 ' + fmt(q + 140, 'MeV'), 'Q = ' + fmt(q, 'MeV'))
    )
  })
  scene('P28-1', '电能去向', '每一步只把上一步实际获得的能量传给下一环节。', (eff, e) => {
    return (
      title('能量逐级传递', '储能往返效率 80%') +
      row(53, '日照输入', 1, '40 kW·h', blue, 88) +
      row(93, '光伏发电', eff / 100, fmt(e / 0.8, 'kW·h'), teal, 88) +
      row(133, '储能输出', e / 40, fmt(e, 'kW·h'), rust, 88) +
      values('光电效率 ' + fmt(eff, '%'), '总效率 ' + fmt(e * 2.5, '%'))
    )
  })
  scene(
    'P29-1',
    '断点定位',
    '去程、回程分开画，实际在同一条光纤里。图示为传播路程，不画内部光路细节。',
    (us, d, u) => {
      const len = 27 * d
      return (
        title('同一端收发', '光速约为真空中 2/3') +
        b(22, 56, 316, 62, sky, 'none', 3) +
        b(27, 63, len, 48, pale, 'none', 0) +
        p('M' + (27 + len) + ' 48l-5 20l8 20l-8 20l5 19', rust, 2.3) +
        east(27, 76, len, teal) +
        east(27 + len, 98, -len, teal) +
        ball(27 + len * 2 * min(u, 1 - u), u < 0.5 ? 76 : 98, gold, 6) +
        t(180, 146, '回波传播总路程 ' + fmt(2 * d, 'km'), dim, 13) +
        values('单程 ' + fmt(us / 2, 'μs'), '断点距离 ' + fmt(d, 'km'))
      )
    },
    2600
  )
  scene(
    'P30-1',
    '两只钟',
    '两只钟都计量同一对事件的时间间隔。按各自参考系的时钟画出平均读数。',
    (v, T, u) => {
      const clock = (x, time, c) =>
        o(x, 85, 43, bg, dim, 1.3) +
        rep(12, (i) => {
          const a = (PI * i) / 6
          return l(x + 34 * cos(a), 85 + 34 * sin(a), x + 40 * cos(a), 85 + 40 * sin(a), gray, 1.35)
        }) +
        segment(x, 85, x + 29 * sin((PI * time * u) / 6), 85 - 29 * cos((PI * time * u) / 6), c, 2.7) +
        o(x, 85, 3, c)
      return (
        title('粒子静止系', '实验室参考系') +
        clock(89, 3, teal) +
        clock(269, T, rust) +
        t(180, 150, '一圈代表 12 μs', dim, 12) +
        values('固有 ' + fmt(3 * u, 'μs'), '实验室 ' + fmt(T * u, 'μs'))
      )
    },
    3600
  )
  scene(
    'P31-1',
    '两段过程',
    '小车先粘连再上坡，图中比较的是三个状态的能量。把坡底作为重力势能零点。',
    (m, h) => {
      const E = 10 * (1 + m) * h
      return (
        title('碰撞 → 上坡', '最高点速度为零') +
        row(52, '碰前动能', 1, '32 J', blue) +
        row(94, '碰后动能', E / 32, fmt(E, 'J'), teal) +
        row(136, '末态势能', E / 32, fmt(E, 'J'), teal) +
        values('粘连速度 ' + fmt(8 / (1 + m), 'm/s'), '损失 ' + fmt(32 - E, 'J'))
      )
    }
  )
  scene('P31-2', '相对速度', '末端同速时相对速度变为零，三角形的面积正好对应最短板长。', (speed, len) => {
    const xx = 48 + (130 * speed) / 4,
      yy = 139 - 13 * speed
    return (
      title('相对速度 / (m·s⁻¹)', '时间 / s') +
      p(`M48 139V${yy}L${xx} 139Z`, teal, 2, pale) +
      arrow(48, 139, 333, 139, dim, 1.2) +
      arrow(48, 139, 48, 29, dim, 1.2) +
      t(32, 39, '8', dim, 12) +
      t(32, 91, '4', dim, 12) +
      t(48, 156, '0', dim, 12) +
      t(178, 156, '1', dim, 12) +
      t(308, 156, '2', dim, 12) +
      o(xx, 139, 4, rust, white) +
      values('共速用时 ' + fmt(speed / 4, 's'), '面积 ' + fmt(len, 'm'))
    )
  })
  scene(
    'P31-3',
    '离轨平抛',
    '只画到最高点的最后一段圆弧和飞出后的轨迹，接收平面在轨道之外。',
    (r, d, u) => {
      const R = 48 * r,
        end = 129 + 48 * d
      const curve = (q) => [129 + 48 * d * q, 45 + 96 * q * q]
      return (
        title('末段圆弧', '水平飞出，落差 2 m') +
        p(`M${129 - R} ${45 + R} A${R} ${R} 0 0 1 129 45`, gray, 3) +
        dash(129, 45, 129, 45 + R) +
        o(129, 45 + R, 2, gray) +
        east(129, 45, sqrt(10 * r) * 15, teal) +
        graph(curve, 80, rust, 1.8, '3 3') +
        ball(...curve(u), gold, 6) +
        floor(155, 147, 161) +
        dash(129, 141, end, 141) +
        values('临界速度 ' + fmt(sqrt(10 * r), 'm/s'), '射程 ' + fmt(d, 'm'))
      )
    },
    2800
  )
  scene('P32-1', '出射切线', '橙色半径与绿色速度垂直。淡色虚线延伸到完整的四分之一圆。', (d, theta) => {
    const a = rad(theta),
      x = 106 + 103 * sin(a),
      y = 43 + 103 * cos(a)
    return (
      title('相同入射速率', '磁场带宽 ' + fmt(d, 'cm')) +
      b(106, 34, x - 106, 122, pale, 'none', 1) +
      l(106, 32, 106, 156, gray, 1.4) +
      l(x, 32, x, 156, gray, 1.4) +
      graph((q) => [106 + 103 * sin((PI * q) / 2), 43 + 103 * cos((PI * q) / 2)], 70, gray, 1.2, '3 3') +
      graph((q) => [106 + 103 * sin(a * q), 43 + 103 * cos(a * q)], 60, teal, 2.6) +
      east(47, 146, 55, teal) +
      l(106, 43, x, y, rust, 2) +
      o(106, 43, 3, rust) +
      ball(x, y, gold, 5) +
      segment(x, y, x + 36 * cos(a), y - 36 * sin(a), teal, 2.3) +
      values('偏转 ' + fmt(theta, '°'), '原方向比例 ' + fmt(100 * cos(a), '%'))
    )
  })
  scene(
    'P32-2',
    '双棒趋同',
    '示意两棒的速度随时间接近。以初速度平均值 5 m/s 作比较，横轴为归一化时间。',
    (dv, heat) => {
      const y = (q) => 92 - dv * 6.4 * Math.exp(-5 * q)
      return (
        title('速度 / (m·s⁻¹)', '无限长光滑导轨') +
        arrow(48, 148, 333, 148, dim, 1.2) +
        arrow(48, 148, 48, 29, dim, 1.2) +
        dash(48, 92, 323, 92) +
        t(35, 96, '5', dim, 12) +
        graph((q) => [48 + 270 * q, y(q)], 80, teal) +
        graph((q) => [48 + 270 * q, 184 - y(q)], 80, rust) +
        values('前棒初速 ' + fmt(5 + dv / 2, 'm/s'), '后棒初速 ' + fmt(5 - dv / 2, 'm/s'))
      )
    }
  )
  scene('P33-1', '交换坐标', '两图画同一份数据。对调坐标后，还要把斜率的单位一并取倒数。', (h, x2) => {
    return (
      title('纵轴 x² / m²', '纵轴 h / m') +
      [30, 209]
        .map(
          (x, i) =>
            arrow(x, 128, x + 123, 128, dim, 1.2) +
            arrow(x, 128, x, 36, dim, 1.2) +
            l(x, 128, x + 108, 50, teal, 2.1) +
            o(x + 27 * h, 128 - 19.5 * h, 5, rust, white) +
            t(x + 105, 41, i ? '4' : '20', dim, 11) +
            t(x + 60, 150, i ? '横轴 x² / m²' : '横轴 h / m', dim, 12) +
            t(x + 111, 142, i ? '20' : '4', dim, 11)
        )
        .join('') +
      values('斜率 5 m', '斜率 0.2 m⁻¹')
    )
  })
  scene('P33-2', '读图扣除', '把纵截距对应的总电阻分解。橙色是外部已知固定电阻，蓝色是电源内阻。', (R, Y) => {
    return (
      title('E/I = R + 2 + r', '固定部分共 3 Ω') +
      b(30, 64, 300, 28, bg, 'none', 2) +
      b(30, 64, 20, 28, blue, 'none', 1) +
      b(50, 64, 40, 28, rust, 'none', 1) +
      b(90, 64, 20 * R, 28, teal, 'none', 1) +
      rep(6, (i) => l(30 + 60 * i, 99, 30 + 60 * i, 106, dim, 1.5) + t(30 + 60 * i, 124, i * 3, dim, 12)) +
      t(181, 148, '回路总电阻 / Ω', ink, 13) +
      values('可变电阻 ' + fmt(R, 'Ω'), '外部固定电阻 2 Ω')
    )
  })
})()
;
// scenes-chemistry.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const amt = (v, u = 'mmol') => fmt(v, u)
  function partition(y, parts) {
    let x = 22
    return parts
      .map(([k, c]) => {
        const w = k * 316
        const box = b(x, y, Math.max(0, w), 23, c, 'none', 0)
        x += w
        return box
      })
      .join('')
  }
  function halfReaction(y, a, z, change, c) {
    return (
      lab(58, y, a, 90, c === rust) +
      east(112, y, 126, c) +
      t(176, y - 9, change, c, 13) +
      lab(299, y, z, 92, c === rust)
    )
  }
  scene(
    'C01-4',
    '转移电子',
    '上下两行转移同样数目的电子。标注只追踪变价中心，配平还需补齐 O 与 H。',
    (x, y) => {
      return (
        title('变价的原子', '得失电子量相等') +
        halfReaction(66, 'Mn(+7)', 'Mn(+2)', '每个得到 5e⁻', teal) +
        halfReaction(129, 'Fe(+2)', 'Fe(+3)', '每个失去 1e⁻', rust) +
        values('得电子 ' + amt(5 * x), '失电子 ' + amt(y))
      )
    }
  )
  scene('C02-1', '碳的去向', '三条横条合计始终为 10 mmol。碳先进入 HCO₃⁻，再进入 CO₂。', (x, y) => {
    const carbonate = max(0, 10 - x),
      bicarbonate = 10 - carbonate - y
    return (
      title('10 mmol 碳', '过量 H⁺ ' + amt(max(0, x - 20))) +
      row(54, 'CO₃²⁻', carbonate / 10, amt(carbonate), blue, 78) +
      row(94, 'HCO₃⁻', bicarbonate / 10, amt(bicarbonate), teal, 78) +
      row(134, 'CO₂', y / 10, amt(y), rust, 78) +
      values(
        '已消耗 H⁺ ' + amt(min(x, 20)),
        x < 10 ? '第一步' : x === 10 ? '第一步恰好完成' : x < 20 ? '第二步' : '碳酸盐耗尽'
      )
    )
  })
  scene(
    'C02-4',
    '混合气体',
    '以总量 1 mol 为基准，按体积分数换算各自的物质的量，再分别计算质量。',
    (percent, M) => {
      const part = percent / 100
      return (
        title('He + O₂ 共 1 mol', '同温同压') +
        partition(53, [
          [1 - part, teal],
          [part, rust],
        ]) +
        t(21, 105, 'He　' + fmt(1 - part, 'mol'), teal, 13, 'start') +
        t(339, 105, 'O₂　' + fmt(part, 'mol'), rust, 13, 'end') +
        t(180, 139, '总质量 ' + fmt(M, 'g'), ink, 14) +
        values('He ' + fmt(4 * (1 - part), 'g'), 'O₂ ' + fmt(32 * part, 'g'))
      )
    }
  )
  scene('C03-1', '反应限量', '按 Fe + 2Fe³⁺ → 3Fe²⁺ 核算。横条展示反应结束后的铁元素去向。', (n, y) => {
    const solid = max(0, n - 6),
      trivalent = max(12 - 2 * n, 0)
    return (
      title('铁元素守恒', '铁总量 ' + amt(12 + n)) +
      row(54, 'Fe 固体', solid / 18, amt(solid), gray, 85) +
      row(94, 'Fe³⁺', trivalent / 18, amt(trivalent), rust, 85) +
      row(134, 'Fe²⁺', y / 18, amt(y), teal, 85) +
      values('反应掉 ' + amt(min(n, 6)) + ' 铁', n === 6 ? '恰好反应' : n > 6 ? '铁粉过量' : 'Fe³⁺ 过量')
    )
  })
  scene(
    'C03-2',
    '分开计量',
    '上条按合金质量分配，下条按贡献的电子量分配。每摩尔 Al 失去 3 mol 电子，每摩尔 Mg 失去 2 mol 电子。',
    (x, h2) => {
      const mg = (100 - x) * 0.06,
        al = x * 0.06
      return (
        title('镁 ' + amt(mg, 'g'), '铝 ' + amt(al, 'g')) +
        partition(40, [
          [mg / 6, teal],
          [al / 6, rust],
        ]) +
        t(22, 96, '镁失 ' + amt(mg / 12, 'mol') + ' e⁻', teal, 13, 'start') +
        t(338, 96, '铝失 ' + amt(al / 9, 'mol') + ' e⁻', rust, 13, 'end') +
        partition(114, [
          [mg / (24 * h2), teal],
          [al / (18 * h2), rust],
        ]) +
        values('电子总量 ' + amt(2 * h2, 'mol'), 'H₂ ' + amt(h2, 'mol'))
      )
    }
  )
  scene('C05-2', '氮的变价', '每摩尔 NO 的得电子量是每摩尔 NO₂ 的 3 倍。两者得电子总量固定。', (x, total) => {
    const no = (total * x) / 100,
      no2 = total - no
    return (
      title('铜给出 0.60 mol 电子', '分配给两种产物') +
      partition(47, [
        [(3 * no) / 0.6, teal],
        [no2 / 0.6, rust],
      ]) +
      t(22, 98, 'NO 得 ' + fmt(3 * no, 'mol') + ' e⁻', teal, 13, 'start') +
      t(338, 98, 'NO₂ 得 ' + fmt(no2, 'mol') + ' e⁻', rust, 13, 'end') +
      t(180, 137, '还原产物共 ' + fmt(total, 'mol'), dim, 14) +
      values('NO ' + amt(no, 'mol'), 'NO₂ ' + amt(no2, 'mol'))
    )
  })
  scene(
    'C06-1',
    '断键成键',
    '按键能计算能量收支。上行表示断键吸热，下行表示成键放热，中间是假想的气态原子。',
    (q, dH) => {
      const end = 120 - dH * 0.1
      return (
        title('气态原子', '每摩尔反应') +
        l(21, 120, 91, 120, teal, 2.5) +
        l(143, 40, 217, 40, dim, 2.5) +
        l(269, end, 339, end, rust, 2.5) +
        segment(91, 120, 143, 40, teal) +
        segment(217, 40, 269, end, rust) +
        t(55, 142, '反应物', teal, 13) +
        t(305, end - 12, '产物', rust, 13) +
        t(26, 69, '+800 kJ', teal, 13, 'start') +
        t(333, 59, '−' + q + ' kJ', rust, 13, 'end') +
        values('ΔH = ' + fmt(dH, 'kJ/mol'), dH < 0 ? '放热' : dH > 0 ? '吸热' : '焓变为零')
      )
    }
  )
  scene(
    'C06-3',
    '速率对照',
    '同一条反应中，A 的消耗速率数值为 B 的生成速率数值的两倍。图中用浓度变化量的绝对值。',
    (sec, v) => {
      return (
        title('2A → B', '单位 mmol/(L·s)') +
        row(56, '消耗 A', v / 40, fmt(v)) +
        row(98, '生成 B', v / 80, fmt(v / 2), rust) +
        t(180, 140, '观测时长 ' + fmt(sec, 's'), ink, 13) +
        values('|Δc(A)| 200 mmol/L', '|Δc(B)| 100 mmol/L')
      )
    }
  )
  scene(
    'C08-2',
    '金属回收',
    '浸出、分离各会损失一部分金属。算下一段的产量时，基数取上一段的产出。',
    (pct, amount) => {
      return (
        title('只追踪目标金属', '原料总质量 100 kg') +
        row(52, '原料中', 1, '20 kg', blue) +
        row(92, '已浸出', 0.8, '16 kg', teal) +
        row(132, '已回收', amount / 20, fmt(amount, 'kg'), rust) +
        values('分离损失 ' + fmt(16 - amount, 'kg'), '总回收率 ' + fmt(0.8 * pct, '%'))
      )
    }
  )
  scene(
    'C09-1',
    '能量路径',
    '两端的高度差固定，路径的最高点改变。图中只比较正、逆能垒与焓变。',
    (E, back) => {
      const y = 121 - E * 0.56,
        end = 149
      return (
        title('相对焓 / (kJ·mol⁻¹)', 'ΔH = −50 kJ/mol') +
        l(26, 121, 79, 121, teal, 2.6) +
        l(273, end, 334, end, rust, 2.6) +
        dash(67, y, 292, y) +
        p(`M79 121C129 121 136 ${y} 180 ${y}S222 ${end} 273 ${end}`, ink, 2.1) +
        north(68, 121, 121 - y, teal) +
        north(292, end, end - y, rust) +
        t(85, 145, '反应物', teal, 12) +
        t(322, 136, '产物', rust, 12) +
        values('正向 ' + fmt(E, 'kJ/mol'), '逆向 ' + fmt(back, 'kJ/mol'))
      )
    }
  )
  scene('C09-3', '量热校正', '把计量的热量分给溶液与量热器两部分，再除以本次生成水的量。', (C, H) => {
    return (
      title('共同升温 6 ℃', '水 0.050 mol') +
      partition(49, [
        [420 / (420 + C), teal],
        [C / (420 + C), rust],
      ]) +
      t(23, 101, '溶液吸热 2520 J', teal, 13, 'start') +
      t(338, 101, '量热器吸热 ' + fmt(C * 6, 'J'), rust, 13, 'end') +
      t(180, 141, '反应放热共 ' + fmt(2520 + C * 6, 'J'), dim, 14) +
      values('溶液热容 420 J/℃', '量热器 ' + fmt(C, 'J/℃'))
    )
  })
  scene('C10-2', '三段式', '表内为 2 L 容器中的物质的量。代入平衡常数前还要除以体积。', (n, pct) => {
    const rows = [
      ['量 / mol', 'A', 'B'],
      ['起始', '2', '0.20'],
      ['变化', '−' + fmt(pct / 50), '+' + fmt(n - 0.2)],
      ['平衡', fmt(2 - pct / 50), fmt(n)],
    ]
    return (
      rows
        .map(
          (fields, i) =>
            b(14, 11 + i * 36, 332, 34, [pale, bg, white, warm][i], 'none', 3) +
            fields
              .map((s, j) => t(68 + 111 * j, 33 + i * 36, s, i === 0 ? teal : i === 3 ? rust : ink, 14))
              .join('')
        )
        .join('') + values('A 净消耗 ' + fmt(pct / 50, 'mol'), 'B 净增加 ' + fmt(n - 0.2, 'mol'))
    )
  })
  scene('C10-3', '体积改变', '粒子的种类和数量暂时不变。容积越小，各组分的分压就越大。', (v, ratio) => {
    const w = 94 * v
    return (
      title('各分压同时改变', '温度保持不变') +
      b(24, 43, 302, 91, bg, gray, 1) +
      b(25, 44, w, 89, sky, 'none', 1) +
      b(25 + w, 39, 9, 99, warm, rust, 1) +
      l(34 + w, 89, 344, 89, rust, 4) +
      rep(10, (i) =>
        o(
          25 + w * (0.25 + 0.5 * (i % 2)),
          54 + 17 * Math.floor(i / 2),
          4.5,
          [teal, rust, blue][i % 3],
          white,
          1
        )
      ) +
      values('分压比 ' + fmt(1 / v), ratio === 1 ? '不移动' : ratio > 1 ? '逆向移动' : '正向移动')
    )
  })
  scene(
    'C10-4',
    '焓与熵',
    '同一标尺比较 ΔH° 和 TΔS°。横条相等时 ΔG° 为零，不能由此得出反应速率。',
    (T, G) => {
      return (
        title('反应商为 1', '单位 kJ/mol') +
        row(57, 'ΔH°', 0.5, '60') +
        row(99, 'TΔS°', T / 800, fmt(T * 0.15), rust) +
        t(180, 139, 'ΔH° − TΔS° = ' + fmt(G, 'kJ/mol'), ink, 14) +
        values('温度 ' + fmt(T, 'K'), G < 0 ? '正向有利' : G === 0 ? '处于平衡' : '逆向有利')
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C11-1',
    '稀释前后',
    '烧杯示意总体积。HA 的总量仍为 1 mmol，电离的份额上升，但单位体积内 H⁺ 变少。',
    (V, alpha) => {
      const H = (10 * alpha) / V
      return (
        title('稀释前 10 mL', '稀释后 ' + fmt(V, 'mL')) +
        cup(33, 42, 90, 102, 0.05) +
        cup(238, 42, 90, 102, V / 200) +
        east(140, 97, 77, dim) +
        t(179, 83, '加水', blue) +
        values('电离度 ' + fmt(alpha, '%'), 'H⁺ ' + fmt(H, 'mmol/L'))
      )
    }
  )
  scene(
    'C11-4',
    '滴定读数',
    '以计量点为界，先找过量的 H⁺ 或 OH⁻。色条标记 pH 区间，未向溶液添加指示剂。',
    (V, pH) => {
      const diff = 2 - 0.1 * V
      const x = 33 + (294 * pH) / 14
      return (
        title('HCl 2.00 mmol', 'NaOH ' + fmt(0.1 * V, 'mmol')) +
        b(33, 55, 147, 13, '#f2bea1', 'none', 1) +
        b(180, 55, 147, 13, '#a9cde4', 'none', 1) +
        rep(15, (i) => l(33 + i * 21, 70, 33 + i * 21, 75 + (i % 7 === 0 ? 6 : 0), gray, 1.15)) +
        t(33, 100, '0', dim, 13) +
        t(180, 100, '7', dim, 13) +
        t(327, 100, '14', dim, 13) +
        p(`M${x - 7} 37h14l-7 13Z`, teal, 1.6, teal) +
        l(x, 55, x, 68, ink, 2.6) +
        t(
          180,
          138,
          diff === 0 ? '恰好中和' : (diff > 0 ? 'H⁺' : 'OH⁻') + ' 理论过量 ' + fmt(abs(diff), 'mmol'),
          ink,
          14
        ) +
        values('总体积 ' + fmt(20 + V, 'mL'), 'pH = ' + fmt(pH))
      )
    }
  )
  scene(
    'C11-5',
    '浓度换算',
    'pM 每升高 1，残余金属离子浓度就降为原来的十分之一。下方两种离子的浓度单位均为 mol/L。',
    (x, y) => {
      return (
        title('Kₛₚ = 10⁻¹⁶', 'M(OH)₂ 固液平衡') +
        lab(78, 68, 'pOH = ' + fmt(14 - x), 121) +
        east(151, 68, 50, gray) +
        lab(276, 68, 'pM = ' + fmt(y), 126, true) +
        t(180, 119, 'pM + 2pOH = 16', ink, 16) +
        t(180, 145, fmt(y) + ' + 2 × ' + fmt(14 - x) + ' = 16', dim, 13) +
        values('OH⁻  ' + fmt(10 ** (x - 14)), 'M²⁺  ' + fmt(10 ** -y))
      )
    }
  )
  scene(
    'C12-3',
    '电流分配',
    '用电流效率把通过的总电量分给主反应与其他反应。析铜消耗的电子数是铜原子数的两倍。',
    (n, gCu) => {
      return (
        title('通过 100 mmol 电子', '阴极') +
        b(23, 48, 3.14 * n, 26, teal, 'none', 2) +
        b(23 + 3.14 * n, 48, 3.14 * (100 - n), 26, rust, 'none', 2) +
        t(22, 102, '析铜 ' + fmt(n, 'mmol') + ' e⁻', teal, 13, 'start') +
        t(338, 102, '其他 ' + fmt(100 - n, 'mmol') + ' e⁻', rust, 13, 'end') +
        t(180, 140, 'Cu²⁺ + 2e⁻ → Cu', ink, 16) +
        values('铜 ' + fmt(n / 2, 'mmol'), '质量 ' + fmt(gCu, 'g'))
      )
    }
  )
  scene(
    'C13-1',
    '轨道排布',
    '每格一个轨道。单占电子的自旋平行，同一轨道的一对电子自旋相反。',
    (n, single) => {
      return (
        title('3d 的五个轨道', '电子数 ' + n) +
        rep(5, (i) => {
          const x = 52 + 64 * i,
            paired = n > i + 5,
            occupies = n > i
          return (
            b(
              x - 26,
              53,
              52,
              52,
              occupies ? (paired ? warm : pale) : bg,
              occupies ? (paired ? rust : teal) : gray,
              3
            ) +
            (occupies ? north(paired ? x - 9 : x, 96, 34, teal) : '') +
            (paired ? north(x + 9, 62, -34, rust) : '') +
            t(x, 134, paired ? '成对' : occupies ? '单占' : '空', dim, 12)
          )
        }) +
        values('成对 ' + fmt((n - single) / 2) + ' 对', '未成对 ' + single + ' 个')
      )
    }
  )
  // A dashed outline marks a site, and the radial sector gives its occupancy probability.
  function site(x, y, portion) {
    const a = PI * 2 * portion - PI / 2
    const mark =
      portion === 1
        ? o(x, y, 8.8, rust, 'none')
        : portion === 0
          ? ''
          : p(
              `M${x} ${y}v-9A9 9 0 ${portion > 0.5 ? 1 : 0} 1 ${x + 9 * cos(a)} ${y + 9 * sin(a)}Z`,
              'none',
              0,
              rust
            )
    return o(x, y, 9, white, rust, 1.2) + mark
  }
  function cell(x, y, l0, d, drawSites = false, portion = 1) {
    return (
      b(x + d, y - d, l0, l0, 'none', gray, 0) +
      b(x, y, l0, l0, 'none', teal, 0) +
      [
        [x, y],
        [x + l0, y],
        [x + l0, y + l0],
        [x, y + l0],
      ]
        .map(([a, b]) => l(a, b, a + d, b - d, dim, 1.2) + ball(a, b, teal, 4) + ball(a + d, b - d, teal, 4))
        .join('') +
      (drawSites
        ? [
            [x + l0 / 2, y + l0 / 2],
            [x + l0 / 2 + d, y + l0 / 2 - d],
            [x + d / 2, y + l0 / 2 - d / 2],
            [x + d / 2 + l0, y + l0 / 2 - d / 2],
            [x + l0 / 2 + d / 2, y - d / 2],
            [x + l0 / 2 + d / 2, y + l0 - d / 2],
          ]
            .map((q) => site(q[0], q[1], portion))
            .join('')
        : '')
    )
  }
  scene('C15-2', '晶胞占位', '橙色扇形表示面心的平均占位率。每个面心由两个相邻晶胞共享。', (pct, n) => {
    return (
      title('A 在顶点', 'B 在面心') +
      cell(36, 73, 78, 32, true, pct / 100) +
      t(254, 72, 'A　8 × ⅛ = 1', teal, 14) +
      t(254, 106, 'B　6 × ½ × ' + fmt(pct, '%'), rust, 14) +
      t(254, 134, '= ' + fmt(n), rust, 14) +
      values('顶点 A 共 1 个', '面心 B 平均 ' + fmt(n) + ' 个')
    )
  })
  scene(
    'C15-3',
    '晶胞膨胀',
    '左右晶胞的化学式单位数相同。图中只用顶点定位边界，未展开内部结构。',
    (a, rho) => {
      return (
        title('原晶胞', '均匀膨胀后') +
        cell(33, 71, 72, 28) +
        cell(223, 71, 72 * a, 28 * a) +
        east(150, 90, 47, gray) +
        values('体积比 ' + fmt(a ** 3), '密度比 ' + fmt(rho))
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C16-1',
    '缺氢计数',
    '把 14 个位置两两分组，每比饱和式少一对 H，就增加一个不饱和度。圆点只用于计数。',
    (h, du) => {
      return (
        title('饱和式氢数 14', '氧不改变饱和氢数') +
        rep(
          7,
          (i) =>
            b(25 + i * 45, 48, 40, 59, i < h / 2 ? pale : warm, 'none', 6) +
            rep(2, (j) =>
              o(45 + i * 45, 66 + 23 * j, 7, i < h / 2 ? teal : white, i < h / 2 ? teal : rust, 1.3)
            )
        ) +
        t(180, 137, '(14 − ' + h + ') ÷ 2 = ' + du, ink, 16) +
        values('现有 ' + h + ' 个 H', '缺少 ' + du * 2 + ' 个 H')
      )
    }
  )
  scene('C16-3', '扣除杂质', '同一标尺下，纯度以实际取得的粗产品为分母，产率以理论纯产品为分母。', (p, y) => {
    return (
      title('质量 / g', '理论产量 10 g') +
      row(50, '理论产量', 1, '10 g', blue) +
      row(91, '粗产品', 0.8, '8 g', rust) +
      row(132, '纯产品', y / 100, fmt(0.1 * y, 'g'), teal) +
      values('杂质 ' + fmt(8 - 0.1 * y, 'g'), '产率 ' + fmt(y, '%'))
    )
  })
  scene('C18-3', '银镜折算', '在约定的计量关系中，先把不同物质折为普通醛基，再统一换算成银。', (n, gAg) => {
    return (
      title('二元醛 10 mmol', '一元醛 ' + fmt(n, 'mmol')) +
      lab(77, 64, '20 mmol —CHO', 140) +
      lab(282, 64, fmt(n, 'mmol') + ' —CHO', 140, true) +
      t(180, 69, '+', ink, 18) +
      p('M77 84V99H282V84', dim, 1.35) +
      north(180, 99, -17, dim) +
      t(180, 143, '析出 ' + fmt(40 + 2 * n, 'mmol') + ' Ag', ink, 15) +
      values('醛基 ' + fmt(n + 20, 'mmol'), '银 ' + fmt(gAg, 'g'))
    )
  })
  scene(
    'C19-2',
    '拆分肽链',
    '每个点代表一个残基，连线代表肽键。橙点是每条独立开放链的起点。示意一种分法。',
    (n, bonds) => {
      const begin = new Set(Array.from({ length: n }, (_, i) => Math.floor((i * 24) / n)))
      const point = (i) => [32 + 27 * (i < 12 ? i : 23 - i), i < 12 ? 64 : 118]
      return (
        title('沿折线共 24 个残基', '起点 ' + n + ' 个') +
        rep(23, (i) => (begin.has(i + 1) ? '' : l(...point(i), ...point(i + 1), dim, 3))) +
        rep(24, (i) => ball(...point(i), begin.has(i) ? rust : teal, 7)) +
        values('主链肽键 ' + bonds + ' 个', '水解需 ' + bonds + ' 个 H₂O')
      )
    }
  )
  scene(
    'C19-3',
    '互补配对',
    '两条链合计 500 对碱基。每对 G—C 贡献一个 G，每对 A—T 贡献一个 A。',
    (gPct, A) => {
      const GC = 500 - A
      const pair = (x, left, right, col, n) =>
        o(x, 66, 16, white, col) +
        o(x + 84, 66, 16, white, col) +
        t(x, 71, left, col) +
        t(x + 84, 71, right, col) +
        rep(n, (i) => dash(x + 18, 66 + 6 * (i - (n - 1) / 2), x + 66, 66 + 6 * (i - (n - 1) / 2), col))
      return (
        title('A—T 配对', 'G—C 配对') +
        pair(47, 'A', 'T', teal, 2) +
        pair(228, 'G', 'C', rust, 3) +
        b(22, 111, A * 0.632, 21, teal, 'none', 1) +
        b(22 + A * 0.632, 111, GC * 0.632, 21, rust, 'none', 1) +
        values('A—T ' + A + ' 对', 'G—C ' + GC + ' 对')
      )
    }
  )
  scene(
    'C20-2',
    '链与端基',
    '每个圆点表示一个单体形成的残基。相邻两点之间形成一个酯键，两端各保留一个官能团。',
    (n, M) => {
      const x = (i) => 180 + (i - (n - 1) / 2) * 13
      return (
        title('直链缩合', '相对分子质量') +
        l(x(0), 72, x(n - 1), 72, gray, 2.8) +
        rep(n, (i) => o(x(i), 72, 4.8, teal, teal)) +
        t(x(0) - 10, 77, 'HO', rust, 12, 'end') +
        t(x(n - 1) + 10, 77, 'COOH', rust, 12, 'start') +
        t(180, 131, '90 × ' + n + ' − 18 × ' + (n - 1) + ' = ' + M, ink, 15) +
        values('酯键 ' + (n - 1) + ' 个', '脱水 ' + (n - 1) + ' 个分子')
      )
    }
  )
  scene(
    'C21-1',
    '盐的来源',
    '绿色为产品中原料自带的 NaCl，橙色为除杂时新生成的 NaCl，灰色补至 18 g 参考线。',
    (x, y) => {
      return (
        title('原有目标物 18 g', '实际取得 17.1 g') +
        b(22, 56, 315, 26, ground, 'none', 1) +
        b(22, 56, 17.5 * (17.1 - x), 26, teal, 'none', 1) +
        b(22 + 17.5 * (17.1 - x), 56, 17.5 * x, 26, rust, 'none', 1) +
        t(22, 111, '来自原料 ' + fmt(17.1 - x, 'g'), teal, 13, 'start') +
        t(338, 111, '新生成 ' + fmt(x, 'g'), rust, 13, 'end') +
        t(180, 142, '原料中未回收 ' + fmt(0.9 + x, 'g'), dim, 13) +
        values('原有量 18 g', '回收率 ' + fmt(y, '%'))
      )
    }
  )
  scene('C22-1', '排放对比', '交点只代表排放相等。要严格低于另一方案，还要再多使用一次。', (n, y) => {
    const path = (x) => 48 + 14 * x
    const yAt = (g) => 143 - g * 0.21
    const x = path(n),
      fixed = yAt(180 + 5 * n),
      once = yAt(25 * n)
    return (
      title('总排放 / g', '使用次数') +
      arrow(48, 143, 344, 143, gray, 1.25) +
      arrow(48, 143, 48, 27, gray, 1.25) +
      l(48, 143, path(20), yAt(500), teal, 2.2) +
      l(48, yAt(180), path(20), yAt(280), rust, 2.2) +
      dash(x, 143, x, min(fixed, once)) +
      o(x, fixed, 4, rust, white) +
      o(x, once, 4, teal, white) +
      o(path(9), yAt(225), 6, 'none', ink) +
      t(36, yAt(180) + 4, '180', dim, 12, 'end') +
      t(48, 157, '0', dim, 12) +
      t(path(9), 157, '9', dim, 12) +
      t(path(20), 157, '20', dim, 12) +
      values('一次性 ' + fmt(25 * n, 'g'), '复用 ' + fmt(180 + 5 * n, 'g'))
    )
  })
  scene(
    'C23-1',
    '溶质去向',
    '起始 20 mg 溶质分成水中残留和材料吸附两部分。底部读数是总量，换算单位质量时再除以 0.50 g。',
    (c, q) => {
      const fixed = 20 - 0.25 * c
      return (
        title('只发生吸附', '质量守恒') +
        b(22, 46, (20 - fixed) * 15.8, 25, blue, 'none', 1) +
        b(22 + (20 - fixed) * 15.8, 46, fixed * 15.8, 25, rust, 'none', 1) +
        t(22, 101, '溶液残留', blue, 14, 'start') +
        t(336, 101, '材料吸附', rust, 14, 'end') +
        t(180, 139, '吸附量 ' + fmt(fixed, 'mg') + ' ÷ 0.50 g', dim, 14) +
        values('剩余 ' + fmt(20 - fixed, 'mg'), '吸附 ' + fmt(fixed, 'mg'))
      )
    }
  )
  scene('C24-3', '母液守恒', '左侧用液面高度表示水量。晶体不带结晶水，母液里的水只受蒸发影响。', (x, y) => {
    const water = 100 - x
    return (
      title('先蒸发再降温', '终温溶解度 20 g / 100 g 水') +
      cup(34, 39, 92, 111, water / 110) +
      t(246, 65, '母液中水 ' + fmt(water, 'g'), blue, 14) +
      t(246, 99, '溶解量 = ' + fmt(water, 'g') + ' × 0.2', dim, 13) +
      t(246, 133, '原有无水盐 60 g', ink, 14) +
      values('仍溶解 ' + fmt(60 - y, 'g'), '析晶 ' + fmt(y, 'g'))
    )
  })
  scene('C25-2', '计量与取样', '一个 MnO₄⁻ 氧化五个 Fe²⁺。箭头末端再按取样体积分数折回整份。', (v, n) => {
    return (
      title('样品定容 100.0 mL', '移取 25.00 mL') +
      rep(
        4,
        (i) =>
          b(24 + 79 * i, 57, 75, 37, i === 0 ? teal : pale, teal, 3) +
          t(61 + 79 * i, 80, '¼', i === 0 ? white : teal, 16)
      ) +
      t(62, 47, '滴定这份', teal, 12) +
      t(180, 133, fmt(0.02 * v, 'mmol') + ' × 5 × 4 = ' + fmt(n, 'mmol'), ink, 15) +
      values('移取部分 ' + fmt(n / 4, 'mmol'), '整份 ' + fmt(n, 'mmol'))
    )
  })
  scene(
    'C26-1',
    '缺陷示意',
    '100 个金属位点中，空框为空位，实心橙点为三价，实心绿点为二价。排列仅用于计数。',
    (n, t3) => {
      return (
        title('金属离子位点', '100 个 O²⁻') +
        rep(100, (i) => {
          const x = 32 + (i % 20) * 15.5,
            y = 47 + Math.floor(i / 20) * 18
          return i < n
            ? b(x - 4.5, y - 4.5, 9, 9, white, gray, 2)
            : o(x, y, 5, i < n + t3 ? rust : teal, 'none')
        }) +
        t(180, 147, '2 × ' + (100 - n - t3) + ' + 3 × ' + t3 + ' = 200', ink, 14) +
        values('M²⁺ ' + (100 - n - t3) + ' 个', 'M³⁺ ' + t3 + ' 个')
      )
    }
  )
  scene('C26-2', '反应方向', '同温下比较 Q 与 K。Q 增至 K 为止，或从更大的值降回 K。', (x, r) => {
    return (
      title('A(g) ⇌ 2B(g)', '起始 c(A) = 1 mol/L') +
      row(58, 'Q', (x * x) / 16, fmt(x * x), teal) +
      row(98, 'K', 0.25, '4', rust) +
      t(180, 141, r > 1 ? 'Q > K，B 净消耗' : r < 1 ? 'Q < K，B 净生成' : 'Q = K，无净变化', dim, 14) +
      values('c(B) ' + fmt(x, 'mol/L'), 'Q/K = ' + fmt(r))
    )
  })
})()
;
// notepad.js
'use strict'
// All drawing coordinates are normalised to the diagram, not the current window or pixel ratio.
function figureFrame(raw, caption = '放大图示') {
  if (!raw || !raw.includes('<svg')) return raw
  if (typeof pixelFigures !== 'undefined') raw = pixelFigures.transform(raw)
  return (
    '<div class="artboard">' +
    raw +
    crystalControls(raw) +
    btn(
      icon('expand', 15),
      'inspect',
      'enlarge',
      'aria-label="' + esc(caption) + '" title="' + esc(caption) + '"'
    ) +
    '</div>'
  )
}
function workingDrawing() {
  if (route === 'review' && args[1] === 'story' && typeof episodeDrawing === 'function')
    return episodeDrawing()
  if (route === 'cases') return caseDrawing()
  if (route === 'recite' && $('recitalPrompt')) return recitalDrawing()
  if (route === 'quest') {
    const row = flowRow()
    return row ? (row.pad ??= { grid: [], figure: [] }) : null
  }
  if (route !== 'run') return null
  const r = currentRun()
  if (!r) return null
  const key = currentQ().key
  r.scratch ??= {}
  r.scratch[key] ??= { grid: [], figure: [] }
  return r.scratch[key]
}
function padButton(q) {
  const paper = currentRun()?.scratch?.[q.key]
  return btn(
    icon('pen', 16) + (paper && (paper.figure.length || paper.grid.length) ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
handlers.scratch = () =>
  showDrawing(document.querySelector('.prompt-side .artboard svg, .quest-illustration .artboard svg'), 'grid')
handlers.inspect = (el) => showDrawing(el.closest('.artboard').querySelector('svg'), 'figure')
const penColours = ['#c44921', '#1b64b1', '#142f39']
// 演算纸在同一小问内共享。题图坐标随视图变化，各层分别保存，避免笔迹错贴。
const comparisonInk = new Map()
function studyDrawing(original) {
  const stage = original?.dataset.studyView
  const side = original?.closest('[data-side][data-duet]')
  if (stage !== undefined && side && route === 'pairs') {
    const { duet, side: index } = side.dataset
    if (!comparisonInk.has(duet))
      comparisonInk.set(duet, [
        { grid: [], views: [] },
        { grid: [], views: [] },
      ])
    const page = comparisonInk.get(duet)[index]
    return { grid: page.grid, figure: (page.views[stage] ??= []), temporary: true }
  }
  const card = original?.closest('.trace-grid [data-trace-part]')
  const page = card && route === 'cases' ? caseDrawing(Number(card.dataset.tracePart)) : workingDrawing()
  // 保留旧版的 figure 数组。四层新图的坐标系都与旧版不同。
  if (!page || route !== 'cases' || stage === undefined) return page
  page.views ??= {}
  return { grid: page.grid, figure: (page.views[stage] ??= []) }
}
function showDrawing(original, initial, archive = null) {
  const record = archive ? null : studyDrawing(original)
  const study = original?.dataset.studyView
  const slide = original?.closest('[data-side][data-duet]')
  const trace = original?.closest('.trace-grid [data-trace-part]')
  const backLabel = trace
    ? '返回四问'
    : (archive?.trigger || original)?.closest('.case-peek-ref')
      ? '返回材料'
      : original?.closest('.study-compare')
        ? '返回对照'
        : ''
  // 从合看进入标注时，暂存原窗口节点。返回时保留读图层、位点选择、滚动位置和键盘焦点。
  const parent = $('modal')
  const prior =
    backLabel && parent.open
      ? {
          nodes: Array.from(parent.childNodes),
          className: parent.className,
          top: parent.scrollTop,
          focus:
            parent.contains(document.activeElement) && document.activeElement !== parent
              ? document.activeElement
              : archive?.trigger || original?.closest('.artboard')?.querySelector('.enlarge'),
        }
      : null
  const heading = archive
    ? archive.title
    : study !== undefined && record && ((route === 'pairs' && slide) || (route === 'cases' && liveCase))
      ? (slide
          ? slide.dataset.side === '0'
            ? '甲题'
            : '乙题'
          : '第 ' + (Number(trace?.dataset.tracePart ?? liveCase.r.pos) + 1) + ' 问') +
        ' · ' +
        studyViews[study] +
        '图'
      : ''
  const paperName = heading || (record ? '题图与草稿' : '查看图示')
  const caption = heading && original.closest('.artboard')?.nextElementSibling
  const reading = caption?.matches?.('.study-reading') ? caption.textContent : ''
  let mode = initial,
    zoom = 1,
    pen = initial === 'grid' ? 0 : -1
  const sheets = record || { grid: [], figure: archive?.lines || [] },
    undone = { grid: [], figure: [] }
  let stroke = null,
    pointer = null,
    origin = null
  const tool = (name, label, svg) =>
    '<button type="button" data-tool="' +
    name +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '">' +
    (svg ? icon(svg, 18) : label) +
    '</button>'
  const penButtons = penColours
    .map(
      (color, i) =>
        '<button type="button" data-tool="ink' +
        i +
        '" style="--pen:' +
        color +
        '" aria-label="' +
        ['橙色笔', '蓝色笔', '黑色笔'][i] +
        '"><span></span></button>'
    )
    .join('')
  pop(
    paperName,
    (record && original
      ? '<div class="sheet-toggle">' + tool('figure', '题图标注') + tool('grid', '空白演算') + '</div>'
      : '') +
      '<div class="paper-tools">' +
      tool('out', '缩小', 'minus') +
      '<button type="button" data-tool="fit" id="zoomText" aria-label="适应窗口"></button>' +
      tool('in', '放大', 'next') +
      (archive
        ? ''
        : '<span class="divider"></span>' +
          tool('move', '拖动图纸', 'hand') +
          penButtons +
          '<span class="divider"></span>' +
          tool('undo', '撤销', 'undo') +
          tool('redo', '重做', 'redo') +
          tool('clear', '清空')) +
      '</div>' +
      '<div id="paperScroll"><div id="paperViewport"><div id="paperSheet"></div></div></div>' +
      (reading ? '<p class="study-zoom-reading">' + esc(reading) + '</p>' : '') +
      '<div class="sheet-tip"><small id="paperHint" role="status"></small>' +
      btn(prior ? backLabel : record ? '完成' : '关闭', 'close', 'btn primary') +
      '</div>'
  )
  const modal = $('modal'),
    paper = $('paperSheet'),
    scroll = $('paperScroll'),
    viewport = $('paperViewport')
  modal.classList.add('paper-dialog')
  if (heading) modal.classList.add('study-paper')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const view = original?.viewBox?.baseVal
  const ratio = () => (mode === 'figure' && view?.height ? view.width / view.height : 1.27)
  svg.setAttribute('aria-label', '手绘标注')
  const button = (name) => modal.querySelector('[data-tool="' + name + '"]')
  function renderMarks() {
    svg.replaceChildren()
    const group = document.createElementNS(svg.namespaceURI, 'g')
    const h = 1000 / ratio()
    for (const [i, coords] of sheets[mode]) {
      const path = document.createElementNS(svg.namespaceURI, 'path')
      path.setAttribute('stroke', penColours[i])
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('stroke-width', '3.3')
      path.setAttribute('fill', 'none')
      let d = 'M' + coords[0] + ' ' + (coords[1] * h) / 1000 + 'l0.1 0'
      for (let j = 2; j < coords.length; j += 2) d += 'L' + coords[j] + ' ' + (coords[j + 1] * h) / 1000
      path.setAttribute('d', d)
      group.append(path)
    }
    svg.append(group)
    if (archive) return
    button('undo').disabled = button('clear').disabled = !sheets[mode].length
    button('redo').disabled = !undone[mode].length
  }
  function layout() {
    const w = Math.max(scroll.clientWidth - 20, 240)
    const pw = Math.min(w, (scroll.clientHeight - 18) * ratio()) * zoom
    viewport.style.width = Math.max(w, pw) + 'px'
    viewport.style.height = Math.max(scroll.clientHeight - 20, pw / ratio()) + 'px'
    paper.style.width = pw + 'px'
    paper.style.height = pw / ratio() + 'px'
    $('zoomText').textContent = Math.round(zoom * 100) + '%'
    button('in').disabled = zoom >= 4
    button('out').disabled = zoom <= 1
  }
  function toolState() {
    paper.style.cursor = pen < 0 ? 'grab' : 'crosshair'
    if (archive) {
      $('paperHint').textContent = '原图和笔迹仅供回看。可以缩放和拖动。'
      return
    }
    for (const b of modal.querySelectorAll('[data-tool]')) {
      const id = b.dataset.tool
      if (['move', 'grid', 'figure', 'ink0', 'ink1', 'ink2'].includes(id)) {
        b.setAttribute('aria-pressed', String(id === mode || (pen < 0 ? id === 'move' : id === 'ink' + pen)))
      }
    }
    $('paperHint').textContent =
      (pen < 0
        ? heading
          ? '双击或双指缩放，拖动查看。选笔可标注。'
          : '点 + 放大，拖动查看。选彩笔后可在图上标注。'
        : '用手指、手写笔或鼠标书写。') +
      (record?.temporary
        ? '本页内分图保留，刷新或重做后清除。'
        : heading
          ? (mode === 'grid' ? '本问共用演算纸。' : '标注只保留在本层。') + '重做本题时清除。'
          : record
            ? ['cases', 'quest'].includes(route) || (route === 'review' && args[1] === 'story')
              ? '草稿保留至本题重做。'
              : '本组交卷前保留草稿。'
            : '关闭后清除标注。')
  }
  function display() {
    zoom = 1
    if (reading) modal.querySelector('.study-zoom-reading').hidden = mode !== 'figure'
    paper.replaceChildren()
    paper.classList.toggle('grid-sheet', mode === 'grid')
    if (mode === 'figure' && original) {
      const graphic = original.cloneNode(true)
      graphic.classList.add('source-img')
      graphic.style.width = graphic.style.height = '100%'
      graphic.style.maxWidth = 'none'
      graphic.style.margin = '0'
      paper.append(graphic)
    }
    svg.setAttribute('viewBox', '0 0 1000 ' + 1000 / ratio())
    paper.append(svg)
    renderMarks()
    layout()
    toolState()
    scroll.scrollLeft = scroll.scrollTop = 0
  }
  function savePad() {
    if (!record || record.temporary) return
    if (route === 'cases') return saveCase()
    save()
    const toggle = document.querySelector('.pad-open')
    if (toggle && route === 'quest') toggle.outerHTML = flowPadButton()
    if (toggle && route === 'run') toggle.outerHTML = padButton(currentQ())
    if (toggle && route === 'recite') toggle.outerHTML = recitalPad(db.recitals[ss()])
  }
  function changeZoom(value) {
    const x = (scroll.scrollLeft + scroll.clientWidth / 2 - 10) / viewport.clientWidth
    const y = (scroll.scrollTop + scroll.clientHeight / 2 - 10) / viewport.clientHeight
    zoom = Math.max(1, Math.min(4, value))
    layout()
    scroll.scrollLeft = viewport.clientWidth * x - scroll.clientWidth / 2 + 10
    scroll.scrollTop = viewport.clientHeight * y - scroll.clientHeight / 2 + 10
  }
  for (const b of modal.querySelectorAll('[data-tool]'))
    b.onclick = () => {
      const action = b.dataset.tool
      const strokes = sheets[mode],
        history = undone[mode]
      if (action === 'grid' || action === 'figure') {
        mode = action
        pen = 0
        display()
        return
      }
      if (action === 'fit') changeZoom(1)
      if (action === 'in') changeZoom(zoom + 0.5)
      if (action === 'out') changeZoom(zoom - 0.5)
      if (action === 'move') pen = -1
      if (action.startsWith('ink')) pen = +action.slice(-1)
      if (action === 'undo' || action === 'redo' || action === 'clear') {
        if (action === 'clear') history.push(strokes.splice(0))
        if (action === 'undo' && strokes.length) history.push([strokes.pop()])
        if (action === 'redo' && history.length) strokes.push(...history.pop())
        renderMarks()
        savePad()
      }
      toolState()
    }
  // 读图时按两指中点缩放。画笔模式下不接管第二个触点，避免误画或意外缩放。
  let zoomKey
  if (heading) {
    const fingers = new Map()
    let gesture = null
    const distance = (a, b) => Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    const locate = (x, y) => {
      const box = paper.getBoundingClientRect()
      return { u: (x - box.left) / box.width, v: (y - box.top) / box.height }
    }
    const magnify = (scale, x, y, { u, v }) => {
      zoom = Math.min(4, Math.max(1, scale))
      layout()
      const box = paper.getBoundingClientRect()
      scroll.scrollLeft += box.left + box.width * u - x
      scroll.scrollTop += box.top + box.height * v - y
    }
    paper.addEventListener('dblclick', (e) => {
      if (pen >= 0 || pointer !== null) return
      e.preventDefault()
      magnify(zoom === 1 ? 2 : 1, e.clientX, e.clientY, locate(e.clientX, e.clientY))
    })
    paper.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || pen >= 0 || fingers.size >= 2) return
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (fingers.size === 2) {
        paper.setPointerCapture(e.pointerId)
        const [a, b] = fingers.values()
        gesture = { ...locate((a.x + b.x) / 2, (a.y + b.y) / 2), base: zoom / distance(a, b) }
        pointer = origin = null
        e.stopImmediatePropagation()
      }
    })
    paper.addEventListener('pointermove', (e) => {
      if (!fingers.has(e.pointerId)) return
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (!gesture) return
      const [a, b] = fingers.values()
      magnify(gesture.base * distance(a, b), (a.x + b.x) / 2, (a.y + b.y) / 2, gesture)
      e.stopImmediatePropagation()
    })
    const dropFinger = (e) => {
      if (!fingers.delete(e.pointerId) || !gesture) return
      gesture = null
      if (fingers.size === 1) {
        const [id, a] = fingers.entries().next().value
        pointer = id
        origin = [a.x + scroll.scrollLeft, a.y + scroll.scrollTop]
      }
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
      paper.addEventListener(type, dropFinger)
    zoomKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || !paper.isConnected) return
      if (!['+', '=', '-', '0'].includes(e.key)) return
      e.preventDefault()
      changeZoom(e.key === '0' ? 1 : zoom + (e.key === '-' ? -0.5 : 0.5))
    }
    modal.addEventListener('keydown', zoomKey)
  }
  const toPoint = (e) => {
    const box = paper.getBoundingClientRect()
    return [
      Math.round((1000 * (e.clientX - box.left)) / box.width),
      Math.round((1000 * (e.clientY - box.top)) / box.height),
    ].map((n) => Math.min(1000, Math.max(0, n)))
  }
  paper.onpointerdown = (e) => {
    if (pointer !== null || e.button !== 0) return
    if (pen >= 0 && sheets[mode].length >= 120) {
      $('paperHint').textContent = '这页草稿已满，撤销或清空后可继续。'
      return
    }
    e.preventDefault()
    paper.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    if (pen < 0) {
      origin = [e.clientX + scroll.scrollLeft, e.clientY + scroll.scrollTop]
      return
    }
    stroke = toPoint(e)
    sheets[mode].push([pen, stroke])
    undone[mode] = []
    renderMarks()
  }
  paper.onpointermove = (e) => {
    if (pointer !== e.pointerId) return
    if (origin) {
      scroll.scrollLeft = origin[0] - e.clientX
      scroll.scrollTop = origin[1] - e.clientY
      return
    }
    if (!stroke || stroke.length >= 1600) return
    const [x, y] = toPoint(e)
    if (Math.hypot(x - stroke.at(-2), y - stroke.at(-1)) < 2) return
    stroke.push(x, y)
    const path = svg.lastElementChild.lastElementChild
    path.setAttribute('d', path.getAttribute('d') + 'L' + x + ' ' + y / ratio())
  }
  function finish(e) {
    if (pointer === null || pointer !== e.pointerId) return
    if (stroke) savePad()
    origin = stroke = pointer = null
  }
  paper.onpointerup = paper.onpointercancel = paper.onlostpointercapture = finish
  display()
  // 从材料或甲乙合看切进来时，同一个对话框已打开，浏览器不会自动把焦点移回新图纸。
  if (heading) {
    scroll.tabIndex = 0
    scroll.setAttribute('aria-label', heading + '，按加减键缩放，按 0 复位')
    scroll.setAttribute('aria-keyshortcuts', '+ - 0')
    scroll.focus({ preventScroll: true })
  }
  const resize = () => {
    if (paper.isConnected && modal.open) layout()
  }
  window.addEventListener('resize', resize)
  const stopLayout = () => {
    window.removeEventListener('resize', resize)
    if (zoomKey) modal.removeEventListener('keydown', zoomKey)
    modal.removeEventListener('cancel', restoreStudy)
    modal.removeEventListener('close', stopLayout)
  }
  function restoreStudy(event) {
    if (!prior || !paper.isConnected) return
    event.preventDefault()
    event.stopPropagation()
    stopLayout()
    modal.className = prior.className
    modal.replaceChildren(...prior.nodes)
    modal.scrollTop = prior.top
    prior.focus?.focus({ preventScroll: true })
  }
  modal.addEventListener('close', stopLayout, { once: true })
  if (prior) {
    modal.addEventListener('cancel', restoreStudy)
    modal.querySelector('.modalbar .ico').setAttribute('aria-label', backLabel)
    for (const el of modal.querySelectorAll('[data-act="close"]'))
      el.addEventListener('click', restoreStudy, { once: true })
  }
}
// The figure retains its scale while non-selected positions are subdued.
// Never expose a count, occupancy or answer through the layer controls.
function crystalControls(raw) {
  if (!raw.includes('data-crystal="cell"')) return ''
  const active = inkCrystal.positions.map((s, i) => (raw.includes(`data-site="${i}"`) ? s : ''))
  if (active[2] && raw.includes('data-face-sites="interior"')) active[2] = '面内'
  if (active.filter(Boolean).length < 2) return ''
  const choose = (s, k) => btn(s, 'sites:' + k, '', `aria-pressed="${k === 'all'}"`)
  return `<div class="site-tools field-switch" role="group" aria-label="突出晶胞位点">${choose('全部', 'all')}${active.map((s, k) => (s ? choose(s, k) : '')).join('')}</div>`
}
function highlightSites(type, el) {
  const box = el.closest('.artboard')
  if (!box) return
  for (const b of box.querySelectorAll('.site-tools button')) b.setAttribute('aria-pressed', String(el === b))
  for (const atom of box.querySelectorAll('[data-site]')) {
    atom.setAttribute('opacity', type === 'all' || type === atom.dataset.site ? '1' : '.11')
  }
}

handlers.sites = (type, el) => {
  highlightSites(type, el)
  // 合看和材料窗口复用正文的选择。甲乙彼此独立，关闭窗口后也能接着数。
  const pair = el.closest('.compare-plates [data-side]')
  const other = pair
    ? document.querySelector('.pair-side [data-side="' + pair.dataset.side + '"]')
    : el.closest('.case-peek-ref')
      ? $('caseRef')
      : null
  const button =
    other &&
    Array.from(other.querySelectorAll('.site-tools button')).find((b) => b.dataset.act === 'sites:' + type)
  if (button) highlightSites(type, button)
}
;
// inputs.js
'use strict'
function entry(run, q, out) {
  const draft = run.draft[q.key],
    saved = out ? ' disabled' : ''
  if (q.type === 'pick') {
    const strokes = run.ruledOut?.[q.key] || []
    return (
      '<div class="answer-intro"><b>' +
      (out ? '选项对照' : '选出一项') +
      '</b>' +
      (out ? '' : '<small>' + icon('strike', 15) + ' 可划去干扰项</small>') +
      '</div>' +
      '<div class="options" role="group" aria-label="选项">' +
      run.order[q.key]
        .map((a, i) => {
          const active = draft === a && !out?.skip,
            letter = 'ABCD'[i]
          const tone = out ? (a === 0 ? 'right' : active ? 'bad' : '') : active ? 'selected' : ''
          const excluded = !out && strokes.includes(a)
          return (
            '<div class="choice' +
            (excluded ? ' excluded' : '') +
            '">' +
            btn(
              '<span>' +
                letter +
                '</span><div>' +
                esc(q.ans[a]) +
                '</div>' +
                (tone === 'right' ? icon('check') : tone === 'bad' ? icon('x') : ''),
              'pick:' + a,
              'option ' + tone,
              'aria-pressed="' + active + '" aria-keyshortcuts="' + letter + ' ' + (i + 1) + '"' + saved
            ) +
            (!out
              ? btn(
                  icon('strike', 17),
                  'exclude:' + a,
                  'exclude',
                  'aria-pressed="' +
                    excluded +
                    '" aria-label="排除或恢复选项 ' +
                    letter +
                    '" title="排除或恢复选项 ' +
                    letter +
                    '"'
                )
              : '') +
            '</div>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  if (q.type === 'number') {
    return (
      '<div class="numeric"><div class="answer-intro"><label for="answer"><b>填写数值</b></label><small>' +
      esc(
        q.rounding ||
          (q.unit === '%'
            ? '填百分号前的数'
            : q.unit?.startsWith('×')
              ? '只填系数'
              : q.unit
                ? '单位已标出'
                : '直接填数')
      ) +
      '</small></div><div class="value-slot"><input id="answer" type="text" autocapitalize="none" autocomplete="off" inputmode="decimal" maxlength="64" aria-describedby="numberHelp" placeholder="输入答案" value="' +
      esc(draft) +
      '" ' +
      saved +
      '>' +
      (q.unit ? '<span class="answer-unit">' + esc(q.unit) + '</span>' : '') +
      '</div>' +
      (!out
        ? '<div class="mathpad">' +
          btn('±', 'numkey:sign', '', 'aria-label="切换正负号"') +
          btn('a / b', 'numkey:fraction', '', 'aria-label="输入分数线"') +
          btn('×10<sup>n</sup>', 'numkey:power', '', 'aria-label="输入科学计数法"') +
          btn('清空', 'numkey:empty', 'clear-number') +
          '</div>'
        : '') +
      '<div id="numberHelp" aria-live="polite"></div></div>'
    )
  }
  const locked = run.revealed[q.key] || out
  let html =
    '<div class="written"><div class="answer-intro"><label for="answer"><b>' +
    (locked ? '你的作答' : '写下关键步骤') +
    '</b></label><small>' +
    (locked ? '已锁定' : '也可在纸上完成') +
    '</small></div>' +
    '<textarea id="answer" maxlength="1600" placeholder="' +
    (locked
      ? out?.skip
        ? '本题已跳过'
        : '请对照纸上的作答核对要点'
      : '写出依据、列式和结论，完成后逐点核对。') +
    '" ' +
    (locked ? 'readonly' : '') +
    '>' +
    esc(draft) +
    '</textarea>' +
    (!locked
      ? '<div class="writing-tip"><small id="charCount">' +
        (draft?.length || 0) +
        ' / 1600</small><small>提交后按得分点自评</small></div>'
      : '') +
    '</div>'
  if (locked) {
    const points = out?.points ?? run.marked?.[q.key] ?? []
    html +=
      '<div class="rubric"><div class="answer-intro"><strong>按得分点自评</strong><small id="pointCount">' +
      points.length +
      ' / ' +
      q.ans.points.length +
      '</small></div>' +
      '<p class="muted">只勾选已独立写出的步骤，等价解法也可计入。</p>' +
      q.ans.points
        .map(
          (p, i) =>
            '<label><input type="checkbox" name="point" value="' +
            i +
            '" ' +
            (points.includes(i) ? 'checked' : '') +
            saved +
            '><span>' +
            esc(p) +
            '</span></label>'
        )
        .join('') +
      '</div>'
  }
  return html
}
function updateChoices() {
  const r = currentRun(),
    q = currentQ()
  if (!r || r.results[q.key]) return
  for (const b of document.querySelectorAll('.options .choice')) {
    const opt = b.querySelector('.option'),
      off = b.querySelector('.exclude')
    const index = +opt.dataset.act.split(':')[1]
    const active = r.draft[q.key] === index
    const excluded = !!r.ruledOut?.[q.key]?.includes(index)
    opt.classList.toggle('selected', active)
    opt.setAttribute('aria-pressed', String(active))
    b.classList.toggle('excluded', excluded)
    off.setAttribute('aria-pressed', String(excluded))
  }
  save()
  if (r.deferred) refreshPaper()
}
handlers.pick = (a) => {
  const run = currentRun(),
    q = currentQ()
  if (run.results[q.key]) return
  if (run.ruledOut?.[q.key]) run.ruledOut[q.key] = run.ruledOut[q.key].filter((i) => i !== +a)
  run.draft[q.key] = +a
  updateChoices()
}
handlers.exclude = (a) => {
  const r = currentRun(),
    q = currentQ()
  if (r.results[q.key]) return
  r.ruledOut ??= {}
  const old = r.ruledOut[q.key] || []
  if (r.draft[q.key] === +a) delete r.draft[q.key]
  r.ruledOut[q.key] = old.includes(+a) ? old.filter((i) => i !== +a) : [...old, +a]
  updateChoices()
}
function numberMessage(q, submit = false) {
  const input = $('answer'),
    state = $('numberHelp')
  const text = input.value.trim(),
    n = parseNumber(text, q.unit)
  const showError = !Number.isFinite(n) && submit
  input.setAttribute('aria-invalid', String(showError))
  state.classList.toggle('input-error', showError)
  if (showError)
    state.textContent =
      '请检查数值，可写 0.25、1/4、√2 或 2.5×10^-1。' +
      (q.unit ? '按题目标注的单位填数，或从单位栏选用其他可换算的单位。' : '本题只填数值。')
  else if (Number.isFinite(n) && q.rounding && Number.isFinite(reportedValue(q, n)))
    state.textContent = '按题意计为 ' + reportedValue(q, n).toFixed(q.decimals) + (q.unit ? ' ' + q.unit : '')
  else if (Number.isFinite(n) && (/[eE]/.test(text) || Number(text) !== n))
    state.textContent = '读作 ' + Number(n.toPrecision(10)) + (q.unit ? ' ' + q.unit : '')
  else state.textContent = input.disabled ? '' : '支持小数、分数、根号和科学计数法'
  return Number.isFinite(n)
}
handlers.numkey = (op) => {
  const input = $('answer')
  if (!input || input.disabled) return
  const before = input.value
  const a = input.selectionStart ?? before.length
  const b = input.selectionEnd ?? a
  if (op === 'empty') input.value = ''
  else if (op === 'sign') {
    const caret = Math.max(a, b)
    const prefix = before.slice(0, caret)
    const pos =
      Math.max(prefix.lastIndexOf('^'), prefix.toLowerCase().lastIndexOf('e'), prefix.lastIndexOf('/')) + 1
    const sign = before[pos]
    input.setRangeText(
      sign === '-' || sign === '−' ? '' : '-',
      pos,
      pos + (['+', '-', '−'].includes(sign) ? 1 : 0),
      'preserve'
    )
    if (caret === pos) input.setSelectionRange(pos + 1, pos + 1)
  } else {
    const text = op === 'fraction' ? '/' : '×10^'
    if (before.length - (b - a) + text.length > 64) return
    input.setRangeText(text, a, b, 'end')
  }
  input.focus({ preventScroll: true })
  input.dispatchEvent(new Event('input', { bubbles: true }))
}
function wireAnswers(run, q, commit = save) {
  const key = q.key
  document.querySelectorAll('[name=point]').forEach(
    (box) =>
      (box.onchange = () => {
        run.marked ??= {}
        run.marked[key] = Array.from(document.querySelectorAll('[name=point]:checked'), (el) => +el.value)
        $('pointCount').textContent = run.marked[key].length + ' / ' + q.ans.points.length
        commit()
      })
  )
  const input = $('answer')
  if (!input) return
  if (q.type === 'number') numberMessage(q)
  input.oninput = () => {
    run.draft[key] = input.value
    if (q.type === 'number') numberMessage(q)
    if ($('charCount')) $('charCount').textContent = input.value.length + ' / 1600'
    if (run.deferred) refreshPaper()
    commit()
  }
}
document.addEventListener('keydown', (e) => {
  if (route !== 'run' || $('modal').open || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
    return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    submit(false)
    return
  }
  if (e.target.closest('input,textarea,summary,select,a')) return
  const key = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(key)) {
    const i = 'ABCD'.includes(key) ? 'ABCD'.indexOf(key) : Number(key) - 1
    const row = document.querySelectorAll('.choice')[i]
    if (!row) return
    e.preventDefault()
    row.querySelector(e.shiftKey ? '.exclude' : '.option')?.click()
    return
  }
  if (e.key === 'Enter' && (!e.target.closest('button') || e.target.closest('.option.selected'))) {
    e.preventDefault()
    document.querySelector('#feedback .primary, .answerbar .primary')?.click()
  }
})
;
// notation.js
'use strict'
// One on-demand keypad. The original field owns its text, validation,
// input handler, draft storage and submit shortcut throughout.
;(function wireNotation() {
  const targets = [
    'input#answer',
    'textarea#answer',
    'input#questField',
    'textarea#questField',
    'textarea#firstMove',
    'textarea#sheetWork',
    'textarea#working',
    'textarea#jotField',
    'textarea#recallWrite',
    'textarea#retrievalWrite',
    'textarea#epNote',
    'input#epFormula',
    '.ph-ask input[type="text"]',
  ].join(',')
  const digits = '0123456789+-'
  const upper = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'
  const lower = '₀₁₂₃₄₅₆₇₈₉₊₋'
  const elements = 'H O C N S Cl Na K Mg Al Ca Fe Cu Zn Ag Mn Ba F Br I P Si Cr Pb'
  const layouts = {
    公式: {
      常用: '√ a/b xⁿ ×10ⁿ () π + − × ÷ = ≈ ² ³ · Δ',
      字母: 'α β γ θ φ λ μ ρ ω η ε σ τ ν Φ Ω',
      关系: '≠ ≤ ≥ ∝ ± ∞ ∥ ⊥ → ⇌ ∑ sin cos tan lg ln',
    },
    化学: {
      元素: elements,
      系数: '2 3 4 5 6 7 8 9 10 12 1 0 + ()',
      箭头: '+ → ⇌ ↑ ↓ = e⁻ Δ (s) (l) (g) (aq) — ≡ · ()',
      条件: '点燃 加热 高温 光照 电解 通电 催化剂 MnO₂ 浓硫酸',
      离子: 'H⁺ OH⁻ NH₄⁺ Na⁺ Fe²⁺ Fe³⁺ Cu²⁺ Cl⁻ SO₄²⁻ CO₃²⁻ NO₃⁻ HCO₃⁻',
    },
    上下标: {
      下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁ ₙ ₓ',
      上标: '² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹ ⁰ ¹ ⁺ ⁻ ⁿ ⁻¹ ⁻² ⁻³',
      电荷: '⁺ ⁻ ²⁺ ²⁻ ³⁺ ³⁻ ⁴⁺ ⁴⁻ e⁻',
    },
    单位: {
      力学: 'm cm mm km s min h m/s m/s² km/h kg g N N·s J kJ W Pa kPa Hz ° ℃',
      电磁: 'A mA V mV Ω kΩ C μC nC N/C V/m F μF T Wb W kW kW·h eV',
      化学: 'mol mmol g mg L mL mol/L mmol/L g/mol g/cm³ kJ/mol mol/(L·s) K ℃ kPa %',
    },
    更多: { 数式: '− π ×10ⁿ ² ³ () ( )' },
    元素: { 元素: elements },
    下标: { 下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁' },
    化学键: { 化学键: '— = ≡ () ( )' },
  }
  const units = [
    ...new Set(
      (
        Object.values(layouts.单位).join(' ') +
        ' dm μm nm pm m² cm² mm² km² m³ dm³ cm³ mm³ μL ms μs ns cm/s mm/s km/s cm/s² mm/s² rad t μg ' +
        'kN mN μN kN·s MJ mJ μJ W·h meV keV MeV MW mW μW MPa hPa kHz MHz GHz μA kV μV V/cm mC pC A·h mA·h ' +
        'MΩ mΩ mF nF pF mT μT mWb μWb μmol kmol μmol/L mol/m³ kg/mol J/mol kg/m³ g/mL g/L mol/(L·min) mmol/(L·s)'
      ).split(/\s+/)
    ),
  ]
  const unitMenus = new Map()
  function compatibleUnits(unit) {
    if (!unitMenus.has(unit))
      unitMenus.set(unit, [
        unit,
        ...units.filter((u) => u !== unit && Number.isFinite(parseNumber('1 ' + u, unit))),
      ])
    return unitMenus.get(unit)
  }
  const help = {
    '√': '输入根号，选中内容后可整体开方',
    'a/b': '输入分数线',
    xⁿ: '输入指数，幂用 ^ 表示',
    '×10ⁿ': '输入科学计数法',
    '()': '套入括号',
    '⇌': '可逆反应',
    '↑': '气体',
    '↓': '沉淀',
    '→': '向右箭头',
  }
  function node(tag, name, label = '') {
    const el = document.createElement(tag)
    el.className = name
    el.textContent = label
    return el
  }
  function button(parent, name, run, description = '') {
    const b = node('button', 'notation-key', name)
    b.type = 'button'
    if (description) {
      b.title = description
      b.setAttribute('aria-label', description)
    }
    b.addEventListener('click', run)
    parent.append(b)
    return b
  }
  const box = node('div', 'notation')
  box.dataset.texSkip = ''
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', '符号输入')
  const nav = node('div', 'notation-nav')
  const panel = node('div', 'notation-panel')
  const pages = node('div', 'notation-pages')
  const keys = node('div', 'notation-keys')
  keys.setAttribute('role', 'group')
  const footer = node('div', 'notation-footer')
  const hint = node('span', 'notation-tip')
  const status = node('div', 'notation-status')
  panel.id = 'notation-panel'
  status.setAttribute('role', 'status')
  footer.append(hint)
  const undo = button(footer, '撤销', restore, '撤销上次符号输入')
  button(footer, '收起', () => close(true), '收起符号栏')
  panel.append(pages, keys, footer)
  box.append(nav, panel, status)

  let field, numeric, targetUnit, menu, previous, composing, writing, pointer
  const watch = new MutationObserver(() => {
    if (!box.isConnected || !editable(field)) detach()
  })
  function editable(el) {
    return (
      el?.isConnected &&
      el.matches(targets) &&
      !el.disabled &&
      !el.readOnly &&
      (el.tagName === 'TEXTAREA' || el.type === 'text') &&
      !el.closest('[hidden],[inert],dialog:not([open]),details:not([open]),[aria-hidden="true"]')
    )
  }
  function detach() {
    watch.disconnect()
    box.remove()
    field = previous = null
    composing = false
  }
  function returnFocus() {
    if (editable(field) && document.activeElement !== field) field.focus({ preventScroll: true })
  }
  function close(focus) {
    if (focus) returnFocus()
    menu = ''
    panel.hidden = true
    for (const b of nav.querySelectorAll('[aria-controls]')) b.setAttribute('aria-expanded', 'false')
  }
  function attach(input) {
    if (!editable(input) || field === input) return
    detach()
    field = input
    const molecule = field.id === 'epFormula'
    numeric = field.tagName === 'INPUT' && !molecule
    const anchor = field.closest('.value-slot,.quest-number,label') || field
    targetUnit = numeric
      ? anchor.querySelector('.answer-unit,.quest-number > span')?.textContent.trim() || ''
      : ''
    nav.replaceChildren()
    let options
    if (numeric) {
      const hasPad = field.closest('.numeric')?.querySelector('.mathpad')
      const quick = hasPad ? ['√', 'xⁿ', 'π', '()'] : ['√', 'a/b', 'xⁿ']
      for (const k of quick) action(nav, k)
      options = hasPad && targetUnit ? [] : ['更多']
      if (targetUnit) options.push('单位')
    } else if (molecule) options = ['元素', '下标', '化学键']
    else
      options =
        typeof db !== 'undefined' && db.subject === 'C'
          ? ['化学', '上下标', '公式', '单位']
          : ['公式', '上下标', '单位', '化学']
    for (const label of options) {
      const b = button(nav, label, () => toggle(label, b))
      b.setAttribute('aria-controls', panel.id)
    }
    close(false)
    preview()
    anchor.after(box)
    for (let el = input; el; el = el.parentElement)
      watch.observe(el, {
        childList: true,
        attributeFilter: ['disabled', 'readonly', 'hidden', 'inert', 'open', 'aria-hidden'],
      })
  }
  function preview() {
    if (!field) return
    status.textContent = ''
    undo.disabled = !previous
    if (!numeric || !field.value || composing) return
    const n = parseNumber(field.value, targetUnit)
    if (!Number.isFinite(n) || Number(field.value) === n) return
    const existing = field.closest('.numeric')?.querySelector('#numberHelp')?.textContent || ''
    if (!/^(读作|按)/.test(existing))
      status.textContent = '换算得 ' + Number(n.toPrecision(10)) + (targetUnit ? ' ' + targetUnit : '')
  }
  function toggle(label, b) {
    const closing = menu === label
    close(closing)
    if (closing) return
    menu = label
    b.setAttribute('aria-expanded', 'true')
    const layout = numeric && label === '单位' ? { 换算: compatibleUnits(targetUnit) } : layouts[label]
    const names = Object.keys(layout)
    pages.replaceChildren()
    pages.hidden = names.length < 2
    for (const name of names) button(pages, name, () => show(name, layout[name]))
    show(names[0], layout[names[0]])
    panel.hidden = false
  }
  function show(name, entries) {
    for (const b of pages.children) b.setAttribute('aria-pressed', String(b.textContent === name))
    keys.setAttribute('aria-label', name + '快捷输入')
    keys.replaceChildren()
    keys.classList.toggle('notation-wide', menu === '单位' || name === '条件' || name === '离子')
    const items = Array.isArray(entries) ? entries : entries.split(' ')
    for (const k of items) action(keys, k, name)
    if (/^[上下]标$/.test(name)) {
      button(keys, '转换选区', () => insert('转换选区', name), '把选中的数字转为' + name).classList.add(
        'notation-convert'
      )
    }
    hint.textContent =
      name === '条件'
        ? '连同箭头输入，可先选中原箭头。'
        : name === '换算'
          ? '先填数值，省略单位时按题目标注。'
          : /^[上下]标$/.test(name)
            ? '可先选中数字，再转换。'
            : numeric
              ? '根号内有分数时写 √(1/2)。'
              : menu === '公式'
                ? '选中一段，可套括号或根号。'
                : '在光标处插入。'
  }
  function action(parent, k, name) {
    const sub = k.length === 1 && (lower + 'ₙₓ').includes(k)
    const sup = k.length === 1 && (upper + 'ⁿ').includes(k)
    const label =
      name === '条件'
        ? '添加条件和箭头，' + k
        : sub || sup
          ? (sub ? '下标' : '上标') + k.normalize('NFKC')
          : help[k]
    const b = button(parent, k, () => insert(k, name), label)
    if (sub || sup) b.classList.add('notation-script')
    if (k === '×10ⁿ') b.classList.add('notation-power')
  }

  function replace(start, end, text, a, b = a) {
    field.setRangeText(text, start, end, 'end')
    field.setSelectionRange(a, b)
    writing = true
    try {
      field.dispatchEvent(new Event('input', { bubbles: true }))
    } finally {
      writing = false
    }
    preview()
  }
  function restore() {
    if (!editable(field) || composing || !previous || previous.after !== field.value) return
    returnFocus()
    const { text, a, b } = previous
    previous = null
    replace(0, field.value.length, text, a, b)
  }
  function insert(k, name) {
    if (!editable(field) || composing) return
    const text = field.value
    const a = field.selectionStart,
      b = field.selectionEnd
    const selected = text.slice(a, b)
    returnFocus()
    let start = a,
      stop = b,
      part = k,
      offset = 0
    if (k === '转换选区') {
      const plain = selected.replace(/[０-９＋－]/g, (c) => c.normalize('NFKC')).replace(/−/g, '-')
      if (!/^[0-9+-]+$/.test(plain)) {
        status.textContent = '请先选中要转换的普通数字或正负号。'
        return
      }
      part = [...plain].map((c) => (name === '上标' ? upper : lower)[digits.indexOf(c)]).join('')
    } else if (name === '条件') {
      if (!selected && /[→⇌]$/.test(text.slice(0, a))) start--
      const arrow = text.slice(start, b) === '⇌' ? '⇌' : '→'
      part = '—(' + k + ')' + arrow
    } else if (k === '()') {
      part = '(' + selected + ')'
      if (!selected) offset = -1
    } else if (k === '√' && selected) part = '√(' + selected + ')'
    else if (k === 'a/b' || k === 'xⁿ' || k === '×10ⁿ') {
      const sign = k === 'a/b' ? '/' : k === 'xⁿ' ? '^' : '×10^'
      if (numeric && !selected && !text.slice(0, a).trim()) {
        status.textContent = '请先输入' + (k === 'a/b' ? '分子' : k === 'xⁿ' ? '底数' : '系数') + '。'
        return
      }
      part = (selected ? '(' + selected + ')' : '') + sign
    } else if (name === '换算') {
      // Append to an intact numerical value. To switch units, replace only a
      // selected suffix or a unit that this keypad just inserted.
      if (Number.isFinite(parseNumber(text))) start = stop = text.length
      else if (a === b && previous?.unitStart === a && previous.after === text) {
        start = previous.unitStart
        stop = previous.unitEnd
      } else if (!selected || b !== text.length || !Number.isFinite(parseNumber(text.slice(0, a)))) {
        status.textContent = '先填数值。换单位时，请选中末尾的原单位。'
        return
      }
      part = (start && !/\s$/.test(text.slice(0, start)) ? ' ' : '') + k
      // Leave the caret at the end of the quantity. Subsequent digits or the
      // original sign/fraction shortcuts must not edit a unit such as m/s².
      offset = -part.length
    }
    if (field.maxLength >= 0 && text.length - (stop - start) + part.length > field.maxLength) {
      status.textContent = '超过字数上限，请缩短内容后再插入。'
      return
    }
    const end = start + part.length
    previous = { text, a, b, after: text.slice(0, start) + part + text.slice(stop) }
    if (name === '换算') Object.assign(previous, { unitStart: start, unitEnd: end })
    replace(start, stop, part, end + offset)
  }
  // Mouse/touch keeps the keyboard and selection. Tab and Enter still reach
  // every control, including when the field is inside the journal dialog.
  box.addEventListener('mousedown', (e) => {
    if (e.button === 0) e.preventDefault()
  })
  box.addEventListener('click', (e) => e.stopPropagation())
  box.addEventListener('keydown', (e) => e.stopPropagation())
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        !field ||
        !menu ||
        e.isComposing ||
        e.key !== 'Escape' ||
        (e.target !== field && !box.contains(e.target))
      )
        return
      e.preventDefault()
      e.stopPropagation()
      close(true)
    },
    true
  )
  document.addEventListener('compositionstart', (e) => {
    if (e.target === field) composing = true
  })
  document.addEventListener('compositionend', (e) => {
    if (e.target === field) composing = false
  })
  document.addEventListener('input', (e) => {
    if (e.target !== field || writing) return
    previous = null
    preview()
  })
  function checkFocus() {
    if (field && !pointer && document.activeElement !== field && !box.contains(document.activeElement))
      detach()
  }
  // Do not collapse the row between a pointer press and the adjacent button's
  // click, which would move the target out from under the pointer.
  // On touch screens the compatibility mousedown follows pointerup.
  for (const event of ['pointerdown', 'mousedown'])
    document.addEventListener(
      event,
      () => {
        pointer = true
      },
      true
    )
  function released() {
    pointer = false
    if (field) setTimeout(checkFocus, 0)
  }
  document.addEventListener('pointerup', released, true)
  document.addEventListener('pointercancel', released, true)
  document.addEventListener('mouseup', released, true)
  // During a Tab transition the next focus target may still be the body at
  // the microtask checkpoint. Wait for the browser to finish moving focus.
  document.addEventListener('focusout', () => {
    if (field && !pointer) setTimeout(checkFocus, 0)
  })
  document.addEventListener('focusin', (e) => attach(e.target))
  attach(document.activeElement)
})()
;
// practice.js
'use strict'
const modeNames = {
  daily: '今日短练',
  chain: '跨章串联',
  lesson: '分阶训练',
  mission: '独立闯关',
  diagnostic: '入岛诊断',
  chapter: '章节测试',
  stage: '阶段复习',
  one: '一轮复习',
  two: '二轮复习',
  wrong: '错题订正',
  due: '到期回顾',
  favorite: '收藏训练',
  custom: '教师练习',
}
const errTypes = ['审题遗漏', '知识遗忘', '选错方法', '条件判断', '计算或单位', '表达不全']
let pendingStart = null,
  activeClock = null
const elapsed = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
function start(qs, mode, name, limit = 0, scope = null, delayed = mode === 'two') {
  if (!qs.length) {
    toast('当前范围没有题目，请换一个范围。')
    return
  }
  const keys = [...new Set(qs.map((q) => q.key))]
  const run = currentRun()
  if (
    run?.mode === mode &&
    (mode !== 'diagnostic' || run.scope === scope) &&
    !!run.deferred === !!delayed &&
    (run.limit || 0) === limit &&
    JSON.stringify(run.keys) === JSON.stringify(keys)
  ) {
    jump('run')
    return
  }
  pendingStart = { keys, mode, name: name || modeNames[mode], limit, scope }
  if (delayed) pendingStart.deferred = { flagged: {}, onPaper: {}, assessed: {}, duration: null }
  if (run) {
    pop(
      '还有一组训练未完成',
      '<p>正在进行「' +
        esc(run.name) +
        '」。开始新训练将替换本组进度，已提交的答题记录会保留。</p><div class="actions">' +
        action('继续上一组', 'resume') +
        btn('开始新训练', 'replace', 'btn') +
        '</div>'
    )
  } else handlers.replace()
}
handlers.replace = () => {
  if (!pendingStart) return
  const run = (db.runs[ss()] = {
    ...pendingStart,
    index: 0,
    results: {},
    help: {},
    draft: {},
    order: {},
    time: {},
    revealed: {},
    start: Date.now(),
  })
  pendingStart = null
  if (run.mode === 'diagnostic' && run.scope) {
    db.scope[ss()] = run.scope
    courseState.sub = null
  }
  run.keys.forEach((k) => {
    const q = questions[k]
    if (q.type === 'pick') run.order[k] = shuffle(q.ans.map((a, i) => i))
  })
  if (run.mode === 'lesson') db.last[ss()] = questions[run.keys[0]].s.id
  save()
  jump('run')
}
handlers.resume = () => jump('run')
handlers.learn = (id) => {
  const s = bySkill[id]
  if (!s) return
  if (!islandMissions[s.id]) return start(s.qs, s.custom ? 'custom' : 'lesson', s.name)
  const existing = currentRun()
  if (existing?.mode === 'lesson' && existing.keys.includes(s.qs[0].key)) return handlers.resume()
  const from = flowOrigin()
  jump(from?.kind === 'quest' && from.id === id && from.stage === 6 ? flowTaskPath(from) : tripRoute(s, 6))
}
handlers.leave = () => {
  pauseTime()
  save()
  jump('home')
}
function pauseTime() {
  if (!activeClock) return
  const { run, key, at } = activeClock
  run.touched = Date.now()
  run.time[key] = (run.time[key] || 0) + Math.max(0, run.touched - at) / 1000
  activeClock = null
}
function startClock() {
  const run = currentRun()
  if (!run || route !== 'run' || document.hidden || freezeRun(run)) return
  const key = run.keys[run.index]
  if (!run.results[key] && !activeClock) activeClock = { run, key, at: Date.now() }
}
function showTime() {
  const run = currentRun(),
    clock = $('clock')
  if (!clock || !run) return
  const key = run.keys[run.index],
    sec = (run.time[key] || 0) + (activeClock ? (Date.now() - activeClock.at) / 1000 : 0)
  if (freezeRun(run)) {
    clock.textContent = '用时 ' + elapsed(run.deferred.duration)
    return
  }
  let text = elapsed(sec)
  if (run.limit) {
    const total = Math.floor((Date.now() - run.start) / 1000)
    text = total > run.limit ? '超时 ' + elapsed(total - run.limit) : '剩余 ' + elapsed(run.limit - total)
  }
  clock.textContent = text
}
setInterval(showTime, 500)
window.addEventListener('pagehide', () => {
  if (route === 'run') {
    pauseTime()
    save()
  }
})
window.addEventListener('pageshow', startClock)
document.addEventListener('visibilitychange', () => {
  if (route !== 'run') return
  if (document.hidden) {
    pauseTime()
    save()
  } else startClock()
})
function currentQ() {
  const run = currentRun()
  return questions[run.keys[run.index]]
}
function correction(q) {
  return (
    '<div class="reason"><p>记录这次卡住的原因</p><div class="actions">' +
    errTypes
      .map((t, i) =>
        btn(
          t,
          'error:' + q.key + ':' + i,
          stat(q).error === t ? 'selected' : '',
          'aria-pressed="' + (stat(q).error === t) + '"'
        )
      )
      .join('') +
    '</div></div>'
  )
}
handlers.error = (key, i, el) => {
  const reason = stat(questions[key]).error === errTypes[i] ? '' : errTypes[i]
  db.answers[key].error = reason
  const pending = currentRun()?.results[key]
  if (pending && pending.attempt === stat(questions[key]).attempts) pending.reason = reason
  save()
  el.closest('.reason').outerHTML = correction(questions[key])
  if (route === 'errors') updateNotebookReason(questions[key])
}
function answerText(q) {
  if (q.type === 'pick') return esc(q.ans[0])
  if (q.type === 'written')
    return '<ol>' + q.ans.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol>'
  return esc(q.ans) + (q.unit ? ' ' + esc(q.unit) : '')
}
function diagram(q) {
  const raw = q.s.custom ? '' : workedScenes[q.key]?.plate() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function label(q) {
  return { pick: '单项选择', number: '数值填空', written: '纸笔作答' }[q.type]
}
function journeySteps(run) {
  const lesson = run.mode === 'lesson'
  return (
    '<div class="steps ' +
    (lesson ? 'ladder' : '') +
    '" role="group" aria-label="题目导航">' +
    run.keys
      .map((k, j) => {
        const completed = run.results[k],
          active = j === run.index
        const result = completed ? (completed.ok && !completed.help ? 'pass' : 'retry') : ''
        const label =
          '第 ' +
          (j + 1) +
          ' 题' +
          (lesson ? '，' + stages[j] : '') +
          (result === 'pass' ? '，独立完成' : result ? '，待补练' : '，未作答')
        const picture =
          result === 'pass'
            ? icon('check', 16)
            : result === 'retry'
              ? icon('repeat', 15)
              : lesson && active
                ? pixelArt('player', 30)
                : j + 1
        return btn(
          '<span>' + picture + '</span>' + (lesson ? stages[j] : ''),
          'item:' + j,
          (active ? 'active ' : '') + result,
          'aria-label="' + label + '"' + (active ? ' aria-current="step"' : '')
        )
      })
      .join('') +
    '</div>'
  )
}
function workHeading(run, q, blind) {
  const s = q.s,
    lesson = run.mode === 'lesson'
  const topic = lesson ? s.ch.title : blind ? '独立作答' : s.name
  return (
    '<div class="worktop"><div class="work-title">' +
    pixelArt(blind ? (run.mode === 'diagnostic' ? 'compass' : 'pencil') : s.code, 48) +
    '<div><small>' +
    subjects[ss()] +
    '　/　' +
    esc(topic) +
    '</small><h1>' +
    esc(run.name) +
    '</h1></div></div>' +
    '<div class="timer">' +
    icon('time', 17) +
    '<span id="clock"></span></div></div>'
  )
}
function promptView(run, q) {
  const index = run.index
  return (
    '<div class="prompt-side"><div class="between flex"><div class="eyebrow">' +
    String(index + 1).padStart(2, '0') +
    ' / ' +
    run.keys.length +
    '　' +
    label(q) +
    '</div>' +
    '<div class="flex marking">' +
    questionKitButton() +
    padButton(q) +
    star(q) +
    '</div></div><h2 class="stem">' +
    esc(q.text) +
    '</h2>' +
    solvedGraphic(q, !run.deferred && !!run.results[q.key]) +
    '</div>'
  )
}
function readyToSubmit(run, q, blind) {
  const key = q.key,
    view = run.revealed[key],
    help = run.help[key] || 0
  const available = !blind && !view
  return (
    (help
      ? '<aside class="help"><b>第一步</b>　' +
        esc(learningHints(q)[0]) +
        (help === 2
          ? (learningHints(q)[1] && modelCoaches[q.s.id]
              ? '<p><b>接着想</b>　' + esc(learningHints(q)[1]) + '</p>'
              : '') +
            hintLesson(q.s) +
            '<details class="solution"><summary>适用条件与易错点' +
            icon('down', 16) +
            '</summary>' +
            principle(q.s) +
            '</details>' +
            (q.s.custom ? '' : btn(icon('book', 16) + '回看这节课', 'go:lesson/' + q.s.id, 'text'))
          : '') +
        '</aside>'
      : '') +
    '<div class="answerbar"><div class="actions">' +
    (available && help < 2
      ? btn(icon('bulb') + (help ? '再给一步与图解' : '给个提示'), 'help', 'text')
      : '') +
    (!view ? btn('暂时不会', 'skip', 'text muted') : '') +
    '</div>' +
    action(q.type === 'written' ? (view ? '确认自评' : '核对步骤') : '提交答案', 'submit') +
    '</div>' +
    (available && !help
      ? '<small class="hintnote">使用提示后，本题会安排独立复测。</small>'
      : run.mode === 'diagnostic'
        ? '<small class="hintnote">跳过的题会进入补练，先按自己的思路作答。</small>'
        : '')
  )
}
// Keep the action and a single, relevant observation together on a small
// screen. The full solution and error breakdown stay in the same question.
function diagnosticFeedback(run, q, out, isEnd) {
  const clue = !out.ok && !out.skip && repairView(q, out)?.rows.find((r) => r.focus)?.text
  const note = out.ok ? q.solution : clue || learningHints(q)[0]
  const next = action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next')
  const guide = workedScenes[q.key]
    ? btn(icon('layers', 16) + '分步看图', 'questionSteps:' + q.key + ':run', 'text')
    : ''
  return `<section id="feedback" class="feedback diagnostic-answer${out.ok ? '' : ' retry'}" tabindex="-1" role="status">
    <h3>${pixelArt(out.ok ? 'badge' : 'idea', 25)}${out.ok ? '独立完成' : out.skip ? '已跳过' : '再想一步'}<small>${esc(partName(q))}</small></h3>
    ${!out.ok ? '<p><b>参考答案</b>　' + answerText(q) + '</p>' : ''}
    <p>${esc(note)}</p>
    <div class="actions feedback-actions">${next}${guide}</div>
  </section>
  <details class="memo diagnostic-review"><summary>查看解法与易错点${icon('down', 16)}</summary>
    ${!out.ok ? '<p>' + esc(q.solution) + '</p>' : ''}
    ${correctionGuide(q, out)}${!out.ok ? correction(q) : ''}
    <details class="solution"><summary>原理与适用条件${icon('down', 16)}</summary>${principle(q.s)}${hintLesson(q.s)}</details>
    <div class="actions">${journalButton(q.key)}${btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + q.s.id, 'text')}</div>
  </details>`
}
function afterAnswer(run, q, out) {
  const s = q.s
  const isEnd = Object.keys(run.results).length === run.keys.length
  if (run.mode === 'diagnostic') return diagnosticFeedback(run, q, out, isEnd)
  const [why, alternatives] = correctionParts(q, out)
  const feedback = out.ok
    ? out.help
      ? '在提示下完成'
      : '独立完成'
    : out.skip
      ? '已跳过，来看看思路'
      : '需要再练一次'
  return (
    '<section class="feedback ' +
    (!out.ok ? 'retry' : out.help ? 'assisted' : '') +
    '" id="feedback" tabindex="-1" role="status"><h3>' +
    pixelArt(out.ok && !out.help ? 'badge' : 'idea', 29) +
    feedback +
    '<small>' +
    elapsed(out.time) +
    '</small></h3>' +
    (q.type === 'number' ? '<p><b>正确数值</b>　' + answerText(q) + '</p>' : '') +
    '<p>' +
    esc(q.solution) +
    '</p>' +
    why +
    '<div class="actions feedback-actions">' +
    action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next') +
    (workedScenes[q.key] ? btn(icon('layers', 16) + '分步看图', 'showWork', 'text see-work') : '') +
    '</div></section>' +
    alternatives +
    (!out.ok ? correction(q) : '') +
    '<details class="memo"><summary>原理与适用条件' +
    icon('down') +
    '</summary>' +
    principle(s) +
    (s.custom
      ? ''
      : '<details class="solution"><summary>' +
        icon('book', 16) +
        '展开知识图解' +
        icon('down', 15) +
        '</summary>' +
        hintLesson(s) +
        '</details>') +
    '</details><div class="answerbar"><div class="actions">' +
    journalButton(q.key) +
    (s.custom ? '' : btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + s.id, 'text')) +
    (labFor(s) ? btn(icon('flask') + '去实验室', 'go:lab/' + labFor(s), 'text') : '') +
    '</div></div>'
  )
}
pages.run = () => {
  const run = currentRun()
  if (!run || run.keys.some((k) => !questions[k])) {
    delete db.runs[ss()]
    jump('home', true)
    return
  }
  const q = currentQ(),
    out = run.results[q.key]
  if (run.deferred) return timedSession(run, q)
  const blind = ['two', 'diagnostic', 'chapter', 'stage', 'daily'].includes(run.mode)
  const keyboard =
    q.type === 'pick' && !out
      ? '<div class="keys-tip"><kbd>A</kbd> – <kbd>' +
        'ABCD'[q.ans.length - 1] +
        '</kbd> 选答　 <kbd>Shift</kbd> + 字母排除　 <kbd>Enter</kbd> 提交</div>'
      : ''
  $('app').innerHTML =
    '<div class="work">' +
    workHeading(run, q, blind && !out) +
    journeySteps(run) +
    '<article class="surface question"><div class="solve-grid">' +
    promptView(run, q) +
    '<div class="answer-side">' +
    entry(run, q, out) +
    (!out ? readyToSubmit(run, q, blind) : '') +
    '</div></div>' +
    (out ? afterAnswer(run, q, out) : '') +
    '</article>' +
    keyboard +
    '</div>'
  wireAnswers(run, q)
  startClock()
  showTime()
}
handlers.item = (i) => {
  pauseTime()
  currentRun().index = +i
  save()
  render()
}
handlers.next = () => {
  const run = currentRun()
  let i = run.index
  for (let n = 0; n < run.keys.length; n++) {
    i = (i + 1) % run.keys.length
    if (!run.results[run.keys[i]]) return handlers.item(i)
  }
  handlers.finish()
}
handlers.help = () => {
  const r = currentRun(),
    k = currentQ().key
  r.help[k] = (r.help[k] || 0) + 1
  save()
  render(false)
  document.querySelector('.help').scrollIntoView({ block: 'nearest' })
}
handlers.skip = () => submit(true)
handlers.submit = () => submit(false)
function submit(skipped) {
  const run = currentRun(),
    q = currentQ(),
    key = q.key
  if (run.results[key]) return
  if (run.deferred) return handlers.paperNext()
  let a = run.draft[key]
  if (!skipped) {
    if (q.type === 'pick' && a == null) {
      toast('请先选择一个答案')
      return
    }
    if (q.type === 'number' && !numberMessage(q, true)) {
      $('answer').focus()
      return
    }
    if (q.type === 'written') {
      if (!run.revealed[key]) {
        run.revealed[key] = true
        save()
        render(false)
        document.querySelector('.rubric').scrollIntoView({ block: 'nearest' })
        return
      }
      a = Array.from(document.querySelectorAll('[name=point]:checked'), (e) => +e.value)
    }
  }
  pauseTime()
  storeAnswer(run, q, skipped, a)
  save()
  render(false)
  const panel = $('feedback')
  islandMath.typeset(panel)
  panel.focus({ preventScroll: true })
  panel.scrollIntoView({ block: 'center' })
  const actions = panel.querySelector('.feedback-actions')
  if (actions.getBoundingClientRect().bottom > innerHeight) actions.scrollIntoView({ block: 'end' })
}
function storeAnswer(run, q, skipped, a) {
  const key = q.key
  if (run.results[key]) return
  const help = !!run.help[key],
    ok = !skipped && grade(q, a),
    time = Math.round(run.time[key] || 0)
  run.results[key] = {
    attempt: (stat(q).attempts || 0) + 1,
    ok,
    help,
    time,
    points: q.type === 'written' && !skipped ? a : [],
    skip: skipped,
    response: skipped ? '' : String(q.type === 'pick' ? q.ans[a] : run.draft[key] || '').slice(0, 1600),
  }
  record(q, ok, help, time, run.mode, run.results[key])
}
handlers.finish = () => {
  const r = currentRun()
  if (Object.keys(r.results).length !== r.keys.length) return
  const weak = [
    ...new Set(r.keys.filter((k) => !r.results[k].ok || r.results[k].help).map((k) => questions[k].s.id)),
  ]
  if (r.mode === 'diagnostic') {
    db.focus ??= {}
    db.focus[ss()] = weak
  }
  let date = Date.now()
  while (db.reports.some((report) => report.date === date)) date++
  db.reports.unshift({
    name: r.name,
    sub: ss(),
    mode: r.mode,
    keys: r.keys,
    results: r.results,
    date,
    order: r.order,
    weak,
    limit: r.limit,
    scope: r.scope,
    duration: r.deferred?.duration ?? Math.round((Date.now() - r.start) / 1000),
    flags: r.deferred ? Object.keys(r.deferred.flagged).filter((k) => r.deferred.flagged[k]) : [],
    delayed: !!r.deferred,
  })
  db.reports = db.reports.slice(0, 50)
  delete db.runs[ss()]
  save()
  jump('result/' + db.reports[0].date, true)
}
handlers.redo = (id) => {
  const r = db.reports.find((v) => v.date == id)
  if (!r) return
  const keys = supportsReportRepair(r) ? reportGaps(r) : r.keys.filter((k) => !reportGood(r.results[k]))
  start(keys.map((k) => questions[k]).filter(Boolean), 'wrong')
}
function correctionGuide(q, out) {
  return correctionParts(q, out).join('')
}
function correctionParts(q, out) {
  const guide = repairView(q, out)
  if (!guide) return ['', '']
  const [first, ...rest] = guide.rows.filter((row) => row.focus)
  const other = [...rest, ...guide.rows.filter((row) => !row.focus)]
  const header = first
    ? `<div class="answer-guidance"><b>${esc(guide.match)}${q.type === 'written' ? ' · ' + esc(first.label) : ''}</b><p>${esc(first.text)}</p></div>`
    : ''
  if (!other.length) return [header, '']
  const title = q.type === 'pick' && first ? '看看其他干扰项' : guide.title
  return [
    header,
    `<details class="other-errors"><summary>${icon('search', 15)}${esc(title)}${icon('down', 14)}</summary>
     <dl>${other.map((row) => `<div class="${row.focus ? 'missed' : ''}"><dt>${esc(row.label)}${row.focus ? ' · 需补充' : ''}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl>
   </details>`,
  ]
}
;
// timed.js
'use strict'
// In a timed run there is no grading event until the whole paper is locked.
// Written work is then compared to a rubric, with the examination clock stopped.
function validDeferred(run) {
  const d = run.deferred
  if (!d) return true
  if (!['two', 'stage', 'chapter', 'daily'].includes(run.mode)) return false
  const flags = (x) =>
    x &&
    typeof x === 'object' &&
    !Array.isArray(x) &&
    Object.keys(x).every((k) => run.keys.includes(k) && typeof x[k] === 'boolean')
  return (
    flags(d.flagged) &&
    flags(d.onPaper) &&
    flags(d.assessed) &&
    (d.duration === null || (Number.isSafeInteger(d.duration) && d.duration >= 0))
  )
}
function paperState(run, key) {
  const q = questions[key],
    v = run.draft[key]
  if (q.type === 'pick') return q.ans[v] !== undefined ? 'answered' : 'blank'
  if (q.type === 'written') return String(v ?? '').trim() || run.deferred.onPaper[key] ? 'answered' : 'blank'
  if (!String(v ?? '').trim()) return 'blank'
  return Number.isFinite(parseNumber(v, q.unit)) ? 'answered' : 'invalid'
}
function paperOverview(run) {
  const rows = run.keys.map((key, i) => ({
    key,
    i,
    state: paperState(run, key),
    flagged: !!run.deferred.flagged[key],
  }))
  const count = (state) => rows.filter((r) => r.state === state).length
  const flags = rows.filter((r) => r.flagged).length
  const total = rows.length
  return { rows, answered: count('answered'), blank: count('blank'), invalid: count('invalid'), flags, total }
}
function timedNav(run, inside = false) {
  const summary = paperOverview(run)
  const full = inside || run.deferred.duration === null
  const rows = summary.rows.filter(
    ({ key }) => full || (questions[key].type === 'written' && paperState(run, key) === 'answered')
  )
  const labels = { blank: '未答', invalid: '格式待检查', answered: '已作答' }
  return `<div class="timed-steps" role="group" aria-label="${full ? '试卷' : '自评'}题目导航">${rows
    .map(({ key, i, state, flagged }) => {
      const active = i === run.index
      const caption = full
        ? labels[state] + (flagged ? '，已标记' : '')
        : run.deferred.assessed[key]
          ? '已自评'
          : '待自评'
      return btn(
        `${i + 1}${full && flagged ? '<i></i>' : ''}`,
        'paperItem:' + i,
        (full ? state : run.deferred.assessed[key] ? 'answered' : 'blank') +
          (active && !inside ? ' active' : ''),
        `aria-label="第 ${i + 1} 题，${caption}" ${active && !inside ? 'aria-current="step"' : ''}`
      )
    })
    .join('')}</div>`
}
function refreshPaper() {
  const run = currentRun(),
    bar = $('timedBar')
  if (!bar || !run?.deferred) return
  const d = run.deferred
  bar.innerHTML = timedNav(run)
  if (d.duration !== null) return
  const summary = paperOverview(run)
  $('examProgress').textContent =
    `已答 ${summary.answered} / ${summary.total}${summary.invalid ? '　格式待查 ' + summary.invalid : ''}${summary.flags ? '　标记 ' + summary.flags : ''}`
  const mark = $('flagCurrent')
  mark.setAttribute('aria-pressed', d.flagged[currentQ().key] ? 'true' : 'false')
  mark.innerHTML = icon('flag', 16) + (d.flagged[currentQ().key] ? '已标记' : '标记')
}
function freezeRun(run) {
  return run?.deferred && run.deferred.duration !== null
}
function timedSession(run, q) {
  const { index, keys, deferred: d } = run
  const review = freezeRun(run),
    key = q.key
  const last = index === keys.length - 1
  const waiting = review
    ? keys.filter(
        (k) => questions[k].type === 'written' && paperState(run, k) === 'answered' && !d.assessed[k]
      )
    : []
  const lastMark = waiting.every((k) => k === key)
  const onPaper =
    q.type === 'written' && !review
      ? `<label class="toggle on-paper"><input id="onPaper" type="checkbox" ${d.onPaper[key] ? 'checked' : ''}>这题已在纸上完成</label>`
      : ''
  const actions = review
    ? `<div class="answerbar">
   <span class="muted">剩 ${waiting.length} 题待核对</span>
   ${action(lastMark ? '确认并看结果' : '确认，核对下一题', 'scoreWritten')}</div>`
    : `<div class="answerbar timed-controls">
    <div class="actions"><button type="button" class="text" id="flagCurrent" data-act="paperFlag"></button>
     ${index ? btn('上一题', 'paperItem:' + (index - 1), 'text') : ''}
    </div>
    ${action(last ? '检查并交卷' : '下一题', 'paperNext')}</div>`
  $('app').innerHTML = `<div class="work">
   ${workHeading(run, q, true)}
   <div class="timed-head">
    <div><b>${review ? '核对纸笔题' : '整卷作答'}</b><span id="examProgress">${review ? '答题已结束，计时已停止' : ''}</span></div>
    ${!review ? btn(icon('sheet', 16) + '检查与交卷', 'paperCheck', 'text') : ''}
   </div>
   <div id="timedBar"></div>
   <article class="surface question"><div class="solve-grid">
     ${promptView(run, q)}
     <div class="answer-side">${entry(run, q)}${onPaper}${actions}</div>
   </div></article>
   <p class="paper-tip">${review ? '已锁定交卷时的答案。按自己实际写出的步骤勾选，全部核对后查看解析。' : '点题号可返回修改，橙色角标表示待检查。交卷前不显示答案。' + (run.limit ? '保存退出后仍会计时，超时可以继续。' : '')}</p></div>`
  wireAnswers(run, q)
  const checkbox = $('onPaper')
  if (checkbox)
    checkbox.onchange = () => {
      d.onPaper[key] = checkbox.checked
      save()
      refreshPaper()
    }
  refreshPaper()
  if (!review) startClock()
  showTime()
}
handlers.paperItem = (n) => {
  const run = currentRun(),
    key = run?.keys[n]
  if (!run?.deferred || !key) return
  if (freezeRun(run) && (questions[key].type !== 'written' || paperState(run, key) !== 'answered')) return
  handlers.item(n)
  if (paperState(run, key) === 'invalid') numberMessage(currentQ(), true)
}
handlers.paperFlag = () => {
  const r = currentRun(),
    k = currentQ().key
  if (freezeRun(r)) return
  r.deferred.flagged[k] = !r.deferred.flagged[k]
  save()
  refreshPaper()
}
handlers.paperNext = () => {
  const run = currentRun(),
    q = currentQ()
  if (freezeRun(run)) return
  if (paperState(run, q.key) === 'invalid') {
    numberMessage(q, true)
    $('answer').focus()
    return
  }
  if (run.index < run.keys.length - 1) handlers.paperItem(run.index + 1)
  else handlers.paperCheck()
}
handlers.paperCheck = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid, blank, flags, answered, total } = paperOverview(run)
  const problems = rows.filter((r) => r.state === 'invalid')
  const check = problems[0] || rows.find((r) => r.state === 'blank') || rows.find((r) => r.flagged)
  const summary = invalid
    ? '第 ' + problems.map((r) => r.i + 1).join('、') + ' 题的数值格式有误。请先修改或清空。'
    : (blank ? `还有 ${blank} 题未答，交卷后按跳过记录。` : '已填写全部题目。') +
      (flags ? `另有 ${flags} 题带标记。` : '')
  pop(
    '检查与交卷',
    `<div class="handover">
   <div class="delivery-score"><b>${answered} / ${total}</b><span>已作答</span></div>
   ${timedNav(run, true)}
   <p>${summary}</p>
   <small>点击题号返回对应题目。交卷后答案锁定，纸笔题按得分点自评，自评不占答题时间。</small>
   <div class="actions">${check ? btn('回到第 ' + (check.i + 1) + ' 题', 'paperItem:' + check.i, 'btn') : btn('再检查一下', 'close', 'btn')}
   ${invalid ? '' : action('确认交卷', 'paperSubmit', 'check')}</div>
 </div>`
  )
}
handlers.paperSubmit = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid } = paperOverview(run)
  if (invalid) return handlers.paperCheck()
  pauseTime()
  const d = run.deferred
  d.duration = Math.max(0, Math.round((Date.now() - run.start) / 1000))
  const mark = rows.filter((r) => questions[r.key].type === 'written' && r.state === 'answered')
  if (!mark.length) return finishPaper(run)
  for (const r of mark) run.revealed[r.key] = true
  run.index = mark[0].i
  save()
  render()
}
handlers.scoreWritten = () => {
  const run = currentRun(),
    q = currentQ()
  if (!freezeRun(run) || q.type !== 'written') return
  run.deferred.assessed[q.key] = true
  const next = run.keys.findIndex((k) => run.revealed[k] && !run.deferred.assessed[k])
  if (next < 0) return finishPaper(run)
  handlers.paperItem(next)
}
function finishPaper(run) {
  if (!freezeRun(run)) return
  for (const key of run.keys) {
    const q = questions[key],
      skipped = paperState(run, key) !== 'answered'
    const value = q.type === 'written' ? run.marked?.[key] || [] : run.draft[key]
    storeAnswer(run, q, skipped, value)
  }
  handlers.finish()
}
;
// links.js
'use strict'
// Each sequence crosses a chapter boundary. Select one multi-step problem for each decision.
const links = [
  [
    '从受力到分段运动',
    '先比较货箱和传送带的速度，画出货箱受到的摩擦力。再分别求出两者同速和货箱到达末端的时刻，哪个先到，第一段就算到哪里。',
    'P03-2 P04-3 P04-4 P08-4',
  ],
  [
    '从刹车到碰撞后滑行',
    '刹车结束时两车各有多快？把这两个速度作为碰前速度。碰撞时间很短，外力的冲量可忽略时用动量守恒。碰后再用动能定理求滑行距离。',
    'P02-2 P14-1 P14-2 P31-1',
  ],
  [
    '滑道、圆弧与落点',
    '先用机械能守恒求小球在圆弧上的速度，再沿半径列牛顿第二定律，检查轨道能否提供所需的支持力。离开轨道时，速度沿切线方向。',
    'P08-3 P06-2 P05-2 P31-3',
  ],
  [
    '万有引力与能量',
    '在圆轨道上，万有引力提供向心力。转入椭圆轨道后，先在同一个点比较点火前后的速度，再判断机械能怎样变化。',
    'P06-1 P07-1 P07-2 P08-2',
  ],
  [
    '电场加速与有界磁场',
    '先用电场力做功求粒子进入磁场时的速率。过入射点作速度的垂线，沿洛伦兹力方向找圆心，再看圆弧先碰到哪条边。',
    'P10-1 P10-3 P18-2 P32-1',
  ],
  [
    '切割磁感线的导体棒',
    '先看两棒之间回路的面积怎样变，再判断感应电流方向。分别画出两根棒受到的安培力，用系统减少的机械能核对产生的焦耳热。',
    'P13-1 P18-1 P19-2 P32-2',
  ],
  [
    '电学读图与测量',
    '在电路图上圈出电压表的两个接线点，标出电流表所在的支路。把两表的读数写成一个关系式，再和图线的斜率、截距对照。',
    'P11-3 P12-3 P22-1 P33-2',
  ],
  [
    '振动、传播与波形',
    '先读横轴。振动图像记录一个质点随时间的运动，波形图记录某一时刻各点的位置。两张波形图之间，波可能还多传播了整数个波长。',
    'P15-1 P16-1 P16-2',
  ],
  [
    '活塞与热力学',
    '活塞能自由移动时，先根据受力平衡求气体压强。碰到限位后，体积不再变。把刚接触限位时的状态作为前后两段的共同条件。',
    'P03-3 P24-1 P24-2 P25-1',
  ],
  [
    '光、电与微观能量',
    '原子从高能级跃迁到低能级，能级差就是发出一个光子的能量。先和金属的逸出功比较，再用剩余的能量求光电子的最大初动能。',
    'P13-2 P26-1 P26-2 P10-1',
  ],
  [
    '从离子反应到流程除杂',
    '把需要除去和需要保留的离子分成两列。分别求出杂质已基本沉淀、目标离子刚开始沉淀时的条件，取同时满足两边要求的范围。',
    'C01-2 C08-1 C11-5 C24-2',
  ],
  [
    '氧化还原与滴定换算',
    '先由标准液的浓度和消耗体积求物质的量。再根据得失电子总数相等，求出分取溶液中的待测物。最后按分取体积占比还原到整份试样。',
    'C01-4 C03-1 C02-5 C25-2',
  ],
  [
    '反应原理与生产条件',
    '题目问的是反应快慢、平衡转化率，还是单位时间的产量？先认准要比较的量，再分别讨论温度和压强对速率及平衡的影响。',
    'C09-2 C10-2 C10-3 C26-2',
  ],
  [
    '滴定曲线与微粒守恒',
    '先比较加入的酸、碱的物质的量，判断谁还剩余。列出混合后溶液中的主要微粒，再用电荷守恒和物料守恒核对各微粒的浓度。',
    'C01-3 C11-1 C11-3 C11-4',
  ],
  [
    '电化学装置与离子膜',
    '先在图上标出哪一极失电子、哪一极得电子。再看每边溶液净增了哪种电荷，结合膜允许通过的离子判断移动方向。',
    'C01-4 C06-2 C12-2 C12-3',
  ],
  [
    '从元素位置到分子性质',
    '从价电子排布出发，数中心原子周围的成键电子对和孤电子对。画出分子的空间结构，检查各个键的极性能否相互抵消。',
    'C04-2 C13-1 C14-1 C14-3',
  ],
  [
    '晶胞、密度与缺陷',
    '先算一个晶胞实际含有多少个粒子，再用密度乘晶胞体积求质量。若某种离子有空位，剩下的离子仍要满足整个晶体呈电中性。',
    'C02-3 C15-2 C15-3 C26-1',
  ],
  [
    '从谱图到合成路线',
    '先用燃烧数据确定原子个数比，再看氢谱有几组峰、峰面积之比是多少。画出候选结构，逐个核对反应位置和碳原子数。',
    'C16-1 C16-2 C18-3 C18-5',
  ],
  [
    '酯、聚合物与水解',
    '沿聚酯主链标出每一个酯基，再检查两端是否还有羧基。算耗碱量时，把水解消耗的碱和端基中和消耗的碱分别列出。',
    'C07-2 C18-4 C20-2',
  ],
  [
    '气体定量与实验误差',
    '把气体从发生装置到吸收装置的路径画出来。逐段检查有没有漏气、夹带水蒸气或吸收不完全，再判断测得的质量偏大还是偏小。',
    'C02-4 C05-2 C25-1',
  ],
].map(([name, how, ids], i) => ({ name, how, ids: ids.split(' '), i, sub: ids[0] }))
function bridge(s) {
  const path =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => l.ids.some((k) => k.startsWith(s.code + '-')))
  if (!path) return ''
  return (
    '<div class="surface pane sect"><div class="eyebrow">跨章串联</div><h3>' +
    path.name +
    '</h3><p class="muted ruletext">' +
    esc(path.how) +
    '</p>' +
    (!caseInScope(path)
      ? '<small class="further-note">包含当前范围以外的章节，可留到之后再练。</small>'
      : '') +
    btn('串起来练 ' + path.ids.length + ' 题' + icon('arrow'), 'chain:' + path.i, 'text') +
    '</div>'
  )
}
function pathsPane() {
  const section = (l) => `<details class="surface recap">
       <summary><span>${esc(l.name)}</span><small>${l.ids.length} 题</small>${icon('down', 16)}</summary>
       <p>${esc(l.how)}</p>
       <ol>${l.ids.map((k) => '<li>' + esc(bySkill[k].name) + '</li>').join('')}</ol>
       <div class="actions">
         ${btn('分项练习' + icon('arrow'), 'chain:' + l.i, 'text')}
         ${btn('同一材料练四问', casePath(chooseCase(l)), 'btn mini')}
       </div></details>`
  const all = links.filter((l) => l.sub === ss())
  const current = all.filter(caseInScope)
  const other = all.filter((l) => !current.includes(l))
  const progress = (l) => {
    const id = caseCode(l.i),
      a = db.cases[id + 'a'],
      b = db.cases[id + 'b']
    if (a?.weak || b?.weak) return 0
    if ((hasCaseWork(a) && a.status !== 'done') || (hasCaseWork(b) && b.status !== 'done')) return 1
    if (l.ids.some((k) => bySkill[k].qs.some(missed))) return 2
    if (l.ids.some((k) => bySkill[k].code === schoolFocus())) return 3
    return 4 + Number(!!a?.rounds) + Number(!!b?.rounds)
  }
  current.sort((a, b) => progress(a) - progress(b) || a.i - b.i)
  const more = (title, list) =>
    list.length
      ? `<details class="more-links">
       <summary>${esc(title)} · ${list.length} 个专题${icon('down', 15)}</summary>
       ${list.map(section).join('')}</details>`
      : ''
  return `<section class="sect link-shelf">
       ${cardsHeader('跨章串联')}
       ${caseDoor(current)}
       ${current.slice(0, 2).map(section).join('')}
       ${more('其余在学专题', current.slice(2))}
       ${more('含范围外章节', other)}
       </section>`
}
handlers.chain = (i) => {
  const l = links[i]
  const qs = l.ids.map((id, j) => {
    const s = bySkill[id],
      a = s.qs[j === l.ids.length - 1 ? 3 : 2]
    return won(a) ? s.qs[a.level === 3 ? 2 : 3] : a
  })
  start(qs, 'chain', l.name)
}
;
// case-art.js
'use strict'
// 一张材料图供四问复用。每问各有条件、模型和推导，切换时只生成当前一张。
const caseArt = []
const casePlates = Object.create(null)
function caseSeries(code, plan) {
  const index = caseFiles[code + 'a'].i
  if (caseArt[index]) throw Error('综合题画稿重复 ' + code)
  for (const suffix of ['a', 'b']) {
    const file = caseFiles[code + suffix]
    const plate = plan(file.art, file.alt)
    if (
      !plate.name ||
      plate.parts.length !== file.tasks.length ||
      plate.parts.some((row) => row.length !== 3 || row.some((value) => !value)) ||
      typeof plate.draw !== 'function'
    )
      throw Error('综合题图解缺失 ' + file.id)
    casePlates[file.id] = plate
  }
  caseArt[index] = (_data, alt, step = -1, stage = step < 0 ? 0 : 1) => {
    const plate = casePlates[code + (alt ? 'b' : 'a')]
    const j = stage ? step : -1
    const note = stage ? plate.parts[j][stage - 1] : plate.name
    return studyPlate(plate.name, note, plate.draw(j, stage), stage, plate.h)
  }
}
// 练习标题只交代情境，不替学生预判离开位置、偏差方向或分子极性。
const caseReadingTitles = {
  P01b: '滑块比传送带快时',
  P03b: '改变释放高度后的轨道运动',
  P05b: '十二厘米宽的磁场与粒子轨迹',
  P07a: '电流表内阻与探头测温',
  C04b: '用强酸滴定弱碱',
  C06b: '两种二氧化物的构型与极性',
  C09a: '聚乳酸直链的两个端基',
  C09b: '直链与环形聚酯的比较',
  C10b: '干燥剂失效对两种测法的影响',
}
function caseReadingTitle(file) {
  return caseReadingTitles[file.id] || file.title
}
function caseImage(file, step = -1, stage = step < 0 ? 0 : 1) {
  const raw = caseArt[file.i](file.art, file.alt, step, stage)
  return typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
// 跳问时仍可直接作答。后问推导需要前问的结果，须等相关作答全部确认再呈现。
function caseStudyOpen(r, pos = r.pos) {
  const through = (1 << (pos + 1)) - 1
  return (r.checked & through) === through
}
// 首次从共用情境读起。标记、展开材料或返回上一问时保留正在看的图层。
const caseViews = new WeakMap()
function caseView(r) {
  const open = caseStudyOpen(r)
  const cached = caseViews.get(r)?.[r.pos]
  if (cached && cached.open === open) return cached.stage
  return open ? 2 : r.pos === 0 ? 0 : 1
}
function rememberCaseView(r, stage) {
  if (!caseViews.has(r)) caseViews.set(r, [])
  caseViews.get(r)[r.pos] = { open: caseStudyOpen(r), stage }
}
function caseLayers(file, r, stage) {
  const j = r.pos,
    plate = casePlates[file.id],
    open = caseStudyOpen(r)
  const current = stage ?? caseView(r)
  const name = '第 ' + (j + 1) + ' 问'
  const note = current ? plate.parts[j][current - 1] : plate.name
  return studyNavigator(
    current,
    open,
    name + '图解',
    figureFrame(caseImage(file, j, current), '放大并标注' + name + studyViews[current] + '图'),
    note
  )
}
function caseStudyPanel(file, r) {
  const waiting = r.checked & (1 << r.pos) && !caseStudyOpen(r)
  const oldInk = r.scratch[file.tasks[r.pos].key]?.figure.length
  return (
    '<div class="study-plate" data-part="' +
    esc(file.tasks[r.pos].key) +
    '">' +
    caseLayers(file, r) +
    '</div>' +
    (oldInk ? btn(icon('pen', 16) + '查看旧图笔迹', 'caseArchive', 'text') : '') +
    (waiting ? '<small class="case-waiting">此处推导用到了前问的结果，确认前面的答案后可查看。</small>' : '')
  )
}

// 四问作答完成后，先顺着同一题的数据建模，再切到推导核对。
const caseModelPrompts = {
  P01a: '从摩擦方向判断物块的速度图线怎样倾斜，再在共速时刻分段。算到达带端的时间和摩擦热时，后一段各有什么贡献？',
  P01b: '比较假设共速时的滑行距离与实际带长。若物块先离开传送带，求离开速率和摩擦热时，速度图上的时间和面积应算到哪一刻？',
  P02a: '小车 A 的刹车末速怎样用于碰撞计算？知道碰后共同速度后，求 B 所受冲量与求两车滑行距离时，各要选谁作研究对象？',
  P02b: '给两车的碰前速度标上正负号。为什么计算共同速度和冲量要保留方向，核算碰撞损失时却要分别平方？',
  P03a: '由能量算出顶点速率后，为什么还不能立即套用平抛公式？把较低的释放点代入，假设全程贴轨会算出怎样的支持力？',
  P03b: '从刚好贴轨的受力图倒推释放高度。若支持力恰为零，能否仍把顶点的切线速度用作平抛初速度？依据是什么？',
  P04a: '把两次点火前后的轨道标在图上。低轨给出的引力参数怎样传到高轨？若只求两次总功，是否必须知道中间每一点的速度？',
  P04b: '低轨与高轨的周期可以隔着转移轨道直接比较。要判断第二次点火方向，为什么反而要比较远点处的两种速率？',
  P05a: '由加速电压得到入射速率，再求弯转半径。以场宽为一条直角边，另一条直角边与粒子的竖直位移有什么区别？',
  P05b: '由加速电压和磁场强度求得半径后，在圆弧上找出最靠右的点。若它还没到右边界，粒子首次出界时沿竖直方向跨过了多长？',
  P06a: '回路电流随两棒的速度差改变。怎样由共同速度算出甲棒所受冲量，再反推通过的总电荷量？两棒各分得多少热量又取决于什么？',
  P06b: '取向右为正，分别写出两棒的初速度之差和总动量。甲棒初速度的负号在两式中怎样使用？求通过甲棒的总电荷量时还要用它吗？',
  P07a: '沿电压表引线找出漏测的压降。它怎样影响图线斜率和电源内阻的换算？若测温时又漏掉这项，怎样用标定线读出温度偏差？',
  P07b: '电源测量图和探头标定图都向下倾斜。两条斜率分别表示什么？若探头电阻算大了，沿哪条图线判断温度偏差？',
  P08a: '由 O 点此刻的振动方向判断哪一侧的波形将传来。两帧之间还可能多走几个完整波长？波速范围怎样帮助确定最后一问的周期？',
  P08b: '若把整条波形沿错误方向平移，O 点下一瞬会向哪边动？确定传播方向和波速后，怎样把空间间距换成振动时间？',
  P09a: '由受力平衡确定的压强能沿用到哪一刻？在活塞触顶处标出温度，再解释为什么继续加热仍会吸热却不再推动活塞。',
  P09b: '在压强与体积图上沿冷却方向走一遍。哪一段体积在减小？把这段功和内能变化合并之前，怎样统一正负号？',
  P10a: '把选定光子的能量分成逸出功与电子最大初动能，再逐条检查其余谱线。判断能否打出电子与求遏止全部电子的电压，分别看什么？',
  P10b: '要证明每条谱线都能打出电子，应先检查最大的还是最小的能级差？若要拦住所有光电子，检查顺序又该怎样变？',
  C01a: '结合铁离子的沉淀反应写出溶度积表达式，再用铜离子开始沉淀的条件限制 pH 上限。选定 pH 后，如何验证剩余铁离子达标？',
  C01b: '把除铁限值和保留镍的要求标在同一条酸度轴上。若继续提高 pH，哪一种离子可能随滤渣损失？洗液应与哪部分合并？',
  C02a: '由锰的价态变化求出每摩尔高锰酸根对应的亚铁离子量。若部分亚铁离子提前氧化，又多计了半滴标准液，为什么不能断定误差相消？',
  C02b: '一个重铬酸根里有几个参与变价的铬？从分取液折回总量时，移液管残水和滴定管尖嘴中的气泡分别影响哪个体积或浓度？',
  C03a: '怎样由实际产氨量同时求出反应焓变和反应物余量？在平衡时恒温压缩到一半体积，反应商和平衡常数中哪一个会立即改变？',
  C03b: '用同一个反应进度，怎样同时算出反应焓变和三种气体的平衡浓度？恒温压缩瞬间，反应商的分子与分母为什么按不同倍数变化？',
  C04a: '在滴定曲线上标出半滴定点和等当点。算钠离子浓度时，分母该用哪个体积？判断这两点的酸碱性时，分别要考虑哪些微粒？',
  C04b: '从等当体积返回半滴定点。哪种离子可以直接按加入量除以总体积计算？由弱碱电离常数先得到的是 pH 还是 pOH？',
  C05a: '画出总电量在阴极的两条反应路径。计算穿膜量时，为什么要把两条路径都算上？从迁入量求左室氢离子净增量时还要扣除什么？',
  C05b: '已知总电量和析铜效率，求穿膜量和两极产气量时，为什么不能都用析铜的那部分电量？左室氢离子的净变化又由哪两项决定？',
  C06a: '从价电子排布算出形成三个单键后还剩几个电子。这些电子怎样影响三个键的空间方向？判断键偶极能否抵消，只看键数够吗？',
  C06b: '中心原子的价电子怎样分给成键和孤电子对？若把一个双键算成两个方向，会怎样影响二氧化物构型与极性的判断？',
  C07a: '怎样用前两问的均摊结果求理想晶胞的质量和密度？改以一百个氧离子为基准后，每缺少一个二价铁离子，需要多少个铁离子变价？',
  C07b: '从一个晶胞扩展到一百个，哪些粒子的数量随氧空位发生变化？由少掉的负电荷怎样确定钛的变价方向和数目？',
  C08a: '用燃烧数据和摩尔质量还原分子式后，怎样把三组氢谱积分对应到结构上？沿着含氧官能团的变化，能否把两步氧化和酯化连起来？',
  C08b: '燃烧数据给出碳和氢的数目，红外光谱给出官能团。为何还要看氢谱上的峰数？选定的结构能否连续完成加氢和消去？',
  C09a: '把每次缩合的失重乘以直链上的连接次数。用甲醇封端后，新增的酯键和减少的端羧基分别怎样影响摩尔质量与耗碱量？',
  C09b: '从直链首尾各圈出一个端基。闭环时要从第三问的摩尔质量中再减去什么？比较耗碱量时，如何避免把同一位置算两次？',
  C10a: '从量气端和称量管分别倒推到尿素。两条路线的计量系数为何不同？若有二氧化碳漏过吸收管，两次测量各会多算还是少算？',
  C10b: '先用氮的来源确定量气法的换算关系，再追踪没有被干燥剂除去的水。它最终停在哪个装置，哪种测量还能独立核对尿素量？',
}
// 每条线索说明前问的量怎样进入后问。整题完成后才呈现这段串讲。
const caseThreads = {
  P01: ['接触受力', '同速时刻', '临界带长', '离开与生热'],
  P02: ['过程划分', '碰前速率', '碰撞冲量', '能量去向'],
  P03: ['顶点受力', '顶点速率', '轨道支持力', '落点与临界'],
  P04: ['第一次点火', '引力参数', '周期之比', '变轨做功'],
  P05: ['做功与偏转', '入射速率', '回旋半径', '首次出界'],
  P06: ['感应方向', '初始电流', '共同速度', '电荷与热量'],
  P07: ['电表接法', '图线斜率', '电源内阻', '探头读温'],
  P08: ['传播方向', '最短平移', '波速筛选', '质点振动'],
  P09: ['活塞受力', '碰到限位', '末态压强', '功与热量'],
  P10: ['光子通量', '单光子能量', '遏止电压', '全部谱线'],
  C01: ['沉淀反应', '除铁下限', '饱和界限', '分离方案'],
  C02: ['电子转移', '分取液', '原样含量', '误差方向'],
  C03: ['反应焓', '实际焓变', '平衡常数', '改变条件'],
  C04: ['电荷守恒', '等当体积', '混合浓度', '两处酸碱性'],
  C05: ['电荷通路', '阴极析铜', '膜中迁移', '气体与酸度'],
  C06: ['辨认元素', '价层排布', '孤电子对', '构型与极性'],
  C07: ['阳离子分摊', '氧离子分摊', '理想密度', '空位与价态'],
  C08: ['氢谱信息', '碳原子数', '氢原子数', '结构与转化'],
  C09: ['成键与脱去', '直链酯键数', '摩尔质量', '端基与碱解'],
  C10: ['氮原子来源', '干气物质的量', '吸收管增重', '交叉核对'],
}
// 两个变式只共用小问标题，衔接各自的数据、限制条件和求解路径。
const caseTrails = {
  P01a: '向右的摩擦力让物块在 2 s 内加速到带速，此时只走了 4 m。余下 4 m 随带匀速前进。总时间要算上这段，生热只看前段的相对滑动距离。',
  P01b: '物块比带面快，摩擦力向左。若要同速，物块需滑行 10 m，但带长只有 6 m。物块在 1 s 后离开，用这段时间内物块和带面的路程差来算热量。',
  P02a: '把刹车末速 8 m/s 带入碰撞过程。B 从静止到与 A 同速，动量增量就是所受冲量。黏合时损失一部分动能，余下的动能决定两车还能滑多远。',
  P02b: '以向右为正，把 A 刹车后的 6 m/s 和 B 的 −2 m/s 代入动量守恒式。求 B 所受冲量要保留初速度的负号。碰后动能既用来算碰撞损失，也用来求滑行距离。',
  P03a: '由能量守恒求顶点速率，代回径向方程得支持力为正，故球可从 C 点平抛。若从高出 B 点 2.4 m 处释放，达不到 2.5 m 的贴轨下限，球会提前离轨。',
  P03b: '先把 6 m/s 代入顶点受力方程，确认能贴轨，再用离地高度算飞行时间。把释放高度降到 4 m 后，顶点支持力恰为零，球仍能沿切线飞出。',
  P04a: '第一次点火时位置不变，引力也不变。由低轨求出的 GM 在高轨仍适用。半径增至 4 倍，周期增至 8 倍，圆轨道速率减半。两圆轨道的能量差给出总功。',
  P04b: '先由低轨速率和半径求 GM。高轨半径为 9r，周期是低轨的 27 倍。判断第二次点火方向，要在远点比较椭圆轨道与高圆轨道的速率，前者更小，须加速。',
  P05a: '电场做功决定入射速率。据正电荷的入射方向和磁场方向，把圆心标在 O 上方。半径 10 cm 大于场宽 8 cm，先遇右边界。用半径减去直角三角形的竖直边长，得竖直位移。',
  P05b: '用加速电压求速率，再算出半径 10 cm。粒子向下偏转，最深只能进入 10 cm，够不到 12 cm 外的右边界。转过半圆后，竖直位移大小等于直径。',
  P06a: '乙棒远离静止的甲棒，回路面积增大。用初始速度差求电流，用总动量求共同速度。甲棒从静止到 2 m/s 的动量变化给出电荷量，损失的动能由两根等阻棒平分。',
  P06b: '两棒反向运动，初始速度差为 8 m/s。求共同速度时，甲棒动量取负。由甲棒从 −2 m/s 到 2 m/s 的动量变化求电荷量，再用两棒总动能的减少量求热。',
  P07a: '电压表只跨接负载。斜率绝对值 1.5 Ω 扣除表头内阻后才是电源内阻。若测温时漏扣 0.50 Ω，探头电阻算大了。标定线向上，温度随之偏高 5 ℃。',
  P07b: '从电流增加时的电压降读出斜率绝对值 2 Ω，其中含电流表的 0.50 Ω。测温时漏扣这一项会高估探头电阻。沿下降的标定线反查，温度反而偏低 5 ℃。',
  P08a: '结合波形斜率和 O 向下振动，判定波向右传。最短平移 1 m，每多移一个波长就再加 4 m。按限速筛出波速，再看 O 经过四分之一周期到达波谷。',
  P08b: '结合实线在 O 处的斜率与向上的振动方向，判断波向左传。平移量从 1.5 m 起，每次再加 6 m。按限速筛出波速并求周期，0.1 s 后 O 恰到波峰。',
  P09a: '活塞平衡给出等压段的压强，体积增至 3.0 L 时温度为 450 K。此后定容升压，气体不再做功。把前段对外做的 120 J 加到内能增量上，得到吸热量。',
  P09b: '由活塞平衡确定压强。气体等压收缩到 225 K，再定容降压。第一段气体对外做功为 −70 J，第二段为零。与内能变化 −168 J 相加，负号表示气体放热。',
  P10a: '光子通量改变，单个光子能量不变。先用 4→2 的能级差减去逸出功，再把同一判据用到六条谱线。四条能打出电子，其中 4→1 决定所需的反向电压。',
  P10b: '先分清光子数与光子能量。三条谱线中，3→2 的能级差最小，仍超过 1.59 eV，故三条都能打出电子。要拦住最快的电子，须按 3→1 的能量计算。',
  C01a: '一个铁离子结合三个氢氧根，溶度积中氢氧根浓度取三次方。除铁要求 pH 至少为 3，氢氧化铜在 pH 为 5 时饱和。取 4 回算残铁，过滤后保留含铜滤液。',
  C01b: '由铁离子残留限值反推 pH 至少为 4。氢氧化镍在 pH 为 8 时恰好饱和，调到 9 会损失镍。选 7 后回代核对除铁程度，再合并洗液和含镍滤液。',
  C02a: '一个高锰酸根接受五个电子，对应五个亚铁离子。将分取液中的铁量放大十倍求总量。亚铁离子预先氧化会减少用液量，过滴却使读数偏大，总偏差取决于两者大小。',
  C02b: '每个重铬酸根共接受六个电子。由此求分取液含铁量，再折算到整份样品。移液管残水使取出的铁量减少，填满滴定管尖嘴却多计了体积，总偏差方向未定。',
  C03a: '生成 1 mol 氨，按方程式的计量关系求出焓变和各平衡浓度。体积减半，反应商降至平衡常数的四分之一。升温时看放热方向，催化剂只影响平衡建立的快慢。',
  C03b: '以 1 mol 三氧化硫反推二氧化硫和氧气的消耗量，同时确定焓变与平衡组成。浓度加倍时，反应商的分子变为 4 倍，分母变为 8 倍，故反应向右进行。',
  C04a: '先列出带电粒子。加碱 10 mL 时正好滴定一半，钠离子分布在 30 mL 混合液中。此时弱酸与共轭碱浓度近似相等，可估算 pH。等当点再看共轭碱水解。',
  C04b: '由弱碱的量定出等当体积 20 mL。滴入一半时，用总体积 35 mL 算氯离子浓度。弱碱电离给出的是 pOH 约为 5，要换算成 pH。等当点再看共轭酸水解。',
  C05a: '把 19300 C 换成电子的量。阴极 80% 的电量用于析铜，其余用于析氢。膜中氢离子的迁移量按总电量算，扣除析氢消耗的部分，再除以左室体积。',
  C05b: '由 38600 C 算得 0.40 mol 氢离子迁入左室。析铜占总电量的 90%，剩余部分用于析氢，消耗 0.040 mol 氢离子。两者相减，再按体积折算。',
  C06a: '由第三周期、五个价电子锁定磷，核对 3p 中的三个电子。形成三个磷氯单键后，磷上还留一对孤电子。对照三角锥形与平面三角形，判断三个键偶极能否抵消。',
  C06b: '先从第三周期、六个价电子认出硫。双键只算一个成键电子域，硫上还有一对孤电子。二氧化硫的两个键偶极成角度，二氧化碳的两个键偶极则反向抵消。',
  C07a: '均摊后理想晶胞含四个铁离子和四个氧离子，用这一组成算密度。每百个氧离子对应五个铁空位，少了十个单位正电荷，要靠十个铁离子各升一价补足。',
  C07b: '先分摊顶点和面心，再加体心的钛，用理想晶胞组成算密度。百个晶胞共有三百个氧离子，失去五个就少了十个单位负电荷，需让十个钛离子各降一价。',
  C08a: '用燃烧数据数出两个碳、六个氢，再按摩尔质量补一个氧。三组氢谱峰排除二甲醚。沿乙醇的羟基追踪到醛基、羧基，最后让生成的乙酸与乙醇酯化。',
  C08b: '燃烧数据和摩尔质量给出三个碳、六个氢、一个氧。红外光谱提示羰基，氢谱仅一组峰，要求两端甲基等效。将丙酮的羰基加氢成醇，再消去一分子水。',
  C09a: '100 个残基连成直链只形成 99 个酯键，按此扣除失水质量。用甲醇封端后多一个酯键、少一个游离羧基，耗碱量不变，摩尔质量净增 14 g/mol。',
  C09b: '50 个残基以 49 个酯键连成直链。首尾相接再脱一分子水，摩尔质量减少 18 g/mol。新酯键水解所耗的碱，正好抵消原来中和端羧基的用量。',
  C10a: '氮原子有一半来自尿素。16 mmol 氮气和吸收管增重 0.352 g 都对应 8 mmol 尿素。若二氧化碳未被吸尽，称量少算的气体会在量气端被多算。',
  C10b: '由氮原子来源将 20 mmol 氮气折半，再用吸收管增重 0.440 g 交叉核对。干燥剂失效后，水被称量管全部截留，增重偏大，末端干氮气的体积仍可信。',
}
function caseTrail(file) {
  return caseTrails[file.id]
}
function traceReading(file, stage) {
  if (stage === 1) return casePlates[file.id].name
  return stage === 2 ? caseModelPrompts[file.id] : caseTrail(file)
}
const traceLabels = ['', '共用条件', '建模追问', '串起四问']
function traceCards(file, stage) {
  const labels = caseThreads[file.code]
  return file.tasks
    .map(
      (_, i) =>
        '<section data-trace-part="' +
        i +
        '"><div class="case-row"><h3><b>' +
        (i + 1) +
        '</b>' +
        labels[i] +
        '</h3>' +
        btn(
          '回看本问' + icon('right', 14),
          'traceRead:' + i,
          'text',
          'aria-label="回看第 ' + (i + 1) + ' 问，' + studyViews[stage] + '图"'
        ) +
        '</div>' +
        figureFrame(caseImage(file, i, stage), '放大并标注第 ' + (i + 1) + ' 问' + studyViews[stage] + '图') +
        '<p class="study-reading">' +
        esc(casePlates[file.id].parts[i][stage - 1]) +
        '</p></section>'
    )
    .join('')
}
handlers.caseTrace = () => {
  if (!liveCase || liveCase.r.status !== 'done') return
  const { file } = liveCase,
    stage = 2
  const tabs = studyViews
    .slice(1)
    .map((v, i) => btn(v, 'traceLayer:' + (i + 1), '', i === stage - 1 ? 'aria-current="step"' : ''))
    .join('')
  pop(
    '四问连看 · ' + subjects[file.sub] + ' ' + file.id.slice(1).toUpperCase(),
    '<div class="study-plate case-trace" data-file="' +
      file.id +
      '">' +
      '<div class="study-steps" role="group" aria-label="四问图解">' +
      tabs +
      '</div>' +
      studyLens('trace-reading', traceLabels[stage], traceReading(file, stage)) +
      '<div class="trace-grid" data-stage="' +
      stage +
      '" aria-live="polite">' +
      traceCards(file, stage) +
      '</div>' +
      '</div>' +
      '<div class="actions">' +
      btn('返回复盘', 'close', 'btn primary') +
      '</div>'
  )
  $('modal').classList.add('compare-dialog', 'trace-dialog')
  keepStudyMeasures($('modal'))
}
handlers.traceLayer = (s, el) => {
  const grid = $('modal').querySelector('.trace-grid'),
    stage = Number(s)
  if (
    !grid ||
    !liveCase ||
    liveCase.r.status !== 'done' ||
    grid.parentNode.dataset.file !== liveCase.file.id ||
    ![1, 2, 3].includes(stage) ||
    +grid.dataset.stage === stage
  )
    return
  const { file } = liveCase
  const copy = document.createElement('template')
  copy.innerHTML = traceCards(file, stage)
  for (const [i, card] of Array.from(grid.children).entries()) carrySites(card, copy.content.children[i])
  keepStudyMeasures(copy.content)
  grid.replaceChildren(copy.content)
  grid.dataset.stage = String(stage)
  const lens = grid.parentNode.querySelector('.trace-reading')
  lens.querySelector('b').textContent = traceLabels[stage]
  const reading = lens.querySelector('span')
  reading.textContent = traceReading(file, stage)
  keepStudyMeasures(reading)
  el.parentNode.querySelector('[aria-current]')?.removeAttribute('aria-current')
  el.setAttribute('aria-current', 'step')
}
handlers.traceRead = (raw) => {
  const grid = $('modal').querySelector('.trace-grid'),
    i = Number(raw)
  if (
    !grid ||
    !liveCase ||
    liveCase.r.status !== 'done' ||
    grid.parentNode.dataset.file !== liveCase.file.id ||
    ![0, 1, 2, 3].includes(i)
  )
    return
  const stage = Number(grid.dataset.stage)
  closePop()
  caseMove(i, false, stage)
  const target = $('caseRef').querySelector('.study-plate')
  target.scrollIntoView({ block: 'center' })
  target.querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
;
// case-art-mechanics.js
'use strict'
;(() => {
  const {
    edge,
    gray,
    ivory,
    teal,
    mint,
    ice,
    blue,
    sea,
    brick,
    peach,
    sun,
    num,
    rep,
    p,
    l,
    ellipse,
    f,
    r,
    t,
    label,
    dash,
    curve,
    arc,
    panel,
    shelf,
    cart,
    crate,
    belt,
    sky,
    globe,
    orbiter,
    bead,
    mark,
    span,
    rise,
    start,
    ray,
    ringAt,
    point,
    platform,
    axes,
    bay,
    road,
    graphDot,
    focusBox,
  } = duetChem

  // 用带面和物块两条速度线围出的面积追踪相对滑动，越过带端后不再延长实线。
  caseSeries('P01', ({ v, u, L }, b) => {
    const a = b ? -2 : 2,
      tc = (u - v) / a,
      xc = ((u + v) * tc) / 2
    const out = b ? Math.sqrt(v * v + 2 * a * L) : u,
      dt = b ? (out - v) / a : tc + (L - xc) / u
    const slide = Math.abs((b ? L : xc) - u * Math.min(tc, dt))
    function conveyor(j) {
      return (
        bay(137, true) +
        belt(38, 101, 322, 29) +
        crate(49, 101, 43, 32, 'sand') +
        (v ? ray(50, 56, 50 + v * 17, 56, brick) : point(49, 55, brick)) +
        label(b ? 104 : 63, 38, b ? 'v₀ = 7 m/s' : 'v₀ = 0', brick, 15) +
        ray(227, 67, 227 + u * 17, 67) +
        label(264, 49, 'u = ' + u + ' m/s', teal, 15) +
        (j === 0
          ? mark(51, 101, 16) +
            label(156, 88, '初接触', edge) +
            label(186, 157, 'μ = 0.20　m = 2 kg', edge, 15)
          : j === 2
            ? span(38, 322, 141, '临界长度？', brick, 21) + focusBox(297, 91, 48, 48)
            : span(38, 322, 141, '实际带长 ' + L + ' m', edge, 21) +
              (j === 3 ? mark(322, 101, 17) + label(326, 69, '出口', brick) : ''))
      )
    }
    function speedPlot(j, s) {
      const X = (t) => 42 + 83 * t,
        Y = (w) => 137 - 13 * w
      const last = j === 3 ? dt : tc,
        kink = Math.min(last, tc)
      const right = X(last),
        mid = X(kink),
        top = Y(u),
        bottom = Y(v)
      const block = 'M42 ' + bottom + 'L' + mid + ' ' + Y(j === 3 ? out : u) + (last > tc ? 'H' + right : '')
      const area = () =>
        rep(9, (i) => {
          const frac = (i + 0.5) / 9,
            x = X(kink * frac)
          return l(x, top, x, Y(v + (out - v) * frac), '#c46937', 1.4)
        })
      return (
        axes(42, 137, 341, 14, 't / s', 'v / (m·s⁻¹)', 41.5, 13) +
        (j === 2 ? f(block + 'V137H42Z', '#d0eee3') : '') +
        (j === 3 ? f('M42 ' + bottom + 'L' + mid + ' ' + Y(out) + 'V' + top + 'H42Z', '#fbe0c5') : '') +
        (s === 3 && j === 3 ? area() : '') +
        (s === 3 && j === 2
          ? dash(42, Y((v + u) / 2), mid, Y((v + u) / 2), blue, 1.9) +
            start(215, Y((v + u) / 2) + 2, '平均 ' + (v + u) / 2 + ' m/s', blue, 14)
          : '') +
        l(42, top, 311, top, teal, 2.2, '6 4') +
        p(block, brick, 2.8) +
        (s === 3 && j === 1 ? mark(mid, top, 10, teal) : '') +
        label(27, top + 5, String(u), teal) +
        label(303, j === 2 && s === 3 && b ? top + 18 : top - 9, '带面', teal) +
        (v ? label(27, bottom + 5, String(v), brick) : '') +
        point(42, bottom, brick) +
        dash(mid, j === 3 ? Y(out) : top, mid, 137, gray) +
        graphDot(mid, j === 3 ? Y(out) : top, brick) +
        label(mid, 157, j === 1 && s === 2 ? 't' : String(kink), edge) +
        (j === 3 && !b
          ? dash(right, top, right, 137, gray) + label(right, 157, '3', edge) + point(right, top, teal)
          : '') +
        (j === 3 && b ? dash(42, Y(out), mid, Y(out), brick) + label(27, Y(out) + 5, '5', brick) : '') +
        label(
          228,
          31,
          j === 1
            ? s === 3
              ? 't = ' + tc + ' s'
              : b
                ? '7 − 2t = 3'
                : '2t = 4'
            : j === 2
              ? s === 3
                ? '临界 ' + xc + ' m'
                : '斜线下的面积'
              : s === 3
                ? 'Q = 4 × ' + slide + ' = ' + 4 * slide + ' J'
                : '两线间的面积',
          j === 3 ? brick : teal,
          16
        )
      )
    }
    return {
      name: '传送带向右匀速运行。' + (b ? '滑块向右滑入，初速比带速大。' : '从左端把静止的物块放上传送带。'),
      parts: [
        [
          '从地面看，物块初速度为 ' + v + ' m/s，带速为 ' + u + ' m/s。先比较这两个量。',
          b
            ? '物块相对带向右滑动，滑动摩擦力阻碍相对滑动，指向左。'
            : '物块相对带向左滑动，滑动摩擦力阻碍相对滑动，指向右。',
          '竖直方向平衡，支持力为 20 N。摩擦力为 0.20 × 20 = 4 N，向' + (b ? '左。' : '右。'),
        ],
        [
          '先把带看作足够长。起始速度与目标速度用同一标尺画出。',
          '承接第一问，a = ' + a + ' m/s²。物块速度线与带速线的交点对应首次同速。',
          '令物块速度等于 ' + u + ' m/s，解得 ' + tc + ' s。这一步还未检查是否到达带端。',
        ],
        [
          '要比较的是从左端到首次共速位置的距离，先把实际带长放在一旁。',
          '用第二问的共速时刻作右边界，读物块速度线下方的面积。',
          '临界距离为 (' + v + ' + ' + u + ') × ' + tc + ' ÷ 2 = ' + xc + ' m，实际带长为 ' + L + ' m。',
        ],
        [
          '回到实际带长 ' + L + ' m。用第三问的临界距离决定速度图应截到哪里。',
          b
            ? '实际长度不足 10 m。由 v² = 7² − 4 × 6 得出口速率 5 m/s，运动 1 s。'
            : '前 4 m 加速用 2 s，余下 4 m 匀速用 1 s，出口速率 4 m/s。',
          '实际用时 ' + dt + ' s。两线间面积为相对滑动距离 ' + slide + ' m，摩擦生热 ' + 4 * slide + ' J。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j !== 1)) return conveyor(j)
        if (j === 0 && s === 3)
          return (
            point(87, 84, edge, 3.2) +
            ray(87, 84, 87, 29, teal) +
            ray(87, 84, 87, 139, blue) +
            ray(87, 84, 87 + (b ? -1 : 1) * 11, 84, brick) +
            label(86, 20, 'N', teal, 16) +
            label(87, 160, 'mg', blue, 16) +
            label(b ? 57 : 117, 89, 'f', brick, 16) +
            label(246, 40, 'N = mg = 20 N', teal, 16) +
            label(245, 78, 'f = 0.20 × 20', edge, 16) +
            label(246, 114, '4 N，向' + (b ? '左' : '右'), brick, 18) +
            label(246, 149, '物块受力', edge, 14)
          )
        if (j === 0)
          return (
            platform(62, 124, 306) +
            crate(182, 124, 69, 49, 'sand') +
            ray(182, 67, 182 + (b ? 93 : -93), 67, blue) +
            label(180, 43, '相对带面 ' + (b ? '+4' : '−4') + ' m/s', blue, 15) +
            ray(182, 100, 182 + (b ? -104 : 104), 100, brick) +
            label(b ? 62 : 306, 105, 'f', brick, 19) +
            label(180, 160, '摩擦力与相对滑动方向相反', teal, 15)
          )
        if (s === 1)
          return (
            rep(2, (i) => {
              const y = 48 + i * 73,
                w = i ? u : v,
                c = i ? teal : brick
              return (
                label(42, y + 5, i ? '带面' : '物块', edge, 16) +
                (w ? ray(92, y, 92 + w * 27, y, c) : point(92, y, c)) +
                start(106 + w * 27, y + 5, w + ' m/s', c, 15)
              )
            }) + dash(92, 24, 92, 148)
          )
        return speedPlot(j, s)
      },
    }
  })
  caseSeries('P02', ({ m, M, d, u }, b) => {
    const a = b ? 4 : 3,
      mu = b ? 0.2 : 0.16,
      before = Math.sqrt(100 - 2 * a * d),
      w = (m * before + M * u) / (m + M)
    const impulse = num(M * (w - u)),
      initial = (m * before ** 2 + M * u ** 2) / 2,
      after = ((m + M) * w ** 2) / 2
    const lost = +(initial - after).toFixed(1),
      distance = +((w * w) / (20 * mu)).toFixed(1)
    const car = (x, y, k = 'A') => cart(x, y, k === 'A' ? 'jade' : 'clay', k, 1.11)
    function brake(j) {
      const contact = 65 + d * 16,
        startB = contact + 66 + (b ? 32 : 0)
      return (
        road(117) +
        car(65, 117) +
        car(startB, 117, 'B') +
        ray(35, 48, 145, 48, teal) +
        label(71, 34, '10 m/s', teal, 16) +
        label(64, 152, m + ' kg', edge, 15) +
        label(startB, 152, M + ' kg', edge, 15) +
        (u ? ray(startB + 11, 53, startB - 11, 53, brick) : point(startB, 53, brick)) +
        label(startB, 35, u ? '2 m/s' : '静止', brick, 16) +
        (j === 0
          ? focusBox(contact - 34, 68, b ? 167 : 134, 54) + label(contact, 22, '碰撞极短', brick)
          : j === 1
            ? label(152, 76, 'a = −' + a + ' m/s²', edge, 14) + span(65, contact, 127, d + ' m', teal, 36)
            : j === 2
              ? mark(startB, 96, 30) + label(151, 72, '只看 B', brick)
              : span(65, contact, 65, '刹车 ' + d + ' m', edge, 16)) +
        dash(contact, 79, contact, 118, gray)
      )
    }
    function weightTags(x, y) {
      return (
        rep(m, (i) => panel(x - m * 7 + i * 14, y, 12, 11, 'jade')) +
        rep(M, (i) => panel(x + 66 - M * 7 + i * 14, y, 12, 11, 'clay'))
      )
    }
    function joined() {
      return (
        road(104) +
        car(90, 104) +
        car(156, 104, 'B') +
        weightTags(90, 43) +
        ray(121, 36, 212, 36) +
        label(165, 21, '共同速度 w', teal, 16) +
        label(260, 84, 'μ = ' + mu, edge, 16) +
        span(123, 320, 134, '滑到停止', brick, 22)
      )
    }
    return {
      name:
        '小车 A 向右刹车，' +
        (b ? '与向左运动的 B 迎面相撞。' : '与静止的 B 相撞。') +
        '图中虚线示意 A 的碰前位置。',
      parts: [
        [
          '把刹车、短暂的碰撞和黏合后的滑行分开。题中“忽略外力冲量”对应哪一段？',
          '沿碰撞前后的同一条水平轴记录两车动量。把两车一起圈入研究系统。',
          '短暂碰撞中系统水平动量近似守恒。刹车和滑行另有外力，黏合也不保证机械能守恒。',
        ],
        [
          '只看 A 在碰撞前向右走的 ' + d + ' m，速度沿正向，加速度与它反向。',
          '第一问已把刹车与碰撞分开。用 v² = v₀² + 2ax，先检查结果是否大于零。',
          'v² = 100 − 2 × ' +
            a +
            ' × ' +
            d +
            ' = ' +
            before ** 2 +
            '，因此 A 以 ' +
            before +
            ' m/s 向右撞上 B。',
        ],
        [
          '研究 B 从碰前到碰后的动量变化。向右为正，B 的初速度是 ' + u + ' m/s。',
          '接第二问，用两车总动量除以总质量，求出共同速度 ' + w + ' m/s。',
          '对 B 用冲量等于动量变化。J = ' +
            M +
            ' × (' +
            w +
            (b ? ' + 2' : ' − 0') +
            ') = ' +
            impulse +
            ' N·s，向右。',
        ],
        [
          '上方每格为 1 kg。将碰撞和碰后滑行分开。滑行段的初速度来自第三问，摩擦因数为 ' + mu + '。',
          '碰前总动能 ' +
            initial +
            ' J，黏合后剩 ' +
            Number(after.toFixed(1)) +
            ' J，差值 ' +
            lost +
            ' J 用于形变、发热等。',
          '剩余动能全由滑动摩擦消耗，令 μ(m + M)gx 等于碰后动能，得 x = ' + distance + ' m。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j < 3)) return brake(j)
        if (s === 1) return joined()
        if (j === 0)
          return (
            platform(20, 111, 336) +
            car(143, 111) +
            car(209, 111, 'B') +
            focusBox(99, 56, 154, 59, teal) +
            (s === 3
              ? weightTags(143, 37) +
                ray(258, 79, 318, 79, teal) +
                label(287, 67, 'w', teal, 16) +
                label(175, 23, '碰后总质量 ' + (m + M) + ' kg　每格 1 kg', edge, 15)
              : ray(101, 43, 101 + before * 10, 43) +
                (b ? ray(231, 43, 211, 43, brick) : point(210, 43, brick)) +
                label(175, 23, '碰前将 A、B 圈入同一系统', edge, 15)) +
            label(182, 151, s === 3 ? '碰撞前后　总动量不变' : '外力冲量可忽略', s === 3 ? brick : teal, 16)
          )
        if (j === 1)
          return (
            axes(44, 135, 334, 16, 'x / m', 'v² / (m²·s⁻²)', 27, 21) +
            l(44, 30, 44 + d * 27, 135 - before ** 2 * 1.05, teal, 2.8) +
            label(24, 36, '100', edge) +
            dash(44 + d * 27, 135 - before ** 2 * 1.05, 44 + d * 27, 135) +
            label(44 + d * 27, 156, String(d), edge, 15) +
            graphDot(44 + d * 27, 135 - before ** 2 * 1.05, brick) +
            label(238, 35, '斜率 −' + a * 2, edge, 15) +
            (s === 3
              ? dash(44, 135 - before ** 2 * 1.05, 44 + d * 27, 135 - before ** 2 * 1.05, brick) +
                label(27, 140 - before ** 2 * 1.05, String(before ** 2), brick, 15) +
                label(137, 121, 'v = ' + before + ' m/s', brick, 16)
              : '')
          )
        if (j === 2)
          return (
            dash(109, 18, 109, 135) +
            label(35, 45, '碰前 B', edge, 15) +
            label(35, 112, '碰后 B', edge, 15) +
            (u
              ? ray(109, 39, 109 + u * 21, 39, brick) + label(88, 20, '−2 m/s', brick, 14)
              : point(109, 39, brick) + label(111, 29, '0', brick, 16)) +
            ray(109, 104, 109 + w * 21, 104) +
            start(122 + w * 21, 109, w + ' m/s', teal) +
            span(109 + u * 21, 109 + w * 21, 71, 'Δv', edge, -9) +
            label(243, 31, m + ' × ' + before + (b ? ' − 2' : ' + 0') + ' = ' + (m + M) + 'w', edge, 15) +
            (s === 3
              ? dash(109 + u * 21, 45, 109 + u * 21, 67, brick) +
                dash(109 + w * 21, 76, 109 + w * 21, 101, teal) +
                ray(109 + u * 21, 126, 109 + w * 21, 126, brick) +
                label(180, 155, 'J = ' + impulse + ' N·s，向右', brick, 17)
              : '')
          )
        const h = Number(after.toFixed(1)),
          ratio = 286 / initial
        return (
          label(175, 24, '碰前动能 ' + initial + ' J', edge, 16) +
          panel(37, 38, 286, 26, 'slate') +
          panel(37, 38, h * ratio, 26, 'jade') +
          span(37, 37 + h * ratio, 77, '剩 ' + h + ' J', teal, 18) +
          span(37 + h * ratio, 323, 77, '损失 ' + lost + ' J', brick, 18) +
          (s === 3
            ? ray(66, 114, 66 + distance * 47, 114, teal) +
              label(181, 151, 'μ(m + M)gx = ' + h + ' J　→　' + distance + ' m', brick, 15)
            : '')
        )
      },
    }
  })

  caseSeries('P03', ({ r: R, h, x: H }, b) => {
    const fall = num(h - 2 * R),
      speed = Math.sqrt(20 * fall),
      N = num(0.2 * (speed ** 2 / R - 10))
    const changed = b ? 4 : 2.4,
      crit = 2.5 * R,
      flight = Math.sqrt(H / 5),
      range = num(speed * flight)
    // 半圆只在 BC 的右侧。顶点切线向左，离轨后的抛物线另画，以免与入口坡道混作一条路。
    function trackView(j) {
      const k = 124 / Math.max(h, h + H - 2 * R),
        Y = 146 - (H - 2 * R) * k,
        T = Y - 2 * R * k,
        A = Y - h * k
      const path = 'M56 ' + A + 'C98 ' + (A + (Y - A) * 0.34) + ' 98 ' + Y + ' 205 ' + Y
      // 在同一段单调坡道上反求新释放点，使其到 B 的高度与变式相符。
      function secondStart() {
        const y = Y - changed * k
        let lo = 0,
          hi = 1
        for (let i = 0; i < 18; i++) {
          const t = (lo + hi) / 2,
            u = 1 - t
          const v = A + (Y - A) * (3 * u * u * t * 0.34 + 3 * u * t * t + t * t * t)
          if (v < y) lo = t
          else hi = t
        }
        const t = (lo + hi) / 2,
          u = 1 - t
        const x = 56 * u ** 3 + 3 * 98 * u * t + 205 * t ** 3
        return (
          p('M' + x + ' ' + y + 'H43V' + (b ? 74 : 65), brick, 1.55, 'none', '4 3') +
          point(x, y, brick, 4.3) +
          label(54, b ? 91 : 82, '改放 ' + changed + ' m', brick, 15)
        )
      }
      return (
        bay(146, true) +
        shelf(0, 146, 360, 8, 'slate') +
        p(path, edge, 6) +
        p(path, mint, 2.5) +
        arc(205, Y - R * k, R * k, 90, -90, edge, 6) +
        arc(205, Y - R * k, R * k, 90, -90, sea, 2.5) +
        bead(56, A - 7, 7, 'ochre') +
        label(34, A + 4, 'A', edge, 15) +
        point(205, Y, teal) +
        label(187, Y + 21, 'B', teal, 15) +
        point(205, T, brick) +
        label(184, T - 10, 'C', brick, 15) +
        (j === 0
          ? mark(205, T, 13) +
            dash(205, T, 205, Y - R * k, gray) +
            point(205, Y - R * k, edge) +
            label(190, Y - R * k + 5, 'O', edge, 15) +
            label(294, 76, 'R = ' + R + ' m', edge, 15)
          : j === 1
            ? dash(56, A, 160, A, teal) +
              dash(48, Y, 182, Y) +
              rise(45, A, Y, '', teal) +
              label(75, (A + Y) / 2 + 17, h + ' m', teal, 14) +
              rise(265, T, Y, '2R', blue, 9)
            : j === 2
              ? mark(205, T, 12) +
                label(296, 61, 'm = 0.20 kg', edge, 14) +
                label(296, 87, 'R = ' + R + ' m', teal)
              : rise(287, T, 146, H + ' m', edge, 10) +
                label(120, 26, 'h = ' + h + ' m', teal) +
                label(b ? 48 : 90, b ? 132 : 109, 'R = ' + R + ' m', edge)) +
        (j === 3 ? ray(205, T, 151, T, brick) + secondStart() : '')
      )
    }
    function radial(j, s) {
      const size = j === 0 ? 43 : 28 * N,
        cy = 37 + R * 61
      return (
        arc(90, cy, cy - 25, -90, -42, edge, 5) +
        bead(90, 37, 11, 'ochre') +
        dash(90, 51, 90, cy, gray) +
        point(90, cy, edge) +
        label(67, cy + 7, 'O', edge, 15) +
        ray(79, 43, 79, 43 + (j === 0 ? 48 : 56), teal) +
        ray(101, 43, 101, 43 + size, brick) +
        label(58, 78, 'mg', teal, 15) +
        label(119, 73, 'N', brick, 16) +
        label(89, 19, 'C', edge, 14) +
        label(259, j === 0 ? 38 : 46, 'R = ' + R + ' m', edge, 16) +
        (j === 0 ? label(258, 61, '箭头仅示方向', gray, 13) : '') +
        label(257, 86, j === 0 ? '径向向下' : 'v = ' + speed + ' m/s', teal, 16) +
        (j === 2 ? label(249, 117, 'N = m(v²/R − g)', edge, 15) : '') +
        (s === 3
          ? (j === 0
              ? ringAt(90, cy, 6, teal) +
                l(180, 120, 318, 120, teal, 2) +
                label(248, 114, '指向圆心为正', teal, 14)
              : r(17, 146, 40, 8, teal) + r(57, 146, 20 * N, 8, brick)) +
            label(223, 154, j === 0 ? 'mg + N = mv²/R' : 'N = ' + N + ' N > 0', brick, 17)
          : '')
      )
    }
    return {
      name: '从 A 静止下滑，过最低点 B，沿半圆内侧升到轨道末端 C。h 从 B 量，C 的高度从地面量。',
      parts: [
        [
          '取刚到 C、尚与轨道接触的瞬间。先把 C 与圆心 O 连起来。',
          '从 C 指向 O 为正。重力和支持力均沿这个方向，箭头只标方向。',
          '把已画出的两个力相加，mg + N = mv²/R。向心力是它们的合力。',
        ],
        [
          'A 比 B 高 ' + h + ' m，C 比 B 高两个半径。能量计算要用 A 和 C 的高度差。',
          '沿第一问所取的轨道，支持力始终垂直于速度。重力做功等于动能增量。',
          '净下降 ' + fall + ' m，由 v² = 2g × ' + fall + ' 得到 v = ' + speed + ' m/s。',
        ],
        [
          '小球刚到 C 点时，取质量 0.20 kg，轨道半径为 ' + R + ' m。',
          '把第二问的速度代回第一问的径向方程。扣掉重力贡献，得到轨道支持力。',
          '蓝绿色段为重力 2 N，红段为支持力 ' + N + ' N。顶点处支持力最小且仍为正，能保持接触。',
        ],
        [
          '先求原高度下的落点，再看高出 B 点 ' + changed + ' m 的红色释放点。两次不能共用同一个顶点速率。',
          '第三问保证原来能到 C。水平向左飞出，落差 ' +
            H +
            ' m 对应 ' +
            flight +
            ' s，水平距离 ' +
            range +
            ' m。',
          '令顶点 N = 0，再联立能量关系，得临界高度 2.5R = ' +
            crit +
            ' m。' +
            (b ? '新高度恰好达到临界值，仍能平抛。' : '新高度偏低，小球会提前离轨。'),
        ],
      ],
      draw(j, s) {
        if (s < 2) return trackView(j)
        if (j === 0 || j === 2) return radial(j, s)
        if (j === 1) {
          const y = 128 - (100 * 2 * R) / h
          return (
            l(35, 28, 135, 28, teal, 2.5) +
            bead(85, 20, 8, 'ochre') +
            label(20, 31, 'A', edge, 15) +
            l(35, 128, 313, 128, edge, 2.5) +
            label(20, 131, 'B', edge, 15) +
            l(214, y, 307, y, blue, 2.5) +
            label(326, y + 5, 'C', blue, 15) +
            dash(135, 28, 261, 28) +
            dash(100, y, 214, y) +
            rise(51, 28, 128, h + ' m', edge, 11) +
            rise(151, 28, y, fall + ' m', brick, 11) +
            rise(269, y, 128, '2R', blue, 10) +
            (s === 3 ? bead(261, y - 7, 7, 'ochre') + ray(250, y - 7, 207, y - 7, brick) : '') +
            label(
              181,
              159,
              s === 3 ? 'v² = ' + speed ** 2 + '　→　v = ' + speed + ' m/s' : 'mg(h − 2R) = mv²/2',
              teal,
              16
            )
          )
        }
        const k = 96 / H,
          x = 215 - range * k
        return (
          bay(132) +
          platform(10, 132, 350) +
          curve((t) => [215 - k * speed * t, 36 + k * 5 * t * t], 0, flight, teal, 2.8) +
          bead(215, 36, 8, 'ochre') +
          ray(204, 36, 131, 36, brick) +
          label(172, 23, speed + ' m/s', brick, 15) +
          label(232, 29, 'C', edge) +
          dash(215, 42, 215, 132, gray) +
          point(x, 132, teal) +
          rise(227, 36, 132, H + ' m', edge) +
          span(x, 215, 147, range + ' m', teal, 18) +
          (s === 3
            ? label(308, 30, '临界高度', brick, 14) +
              label(308, 58, crit + ' m', edge, 17) +
              r(281, 71, 61, 7, teal) +
              r(281, 88, (61 * changed) / crit, 7, brick) +
              dash(342, 67, 342, 100, gray) +
              label(307, 117, '改为 ' + changed + ' m', edge, 14) +
              label(306, 162, b ? '恰好贴轨' : '提前离轨', brick, 14) +
              label(63, 24, '原高度', teal, 14)
            : '')
        )
      },
    }
  })
  // 以中心天体为焦点，近远点半径决定椭圆半长轴和半短轴，环形轨道保持同一比例。
  caseSeries('P04', ({ r: R, v, k }, b) => {
    const mass = b ? 100 : 200,
      high = v / Math.sqrt(k),
      ratio = k * Math.sqrt(k)
    const GM = num((v * v * R) / 100),
      work = num((mass * (v * v - high * high)) / 2000)
    function orbits(j, s) {
      const x = 100,
        y = 87,
        outer = 74,
        inner = outer / k,
        major = (inner + outer) / 2,
        minor = Math.sqrt(inner * outer)
      return (
        sky(360, 174) +
        ringAt(x, y, outer, '#84bcd4') +
        ringAt(x, y, inner, mint) +
        (j === 2 ? '' : ellipse(x + major - inner, y, major, minor, 'none', peach)) +
        globe(x, y, Math.min(inner * 0.58, 10)) +
        point(x - inner, y, mint, 3.6) +
        point(x + outer, y, peach, 3.6) +
        (j === 3 ? orbiter(174, 87, 0.55, 90) : j === 2 ? '' : orbiter(x - inner, 87, b ? 0.32 : 0.44, -90)) +
        (j === 0
          ? mark(x - inner, y, 10, sun) + ray(x - inner, 76, x - inner, 38, mint)
          : j === 2
            ? l(x, y, x, 13, ivory, 1.7) +
              t(125, 35, k + 'r', ice, 15) +
              l(x, y, x + inner, y, mint, 2.2) +
              point(x + inner, y, mint, 3.6) +
              (s > 1 ? arc(x, y, outer, -10, 46, sun, 3.8) + arc(x, y, inner, -10, 46, ivory, 2.6) : '')
            : '') +
        t(266, 34, j === 2 ? '两个圆轨道' : '近点 r，远点 ' + k + 'r', ice, 16) +
        t(
          264,
          67,
          j === 3
            ? '质量 ' + mass + ' kg'
            : j === 2
              ? s > 1
                ? 'T² ∝ r³'
                : '半径比 ' + k + '∶1'
              : 'r = ' + R + ' × 10⁶ m',
          sun,
          15
        ) +
        t(
          264,
          j === 2 && s === 3 ? 92 : 106,
          j === 0
            ? '第一次切向加速'
            : j === 3
              ? '远点再点火'
              : j === 2
                ? s === 3
                  ? '每格为低轨一周'
                  : s === 2
                    ? '比较半径的三次方'
                    : '比较周期'
                : '低轨 6 km/s',
          mint,
          15
        ) +
        (s === 1 && j === 3 ? mark(174, 87, 16, sun) : '') +
        (s === 2
          ? t(264, 146, 'T高/T低 = ' + k + '√' + k, sun, 16)
          : s === 3
            ? rep(ratio, (i) => panel(200 + (i % 9) * 15, 102 + Math.floor(i / 9) * 10, 13, 8, 'jade')) +
              t(264, 158, '周期比 ' + ratio + '∶1', sun, 17)
            : '')
      )
    }
    return {
      name: '从绿色低圆轨道两次点火进入蓝色高圆轨道。橙色椭圆的一个焦点与两个圆的圆心重合。',
      parts: [
        [
          '第一次在近点沿原速度方向加速。比较点火前后一瞬间的位置、速率和引力。',
          '点火不改变位置和引力。若仍沿原圆运动，需要更大的向心力。',
          '引力小于新速率所需的圆周向心力，轨迹从切点向原圆外侧偏离。',
        ],
        [
          '取点火前的低圆轨道，半径 ' + R + ' × 10⁶ m，速率 6 km/s。',
          '沿第一问区分出的原圆轨道，令万有引力提供向心力，约去探测器质量。',
          '把速度换成 6 000 m/s，用 GM = v²r，得到 ' + GM + ' × 10¹⁴ m³/s²。',
        ],
        [
          '只比较初、末两个圆。两轨道半径之比是 ' + k + '∶1，中心天体相同。',
          '由第二问的圆周运动关系和 T = 2πr/v，可得 T² 与半径的三次方成正比。',
          '高低周期比为 ' + k + '√' + k + ' = ' + ratio + '，不含探测器质量。',
        ],
        [
          '用低轨与高轨两个圆周状态核算总功。在远点另比较椭圆与高圆轨道的切向速度。',
          '用第二问的 GM 得高轨速率 ' + high + ' km/s。远点原速低于当地圆轨道速率，第二次应顺行加速。',
          '横条长度表示速率的平方。两次点火的总功等于机械能之差，W = m(v低² − v高²)/2 = ' +
            work +
            ' × 10⁹ J。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || j === 2 || (j === 3 && s === 1) || (j === 0 && s === 1)) return orbits(j, s)
        if (j === 3)
          return (
            sky(360, 174) +
            arc(78, 85, 66, -90, 90, ice, 2) +
            ellipse(144 - 33 * (1 + 1 / k), 85, 33 * (1 + 1 / k), 66 / Math.sqrt(k), 'none', peach) +
            orbiter(144, 85, 0.45, 90) +
            ray(144, 98, 144, 98 + 56 * Math.sqrt(2 / (1 + k)), peach) +
            ray(144, 98 + 56 * Math.sqrt(2 / (1 + k)), 144, 154, sun) +
            t(63, 38, '高圆轨道', ice, 14) +
            t(59, 132, '远点加速', sun, 15) +
            t(249, 41, '低轨 6 km/s', mint, 16) +
            t(249, 77, '高轨 ' + high + ' km/s', ice, 16) +
            t(251, 111, 'W = E高 − E低', ice, 16) +
            (s === 3
              ? r(204, 48, 90, 5, mint) + r(204, 84, 90 / k, 5, ice) + t(250, 149, work + ' × 10⁹ J', sun, 18)
              : '')
          )
        const radius = j === 1 ? 6.7 * R : 67,
          near = 96 - radius
        return (
          sky(360, 174) +
          ringAt(96, 89, radius, mint) +
          globe(96, 89, 17) +
          orbiter(near, 89, 0.5, -90) +
          ray(near + 10, 89, 82, 89, sun) +
          t(65, 112, '引力', sun, 14) +
          ray(near, 76, near, 32, mint) +
          (j === 1
            ? l(96, 89, 96, 89 + radius, ivory, 1.6) +
              point(96, 89, ivory, 2.6) +
              t(111, 134, 'r', ice, 16) +
              (s > 1 ? arc(96, 89, radius, 183, 238, sun, 3.2) + mark(near, 89, 12, sun) : '') +
              t(246, 39, 'r = ' + R + ' × 10⁶ m', ice, 15) +
              t(250, 72, 'v = 6 km/s', mint, 15) +
              (s > 1 ? t(252, 109, 'GM / r² = v² / r', ivory, 15) : '') +
              (s === 3 ? l(188, 154, 308, 154, sun, 1.6) + t(244, 146, GM + ' × 10¹⁴ m³/s²', sun, 16) : '')
            : ray(29, 32, 29, 32 - 44 * (Math.sqrt((2 * k) / (k + 1)) - 1), sun) +
              t(15, 22, 'Δv', sun, 15) +
              t(251, 37, 'r = ' + R + ' × 10⁶ m', ice, 15) +
              t(251, 72, '引力不变', sun, 16) +
              t(255, 109, 'mv²/r 增大', mint, 16) +
              (s === 3
                ? t(258, 145, '向原圆外偏离', sun, 16) +
                  curve(
                    (a) => [29 + 33.5 * (1 + k) * (1 - Math.cos(a)), 89 - 67 * Math.sqrt(k) * Math.sin(a)],
                    0,
                    Math.asin(79 / (67 * Math.sqrt(k))),
                    peach,
                    2.1,
                    36,
                    '4 4'
                  )
                : ''))
        )
      },
    }
  })
})()
;
// case-art-fields.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    sun,
    rep,
    p,
    l,
    g,
    r,
    label,
    dash,
    arrow,
    dim,
    grid,
    arc,
    panel,
    link,
    joint,
    galv,
    res,
    variable,
    source,
    strip,
    mark,
    span,
    rise,
    ray,
    o,
    point,
    field,
    graphDot,
    corner,
    atom,
    focusBox,
  } = duetChem
  caseSeries('P05', ({ U, B, d }, b) => {
    const v = Math.sqrt(2 * 2e7 * U),
      R = (v / (2e7 * B)) * 100,
      fall = b ? 2 * R : R - Math.sqrt(R * R - d * d)
    function accelerator(j) {
      const width = d * 10,
        x = 228
      return (
        field(x, 33, width, 108, !b, b ? 5 : 4, 4) +
        l(x, 32, x, 142, blue, 2) +
        l(x + width, 32, x + width, 142, blue, 2) +
        panel(27, 43, 9, 88, 'clay') +
        rep(2, (i) => panel(143, 43 + i * 53, 9, 35, 'azure')) +
        label(32, 32, '+', brick, 18) +
        label(149, 32, '−', blue, 18) +
        atom(60, 87, '+', 13, 'ochre') +
        ray(83, 87, 133, 87) +
        label(92, 154, U + ' V', edge, 15) +
        label(280, 22, 'B = ' + B + ' T', edge, 15) +
        label(x - 15, 113, 'O', edge, 15) +
        point(x, 87, teal) +
        ray(170, 87, 222, 87, teal) +
        span(x, x + width, 146, 'd = ' + d + ' cm', edge, 18) +
        (j === 0 ? focusBox(19, 37, 141, 102) + label(183, 48, '正电', brick) : '') +
        (j === 1
          ? dim(37, 129, 143, 129, teal, 4) +
            focusBox(162, 58, 62, 36, teal) +
            label(102, 62, '静止', edge, 14) +
            label(197, 76, 'v ？', teal, 16)
          : '') +
        (j === 2 ? mark(x, 87, 13) + label(184, 50, 'q / m', teal, 15) : '') +
        (j === 3 ? rep(2, (i) => l(x + width * i, 36, x + width * i, 140, brick, 3.5)) : '')
      )
    }
    function exit(s) {
      const scale = b ? 6.2 : 8,
        rad = R * scale,
        x = 82,
        y = b ? 22 : 135,
        cy = y + (b ? rad : -rad),
        w = d * scale
      const angle = b ? 90 : 90 - (Math.asin(d / R) * 180) / Math.PI
      const endX = b ? x : x + w,
        endY = y + (b ? 1 : -1) * fall * scale
      return (
        field(x, 10, w, 149, !b, 3, 6) +
        l(x, 9, x, 159, blue, 2) +
        l(x + w, 9, x + w, 159, blue, 2) +
        ray(21, y, x - 4, y) +
        label(66, y + (b ? 22 : -10), 'O', edge, 15) +
        point(x, y, teal) +
        dash(x, cy, x, y, edge) +
        point(x, cy, brick) +
        label(64, cy + 5, 'C', brick, 14) +
        arc(x, cy, rad, b ? -90 : 90, angle, teal, 3.4) +
        dash(x, cy, endX, endY, edge, 1.9) +
        (b ? '' : dash(x, endY, endX, endY, gray) + corner(x, endY, 8, -8)) +
        graphDot(endX, endY, brick) +
        label(260, 31, 'R = ' + R + ' cm', edge, 16) +
        label(259, 64, 'd = ' + d + ' cm', blue, 16) +
        label(265, 101, b ? 'd > R，回左边' : 'd < R，穿右边', teal, 15) +
        (s === 3
          ? dim(176, y, 176, endY, brick, 5) +
            label(267, 143, '向' + (b ? '下 ' : '上 ') + fall + ' cm', brick, 16)
          : '')
      )
    }
    return {
      name:
        '正粒子从静止经电压 ' +
        U +
        ' V 加速，水平向右进入宽 ' +
        d +
        ' cm 的条形磁场。' +
        (b ? '圆点表示磁场向外。' : '叉号表示磁场向里。'),
      parts: [
        [
          '先看开孔板左侧的加速区，再看 O 右侧的磁场。把两个区域分开判断。',
          '电场力与位移同向，电场力做正功。进入磁场后，磁场力与每一瞬间的速度垂直。',
          '电场段动能增加、电势能减少。磁场段磁场力不做功，速率不变。',
        ],
        [
          '入口 O 在加速区之后。比荷为 2.0×10⁷ C/kg，电压为 ' + U + ' V。',
          '下方每格表示 1 000 V。用第一问的能量变化，qU = mv²/2。整理成已知比荷与电压的乘积。',
          'v = √[2(q/m)U] = ' + v / 1e5 + '×10⁵ m/s。这就是射入磁场时的速率。',
        ],
        [
          '入射速度与磁场垂直，B = ' + B + ' T，题给比荷不变。',
          '取第二问的入射速率，磁场力提供向心力，qvB = mv²/R。',
          'R = v/[(q/m)B] = 0.10 m。换成与场宽相同的单位，即 10 cm。',
        ],
        [
          '只看自 O 入射后遇到的第一个边界。上、下方无限延伸。',
          '正电荷入场受力向' +
            (b ? '下' : '上') +
            '，圆心 C 在 O 正' +
            (b ? '下' : '上') +
            '方。用第三问得到的半径比较场宽。',
          b
            ? '场宽大于半径，走过半圆从左边射出，向下位移 2R = 20 cm。'
            : '场宽小于半径，先从右边射出。竖直位移向上，大小 10 − √(10² − 8²) = 4 cm。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return accelerator(j)
        if (j === 3) return exit(s)
        if (j === 1)
          return (
            panel(28, 32, 9, 90, 'clay') +
            rep(2, (i) => panel(177, 32 + 54 * i, 9, 36, 'azure')) +
            atom(64, 77, '+', 13, 'ochre') +
            ray(84, 77, 165, 77) +
            label(106, 58, '电场力', teal, 15) +
            span(33, 182, 134, U + ' V', edge) +
            rep(U / 1000, (i) => r(41 + 34 * i, 117, 32, 6, teal)) +
            label(266, 58, 'qU = mv²/2', edge, 16) +
            label(270, 95, 'v² = 2(q/m)U', teal, 16) +
            (s === 3
              ? ray(181, 77, 181 + (v / 1e5) * 19, 77, brick) +
                label(265, 137, v / 1e5 + ' × 10⁵ m/s', brick, 17)
              : '')
          )
        const y = b ? 46 : 119,
          dy = b ? 1 : -1,
          cy = y + dy * 64,
          angle = b ? -90 : 90
        const tip = angle + dy * 40,
          rad = (40 * Math.PI) / 180
        const tx = 72 + 64 * Math.sin(rad),
          ty = cy - dy * 64 * Math.cos(rad)
        const gap = [
          [42, Math.min(y, cy) - 9, 79, Math.max(y, cy) + 8],
          [68, y - 20, 158, y + 10],
        ]
        if (j === 2) gap.push([80, Math.min(ty, cy), 120, Math.max(ty, cy)])
        else if (s === 3) gap.push([108, Math.min(ty, ty + dy * 41), 162, Math.max(ty, ty + dy * 41)])
        return (
          field(18, 16, 148, 136, !b, 5, 5, gap) +
          ray(87, y, 150, y, teal) +
          label(151, y - 9, 'v', teal, 15) +
          ray(72, y + dy * 14, 72, y + dy * 51, brick) +
          label(54, y + dy * 34 + 5, 'F', brick, 15) +
          corner(72, y, 17, 17 * dy) +
          (j === 2 || s === 3 ? arc(72, cy, 64, angle, tip, teal, 2.4) : '') +
          (j === 2
            ? point(72, cy, edge) +
              label(54, cy + 5, 'C', edge) +
              dash(72, cy, tx, ty, edge) +
              (s === 3 ? dim(72, cy, tx, ty, blue, 5) + label(105, cy - 14 * dy + 5, 'R', blue, 16) : '')
            : s === 3
              ? point(tx, ty, teal) + ray(tx, ty, tx + 63 * Math.cos(rad), ty + dy * 63 * Math.sin(rad), teal)
              : '') +
          atom(72, y, '+', 12, 'ochre') +
          label(260, 38, 'B = ' + B + ' T', edge, 16) +
          label(259, 78, j === 0 ? 'F 与 v 垂直' : 'qvB = mv²/R', teal, 16) +
          label(260, 110, j === 0 ? '电场做正功' : 'v = ' + v / 1e5 + ' × 10⁵ m/s', edge, 15) +
          (s === 3 ? label(260, 146, j === 0 ? '磁场不做功' : 'R = 10 cm', brick, 17) : '')
        )
      },
    }
  })
  caseSeries('P06', ({ m, u }, b) => {
    const emf = 6 - u,
      current = emf / 2,
      w = (m * u + 6) / (m + 1),
      q = m * (w - u),
      initial = (m * u * u + 36) / 2,
      final = ((m + 1) * w * w) / 2,
      Q = initial - final
    function rails(j, s) {
      const X = 98,
        Y = 251,
        dir = j === 0 && s > 1
      return (
        field(32, 32, 291, 98, true, 9, 3, [
          [31, 69, 87, 91],
          [263, 69, 316, 91],
          ...(dir && s === 3
            ? [[153, 65, 203, 117]]
            : j === 1
              ? [[151, 70, 192, 90]]
              : j === 2
                ? [
                    [80, 94, 113, 120],
                    [236, 94, 266, 120],
                  ]
                : j === 3
                  ? [
                      [108, 92, 144, 113],
                      [210, 92, 247, 113],
                    ]
                  : []),
        ]) +
        strip(20, 28, 311, 8) +
        strip(20, 127, 311, 8) +
        strip(X - 6, 21, 12, 123, 'ochre') +
        strip(Y - 6, 21, 12, 123, 'clay') +
        label(X, 18, '甲', edge, 14) +
        label(Y, 18, '乙', edge, 14) +
        (b ? ray(91, 59, 68, 59, teal) : point(X, 59, teal)) +
        label(62, 84, b ? '2 m/s' : '静止', teal, 14) +
        ray(258, 59, 327, 59, brick) +
        label(288, 84, '6 m/s', brick, 14) +
        (dir
          ? ray(228, 32, 128, 32, sun) +
            ray(98, 51, 98, 115, ink) +
            ray(124, 131, 225, 131, sun) +
            ray(251, 114, 251, 50, ink)
          : '') +
        (j === 0 && s === 1 ? focusBox(105, 39, 139, 85, teal) : '') +
        (dir && s === 3
          ? mark(251, 53, 12, teal) +
            o(179, 80, 12, white, teal, 2.2) +
            point(179, 80, teal, 4.7) +
            label(177, 110, '感应场', teal, 14)
          : '') +
        (j === 1 ? rise(154, 32, 131, '1 m', edge, 9) : '') +
        (j === 2 ? mark(X, 105, 15) + mark(Y, 105, 15) : '') +
        (j === 3
          ? p('M98 32H251V131H98Z', teal, 2.6, 'none', '6 4') +
            rep(2, (i) => label(i ? Y - 26 : X + 26, 105, '1 Ω', edge, 15))
          : '') +
        label(
          177,
          163,
          dir
            ? s === 3
              ? '俯视逆时针，乙中向上'
              : '向里的磁通量增大'
            : j === 1
              ? '每棒 1 Ω　磁场 1 T'
              : j === 2
                ? '足够久后两棒同速'
                : j === 3
                  ? '同一闭合回路'
                  : '甲 ' + m + ' kg　乙 1 kg　B = 1 T',
          edge,
          15
        )
      )
    }
    return {
      name:
        '俯视光滑导轨，两棒相距可变。初始甲' +
        (b ? '向左 2 m/s' : '静止') +
        '，乙向右 6 m/s。叉号表示磁场垂直向里。',
      parts: [
        [
          '虚线框标出两棒围成的范围。观察左右边界的速度，比较刚开始时围成的面积。',
          '两棒间距增大，向里的磁通量增大。由楞次定律，感应电流的磁场应向外。',
          '从上方看电流逆时针，右侧乙棒内由下向上。中央圆点表示感应磁场向外，叉号表示原磁场向里。',
        ],
        [
          '导轨间距 1 m，两根棒电阻各 1 Ω，导轨电阻可忽略。',
          '接第一问，用两棒速度之差求面积变化率。蓝色每格表示 1 V，动生电动势 BLΔv = ' + emf + ' V。',
          '两棒串在同一条通路中，总电阻 2 Ω。初始电流 ' + emf + ' ÷ 2 = ' + current + ' A。',
        ],
        [
          '题设两棒最终同速。向右为正，先把两棒各自的初速度写成带符号的数。',
          '每格质量为 1 kg。由第二问的同一回路电流，两棒安培力等大反向。两棒作为整体，沿轨方向动量守恒。',
          '初动量 ' +
            (m * u + 6) +
            ' kg·m/s，除以总质量 ' +
            (m + 1) +
            ' kg，共同速度为 ' +
            w +
            ' m/s，向右。两棒同速后回路面积不再改变，电流及安培力都变为零。',
        ],
        [
          '只取甲棒研究所受冲量，再把两根棒合在一起研究能量。每一刻流过两棒的电流大小相等。',
          '由第三问的末速度，甲的动量增加 ' +
            q +
            ' N·s。累加各小段的安培力冲量，BLq = ' +
            q +
            ' N·s，所以 q = ' +
            q +
            ' C。',
          '动能由 ' +
            initial +
            ' J 变到 ' +
            final +
            ' J，共转为 ' +
            Q +
            ' J 焦耳热。两棒电阻相等，各得 ' +
            Q / 2 +
            ' J。',
        ],
      ],
      draw(j, s) {
        if (s < 2 || j === 0) return rails(j, s)
        if (j === 1)
          return (
            link('M159 133H65V43H270V133H175') +
            source(167, 133, false) +
            g(65, 88, res(0, 0, '', 49, 'ochre', 90)) +
            g(270, 88, res(0, 0, '', 49, 'clay', 90)) +
            label(31, 93, '1 Ω', edge, 15) +
            label(308, 93, '1 Ω', edge, 15) +
            ray(225, 43, 119, 43) +
            rep(emf, (i) => r(167 + (i - emf / 2) * 15, 52, 13, 5, blue)) +
            label(170, 27, 'Δv = ' + emf + ' m/s', teal, 16) +
            label(168, 74, 'E = ' + emf + ' V', edge, 16) +
            (s === 3
              ? ray(82, 64, 82, 112, brick) +
                ray(253, 112, 253, 64, brick) +
                label(169, 100, 'I = ' + current + ' A', brick, 17)
              : '')
          )
        if (j === 2)
          return (
            field(22, 31, 314, 86, true, 9, 3, [
              [98, 36, 262, 115],
              [86, 64, 330, 83],
            ]) +
            rep(2, (i) => {
              const x = i ? 270 : 90
              return (
                strip(x - 6, 19, 12, 110, i ? 'clay' : 'ochre') +
                label(x, 153, (i ? '乙 1' : '甲 ' + m) + ' kg', edge, 14) +
                rep(i ? 1 : m, (k) =>
                  panel(x + (k - (i ? 0 : (m - 1) / 2)) * 16 - 7, 17, 14, 12, i ? 'clay' : 'ochre')
                ) +
                (s === 2
                  ? ray(x, 76, x + (i ? -73 : 73), 76, i ? brick : teal)
                  : ray(x + 7, 73, x + 56, 73, teal))
              )
            }) +
            label(180, 53, s === 2 ? '安培力等大反向' : '同速后 I = 0', edge, 15) +
            label(180, 104, b ? '−2 + 6 = 2v' : '0 + 6 = 3v', edge, 16) +
            (s === 3 ? label(181, 20, 'v = 2 m/s　向右', brick, 16) : '')
          )
        return (
          label(89, 29, '甲棒冲量', teal, 16) +
          strip(35, 50, 11, 61, 'ochre') +
          ray(45, 78, 149, 78) +
          label(100, 65, 'BLq', teal, 15) +
          label(89, 136, 'q = 4 C', edge, 16) +
          dash(177, 20, 177, 150) +
          label(263, 29, '两棒总动能', edge, 16) +
          panel(198, 46, 134, 19, 'slate') +
          panel(198, 46, (134 * final) / initial, 19, 'jade') +
          label(266, 91, initial + ' − ' + final + ' = ' + Q + ' J', edge, 15) +
          (s === 3
            ? panel(201, 105, 60, 16, 'ochre') +
              panel(264, 105, 60, 16, 'clay') +
              label(264, 148, '各 ' + Q / 2 + ' J', brick, 17)
            : '')
        )
      },
    }
  })

  // 原表数据在题设、条件和纸笔页始终可见。截距和斜率只在本问确认后标出。
  caseSeries('P07', ({ E, k }, b) => {
    const data = [0.2, 0.4, 0.6].map((I) => [I.toFixed(2), (E - k * I).toFixed(2)])
    const ra = 0.5,
      R = E / 0.5 - k,
      temp = b ? 30 : 25,
      bias = b ? -5 : 5
    const sensor = b ? '10.0 − 0.10T' : '8.0 + 0.10T'
    const table = (j) =>
      rep(4, (i) => {
        const y = 17 + 35 * i
        return (
          r(212, y, 137, 34, i ? (j === 1 && i !== 2 ? warm : i % 2 ? ice : white) : fog) +
          (i ? r(287, y + 27, 54, 3, '#cbdedb') + r(287, y + 27, 9 * data[i - 1][1], 3, teal) : '') +
          rep(2, (n) =>
            label(246 + 68 * n, y + 23, i ? data[i - 1][n] : n ? 'U / V' : 'I / A', i ? edge : teal, 15)
          )
        )
      })
    function circuit(j) {
      return (
        link('M64 37H21V94H38M68 94H188V37H80M81 94V144H117M147 144H178V94') +
        source(72, 37) +
        res(137, 37, 'r', 47, 'clay') +
        label(77, 19, 'E', edge, 14) +
        galv(53, 94, 'A', 15) +
        (j === 3 ? res(131, 94, '探头', 51, 'jade') : variable(131, 94, 'R', 58)) +
        galv(132, 144, 'V', 15) +
        joint(81, 94) +
        joint(178, 94) +
        table(j) +
        (j === 0 ? mark(81, 94, 9, blue) + mark(178, 94, 9, blue) : '') +
        (j === 1 ? label(45, 146, 'ΔU / ΔI', brick, 14) : '') +
        (j === 2 ? mark(53, 94, 21) + label(48, 148, '0.50 Ω', brick, 14) : '') +
        (j === 3 ? label(44, 147, '0.50 A', brick, 14) : '')
      )
    }
    function plot(s) {
      // 两题使用相同的格距和单位。只平移纵轴的显示区间，不能把两条不同斜率的线拉成一样陡。
      const x = (i) => 62 + i * 375,
        y = (v) => 89 - Math.round((v - data[1][1]) * 100),
        left = x(data[0][0]),
        right = x(data[2][0]),
        top = y(data[0][1]),
        bottom = y(data[2][1]),
        proof = s === 3
      return (
        grid(62, 39, 225, 90, 37.5, 10, '#d3e6e3') +
        arrow(62, 146, 337, 146, edge, 1.8, 7) +
        arrow(62, 146, 62, 16, edge, 1.8, 7) +
        p('M57 138l10 -5M57 143l10 -5', edge, 1.5) +
        data
          .map(
            ([I, U]) =>
              l(57, y(U), 62, y(U), edge, 1.4) +
              l(x(I), 146, x(I), 150, edge, 1.4) +
              dash(63, y(U), x(I), y(U), '#80a9a3', 1.1, '3 3') +
              dash(x(I), y(U), x(I), 145, '#80a9a3', 1.1, '3 3')
          )
          .join('') +
        (proof
          ? arrow(left, top, right, top, blue, 2.2, 8) +
            arrow(right, top, right, bottom - 5, brick, 2.2, 8) +
            corner(right, top, -9, 9)
          : dash(left, top, right, top, blue, 1.9) + dash(right, top, right, bottom, brick, 1.9)) +
        l(left, top, right, bottom, teal, 2.8) +
        data
          .map(
            ([I, U]) =>
              graphDot(x(I), y(U), teal) + label(32, y(U) + 5, U, edge, 14) + label(x(I), 165, I, edge, 14)
          )
          .join('') +
        label(91, 23, 'U / V', edge, 14) +
        label(332, 165, 'I / A', edge, 14) +
        label(212, top - 8, proof ? '+0.40 A' : 'ΔI > 0', blue, 14) +
        label(322, (top + bottom) / 2 + 5, proof ? '−' + (0.4 * k).toFixed(2) + ' V' : 'ΔU < 0', brick, 14) +
        (proof ? label(297, 23, '|k| = ' + k + ' Ω', teal, 17) : '')
      )
    }
    return {
      name:
        '电压表只跨负载。电压下方的短条共用 6 V 满格。依次读出电流和电压，单位为 A、V。' +
        data.map((row) => row.join('，')).join('。') +
        '。',
      parts: [
        [
          '圈出电压表的两个接点。电流表串在回路里，内阻为 0.50 Ω。',
          '六格标尺只表示第一次的负载电压，每格 1 V。沿回路追踪电压，电源内阻和电流表内阻另有压降。',
          '三项压降相加，E = U + Ir + Irₐ。把 U 单独写出，就能读下一问的斜率。',
        ],
        [
          '选电流相距较远的两次读数，用右侧表格横向配对电流和电压。',
          '由第一问，U 与 I 的关系是一条直线。纵轴下端省略。每小格横向 0.10 A、纵向 0.10 V，沿电流增大的方向读出两端的差。',
          '电压降低 ' + (0.4 * k).toFixed(2) + ' V，电流增加 0.40 A。斜率为负，绝对值是 ' + k + ' Ω。',
        ],
        [
          '回到电路图，区分电源内阻 r 与电流表内阻 0.50 Ω。',
          '第二问得到的是两项电阻的和。把表头的一段单独标出，再取剩余部分。',
          '电源真实内阻 r = ' + k + ' − 0.50 = ' + (k - ra) + ' Ω。纵截距仍是 E。',
        ],
        [
          '把可变电阻换成探头，电流为 0.50 A。标定关系为 R/Ω = ' + sensor + '。',
          '由第二问用 E = U + |k|I 得 ' +
            E +
            ' V。扣掉第三问的 r 和电流表内阻，探头为 ' +
            R +
            ' Ω，对应 ' +
            temp +
            ' ℃。',
          '若漏扣表头电阻，计入探头的阻值多 0.50 Ω。沿标定线读到 ' +
            (temp + bias) +
            ' ℃，偏' +
            (b ? '低' : '高') +
            ' 5 ℃。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return circuit(j)
        if (j === 1) return plot(s)
        if (j === 0)
          return g(
            20,
            5,
            link('M12 102H71M101 102H311') +
              res(42, 102, 'r', 40, 'clay') +
              galv(86, 102, 'A', 15) +
              res(213, 102, 'R', 120, 'jade') +
              span(12, 63, 57, 'Ir', brick, -9) +
              span(70, 102, 57, 'Irₐ', teal, -9) +
              span(122, 299, 57, 'U', blue, -9) +
              label(151, 19, '三段压降　rₐ = 0.50 Ω', edge, 15) +
              r(153, 64, 120, 6, '#cbdedb') +
              r(153, 64, 20 * data[0][1], 6, teal) +
              rep(7, (i) => l(153 + 20 * i, 64, 153 + 20 * i, 72, edge, 1.2)) +
              (s === 3
                ? p('M13 120v5h93v-5M60 125v10', brick, 1.7) + label(150, 154, 'E = U + I(r + rₐ)', brick, 17)
                : '') +
              label(257, 126, 'U₁ = ' + data[0][1] + ' V', edge, 13)
          )
        if (j === 2) {
          const w = (286 * ra) / k
          return (
            span(37, 323, 42, '|k| = ' + k + ' Ω', edge, -12) +
            panel(37, 61, 286 - w, 31, 'jade') +
            panel(323 - w, 61, w, 31, 'clay') +
            label(37 + (286 - w) / 2, 82, 'r', edge, 16) +
            label(323 - w / 2, 82, 'rₐ', edge, 16) +
            label(323 - w / 2, 119, '0.50 Ω', brick, 15) +
            (s === 3
              ? dim(37, 110, 323 - w, 110, teal, 4) +
                dash(323 - w, 93, 323 - w, 113, teal) +
                label(149, 150, 'r = ' + (k - ra) + ' Ω', teal, 18)
              : '')
          )
        }
        const X = (t) => 42 + 5 * t,
          Y = (ohm) => 136 - (ohm - (b ? 5 : 8)) * 20
        return (
          grid(42, 36, 250, 100, 25, 20) +
          arrow(38, 136, 334, 136, edge, 1.7, 7) +
          arrow(42, 141, 42, 14, edge, 1.7, 7) +
          label(72, 21, 'R / Ω', edge, 14) +
          label(331, 158, 'T / ℃', edge, 14) +
          label(40, 156, '0', edge) +
          label(25, 141, b ? '5' : '8', edge) +
          label(26, 41, b ? '10' : '13', edge, 13) +
          label(291, 156, '50', edge, 13) +
          l(X(0), Y(b ? 10 : 8), X(50), Y(b ? 5 : 13), teal, 2.8) +
          rep(s === 3 ? 2 : 1, (i) => {
            const x = X(temp + bias * i),
              y = Y(R + i * ra),
              c = i ? brick : teal
            return (
              dash(42, y, x, y, c) +
              dash(x, y, x, 136, c) +
              graphDot(x, y, c) +
              label(
                x + (i ? (b ? -35 : 35) : b ? 22 : -38),
                y + (i ? -29 : b ? 31 : 38),
                R + i * ra + ' Ω',
                c,
                14
              ) +
              label(
                x + (i ? -Math.sign(-bias) * 10 : -Math.sign(bias) * 10),
                156,
                temp + i * bias + '°',
                c,
                14
              )
            )
          }) +
          (s === 3 ? label(257, 22, b ? '偏低 5 ℃' : '偏高 5 ℃', brick, 15) : '')
        )
      },
    }
  })
})()
;
// case-art-modern.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    teal,
    fog,
    ice,
    blue,
    brick,
    plum,
    num,
    rep,
    p,
    l,
    r,
    t,
    label,
    dash,
    arrow,
    grid,
    curve,
    panel,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    dim,
    ringAt,
    point,
    axes,
    graphDot,
    sine,
    focusBox,
  } = duetChem
  caseSeries('P08', ({ L, t: dt, dir }, b) => {
    const short = L / 4,
      unit = L / dt,
      first = short / dt,
      v = unit + first,
      period = L / v,
      lim = b ? 30 : 40
    const bound = b ? [9, 20] : [10, 28],
      motion = b ? '上' : '下',
      phase = b ? 0.25 : -0.25
    function frames(j, s) {
      const x = 52,
        y = 93,
        a = 38,
        w = 136,
        from = x + 1.25 * w,
        to = from + (b ? -34 : 34)
      return (
        grid(x, y - a, 272, 2 * a, 34, 19, '#d4e7e2') +
        arrow(x - 12, y, 346, y, edge, 1.65, 6) +
        arrow(x, 143, x, 33, edge, 1.65, 6) +
        end(41, 35, 'y/cm', edge, 13) +
        end(350, 113, 'x/m', edge, 13) +
        label(32, 60, '2', gray, 13) +
        label(28, 136, '−2', gray, 13) +
        label(34, 108, 'O', edge) +
        l(51, 16, 80, 16, teal, 2.7) +
        start(86, 21, '0 s', teal, 14) +
        l(161, 16, 195, 16, brick, 2.2, '6 4') +
        start(202, 21, dt + ' s', brick, 14) +
        rep(
          4,
          (i) =>
            label(x + 68 * (i + 1), 153, String(((i + 1) * L) / 2), edge, 14) +
            l(x + 68 * (i + 1), 131, x + 68 * (i + 1), 136, gray, 1.4)
        ) +
        sine(x, y, w * 2, a, w, 0, teal) +
        sine(x, y, w * 2, a, w, phase, brick, '6 4') +
        (j === 0 ? ray(x - 5, y, x - 5, y + (b ? -29 : 29), blue) + point(x, y, teal) : '') +
        (j === 0 && s > 1
          ? curve(
              (u) => [x + u, y - a * Math.sin(2 * Math.PI * (u / w + (b ? 0.06 : -0.06)))],
              0,
              66,
              blue,
              2.4,
              26,
              '3 3'
            ) + ray(b ? 109 : 54, 43, b ? 54 : 109, 43, blue)
          : '') +
        (j === 0 && s === 3
          ? graphDot(x, y - a * Math.sin(2 * Math.PI * (b ? 0.06 : -0.06)), blue) +
            dash(x + 34, y - a, x + 34, y - 49, teal) +
            point(x + 34 + (b ? -1 : 1) * w * 0.06, y - a, blue, 3.5) +
            label(298, 22, '向' + dir + '传', blue, 15)
          : '') +
        (j === 1
          ? mark(from, y - a, 10) +
            (s > 1 ? graphDot(to, y - a, brick) + ray(from, 37, to, 37, teal) : '') +
            (s === 3
              ? dash(from, y - a + 8, from, y + a, teal) +
                dash(to, y - a + 8, to, y + a, brick) +
                dim(from, y + a - 6, to, y + a - 6, blue, 4) +
                label(b ? 158 : 286, 50, short + ' m', teal, 14)
              : '')
          : '') +
        (j === 3 ? mark(x, y, 12) + label(149, 43, '观察 O 点', blue, 14) : '')
      )
    }
    function candidates(s) {
      const X = (t) => 33 + t * (b ? 8 : 6)
      return (
        label(
          179,
          26,
          s === 1 ? '两帧相隔 ' + dt + ' s' : 'v = (' + short + ' + ' + L + 'n) / ' + dt,
          edge,
          17
        ) +
        r(X(bound[0]), 61, X(bound[1]) - X(bound[0]), 45, fog) +
        arrow(24, 87, 338, 87, edge, 1.8, 6) +
        end(347, 111, 'v / (m·s⁻¹)', edge, 13) +
        rep(
          2,
          (i) => ringAt(X(bound[i]), 87, 4.2, teal) + label(X(bound[i]), 112, String(bound[i]), teal, 13)
        ) +
        (s === 1
          ? label(166, 53, '允许的波速', teal, 15) + label(178, 150, '不含两个端点', gray, 14)
          : rep(3, (i) => {
              const n = first + i * unit,
                x = X(n)
              return (
                point(x, 87, i === 1 ? teal : gray, 5) +
                label(x, 55, String(n), edge, 15) +
                dash(x, 61, x, 81, gray)
              )
            })) +
        (s === 3 ? mark(X(v), 87, 13) + label(175, 151, 'n = 1，v = ' + v + ' m/s', teal, 17) : '')
      )
    }
    return {
      name:
        '实线为初态，虚线为 ' +
        dt +
        ' s 后。实线从原点向右上升，两相邻波峰相距 ' +
        L +
        ' m。虚线在原点处为' +
        (b ? '波峰。' : '波谷。'),
      parts: [
        [
          '只看实线在 O 附近的斜率。题给零时刻 O 处质点正向' + motion + '运动。',
          '要让 O 点位移向' +
            motion +
            '变化，需要由' +
            (b ? '右边较高' : '左边较低') +
            '的邻近波形传来。蓝虚线表示极短时间后的位置。',
          '将初始波形向' + dir + '微移，恰好符合 O 的运动方向，故波向' + dir + '传播。',
        ],
        [
          '波峰到下一个同相波峰的距离是一个波长。按第一问判断的传播方向寻找虚线上的对应点。',
          '以实线峰为起点，沿传播方向找到最近的虚线峰。横向间隔是四分之一波长。',
          'λ = ' + L + ' m，最短平移距离 λ/4 = ' + short + ' m。仍可再加整数个波长。',
        ],
        [
          '两帧相隔 ' + dt + ' s，允许的波速严格介于 ' + bound[0] + ' 和 ' + bound[1] + ' m/s 之间。',
          '在第二问的最短距离上加 n 个完整波长，再除以时间。浅色区间不含两个端点。',
          '只留下 n = 1。实际平移 ' + (short + L) + ' m，波速为 ' + v + ' m/s。',
        ],
        [
          '把观察点固定在 O。原题的波速区间和改成“不超过 ' + lim + ' m/s”是两种不同的限制。',
          '由第三问算 T = λ/v = ' +
            period +
            ' s。横轴改成时间，指定时刻正好是 T/4，O 向' +
            motion +
            '到达端点。',
          '位移为 ' +
            (b ? '+' : '−') +
            '2 cm。若只限 v ≤ ' +
            lim +
            ' m/s，则 n = 0、1、2 都可取，对应 ' +
            [first, v, v + unit].join('、') +
            ' m/s。',
        ],
      ],
      draw(j, s) {
        if (j === 2) return candidates(s)
        if (s < 2 || j < 2) return frames(j, s)
        return (
          axes(46, 82, 332, 28, 't / s', 'y / cm', 60, 19, 120) +
          sine(46, 82, 240, b ? 38 : -38, 240) +
          graphDot(106, b ? 44 : 120, brick) +
          dash(106, b ? 44 : 120, 106, 82, brick) +
          label(106, b ? 100 : 72, String(period / 4), brick, 14) +
          label(286, b ? 110 : 103, String(period), teal, 14) +
          label(28, 49, '2', edge, 14) +
          label(23, 125, '−2', edge, 14) +
          label(217, 23, 'T = ' + period + ' s', teal, 16) +
          (s === 3
            ? dash(46, b ? 44 : 120, 106, b ? 44 : 120, brick) +
              curve(
                (u) => [46 + u, 82 + (b ? -38 : 38) * Math.sin((2 * Math.PI * u) / 240)],
                0,
                60,
                brick,
                3.1,
                32
              ) +
              label(178, 154, '放宽后　' + [first, v, v + unit].join('、') + ' m/s', brick, 15)
            : '')
        )
      },
    }
  })
  caseSeries('P09', ({ m, V, t: T }, b) => {
    const P = 100 + m * 2,
      stop = (300 * V) / 2,
      endP = num((P * T) / stop),
      work = P * (V - 2),
      du = b ? -168 : 360
    const turn = b ? '下' : '上',
      temp = b ? '冷却' : '加热'
    function cylinder(j) {
      const initial = 87,
        limit = 151 - 32 * V,
        base = j === 2 ? limit : initial
      return (
        r(29, base, 103, 151 - base, ice) +
        rep(17, (i) => {
          const u = i % 5,
            v = Math.floor(i / 5),
            dy = ((i * 7) % 11) / 26
          return bead(
            44 + u * 17 + (v % 2 ? 6 : -2) + ((i * 11) % 7),
            base + 6 + ((v + dy) * (143 - base)) / 4,
            3,
            'azure'
          )
        }) +
        p('M27 15V153H134V15', edge, 4) +
        panel(29, base - 9, 103, 10, 'slate') +
        (j === 2 || j === 3
          ? ''
          : panel(60, base - 34, 42, 25, 'sand') + label(81, base - 16, m + ' kg', ink, 13)) +
        rep(2, (i) => panel(27 + 92 * i, limit - (b ? 0 : 19), 15, 10, 'slate')) +
        dash(134, limit, 165, limit, brick) +
        dash(165, limit, 193, limit + (b ? 8 : 0), brick) +
        dash(134, initial, 165, initial, teal) +
        dash(165, initial, 193, initial - (b ? 6 : 0), teal) +
        ray(157, initial + (b ? 2 : -3), 157, limit, brick) +
        start(196, limit + (b ? 13 : 5), turn + '限位 ' + V.toFixed(1) + ' L', brick, 15) +
        start(196, initial + (b ? -1 : 5), '初态 2.0 L', teal, 15) +
        label(
          256,
          27,
          j === 0
            ? '上方大气压 p₀'
            : j === 1
              ? '初温 300 K'
              : j === 2
                ? '末温 ' + T + ' K'
                : j === 3
                  ? 'ΔU = ' + du + ' J'
                  : '缓慢' + temp,
          edge,
          16
        ) +
        (j === 0
          ? mark(81, 76, 27)
          : j === 1
            ? focusBox(20, limit - (b ? 3 : 22), 122, 24)
            : j === 2
              ? dash(41, initial, 119, initial, teal, 1.6) +
                p('M26 159H136', edge, 1.9) +
                rep(11, (i) => l(31 + i * 10, 159, 25 + i * 10, 166, gray, 1.6)) +
                label(233, 145, '缸底固定', edge, 15)
              : j === 3
                ? dash(41, limit, 119, limit, brick, 1.6) +
                  rep(8, (i) =>
                    l(
                      48 + i * 10,
                      Math.min(limit, initial) + 2,
                      43 + i * 10,
                      Math.max(limit, initial) - (b ? 2 : 10),
                      teal,
                      1.4
                    )
                  ) +
                  label(251, 145, '求气体对外做功', teal, 14)
                : '')
      )
    }
    return {
      name:
        '初态为 2.0 L、300 K。缓慢' +
        temp +
        '，活塞向' +
        turn +
        '移至 ' +
        V.toFixed(1) +
        ' L 的限位后，继续' +
        temp +
        '到 ' +
        T +
        ' K。',
      parts: [
        [
          '在碰到限位之前取活塞为研究对象。活塞质量 ' + m + ' kg，上方与大气相通。',
          '缓慢移动且无摩擦，可按平衡处理。下方气体向上推，外界大气和重力均向下。',
          'pS = p₀S + mg，所以 p 比 p₀ 大。限位接触前，向下的负载不变。',
        ],
        [
          '先看从 2.0 L 到 ' + V.toFixed(1) + ' L 的这段，初态为 300 K。',
          '由第一问，触及限位前压强不变。一定质量理想气体满足 V/T 不变。',
          '刚碰到限位时，温度为 300 × ' + V.toFixed(1) + ' ÷ 2 = ' + stop + ' K。',
        ],
        [
          '图示活塞接触限位后的位置，青色虚线标出初态。末温为 ' + T + ' K，温度单位使用开尔文。',
          '由第一问的平衡式算出压强为 ' +
            P +
            ' kPa。第二问得转折温度为 ' +
            stop +
            ' K。此后体积不变，p/T 不变。',
          '末压为 ' +
            P +
            ' × ' +
            T +
            ' ÷ ' +
            stop +
            ' = ' +
            endP +
            ' kPa，即 ' +
            num(endP / 100) +
            '×10⁵ Pa。',
        ],
        [
          '题给内能' +
            (b ? '减少 168' : '增加 360') +
            ' J。以气体对外做功为正。斜线表示活塞移动时扫过的体积。',
          '沿用第三问的两段过程。等容段不做功，等压段 W = pΔV = ' +
            P +
            ' × (' +
            num(V - 2) +
            ') = ' +
            work +
            ' J。',
          '用 Q = ΔU + W 得 ' +
            (du + work) +
            ' J。气体' +
            (b ? '放出' : '吸收') +
            Math.abs(du + work) +
            ' J 热量。',
        ],
      ],
      draw(j, s) {
        if (s < 2) return cylinder(j)
        if (j === 0)
          return (
            panel(30, 82, 140, 15, 'slate') +
            panel(85, 55, 42, 27, 'sand') +
            label(106, 73, m + ' kg', ink, 13) +
            ray(65, 30, 65, 80, brick) +
            label(37, 38, 'p₀S', brick, 15) +
            arrow(144, 80 - m, 144, 80, brick, 2.1, 5) +
            label(144, 70 - m, 'mg', brick, 15) +
            ray(98, 148 + m, 98, 98, teal) +
            label(122, 143, 'pS', teal, 16) +
            label(261, 60, 'pS = p₀S + mg', edge, 16) +
            (s === 3 ? l(194, 119, 328, 119, teal, 1.8) + label(260, 108, 'p = p₀ + mg/S', teal, 17) : '')
          )
        if (j === 1)
          return (
            axes(40, 134, 346, 17, 'T / K', 'V / L', 37.5, 18.125) +
            l(40, 134, 280, 18, teal, 2.5) +
            rep(2, (i) => {
              const x = 40 + (i ? stop : 300) * 0.5,
                y = 134 - (i ? V : 2) * 36.25
              return (
                dash(x, y, x, 134) +
                dash(40, y, x, y) +
                graphDot(x, y, i ? brick : teal) +
                t(21, y + 5, i ? V.toFixed(1) : '2.0', edge, 13, 'middle', 650) +
                label(x, 155, i && s === 2 ? '？' : String(i ? stop : 300), i ? brick : teal, 14)
              )
            }) +
            label(138, 38, 'V/T 不变', edge, 15) +
            (s === 3
              ? ray(190, 61.5, 40 + stop * 0.5, 134 - V * 36.25, brick) +
                mark(40 + stop * 0.5, 134 - V * 36.25, 8, brick)
              : '')
          )
        const x = (v) => 41 + 78 * v,
          y = (p) => 134 - p * 0.62
        return (
          axes(41, 134, 333, 16, 'V / L', 'p / kPa', 39, 31) +
          (j === 3
            ? r(x(Math.min(2, V)), y(P), Math.abs(x(2) - x(V)), 134 - y(P), b ? '#f6dfce' : '#cde9e1')
            : '') +
          ray(x(2), y(P), x(V), y(P), teal) +
          ray(x(V), y(P), x(V), y(endP), brick) +
          graphDot(x(2), y(P), teal) +
          dash(x(2), y(P), x(2), 134) +
          dash(x(V), y(P), x(V), 134) +
          label(x(2), 154, '2.0', teal, 14) +
          label(x(V), 154, V.toFixed(1), brick, 14) +
          label(20, y(P) + 5, String(P), teal, 14) +
          dash(41, y(P), x(Math.min(2, V)), y(P), teal) +
          (j === 2
            ? label(99, 111, '限位后等容', edge, 14) +
              (s === 3
                ? graphDot(x(V), y(endP), brick) +
                  label(x(V) + (b ? 82 : 38), y(endP) + 5, endP + ' kPa', brick, 14)
                : '')
            : label(100, 96, 'W = ' + work + ' J', edge, 14) +
              (s === 3
                ? rep(b ? 4 : 8, (i) => {
                    const z = x(Math.min(2, V)) + 9.75 * (i + 0.5)
                    return l(z, y(P) + 6, z, 131, b ? brick : teal, 1.35)
                  }) +
                  label(98, 122, 'ΔU = ' + du + ' J', edge, 14) +
                  label(254, 27, 'Q = ' + (du + work) + ' J', brick, 16)
                : ''))
        )
      },
    }
  })

  // 题给能级已按两位小数取近似值。先转成百分之一电子伏，所有差值都由同一组读数相减。
  caseSeries('P10', ({ n, f: work }) => {
    const E = [0, -1360, -340, -151, -85],
      W = Math.round(work * 100)
    const ev = (value) => (value / 100).toFixed(2).replace('-', '−')
    const line = n + '→2',
      photon = E[n] - E[2],
      K = photon - W,
      stop = E[n] - E[1] - W
    const lines = []
    for (let upper = 2; upper <= n; upper++)
      for (let lower = 1; lower < upper; lower++) lines.push([upper + '→' + lower, E[upper] - E[lower]])
    lines.sort((a, b) => b[1] - a[1])
    const pass = lines
      .filter(([, v]) => v >= W)
      .map(([word]) => word)
      .join('、')
    const y = (q) => [0, 147, 105, 68, 35][q] - (n === 3 ? (q - 1) * 10 : 0)
    const levels = (j) =>
      label(115, 18, '能量 / eV', ink, 14) +
      rep(n, (k) => {
        const q = k + 1,
          c = j === 1 && (q === 2 || q === n) ? teal : edge
        return (
          end(68, y(q) + 5, ev(E[q]), c, 14) +
          l(74, y(q), 152, y(q), c, 2.1) +
          start(158, y(q) + 5, 'n=' + q, c, 14)
        )
      }) +
      (j === 3 ? '' : ray(111, y(n) + 1, 111, y(2) - 2, brick)) +
      (j === 1 ? focusBox(12, y(n) - 13, 184, y(2) - y(n) + 26, teal) : '')
    const photons = (x, y, d, m, c = n === 4 ? blue : brick) =>
      rep(
        m,
        (i) =>
          sine(x, y + i * d, 38, 4, (19 * 255) / photon, 0, c) +
          arrow(x + 38, y + i * d, x + 50, y + i * d, c, 2, 6)
      )
    const cathode = (x, y) =>
      panel(x, y, 14, 82, 'slate') +
      r(x + 1, y + 3, 3, 76, '#ffc565') +
      panel(x - 10, y + 80, 35, 10, 'slate')
    function tubeView(j) {
      const all = j === 3
      return (
        label(273, 21, all ? '移去滤光片' : line + ' 滤光片', edge, 15) +
        (all
          ? rep(3, (i) => sine(211, 52 + 22 * i, 82, 4, 12 + 9 * i, 0, [plum, blue, brick][i]))
          : panel(221, 34, 13, 78, 'azure') + r(224, 39, 4, 65, ice) + photons(242, 52, 22, 3)) +
        cathode(298, 33) +
        label(272, 157, 'W₀ = ' + ev(W) + ' eV', brick, 15) +
        (j === 2 ? focusBox(285, 29, 49, 99) + dash(313, 129, 313, 135, brick) : '')
      )
    }
    function select(s) {
      const X = (v) => 69 + v * 0.153,
        d = n === 4 ? 22.5 : 35
      return (
        label(185, 19, '谱线能量 / eV', edge, 14) +
        rep(lines.length, (i) => {
          const [word, v] = lines[i],
            yy = (n === 4 ? 32 : 42) + i * d,
            c = v >= W ? teal : gray
          return (
            end(56, yy + 5, word, c, 14) +
            r(69, yy - 5, X(v) - 69, 10, v >= W ? '#61bbb0' : '#c0ced0') +
            (s === 3 && v > W ? r(X(W), yy - 5, X(v) - X(W), 10, i === 0 ? '#db8952' : '#6ab3d3') : '') +
            start(Math.max(X(v) + 8, 138), yy + 5, ev(v), edge, 14) +
            (s === 3 ? label(335, yy + 5, v >= W ? '可' : '否', v >= W ? teal : brick, 14) : '')
          )
        }) +
        dash(X(W), 20, X(W), 151, brick) +
        label(X(W) - 4, 165, 'W₀ = ' + ev(W), brick, 13) +
        (s === 3 ? label(248, 164, '反压 ' + ev(stop) + ' V', teal, 15) : '')
      )
    }
    return {
      name:
        '氢原子从 n = ' +
        n +
        ' 向低能级跃迁。各能级从低到高为 ' +
        E.slice(1, n + 1)
          .map(ev)
          .join('、') +
        ' eV，纵向间隔未按比例。先选 ' +
        line +
        ' 照射阴极。',
      parts: [
        [
          '保持频率和照射时间不变，只改变入射光的光子通量。波纹间距表示同频。',
          '在模型中，每条波纹代表一个光子。同频时，每个光子的能量都是 hν。',
          '单位时间照到阴极上的光子数从 N 变为 N/2。单个光子的能量和金属逸出功均不变，光功率也随之减半。',
        ],
        [
          '从箭头的起点和终点读取两条能级的带符号数值。纵向间隔未按比例。',
          '发射的光子带走能量。用初态的能量减去末态的能量，注意两级能量都小于零。',
          'Eγ = ' + ev(E[n]) + ' − (' + ev(E[2]) + ') = ' + ev(photon) + ' eV。',
        ],
        [
          '仍保留滤光片，只用 ' + line + ' 这一条谱线。金属阴极的逸出功为 ' + ev(W) + ' eV。',
          '把第二问所得光子能量分成克服逸出功和最大初动能两段。反向电场恰好抵消最大初动能时，eUₛ = Kₘ。',
          'Kₘ = ' + ev(photon) + ' − ' + ev(W) + ' = ' + ev(K) + ' eV，故遏止电压大小为 ' + ev(K) + ' V。',
        ],
        [
          '移去滤光片。逐一考虑所有可能的直接跃迁和途经中间能级的跃迁，阴极材料不变。',
          '逐对作能级差，按能量降序排列。竖虚线是第三问中的逸出功，最长一段决定所需的反向电压。',
          '越过虚线的长度表示最大初动能。能出射光电子的跃迁为 ' +
            pass +
            '。最大初动能为 ' +
            ev(stop + W) +
            ' − ' +
            ev(W) +
            ' = ' +
            ev(stop) +
            ' eV，最小反压为 ' +
            ev(stop) +
            ' V。',
        ],
      ],
      draw(j, s) {
        if (j === 0)
          return (
            rep(2, (i) => {
              const x = 25 + 170 * i
              return (
                label(x + 63, 23, i ? '通量减半后' : line + ' 原通量', edge, 15) +
                (s === 1
                  ? photons(x + 8, 79, 0, 1) + label(x + 50, 148, i ? '光子通量 Φ/2' : '光子通量 Φ', teal, 15)
                  : photons(x + 8, i ? 69 : 47, 22, i ? 2 : 4)) +
                cathode(x + 79, 39) +
                (s === 3
                  ? rep(i ? 2 : 4, (k) => panel(x + 108, 91 - 18 * k, 16, 16, 'ochre')) +
                    label(x + 116, 125, i ? 'P/2' : 'P', teal, 14)
                  : '') +
                (s > 1 ? label(x + 48, 139, i ? 'N/2 个' : 'N 个', blue, 15) : '')
              )
            }) +
            dash(174, 31, 174, s === 3 ? 143 : 65) +
            (s === 3 ? '' : dash(174, 100, 174, 143)) +
            (s === 3 ? label(179, 163, '每秒光子数减半', brick, 14) : label(174, 89, '同频', brick, 15))
          )
        if (j === 1 && s > 1)
          return (
            levels(j) +
            label(271, 47, '高能级 − 低能级', edge, 15) +
            label(271, 83, ev(E[n]) + ' − (' + ev(E[2]) + ')', teal, 15) +
            (s === 3
              ? point(111, y(n), brick) +
                point(111, y(2), brick) +
                photons(244, 144, 0, 1) +
                label(269, 121, ev(photon) + ' eV', brick, 18)
              : '')
          )
        if (j === 2 && s > 1) {
          const u = 31 + (291 * W) / photon
          return (
            span(31, 322, 42, 'Eγ = ' + ev(photon) + ' eV', edge, -12) +
            panel(31, 61, u - 31, 25, 'jade') +
            panel(u, 61, 322 - u, 25, 'clay') +
            label((31 + u) / 2, 110, 'W₀ = ' + ev(W) + ' eV', edge, 15) +
            label((322 + u) / 2, 110, 'Kₘ', brick, 16) +
            (s === 3
              ? dash(u, 86, u, 142, brick) +
                dim(u, 131, 322, 131, brick, 5) +
                label(178, 149, 'Uₛ = ' + ev(K) + ' V', teal, 17)
              : label(178, 149, 'Kₘ = eUₛ', teal, 17))
          )
        }
        if (j === 3 && s > 1) return select(s)
        return levels(j) + tubeView(j)
      },
    }
  })
})()
;
// case-art-solutions.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    plum,
    num,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    panel,
    vessel,
    conical,
    volumetric,
    sediment,
    burette,
    droplet,
    bench,
    strip,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    ringAt,
    point,
    graphDot,
    pipette,
    powder,
    heat,
    weigh,
    react,
    focusBox,
    whiteSalt,
  } = duetChem
  const pow10 = (q) =>
    '10' +
    String(q)
      .split('')
      .map((ch) => (ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(ch)]))
      .join('')
  caseSeries('C01', ({ ion: metal, c }, b) => {
    const salt = b ? 'Ni(OH)₂' : 'Cu(OH)₂',
      kf = b ? -35 : -38,
      km = b ? -14 : -19
    const lo = 14 + (kf + 5) / 3,
      hi = 14 + (km + (b ? 2 : 1)) / 2,
      test = hi - 1,
      unsafe = hi + 1
    const iron = pow10(kf - 3 * (test - 14)),
      liquid = b ? '#adddb5' : 'cu',
      mc = b ? pine : blue
    function process(j) {
      const focus = j === 1 ? '除铁标准' : j === 2 ? '刚好饱和' : j === 0 ? '铁的去向' : '充分搅拌'
      return (
        vessel(
          68,
          139,
          98,
          87,
          0.78,
          liquid,
          label(47, 42, 'Fe³⁺', brick, 16) + label(47, 68, metal, mc, 16)
        ) +
        pipette(148, 61, 'water', 0.86, 25) +
        label(208, 31, 'NaOH', edge, 15) +
        ray(130, 97, 206, 97, teal) +
        vessel(
          278,
          139,
          104,
          88,
          0.75,
          'water',
          sediment(4, 84, 96, 12, '#bc6a44', '#83482a') + label(50, 52, '？', edge, 19)
        ) +
        bench(139, 336, 12) +
        label(68, 164, '酸性硫酸盐', edge, 14) +
        label(275, 164, focus, teal, 14) +
        (j === 0 ? focusBox(42, 76, 46, 24) + dash(88, 86, 125, 75, brick) : '')
      )
    }
    function threshold(ironLimit, s) {
      const neutral = ironLimit ? 'Fe³⁺' : metal,
        hydroxide = ironLimit ? 'Fe(OH)₃' : salt
      const exponent = ironLimit ? kf : km,
        amount = ironLimit ? pow10(-5) : c,
        degree = ironLimit ? '³' : '²',
        ph = ironLimit ? lo : hi
      const color = ironLimit ? brick : mc
      // 十进位标尺只比较题给溶度积的指数，不能直接用它读沉淀起始 pH。
      const rank =
        rep(40, (i) => r(40 + 7 * i, 31, 6, i % 5 === 4 ? 6 : 3, i < -exponent ? color : '#cedddd')) +
        point(40 + 7 * (-exponent - 0.5), 33, color, 3.4)
      if (s === 1)
        return (
          rank +
          label(180, 22, hydroxide + ' 的 Kₛₚ = ' + pow10(exponent), color, 16) +
          r(24, 40, 312, 42, ironLimit ? warm : ice) +
          label(180, 67, 'c(' + neutral + ') = ' + amount + ' mol/L', edge, 16) +
          label(180, 116, ironLimit ? '残余浓度达到除净界限' : '溶液首次饱和', teal, 16) +
          label(180, 149, '25 ℃　水的离子积为 10⁻¹⁴', gray, 14)
        )
      const n = ironLimit ? 3 : 2
      return (
        rank +
        label(180, 22, hydroxide + ' 的 Kₛₚ = ' + pow10(exponent), color, 16) +
        bead(47, 64, 23, ironLimit ? 'clay' : b ? 'jade' : 'azure') +
        label(47, 69, neutral, edge, 15) +
        rep(n, (i) => {
          const x = 133 + i * 82
          return label(x - 42, 69, '×', edge, 17) + bead(x, 64, 21, whiteSalt) + label(x, 69, 'OH⁻', edge, 16)
        }) +
        (n === 2 ? label(299, 69, '二次方', color, 15) : '') +
        label(180, 110, 'c' + degree + '(OH⁻) = ' + pow10(exponent) + ' / ' + amount, edge, 16) +
        (s === 3
          ? l(48, 119, 312, 119, color, 1.8) +
            label(180, 148, 'c(OH⁻) = ' + pow10(ph - 14) + ' mol/L　pH = ' + ph, teal, 16)
          : label(180, 148, ironLimit ? '用浓度的三次方，开立方' : '用浓度的二次方，开平方', teal, 15))
      )
    }
    const X = (ph) => 23 + 28 * ph
    function range(s) {
      return (
        arrow(17, 77, 342, 77, edge, 1.8, 7) +
        label(337, 101, 'pH', edge, 14) +
        rep(11, (i) => l(X(i), 73, X(i), 82, edge, 1.2) + label(X(i), 100, String(i), edge, 14)) +
        rep(2, (i) => {
          const v = i ? unsafe : test
          return (
            ray(X(v), 45, X(v), 71, s === 3 ? (i ? brick : teal) : blue) +
            label(X(v), 34, String(v), i && s === 3 ? brick : blue, 16)
          )
        }) +
        (s > 1
          ? l(X(lo), 77, X(hi), 77, teal, 5) +
            point(X(lo), 77, teal, 5) +
            dot(X(hi), 77, 5, ivory) +
            ringAt(X(hi), 77, 5, teal) +
            label(178, 129, lo + ' ≤ pH < ' + hi, teal, 16)
          : label(180, 132, '方案一与方案二　保留 ' + metal, mc, 16)) +
        (s === 3 ? label(180, 158, 'pH = ' + test + '　c(Fe³⁺) = ' + iron + ' mol/L', brick, 15) : '')
      )
    }
    return {
      name:
        '在酸性溶液中缓慢加 NaOH，初始有 0.020 mol/L 的 Fe³⁺ 和 ' +
        c +
        ' mol/L 的 ' +
        metal +
        '。要除去铁，并尽量保留 ' +
        metal +
        '。',
      parts: [
        [
          '只追踪铁离子从溶液到沉淀的变化。原溶液中另有 ' + metal + ' 和硫酸根。',
          '一个 Fe³⁺ 带三个单位正电荷。三个 OH⁻ 分别带一个单位负电荷，结合后总电荷为零。',
          'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓。铁的化合价不变，' + metal + ' 不写进这一步反应。',
        ],
        [
          '上排每格代表溶度积指数绝对值的一个单位。“除净”允许剩下 10⁻⁵ mol/L 的 Fe³⁺。最低 pH 对应这一界限。',
          '图中各球代表一个浓度因子。由第一问的计量数，铁离子浓度要乘以氢氧根浓度的三次方。',
          'c(OH⁻) = ' +
            pow10(lo - 14) +
            ' mol/L，pOH = ' +
            (14 - lo) +
            '。在 25 ℃ 下，最低 pH = ' +
            lo +
            '。',
        ],
        [
          '上排每格为溶度积指数绝对值的一个单位。' +
            metal +
            ' 达到饱和时，浓度仍按初始值 ' +
            c +
            ' mol/L 计。',
          '图中各球代表一个浓度因子。沿用第二问的思路，' + salt + ' 对应两个 OH⁻，这次需要开平方。',
          'c(OH⁻) = ' +
            pow10(hi - 14) +
            ' mol/L，临界 pH = ' +
            hi +
            '。为保留 ' +
            metal +
            '，选择低于此值的 pH。',
        ],
        [
          '把 pH = ' + test + ' 和 ' + unsafe + ' 标在同一条数轴上。两项要求要同时满足。',
          '第二问给出可取的左端点，第三问给出应留余量的右端点。将两种方案与这段区间比较。',
          '选 pH = ' +
            test +
            '。将 c(OH⁻) = ' +
            pow10(test - 14) +
            ' mol/L 代回，得 c(Fe³⁺) = ' +
            iron +
            ' mol/L。过滤，洗涤滤渣，将洗液并入滤液以回收 ' +
            metal +
            '。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (j === 0 && s === 1)) return process(j)
        if (j === 1 || j === 2) return threshold(j === 1, s)
        if (j === 3) return range(s)
        return (
          bead(55, 75, 22, 'clay') +
          label(55, 80, 'Fe³⁺', ink, 16) +
          label(98, 81, '+', edge, 20) +
          rep(3, (i) => bead(143, 34 + 41 * i, 17, whiteSalt) + label(143, 39 + 41 * i, 'OH⁻', edge, 14)) +
          react(178, 76, 227) +
          vessel(
            279,
            125,
            87,
            94,
            0.8,
            liquid,
            sediment(4, 90, 79, 20, '#b6633d') + label(43, 49, metal, mc, 15)
          ) +
          (s === 3
            ? dash(279, 116, 220, 116, brick, 1.6) +
              point(279, 116, brick, 3.6) +
              end(216, 121, '沉淀', brick, 14) +
              focusBox(249, 62, 59, 29, mc)
            : '') +
          label(180, 155, s === 3 ? 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓' : '(+3) + 3 × (−1) = 0', brick, 16)
        )
      },
    }
  })
  caseSeries('C02', ({ ion: oxidant, V }, b) => {
    const col = b ? '#f79c35' : 'perm',
      hue = b ? brick : plum,
      reduced = b ? 'Cr³⁺' : 'Mn²⁺',
      gain = b ? 6 : 5
    const mmol = (Number(V) * 0.01).toFixed(4),
      iron = (gain * mmol).toFixed(3),
      mass = (iron * 10 * 0.056).toFixed(3)
    const left = b ? '管内残留水' : 'Fe²⁺ 被氧化',
      right = b ? '尖嘴气泡消失' : '终点后多半滴'
    function measureIron(j) {
      return (
        volumetric(56, 133, 'ferrous', 0.89) +
        label(55, 23, '2.800 g', edge, 15) +
        label(56, 159, '250.0 mL', teal, 14) +
        react(96, 83, 188, '分取') +
        label(141, 110, '25.00 mL', teal, 14) +
        burette(227, 10, 65, 0.24, true, col) +
        conical(227, 140, 'ferrous', 0.72) +
        label(227, 160, 'Fe²⁺', teal, 15) +
        label(296, 26, oxidant, hue, 16) +
        label(295, 53, V + ' mL', edge, 14) +
        label(296, 83, '稀硫酸', edge, 14) +
        (j === 1
          ? focusBox(201, 4, 142, 60, hue) + label(144, 31, '0.01000 mol/L', hue, 14)
          : j === 2
            ? focusBox(10, 139, 85, 28) + focusBox(104, 94, 77, 22) + label(137, 28, '56.0 g/mol', edge, 14)
            : '')
      )
    }
    function electron(s) {
      const a = b ? 2 : 1
      return (
        label(64, 33, oxidant, hue, 18) +
        label(294, 33, (b ? '2' : '') + reduced, teal, 18) +
        react(114, 27, 244, '酸性', edge) +
        rep(a, (i) => {
          const y = (b ? 65 : 86) + 42 * i
          return (
            bead(50, y, 17, b ? 'ochre' : 'iris') +
            label(50, y + 5, b ? 'Cr' : 'Mn', ink, 14) +
            bead(304, y, 17, b ? 'jade' : whiteSalt) +
            label(304, y + 5, b ? 'Cr' : 'Mn', ink, 14) +
            (s > 1
              ? label(91, y + 5, b ? '+6' : '+7', hue, 15) +
                label(265, y + 5, b ? '+3' : '+2', teal, 15) +
                rep(
                  b ? 3 : 5,
                  (k) =>
                    bead(178 + (k - (b ? 1 : 2)) * 23, y, 9, 'azure') +
                    label(178 + (k - (b ? 1 : 2)) * 23, y + 4, '−', ink, 14)
                )
              : dash(79, y, 277, y, gray))
          )
        }) +
        (s === 3
          ? focusBox(b ? 137 : 115, b ? 46 : 68, b ? 82 : 126, b ? 79 : 37, blue) +
            p('M168 ' + (b ? 125 : 105) + 'h20l-10 9z', blue, 1.3, blue)
          : '') +
        label(
          180,
          151,
          s === 1
            ? '比较中心元素反应前后的化合价'
            : s === 2
              ? b
                ? '每个 Cr 得 3e⁻'
                : '每个 Mn 得 5e⁻'
              : '1 mol ' + oxidant + ' 得 ' + gain + ' mol 电子',
          s === 1 ? edge : brick,
          15
        )
      )
    }
    function errors(s) {
      return (
        label(89, 24, left, edge, 15) +
        label(267, 24, right, edge, 15) +
        dash(178, 29, 178, 142) +
        (b
          ? g(
              95,
              107,
              p('M-3 -82V-56Q-15 -48 -4 -34V-7L-1 0H1L4 -7V-34Q15 -48 3 -56V-82', edge, 1.9, '#effafa') +
                l(-6, -67, 6, -67, brick, 1.5) +
                droplet(0, -41, 'water', 0.9),
              -29
            ) +
            vessel(101, 130, 69, 26, 0.45, 'ferrous') +
            rep(2, (i) => burette(221 + 90 * i, 36, 83, 0.15 + i * 0.25, false, col)) +
            o(221, 107, 3, white, blue, 1.5) +
            mark(221, 107, 11) +
            ray(249, 87, 282, 87, teal)
          : conical(92, 124, 'ferrous', 1.01) +
            label(49, 50, 'O₂', blue, 14) +
            ray(64, 43, 90, 51, blue) +
            burette(269, 35, 49, 0.44, true, col) +
            conical(269, 131, 'pink', 0.51) +
            mark(269, 92, 10)) +
        (s > 1
          ? ray(30, 52, 30, 103, teal) +
            ray(340, 103, 340, 52, brick) +
            label(84, 148, 'V 偏小', teal, 15) +
            label(273, 148, 'V 偏大', brick, 15)
          : '') +
        (s === 3
          ? p('M120 142H134L147 154M236 142H222L209 154', gray, 1.6) + label(178, 165, '净偏差未知', edge, 14)
          : '')
      )
    }
    return {
      name:
        '2.800 g 样品溶解并定容到 250.0 mL，分取 25.00 mL。用 ' +
        oxidant +
        ' 滴定这份酸化的样液，消耗 ' +
        V +
        ' mL。',
      parts: [
        [
          '反应介质为足量稀硫酸。只看 ' + oxidant + ' 中的中心元素变为 ' + reduced + ' 的过程。',
          b
            ? '两个铬原子都从 +6 价降至 +3 价。先算单个原子得到的电子数，再乘原子个数。'
            : '锰从 +7 价降至 +2 价。化合价每降低一价，对应一个电子。',
          '每摩尔 ' + oxidant + ' 得 ' + gain + ' mol 电子。这一系数要带到下一问。',
        ],
        [
          '滴定管中标准液的浓度是 0.01000 mol/L，消耗 ' + V + ' mL。题目只问分取的那一份。',
          '标准液中氧化剂的量为 ' +
            mmol +
            ' mmol。第一问中每摩尔氧化剂得到 ' +
            gain +
            ' mol 电子，而每个 Fe²⁺ 只失一个电子。',
          '分取液中 n(Fe²⁺) = ' + gain + ' × ' + mmol + ' = ' + iron + ' mmol。',
        ],
        [
          '250.0 mL 对应整个样品，25.00 mL 对应一次滴定。铁的摩尔质量为 56.0 g/mol。',
          '每条白线表示 0.500 mmol 铁。从第二问的一份推算全部十份。总铁为 ' +
            iron +
            ' × 10 = ' +
            iron * 10 +
            ' mmol，对应质量 ' +
            mass +
            ' g。',
          '下排把样品质量分成十等份，深色表示铁。w(Fe) = ' +
            mass +
            ' g ÷ 2.800 g × 100% = ' +
            (b ? '30' : '20') +
            '%。',
        ],
        [
          '另一次测定同时出现两种情况。分别追踪进入锥形瓶的 Fe²⁺ 和计入读数差的标准液。',
          b
            ? '移液管内的水稀释样液，使实际转移的 Fe²⁺ 减少。尖嘴气泡消失时，有一部分标准液只填入了尖嘴。'
            : '已被氧化的 Fe²⁺ 不再消耗标准液，使读数偏小。终点后多计的半滴使读数偏大。',
          '第三问的质量分数与滴定体积成正比。两项误差方向相反，缺少各自大小，无法判定总偏差。',
        ],
      ],
      draw(j, s) {
        if (j === 0) return electron(s)
        if (j === 3) return errors(s)
        if (s < 2) return measureIron(j)
        if (j === 1)
          return (
            label(180, 24, oxidant + '　' + mmol + ' mmol', hue, 16) +
            rep(gain, (i) => {
              const x = 180 + (i - (gain - 1) / 2) * 55
              return (
                bead(x, 56, 15, 'jade') +
                label(x, 61, 'Fe²⁺', ink, 13) +
                ray(x, 74, x, 103, blue) +
                label(x + 16, 93, '−e⁻', blue, 13) +
                label(x, 124, 'Fe³⁺', brick, 14)
              )
            }) +
            (s === 3
              ? p(
                  'M' +
                    (180 - ((gain - 1) / 2) * 55 - 19) +
                    ' 129v5h' +
                    ((gain - 1) * 55 + 38) +
                    'v-5M180 134v5',
                  teal,
                  1.9
                )
              : '') +
            label(180, 155, s === 3 ? 'n(Fe²⁺) = ' + iron + ' mmol' : '每个 Fe²⁺ 失去一个电子', teal, 16)
          )
        return (
          label(181, 25, '25.00 mL × 10 = 250.0 mL', edge, 16) +
          rep(
            10,
            (i) =>
              panel(24 + i * 31, 42, 28, 24, i ? 'slate' : 'jade') +
              rep(Math.round(2 * iron), (k) =>
                r(25 + i * 31 + ((k + 0.5) * 26) / (2 * iron) - 2, 50, 4, 8, ivory)
              )
          ) +
          label(53, 88, iron + ' mmol', teal, 13) +
          label(200, 90, '总铁 ' + 10 * iron + ' mmol', edge, 16) +
          weigh(83, 146, mass + ' g', powder(0, -29, 38, 'slate')) +
          (s === 3 ? rep(10, (i) => r(168 + i * 15, 134, 13, 12, i < (b ? 3 : 2) ? brick : '#dee8e7')) : '') +
          label(242, 123, s === 3 ? 'w(Fe) = ' + (b ? '30' : '20') + '%' : '样品 2.800 g', brick, 17)
        )
      },
    }
  })
  // 表中为题给的标准摩尔生成焓。用计量数建立焓变和物质的量两条独立的计算链。
  caseSeries('C03', ({ eq, h }, b) => {
    const species = b ? ['SO₂', 'O₂', 'SO₃'] : ['N₂', 'H₂', 'NH₃']
    const initial = b ? [2, 1, 0] : [1, 3, 0],
      formation = b ? [-297, 0, -396] : [0, 0, -46]
    const net = initial.map((v, i) => (i === 2 ? 1 : -v / 2)),
      balance = initial.map((v, i) => v + net[i])
    const product = species[2],
      leftH = formation[0] * initial[0],
      rightH = 2 * formation[2]
    const answer = b ? '2' : '0.593',
      total = initial[0] + initial[1],
      factor = 2 ** (total - 2)
    const signed = (v) => String(v).replace('-', '−')
    function table(j) {
      return (
        label(180, 24, eq, edge, 16) +
        rep(4, (i) => {
          const y = 33 + i * 30
          return (
            r(12, y, 336, 29, i ? (i % 2 ? ice : white) : fog) +
            (i ? rep(initial[i - 1], (m) => r(97 + 10 * m, y + 24, 8, 3, teal)) : '') +
            [12, 90, 202]
              .map((x, k) => {
                const w = [78, 112, 146][k]
                const word = i
                  ? [species[i - 1], initial[i - 1].toFixed(2), signed(formation[i - 1])][k]
                  : ['物质', '初始 / mol', '生成焓 / (kJ·mol⁻¹)'][k]
                return t(
                  x + w / 2,
                  y + 20,
                  word,
                  i === 3 ? blue : ink,
                  k === 2 && !i ? 14 : 15,
                  'middle',
                  i ? 580 : 700
                )
              })
              .join('')
          )
        }) +
        (j === 0 ? focusBox(202, 33, 146, 120) : j === 2 ? focusBox(90, 33, 112, 120, teal) : '')
      )
    }
    function enthalpy(s) {
      const low = 58 + h * 0.35
      return (
        label(178, 22, '按方程式计量数加权　kJ/mol', edge, 15) +
        l(24, 58, 147, 58, teal, 3) +
        l(210, low, 336, low, brick, 3) +
        label(85, 48, '反应物　' + signed(leftH), teal, 15) +
        label(273, low + 24, '生成物　' + signed(rightH), brick, 15) +
        dash(147, 58, 190, 58) +
        dash(174, low, 210, low) +
        ray(180, 58, 180, low, brick) +
        (s === 3
          ? point(180, 58, teal) +
            p('M149 58h-5v' + (low - 58) + 'h5', brick, 1.9) +
            label(268, low - 13, 'ΔH = −' + h, brick, 16)
          : label(268, low - 13, '终态减初态', gray, 14)) +
        label(88, 99, b ? '2 × (−297)' : '0 + 3 × 0', teal, 15)
      )
    }
    function extent(s) {
      return (
        label(181, 21, product + ' 净生成量 / mol', edge, 15) +
        rep(2, (i) => {
          const x = 109 + i * 141
          return (
            panel(x - 70, 59, 141, 30, i ? 'slate' : 'jade') +
            bead(x - 30, 74, 10, b ? 'ochre' : 'azure') +
            l(x - 12, 65, x - 12, 83, edge, 1.2) +
            rep(3, (k) => bead(x + 3 + 17 * k, 74, 7, b ? 'clay' : whiteSalt))
          )
        }) +
        rep(3, (i) => label(39 + i * 141, 49, String(i), edge, 15)) +
        (s === 1
          ? ray(180, 121, 180, 92, brick) + label(180, 148, '平衡时生成 1.00 mol', teal, 15)
          : span(39, 321, 138, '方程式对应 ' + h + ' kJ', edge, 21) +
            (s === 3
              ? rep(4, (i) => l([47, 56, 155, 164][i], 82, [55, 64, 163, 172][i], 65, '#d2f1e7', 1.7)) +
                dash(180, 55, 180, 135, brick, 1.7)
              : '') +
            span(39, 180, 103, s === 3 ? h / 2 + ' kJ' : '本次为一半', teal, 21))
      )
    }
    function changes(s) {
      return (
        label(180, 21, '恒容 1.00 L　物质的量 / mol', edge, 15) +
        rep(4, (i) => {
          const y = 31 + i * 26,
            row = [
              ['阶段', ...species],
              ['起始', ...initial.map((v) => v.toFixed(2))],
              ['变化', ...net.map((v) => (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2))],
              ['平衡', ...balance.map((v) => v.toFixed(2))],
            ][i]
          return (
            r(16, y, 328, 25, [fog, white, warm, ice][i]) +
            (i === 3
              ? rep(3, (j) => r(109 + 82 * j, 130, 34 * balance[j], 2.5, j === 2 ? teal : brick))
              : '') +
            row
              .map((word, k) => t(56 + k * 82, y + 18, word, i === 2 ? brick : edge, 15, 'middle', 650))
              .join('')
          )
        }) +
        (s === 3 ? focusBox(100, 110, 161, 24, brick) + focusBox(264, 110, 79, 24, teal) : '') +
        label(
          180,
          160,
          s === 3
            ? b
              ? 'Kc = 1² / (1² × 0.5) = 2'
              : 'Kc = 1² / (0.5 × 1.5³) ≈ 0.593'
            : b
              ? 'Kc = c²(SO₃) / [c²(SO₂)c(O₂)]'
              : 'Kc = c²(NH₃) / [c(N₂)c³(H₂)]',
          teal,
          15
        )
      )
    }
    function perturb(s) {
      return (
        label(182, 21, '分别研究三种操作对 ' + product + ' 的影响', edge, 15) +
        rep(3, (i) => {
          const x = 62 + i * 118
          return (
            r(x - 34, i ? 50 : 75, 68, i ? 50 : 25, ice) +
            p('M' + (x - 35) + ' 38v63h70V38', edge, 2.5) +
            panel(x - 34, i === 0 ? 66 : 41, 68, 9, 'slate') +
            rep(6, (k) =>
              bead(
                x - 21 + (k % 3) * 20,
                (i ? 63 : 82) + Math.floor(k / 3) * (i ? 17 : 10),
                4,
                b ? 'ochre' : 'azure'
              )
            ) +
            (i === 0
              ? ray(x, 35, x, 65, brick)
              : i === 1
                ? heat(x, 116, 0.46)
                : rep(3, (k) => bead(x - 15 + k * 15, 94, 5, 'slate'))) +
            (s === 2 && !i
              ? dash(x - 34, 48, x + 34, 48, brick, 1.8) + focusBox(x - 41, 32, 82, 78, teal)
              : '') +
            (s === 3
              ? i === 2
                ? l(x - 30, 108, x + 30, 108, blue, 2.4)
                : ray(x + 46, i ? 41 : 99, x + 46, i ? 99 : 41, i ? brick : teal)
              : '') +
            label(x, 134, ['体积减半', '恒容升温', '加催化剂'][i], edge, 14) +
            (s === 3 ? label(x, 160, ['增加', '减少', '不变'][i], i === 1 ? brick : teal, 15) : '')
          )
        }) +
        (s === 2
          ? label(180, 160, '压缩瞬间　Qc / Kc = 2² / 2' + (b ? '³' : '⁴') + ' = 1/' + factor, teal, 15)
          : '')
      )
    }
    return {
      name:
        eq +
        '。容器为 1.00 L，初始量栏的短格每格代表 1 mol。初始各物质的量依次为 ' +
        initial.join('、') +
        ' mol，标准摩尔生成焓依次为 ' +
        formation.map(signed).join('、') +
        ' kJ/mol。',
      parts: [
        [
          '表中每个生成焓对应 1 mol 该物质。先对照方程式中各物质前的计量数。',
          '按计量数求和。生成物一侧是 2 × (' +
            signed(formation[2]) +
            ')，反应物一侧是 ' +
            signed(leftH) +
            '，单位均为 kJ/mol。',
          'ΔH = ' + signed(rightH) + ' − (' + signed(leftH) + ') = −' + h + ' kJ/mol。负号表示该正反应放热。',
        ],
        [
          '每格为 1 mol ' +
            product +
            '。格内按元素分列，左侧 1 个' +
            (b ? '硫' : '氮') +
            '、右侧 3 个' +
            (b ? '氧' : '氢') +
            '，只示组成。比较计量数与实际净生成量。',
          '第一问的反应焓对应生成 2 mol ' + product + '。本次只有 1 mol，反应进度为 0.50 mol。',
          '焓变为 −' + h + ' kJ/mol × 0.50 mol = −' + h / 2 + ' kJ。题问绝对值，取 ' + h / 2 + ' kJ。',
        ],
        [
          '体积固定为 1.00 L。找出三个初始量和题给的生成物平衡量。',
          '第二问给出反应进度。按计量比扣除反应物，再将各平衡物质的量除以 1.00 L。末行短条长度与平衡量成正比。',
          '以 mol/L 为单位代入平衡浓度，计量数写作指数，得到 Kc ' + (b ? '= ' : '≈ ') + answer + '。',
        ],
        [
          '每次都从原平衡出发。压缩保持温度不变，升温保持体积不变，加催化剂时其余量不变。',
          '沿用第三问的商式。体积减半的瞬间，各浓度都加倍，分子放大 2² 倍，分母放大 2 的 ' +
            total +
            ' 次方倍。',
          '压缩时 Qc/Kc = 1/' +
            factor +
            '，' +
            product +
            ' 的量增加。第一问表明正反应放热，升温使其减少。催化剂不改变平衡量。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && j % 2 === 0)) return table(j)
        return [enthalpy, extent, changes, perturb][j](s)
      },
    }
  })
  caseSeries('C04', ({ V, c, pH }, b) => {
    const analyte = b ? 'B' : 'HA',
      other = b ? 'BH⁺' : 'A⁻',
      titrant = b ? 'HCl' : 'NaOH',
      spectator = b ? 'Cl⁻' : 'Na⁺'
    const amount = V * c,
      equivalent = amount / 0.1,
      total = Number(V) + 10,
      concentration = (1 / total).toFixed(4)
    const color = b ? brick : teal,
      weak = b ? '弱碱' : '弱酸',
      sol = b ? '酸' : '碱',
      added = b ? 'H⁺' : 'OH⁻'
    // 在每个体积上解物料、电荷与水的离子积。碱滴定先求 pOH 再换算，突跃区额外采样。
    function phAt(v) {
      let lo = 0,
        hi = 14
      for (let i = 0; i < 48; i++) {
        const mid = (lo + hi) / 2,
          z = 10 ** -mid
        const residual = (z - 1e-14 / z) * (+V + v) + 0.1 * v - (amount * 1e-5) / (z + 1e-5)
        if (residual > 0) lo = mid
        else hi = mid
      }
      return b ? 14 - lo : lo
    }
    const X = (v) => 34 + 9 * v,
      Y = (ph) => 137 - 8.1 * ph
    let trace = ''
    function plot(j, s) {
      if (!trace) {
        const samples = []
        for (let k = 0; k <= 128; k++) samples.push(k / 4)
        for (const d of [0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.002, 0.001, 0.0005, 0.0002, 0.0001])
          samples.push(equivalent - d, equivalent + d)
        trace = p(
          'M' +
            samples
              .sort((a, b) => a - b)
              .map((v) => num(X(v)) + ' ' + num(Y(phAt(v))))
              .join(' '),
          color,
          2.5
        )
      }
      const selected = s > 1
      return (
        arrow(34, 137, 345, 137, edge, 1.8, 7) +
        arrow(34, 137, 34, 11, edge, 1.8, 7) +
        label(17, 19, 'pH', edge, 14) +
        end(348, 160, 'V / mL', edge, 14) +
        trace +
        rep(2, (i) => {
          const v = ((i + 1) * equivalent) / 2,
            x = X(v),
            y = Y(phAt(v)),
            col = i ? brick : blue
          return (
            (b && !i ? dash(x, y, x, 96, col) + dash(x, 129, x, 137, col) : dash(x, y, x, 137, col)) +
            graphDot(x, y, col) +
            label(x, 160, selected ? v.toFixed(2) : i ? '等当点' : '半滴定点', col, 14) +
            (selected
              ? dash(34, y, x, y, col) + end(28, y + 5, i ? phAt(v).toFixed(1) : String(pH), col, 13)
              : '')
          )
        }) +
        (selected
          ? dash(34, Y(7), 330, Y(7), gray, 1.2, '6 5') +
            label(341, Y(7) + 5, '7', edge, 13) +
            label(111, b ? 123 : 43, s === 3 ? other + ' 水解，呈' + sol + '性' : '比较两点的 pH', color, 14)
          : label(115, b ? 114 : 30, titrant + ' 滴定 ' + analyte, color, 16)) +
        (s === 3
          ? dash(X(20), Y(phAt(20)), 261, Y(phAt(20)), brick) +
            arrow(257, Y(7), 257, Y(phAt(20)), brick, 2, 6) +
            label(286, Y(phAt(20)) + 5, b ? '< 7' : '> 7', brick, 14)
          : '') +
        (j === 3 && s === 1 ? mark(X(10), Y(phAt(10)), 11, blue) + mark(X(20), Y(phAt(20)), 11, brick) : '')
      )
    }
    function rig(j) {
      return (
        panel(20, 20, 7, 118, 'slate') +
        bench(138, 135, 12) +
        strip(19, 36, 81, 9) +
        burette(92, 6, 67, 0.18, true, 'water', !b) +
        conical(92, 137, 'water', 0.68) +
        start(144, 24, titrant + '　0.1000 mol/L', color, 15) +
        start(144, 58, j === 0 ? '已滴入部分' : j === 1 ? '滴至恰好反应' : '已滴入 10.00 mL', edge, 15) +
        start(144, 99, weak + ' ' + analyte + '　' + V + ' mL', teal, 15) +
        start(144, 132, c + ' mol/L', teal, 15) +
        (j === 2
          ? focusBox(135, 39, 165, 28, blue) + label(183, 160, '追踪 ' + spectator, blue, 14)
          : j === 1
            ? focusBox(134, 78, 186, 64)
            : '')
      )
    }
    function balance(s) {
      const pos = b ? 'BH⁺' : 'Na⁺',
        neg = b ? 'Cl⁻' : 'A⁻'
      return (
        label(180, 24, analyte + ' 为中性分子', gray, 15) +
        rep(2, (i) => {
          const x = i ? 270 : 90
          return (
            r(x - 70, 40, 140, 67, i ? warm : ice) +
            label(x, 63, i ? '负电荷' : '正电荷', i ? brick : blue, 15) +
            label(x - 38, 93, i ? neg : pos, edge, 16) +
            label(x, 93, '和', gray, 14) +
            label(x + 36, 93, i ? 'OH⁻' : 'H⁺', edge, 16)
          )
        }) +
        label(180, 82, '=', edge, 17) +
        focusBox(b ? 210 : 29, 72, 45, 27, b ? brick : blue) +
        (s === 3
          ? p('M27 110v5h126v-5M90 115v10', blue, 1.7) +
            p('M207 110v5h126v-5M270 115v10', brick, 1.7) +
            label(180, 144, 'c(' + pos + ') + c(H⁺) = c(' + neg + ') + c(OH⁻)', teal, 15)
          : '')
      )
    }
    return {
      name:
        '用 0.1000 mol/L 的 ' +
        titrant +
        ' 滴定 ' +
        V +
        ' mL ' +
        weak +
        ' ' +
        analyte +
        '。横轴为滴定剂体积，纵轴为 pH，曲线随加液量' +
        (b ? '下降' : '上升') +
        '。',
      parts: [
        [
          '已加入一部分 ' + titrant + '，还没有到等当点。先列出溶液中可能存在的粒子。',
          '将带电粒子按正负分开，框出滴定剂带入的 ' +
            spectator +
            '。别漏掉 H⁺ 和 OH⁻。中性 ' +
            analyte +
            ' 不计入电荷。',
          '这些离子所带的电荷数绝对值都是 1。两侧的浓度之和相等。',
        ],
        [
          '读出被滴定液的体积和浓度。滴定剂浓度为 0.1000 mol/L，V 指加入的体积。',
          '按一元' +
            weak +
            '与强' +
            sol +
            '的计量比 1∶1 计算。原有 ' +
            V +
            ' × ' +
            c +
            ' = 2.000 mmol 的 ' +
            analyte +
            '。',
          'V = 2.000 mmol ÷ 0.1000 mol/L = 20.00 mL。这是化学计量点。',
        ],
        [
          '只加 10.00 mL 滴定剂。' + spectator + ' 随滴定剂进入，求浓度时要看混合后的总体积。',
          '第一问中的 ' +
            spectator +
            ' 没有被消耗。加入量为 1.000 mmol，总体积为 ' +
            V +
            ' + 10.00 = ' +
            total +
            '.00 mL。',
          'c(' +
            spectator +
            ') = 1/' +
            total +
            ' mol/L ≈ ' +
            concentration +
            ' mol/L。分母应取混合后的体积。',
        ],
        [
          '比较半滴定点和等当点。前者可近似认为 ' + analyte + ' 与 ' + other + ' 浓度相等。',
          '由第二问定位等当点。半滴定时在电离常数式中约去两项相等的浓度，得到 c(' +
            (b ? 'OH⁻' : 'H⁺') +
            ') ≈ 10⁻⁵ mol/L。',
          '半滴定点 pH ≈ ' +
            pH +
            '。等当点时 ' +
            other +
            ' 水解生成 ' +
            (b ? 'H⁺' : 'OH⁻') +
            '，故显' +
            sol +
            '性，pH ' +
            (b ? '低于' : '高于') +
            ' 7。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || j === 3) return plot(j, s)
        if (s === 1) return rig(j)
        if (j === 0) return balance(s)
        if (j === 1)
          return (
            label(181, 24, analyte + ' 与 ' + added + ' 按 1∶1 反应', edge, 16) +
            rep(2, (i) => {
              const y = 45 + i * 41
              return (
                end(83, y + 15, i ? added : analyte, i ? color : blue, 16) +
                panel(94, y, 218, 22, i ? (b ? 'clay' : 'jade') : 'azure') +
                label(203, y + 16, '2.000 mmol', edge, 15)
              )
            }) +
            (s === 3
              ? rep(5, (k) => l(94 + 54.5 * k, 109, 94 + 54.5 * k, 119, color, 1.7)) +
                l(94, 114, 312, 114, color, 1.7) +
                label(94, 134, '0', color, 13) +
                label(312, 134, '20 mL', color, 13)
              : '') +
            label(180, 149, s === 3 ? 'V = 20.00 mL' : '0.1000 mol/L × V = 2.000 mmol', color, 16)
          )
        const u = 28 + (304 * V) / total
        return (
          label(181, 25, spectator + '　1.000 mmol', color, 16) +
          span(28, u, 57, V + ' mL', blue, 19) +
          span(u, 332, 57, '10.00 mL', color, 19) +
          panel(28, 86, u - 28, 20, 'azure') +
          panel(u, 86, 332 - u, 20, b ? 'clay' : 'jade') +
          (s === 3 ? p('M28 109v6h304v-6M180 115v9', teal, 1.7) : '') +
          label(
            180,
            142,
            s === 3 ? 'c(' + spectator + ') ≈ ' + concentration + ' mol/L' : '混合后 ' + total + '.00 mL',
            edge,
            16
          )
        )
      },
    }
  })
})()
;
// case-art-materials.js
'use strict'
;(() => {
  const {
    arc,
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    plum,
    num,
    rep,
    p,
    l,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    xy,
    panel,
    vessel,
    bubbles,
    source,
    strip,
    clamp,
    polygon,
    bead,
    mark,
    span,
    ray,
    ringAt,
    cross,
    atom,
    balls,
    focusBox,
    whiteSalt,
  } = duetChem
  caseSeries('C05', ({ eff, Q }, b) => {
    const n = Q / 96500,
      cu = num((n * eff) / 100),
      gas = num(n - cu),
      m = (cu * 32).toFixed(2),
      oxygen = (n / 4).toFixed(2)
    const vol = b ? '1.00' : '0.500',
      delta = (cu / Number(vol)).toFixed(2)
    function cell(j, s) {
      const arrows = j === 0 && s > 1
      return (
        vessel(180, 141, 306, 82, 0.77, 'water', r(2, 19, 145, 61, '#a9dff0'), false) +
        panel(174, 55, 12, 85, 'ochre') +
        rep(8, (i) => l(176, 59 + 10 * i, 184, 64 + 10 * i, ivory, 1.5)) +
        p('M55 60V23H120M240 23H305V60', ink, 3) +
        panel(119, 7, 122, 32, 'slate') +
        r(127, 12, 106, 21, '#143942') +
        t(180, 28, '−　直流　+', ivory, 15, 'middle', 700) +
        rep(2, (i) => strip(47 + 250 * i, 50, 16, 77) + clamp(55 + 250 * i, 47, 0.78)) +
        r(63, 84, 4, 43, '#c77841') +
        bubbles(76, 120, 5) +
        bubbles(286, 116, 6) +
        rep(10, (i) => r(68 + 9 * i, 71, 7.5, 5, i < eff / 10 ? brick : blue)) +
        label(180, 57, 'H⁺ 交换膜', edge, 14) +
        label(110, 101, 'Cu²⁺', blue, 15) +
        label(110, 126, 'H⁺', blue, 15) +
        label(251, 113, '稀硫酸', edge, 15) +
        label(92, 163, j === 3 ? '左室 ' + vol + ' L' : '析铜效率 ' + eff + '%', teal, 14) +
        label(269, 163, Q + ' C', edge, 14) +
        (arrows
          ? ray(109, 23, 68, 23, teal) +
            ray(293, 23, 252, 23, teal) +
            label(88, 19, 'e⁻', teal, 14) +
            label(272, 19, 'e⁻', teal, 14) +
            (s === 3 ? ray(221, 108, 137, 108, brick) + label(207, 96, 'H⁺', brick, 15) : '')
          : j === 0
            ? focusBox(113, 4, 134, 39, teal)
            : j === 1
              ? focusBox(20, 147, 142, 23) + mark(58, 116, 17)
              : j === 2
                ? focusBox(166, 67, 28, 67) + focusBox(224, 146, 91, 23, teal)
                : j === 3
                  ? mark(76, 98, 11) + mark(286, 90, 11)
                  : '')
      )
    }
    function splitCurrent(s) {
      const x = 26 + 3.08 * eff
      return (
        span(26, 334, 40, 'Q / F = ' + n + ' mol e⁻', edge, -12) +
        panel(26, 53, x - 26, 24, 'clay') +
        panel(x, 53, 334 - x, 24, 'azure') +
        label((26 + x) / 2, 70, '析铜 ' + eff + '%', ink, 15) +
        dash((x + 334) / 2, 78, 293, 95, blue) +
        label(292, 113, '析氢', blue, 14) +
        label(131, 112, cu.toFixed(3) + ' mol e⁻', brick, 15) +
        (s === 3
          ? p('M26 80v6h' + (x - 26) + 'v-6M' + (x + 26) / 2 + ' 86v8', brick, 1.9) +
            bead(31, 143, 15, 'azure') +
            label(31, 148, 'Cu²⁺', ink, 13) +
            label(57, 148, '+', edge, 14) +
            rep(2, (i) => bead(73 + i * 17, 142, 7.5, 'azure') + label(73 + i * 17, 146, '−', ink, 12)) +
            ray(104, 142, 124, 142, teal) +
            bead(139, 142, 11, 'clay')
          : '') +
        label(s === 3 ? 248 : 180, 151, s === 3 ? 'm(Cu) = ' + m + ' g' : 'Cu²⁺ + 2e⁻ → Cu', teal, 17)
      )
    }
    function transfer(s) {
      return (
        label(181, 24, '电路通过 ' + n + ' mol 电子', edge, 15) +
        r(27, 65, 143, 62, '#c8ecf5') +
        r(190, 65, 143, 62, ice) +
        panel(171, 64, 18, 65, 'ochre') +
        p('M50 65V43H172M188 43H310V65', edge, 2.2) +
        source(180, 43, false, 0, false) +
        strip(44, 61, 12, 58) +
        strip(304, 61, 12, 58) +
        label(92, 84, '阴极室', blue, 14) +
        label(267, 84, '阳极室', brick, 14) +
        ray(269, 104, 85, 104, teal) +
        rep(b ? 4 : 2, (i) => {
          const x = 180 + (i - (b ? 1.5 : 0.5)) * 36
          return bead(x, 104, 12, whiteSalt) + label(x, 109, 'H⁺', ink, 13)
        }) +
        (s === 3
          ? ray(85, 43, 56, 43, blue) +
            ray(305, 43, 276, 43, blue) +
            rep(b ? 4 : 2, (i) => {
              const x = 180 + (i - (b ? 1.5 : 0.5)) * 54
              return bead(x, 43, 9, 'azure') + label(x, 47, '−', ink, 13)
            })
          : '') +
        label(181, 155, s === 3 ? '迁入 ' + n + ' mol H⁺' : 'n(迁入 H⁺) = n(总电子)', teal, 16)
      )
    }
    function account(s) {
      return (
        rep(2, (i) => {
          const x = 92 + 176 * i
          return (
            r(x - 80, 9, 160, 91, i ? fog : ice) +
            label(x, 30, i ? '阳极析氧' : '阴极析氢', edge, 15) +
            label(x, 55, (i ? n.toFixed(3) : gas.toFixed(3)) + ' mol e⁻', teal, 15) +
            r(x - 60, 60, 120, 5, '#cadbda') +
            r(x - 60, 60, 300 * (i ? n : gas), 5, teal) +
            label(x, 85, i ? 'O₂　' + oxygen + ' mol' : 'H₂　0.020 mol', blue, 15)
          )
        }) +
        label(181, 124, '左室 H⁺　迁入 ' + n + ' − 消耗 0.040　mol', edge, 14) +
        (s === 3
          ? rep(b ? 10 : 5, (i) =>
              r(30 + i * (b ? 30 : 60), 130, (b ? 30 : 60) - 2, 6, i === (b ? 9 : 4) ? brick : teal)
            ) + label(180, 158, 'Δc(H⁺) = ' + delta + ' mol/L', brick, 16)
          : '')
      )
    }
    return {
      name:
        '电源负极接左室，正极接右室，隔膜只允许 H⁺ 通过。总电量 ' +
        Q +
        ' C，析铜电流效率 ' +
        eff +
        '%。左室上方每格代表 10% 电流，橙色为析铜部分。',
      parts: [
        [
          '分别沿金属导线和两室之间的膜观察。电源负极在左，膜只允许 H⁺ 通过。',
          '左极从负极得到电子，右极失去的电子流向电源正极。左室消耗阳离子后，需要正电荷补入。',
          '电子沿外电路移动，H⁺ 从右室穿膜进入左室。两种粒子走不同通路。',
        ],
        [
          '左极同时析铜和析氢。标出总电量 ' + Q + ' C 与析铜效率 ' + eff + '%。',
          '外电路一共转移 ' +
            n +
            ' mol 电子，其中 ' +
            cu.toFixed(3) +
            ' mol 用于析铜。每个 Cu²⁺ 得两个电子。',
          'n(Cu) = ' + cu.toFixed(3) + ' ÷ 2 = ' + num(cu / 2) + ' mol，乘 64.0 g/mol 得 ' + m + ' g。',
        ],
        [
          '这一问只统计通过膜的 H⁺。总电量仍是 ' + Q + ' C。',
          '根据第一问的迁移方向和电荷守恒，每通过 1 mol 电子，就需要 1 mol H⁺ 迁入左室。',
          '每对符号代表 0.10 mol 电子和等量的 H⁺。迁入 ' + n + ' mol H⁺。析铜和析氢都计入总电量。',
        ],
        [
          '分别记录两极的气体。左室体积恒为 ' + vol + ' L。分开记录穿膜和电极反应造成的变化。',
          '量条以 0.40 mol 电子为满格。第二问剩余的 0.040 mol 电子生成 0.020 mol H₂，消耗 0.040 mol H⁺。阳极每失 4 mol 电子生成 1 mol O₂，共 ' +
            oxygen +
            ' mol。',
          '一格为 0.040 mol。用第三问的迁入量减去橙色所示的析氢消耗量，净增加 ' +
            cu.toFixed(3) +
            ' mol H⁺。除以 ' +
            vol +
            ' L，浓度增加 ' +
            delta +
            ' mol/L。',
        ],
      ],
      draw(j, s) {
        return j < 1 || s === 1 ? cell(j, s) : [null, splitCurrent, transfer, account][j](s)
      },
    }
  })
  caseSeries('C06', ({ k, d }, b) => {
    const center = b ? 'S' : 'P',
      side = b ? 'O' : 'Cl',
      formula = b ? 'XO₂' : 'XCl₃',
      known = b ? 'SO₂' : 'PCl₃'
    const control = b ? 'CO₂' : 'BF₃',
      domain = b ? '平面三角形' : '四面体',
      shape = b ? 'V 形' : '三角锥形'
    const main = b ? '硫' : '磷',
      use = b ? 4 : 3,
      group = b ? 16 : 15,
      pp = b ? '⁴' : '³'
    function shell(j, s) {
      return (
        rep(3, (i) => {
          const count = [2, 8, k][i],
            R = 23 + i * 22
          return (
            ringAt(89, 86, R, i === 2 ? teal : light) +
            rep(count, (q) =>
              bead(...xy(89, 86, R, (360 * q) / count - 90), i === 2 ? 5.6 : 4, i === 2 ? 'jade' : 'azure')
            )
          )
        }) +
        atom(89, 86, s === 3 ? center : 'X', 14, b ? 'ochre' : 'iris') +
        (s > 1
          ? rep(3, (i) => arc(89, 86, 23 + i * 22, -162, -143, brick, 3.8)) +
            dash(146, 50, 176, 29, teal) +
            (s === 3 ? ringAt(89, 86, 17, brick) : '')
          : '') +
        label(252, 33, '占据 3 个电子层', edge, 15) +
        label(252, 69, '最外层 ' + k + ' 个电子', teal, 16) +
        (j < 0
          ? label(252, 116, formula, brick, 22) + label(252, 151, '中心原子为 X', edge, 14)
          : s === 1
            ? focusBox(176, 48, 151, 30, teal) + label(252, 126, '主族元素 X', edge, 16)
            : label(252, 105, '第三周期　第 ' + group + ' 族', blue, 15) +
              (s === 3 ? label(252, 147, main + '　' + center + '　Z = ' + (10 + k), brick, 17) : ''))
      )
    }
    function orbitals(s) {
      const pop = s === 1 ? [0, 0, 0, 0] : b ? [2, 2, 1, 1] : [2, 1, 1, 1]
      return (
        label(180, 25, '第 3 层合计 ' + k + ' 个电子', edge, 16) +
        rep(4, (i) => {
          const x = 29 + i * 68 + (i ? 30 : 0)
          return (
            r(x, 52, 61, 56, i ? ice : fog) +
            p('M' + x + ' 52h61v56h-61Z', edge, 1.9) +
            (pop[i] ? ray(x + 20, 98, x + 20, 61, teal) : '') +
            (pop[i] === 2 ? ray(x + 41, 61, x + 41, 98, brick) : '')
          )
        }) +
        label(59, 131, '3s', edge, 15) +
        label(226, 131, '3p', edge, 15) +
        (s === 3
          ? focusBox(122, 46, 210, 68, teal) + label(177, 159, center + '　3s² 3p' + pp, teal, 16)
          : s === 1
            ? rep(k, (i) => bead(178 + (i - (k - 1) / 2) * 26, 155, 7, 'jade'))
            : '')
      )
    }
    function count(s) {
      const n = s === 1 ? 0 : use
      return (
        label(181, 23, formula + ' 中心原子的 ' + k + ' 个价电子', edge, 15) +
        rep(k, (i) =>
          bead(180 + (i - (k - 1) / 2) * 43, 62, 12, i < n ? 'azure' : s === 1 ? 'slate' : 'ochre')
        ) +
        (s === 1
          ? label(179, 116, d + ' 个 ' + side + ' 与 X 相连', teal, 16)
          : span(
              180 - (k - 1) * 21.5 - 14,
              180 + (use - 1 - (k - 1) / 2) * 43 + 14,
              86,
              '成键 ' + use + ' 个',
              blue,
              19
            ) +
            span(180 + (use - (k - 1) / 2) * 43 - 14, 180 + (k - 1) * 21.5 + 14, 86, '余 2 个', brick, 19)) +
        (s === 3
          ? focusBox(180 + (use - (k - 1) / 2) * 43 - 18, 42, 79, 38, brick) +
            label(180, 148, '(' + k + ' − ' + use + ') / 2 = 1 对', teal, 17)
          : '')
      )
    }
    function shapes(s) {
      if (s === 1)
        return (
          label(89, 46, formula, teal, 21) +
          label(269, 46, control, blue, 21) +
          dash(178, 17, 178, 153) +
          rep(
            2,
            (i) =>
              rep(d, (q) => bead(90 + i * 180 + (q - (d - 1) / 2) * 24, 67, 7.5, i ? 'azure' : 'jade')) +
              label(90 + i * 180, 98, '成键电子域 ' + d + ' 个', edge, 15) +
              label(90 + i * 180, 132, '孤电子对 ？', edge, 15)
          )
        )
      const left = b
        ? balls(
            [
              [91, 64, 'S', 16],
              [43, 92, 'O', 14],
              [139, 92, 'O', 14],
            ],
            [
              [0, 1, 2],
              [0, 2, 2],
            ]
          )
        : l(89, 62, 37, 92, edge, 2.6) +
          f('M88 62L83 112H98L91 62Z', edge) +
          rep(8, (i) => {
            const x = 102 + i * 5,
              y = 69 + 2.8 * i,
              w = 1 + 0.7 * i
            return l(x - w * 0.55, y + w, x + w * 0.55, y - w, edge, 2)
          }) +
          atom(89, 62, 'P', 16) +
          atom(37, 92, 'Cl', 14) +
          atom(91, 112, 'Cl', 14) +
          atom(141, 92, 'Cl', 14)
      const right = b
        ? balls(
            [
              [266, 77, 'C', 15],
              [210, 77, 'O', 14],
              [322, 77, 'O', 14],
            ],
            [
              [0, 1, 2],
              [0, 2, 2],
            ]
          )
        : balls(
            [[267, 77, 'B', 15], ...polygon(267, 77, 43, 3, -90).map(([x, y]) => [x, y, 'F', 13])],
            [
              [0, 1],
              [0, 2],
              [0, 3],
            ]
          )
      return (
        left +
        right +
        dash(178, 17, 178, 153) +
        dot(84, 35, 3.6, plum) +
        dot(96, 35, 3.6, plum) +
        label(90, 21, '孤电子对', plum, 14) +
        label(90, 140, shape, edge, 14) +
        label(267, 140, b ? '直线形' : '平面三角形', edge, 14) +
        (s === 3
          ? ray(156, 55, 156, 115, brick) +
            label(90, 164, '有极性', brick, 14) +
            label(267, 164, '无极性', teal, 14)
          : '')
      )
    }
    return {
      name: '基态主族原子 X 占据三个电子层，最外层有 ' + k + ' 个电子。' + formula + ' 中由 X 作中心原子。',
      parts: [
        [
          '按层数，再数最外圈的电子。图中每个小球表示一个电子，半径只用于区分电子层。',
          '占据三个电子层，位于第三周期。主族原子最外层有 ' + k + ' 个电子，位于第 ' + group + ' 族。',
          '核外共有 2 + 8 + ' +
            k +
            ' = ' +
            (10 + k) +
            ' 个电子。X 是' +
            main +
            '，元素符号为 ' +
            center +
            '。',
        ],
        [
          '只看第三层。下方的方框留给 3s 轨道和三个 3p 轨道。',
          '先将两个电子排入 3s。3p 轨道能量相同，先单独占据并保持自旋平行，再考虑配对。',
          '基态 ' + center + ' 的价层排布为 3s² 3p' + pp + '，3p 亚层有 ' + (k - 2) + ' 个电子。',
        ],
        [
          '在 ' + formula + ' 中，' + d + ' 个 ' + side + ' 都与中心原子相连。先核算中心原子提供的电子。',
          b
            ? '按氧原子的成键需求，两个 O 共需中心原子提供 4 个电子。每个双键只算一个成键电子域。'
            : '三个 Cl 各与 P 形成一个单键，需 P 共提供 3 个电子。',
          '中心原子还剩两个电子，形成一对孤电子。' + known + ' 有 ' + d + ' 个成键电子域和一个孤电子域。',
        ],
        [
          '比较 ' + formula + ' 与 ' + control + '。中心原子周围的成键电子域数相同，还要分别考虑孤电子对。',
          '由第三问，' +
            known +
            ' 的电子域构型为' +
            domain +
            '。判断分子构型时只看原子的位置，得到' +
            (b ? ' ' : '') +
            shape +
            '。' +
            (b ? 'SO₂ 的双线只表示成键计数，两条 S—O 键等价。' : '实楔键朝前，虚楔键朝后。'),
          '图左箭头表示键偶极合成后偏向配体一侧。在 ' +
            known +
            ' 中，键偶极不能完全抵消。' +
            control +
            ' 是对称的' +
            (b ? '直线形' : '平面三角形') +
            '，各键偶极矢量和为零。',
        ],
      ],
      draw(j, s) {
        return j < 1 ? shell(j, s) : [null, orbitals, count, shapes][j](s)
      },
    }
  })
  caseSeries('C07', (_, b) => {
    const metal = b ? 'Ca²⁺' : 'Fe²⁺',
      mass = b ? 136 : 288
    const unit = b ? 'CaTiO₂.₉₅' : 'Fe₀.₉₅O',
      density = (mass / (6 * 6.4)).toFixed(2)
    const types = b ? ['jade', null, 'azure', 'iris'] : ['azure', 'clay', 'azure', 'clay']
    const isO = (k) => types[k] === 'azure'
    function cube(x, y, a, part = null) {
      const { rack, atoms } = inkCrystal.layout(x, y, a)
      const materials = types.map((v, i) => (part === null || isO(i) === part ? v : null))
      return group(rack + atoms(materials, { radius: a * 0.072 }), 'data-crystal="cell"')
    }
    function locations(j) {
      return (
        cube(25, 133, 92, false) +
        cube(205, 133, 92, true) +
        dash(180, 15, 180, 160) +
        (b
          ? inkCrystal.key(33, 162, 'Ca²⁺', 'jade') + inkCrystal.key(103, 162, 'Ti⁴⁺', 'iris')
          : inkCrystal.key(64, 162, 'Fe²⁺', 'clay')) +
        inkCrystal.key(241, 162, 'O²⁻', 'azure') +
        (j === 0 ? focusBox(10, 8, 158, 136, teal) : j === 1 ? focusBox(192, 8, 156, 136, blue) : '')
      )
    }
    function sharing(j, s) {
      const ion = j ? 'O²⁻' : metal
      const rows = j
        ? b
          ? ['面心　6 × ½']
          : ['顶点　8 × ⅛', '面心　6 × ½']
        : b
          ? ['顶点　8 × ⅛']
          : ['棱心　12 × ¼', '体心　1 × 1']
      const val = j ? (b ? 3 : 4) : b ? 1 : 4
      return (
        cube(18, 148, 98, !!j) +
        label(266, 32, ion + ' 的分摊', edge, 16) +
        rows.map((word, i) => label(266, 69 + 31 * i, word, teal, 16)).join('') +
        (s === 3
          ? rep(val, (i) => {
              const k = j ? (b || i > 0 ? 2 : 8) : b ? 8 : i < 3 ? 4 : 1
              const x = 267 - 18 * val + 36 * i
              return rep(k, (q) => r(x + (32 * q) / k, 116, 32 / k - 1, 11, j ? blue : b ? teal : brick))
            }) + label(267, 155, j ? '每摩尔晶胞 ' + val + ' mol' : '每个晶胞 ' + val + ' 个', brick, 15)
          : '')
      )
    }
    function densityPlate(s) {
      return (
        cube(21, 122, 85) +
        span(21, 106, 140, 'a', edge, 20) +
        (s > 1
          ? l(30, 37, 97, 37, teal, 3) + l(21, 113, 21, 46, teal, 3) + l(28, 32.41, 49, 18.63, teal, 3)
          : '') +
        (s === 3 ? focusBox(160, 125, 174, 26, teal) : '') +
        label(244, 30, 'a = 4.00 × 10⁻⁸ cm', edge, 15) +
        label(
          244,
          65,
          s === 1 ? (b ? 'Ca 40　Ti 48　O 16' : 'Fe 56　O 16') : 'V = 6.40 × 10⁻²³ cm³',
          blue,
          15
        ) +
        label(244, 102, s === 1 ? 'Nᴀ = 6.00 × 10²³ mol⁻¹' : '每摩尔晶胞 ' + mass + ' g', edge, 14) +
        label(
          246,
          142,
          s === 3 ? 'ρ = ' + density + ' g/cm³' : s === 2 ? 'ρ = M / (Nᴀ V)' : '理想晶胞，无空位',
          teal,
          15
        )
      )
    }
    // 数量图是计数示意。空位只在变式中出现，位置不暗示缺陷的空间排列。
    function vacancies(s) {
      const first = b ? '每 100 个晶胞' : '每 100 个 O²⁻',
        missing = b ? '缺 5 个 O²⁻' : '缺 5 个铁位'
      return (
        label(180, 23, first + '　' + missing, edge, 15) +
        rep(5, (i) => {
          const x = 57 + 61 * i
          return (
            ringAt(x, 60, 13, b ? blue : brick) +
            cross(x, 60, 6, b ? blue : brick) +
            dash(x, 76, x, 85, light)
          )
        }) +
        (s === 1
          ? label(180, 116, b ? 'Ti⁴⁺ 与 Ti³⁺' : 'Fe²⁺ 与 Fe³⁺', teal, 17) +
            label(180, 150, '总正、负电荷相抵', edge, 15)
          : rep(5, (i) => {
              const x = 57 + 61 * i
              return bead(x - 11, 96, 9, b ? 'iris' : 'clay') + bead(x + 11, 96, 9, b ? 'iris' : 'clay')
            }) +
            label(
              180,
              129,
              b ? '每缺一个氧，两个 Ti⁴⁺ 各降一价' : '每缺一个铁，两个 Fe²⁺ 各升一价',
              edge,
              15
            ) +
            (s === 3
              ? rep(5, (i) => p('M' + (57 + 61 * i - 16) + ' 106v4h32v-4', teal, 1.8)) +
                label(181, 159, (b ? 'Ti³⁺ 占 10%' : '85 个 Fe²⁺，10 个 Fe³⁺') + '　' + unit, teal, 15)
              : ''))
      )
    }
    return {
      name: b
        ? '理想晶胞分两层显示。Ca²⁺ 在八个顶点，Ti⁴⁺ 在体心，O²⁻ 位于六个面心。'
        : '理想晶胞分两层显示。Fe²⁺ 在十二个棱心和一个体心，O²⁻ 在八个顶点和六个面心。',
      parts: [
        [
          '先找 ' + metal + '。理想结构中的所有指定位置均被占满，暂不引入空位。',
          b
            ? '每个顶点由八个晶胞共享。紫色球在体心，代表 Ti⁴⁺，不计入钙离子。'
            : '每个棱心由四个晶胞共享。体心完全位于这个晶胞内，计作一个。',
          b
            ? '八份拼成一整条，8 × 1/8 = 1 个 Ca²⁺。体心还有一个 Ti⁴⁺。'
            : '每四个棱心拼成一条，加上体心一整条，12 × 1/4 + 1 = 4 个 Fe²⁺。',
        ],
        [
          '换到氧离子这一层。分别判断它们处于晶胞的哪些位置。',
          b ? '六个面心各由两个相邻晶胞共用。' : '顶点按八分之一计，面心各归本晶胞一半。',
          '每条合成一个氧离子。每个晶胞分摊到 ' +
            (b ? '6/2 = 3' : '8/8 + 6/2 = 4') +
            ' 个 O²⁻。因此每摩尔晶胞中含 ' +
            (b ? 3 : 4) +
            ' mol O²⁻。',
        ],
        [
          '将两层合回一个完整晶胞。棱长用厘米，质量用克。',
          '由前两问，理想晶胞含 ' +
            (b ? '1 个 CaTiO₃' : '4 个 FeO') +
            ' 化学式单元，每摩尔晶胞质量为 ' +
            mass +
            ' g。单个晶胞体积为 a³。',
          '一个晶胞的质量为 ' +
            mass +
            ' g ÷ (6.00×10²³)。再除以 6.40×10⁻²³ cm³，得到 ' +
            density +
            ' g/cm³。',
        ],
        [
          '沿用前两问得到的理想晶胞组成。' +
            (b ? '蓝圈是氧空位。' : '橙圈是铁空位。') +
            '只示缺失的数量，不表示它们在晶格中的排布。',
          b
            ? '每少一个 O²⁻ 就少两个单位负电荷，需要两个 Ti⁴⁺ 各降低一价。100 个晶胞还剩 295 个 O²⁻。'
            : '每少一个 Fe²⁺ 就少两个单位正电荷，需要两个 Fe²⁺ 各升高一价。余下 95 个铁位被占据。',
          b
            ? '10 个 Ti⁴⁺ 变为 Ti³⁺，占 10%。正电荷 200 + 360 + 30 = 590，等于负电荷绝对值。平均组成 CaTiO₂.₉₅。'
            : '余下 85 个 Fe²⁺、10 个 Fe³⁺。85 × 2 + 10 × 3 = 200，与 100 个 O²⁻ 电荷相抵，平均组成 Fe₀.₉₅O。',
        ],
      ],
      draw(j, s) {
        return j < 2 ? (s < 2 ? locations(j) : sharing(j, s)) : j === 2 ? densityPlate(s) : vacancies(s)
      },
    }
  })
})()
;
// case-art-analysis.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    whiteSalt,
    teal,
    fog,
    ice,
    blue,
    brick,
    rep,
    p,
    l,
    g,
    f,
    r,
    t,
    label,
    dash,
    dim,
    xy,
    panel,
    conical,
    droplet,
    strip,
    bond,
    bead,
    mark,
    span,
    start,
    end,
    ray,
    heat,
    weigh,
    port,
    atom,
    balls,
    react,
    focusBox,
  } = duetChem
  caseSeries('C08', ({ m }, b) => {
    const M = b ? 58 : 46,
      co2 = b ? '1.320' : '0.880',
      nC = b ? 3 : 2,
      formula = b ? 'C₃H₆O' : 'C₂H₆O'
    const peaks = b
      ? [[177, 3]]
      : [
          [84, 1],
          [182, 2],
          [283, 3],
        ]
    function spectrum(j, s) {
      // 三个峰的形状相同，仅在纵向按积分比放缩，横坐标不作为化学位移。
      return (
        start(20, 22, '¹H NMR', teal, 16) +
        end(338, 22, '忽略裂分和交换', gray, 14) +
        l(20, 118, 340, 118, edge, 1.5) +
        peaks
          .map(([x, n]) => {
            const y = 118 - n * 26
            const d =
              'M' +
              (x - 13) +
              ' 118q8 0 10 ' +
              -n * 12 +
              'l3 ' +
              -n * 14 +
              ' 3 ' +
              n * 14 +
              'q2 ' +
              n * 12 +
              ' 10 ' +
              n * 12
            return (
              (s > 1 ? f(d + 'Z', '#80d5bf') : '') +
              p(d, teal, 2.2) +
              (j === 0 && s === 1 ? mark(x, y, 10, brick) : '') +
              label(x, 139, b ? '甲基区　1 组' : String(n), brick, 15) +
              (s > 1 ? p('M' + (x - 32) + ' 104h11v' + -n * 13 + 'h13', brick, 1.8) : '') +
              (s === 3
                ? b
                  ? focusBox(x - 39, 29, 78, 94, blue)
                  : rep(n, (i) => r(x + 17, 94 - 13 * i, 10, 11, brick))
                : '')
            )
          })
          .join('') +
        label(
          180,
          162,
          s === 3
            ? b
              ? '全部氢等效'
              : '三种环境，氢数比 1∶2∶3'
            : b
              ? '面积对应全部氢原子'
              : '只示积分比，不标化学位移',
          edge,
          14
        )
      )
    }
    function combustion(j, s) {
      const oxy = j === 1,
        material = oxy ? 'CO₂' : 'H₂O',
        mass = oxy ? co2 : '0.540'
      const ruler = (x, y, amount, quantity, c) =>
        r(x, y, 10 * quantity, 6, '#d3e3df') +
        r(x, y, +amount * 100, 6, c) +
        rep(quantity - 1, (i) => l(x + 10 * (i + 1), y, x + 10 * (i + 1), y + 6, ivory, 1))
      if (s === 1)
        return (
          label(65, 29, 'X　' + M + ' g/mol', edge, 15) +
          weigh(65, 108, m + ' g', conical(0, -29, 'water', 0.5)) +
          ruler(15, 126, m, 10, brick) +
          label(179, 160, '质量条每格 0.100 g', gray, 14) +
          react(128, 83, 194, '燃烧') +
          heat(162, 121, 0.9) +
          rep(2, (i) => {
            const y = 57 + i * 62
            return (
              label(274, y, i ? 'H₂O　0.540 g' : 'CO₂　' + co2 + ' g', i ? blue : teal, 16) +
              ruler(203, y + 12, i ? 0.54 : co2, 14, i ? blue : teal) +
              (j === i + 1 ? focusBox(200, y - 23, 146, 46, i ? blue : teal) : '')
            )
          })
        )
      const count = oxy ? 1 : 2,
        hy = 52 + 30 / Math.tan((52.25 * Math.PI) / 180)
      return (
        label(182, 21, 'n(X) = ' + m + ' / ' + M + ' = 0.0100 mol', edge, 15) +
        ruler(68, 28, m, 10, brick) +
        (oxy
          ? balls(
              [
                [34, 75, 'O', 13],
                [72, 75, 'C', 15],
                [110, 75, 'O', 13],
              ],
              [
                [0, 1, 2],
                [1, 2, 2],
              ]
            ) + mark(72, 75, 21, blue)
          : balls(
              [
                [72, 52, 'O', 15],
                [42, hy, 'H', 11],
                [102, hy, 'H', 11],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            ) +
            mark(42, hy, 16, blue) +
            mark(102, hy, 16, blue)) +
        label(74, 119, material + '　' + mass + ' g', edge, 14) +
        label(247, 62, (count === 2 ? '2 × ' : '') + mass + ' / ' + (oxy ? '44' : '18'), edge, 16) +
        label(
          247,
          98,
          'n(' + (oxy ? 'C' : 'H') + ') = ' + (oxy ? '0.0' + nC + '0' : '0.0600') + ' mol',
          teal,
          16
        ) +
        (s === 3
          ? rep(oxy ? nC : 6, (i) =>
              bead(247 + (i - ((oxy ? nC : 6) - 1) / 2) * 23, 120, 8.8, oxy ? 'slate' : 'azure')
            ) +
            label(
              181,
              153,
              '每个 X 分子有 ' + (oxy ? nC : 6) + ' 个' + (oxy ? '碳' : '氢') + '原子',
              brick,
              16
            )
          : '')
      )
    }
    function route(s) {
      if (s === 1)
        return (
          label(179, 22, 'X　由 C、H、O 构成', edge, 16) +
          label(142, 56, b ? '红外光谱检出羰基' : '三组氢的积分比 3∶2∶1', teal, 15) +
          (b
            ? label(246, 56, 'C', edge, 17) +
              bond(258, 50, 289, 50, 2, edge, 6) +
              label(302, 56, 'O', brick, 17)
            : rep(3, (k) => r(249 + 18 * k, 60 - (3 - k) * 9, 12, (3 - k) * 9, teal)) +
              l(245, 61, 302, 61, edge, 1.6)) +
          rep(3, (i) => atom(40 + 140 * i, 106, ['X', 'Y', 'Z'][i], 16, 'slate')) +
          react(65, 106, 155, b ? '催化加氢' : '催化氧化') +
          react(205, 106, 295, b ? '消去' : '继续氧化') +
          label(180, 157, b ? '同时核对丙醛的氢谱' : 'Z 再与 X 酯化', brick, 15)
        )
      const bondText = (x, y, w) => l(x, y, x + w, y, edge, 2)
      if (s === 2)
        return (
          label(182, 22, formula, teal, 18) +
          (b
            ? label(95, 95, 'CH₃', teal, 18) +
              bondText(117, 89, 49) +
              label(180, 95, 'C', edge, 19) +
              bondText(193, 89, 48) +
              label(267, 95, 'CH₃', teal, 18) +
              bond(180, 75, 180, 56, 2, edge, 6) +
              label(180, 50, 'O', brick, 17) +
              focusBox(68, 71, 51, 34, teal) +
              focusBox(241, 71, 51, 34, teal) +
              label(180, 144, '两个甲基对称，六个氢等效', edge, 15)
            : rep(3, (i) => {
                const x = 67 + 113 * i
                return (
                  label(x, 84, ['CH₃', 'CH₂', 'OH'][i], [teal, blue, brick][i], 18) +
                  rep(3 - i, (k) => bead(x + (k - (2 - i) / 2) * 21, 115, 8, ['jade', 'azure', 'clay'][i])) +
                  label(x, 149, String(3 - i) + ' H', edge, 14) +
                  (i < 2 ? bondText(x + 26, 78, 62) : '')
                )
              }))
        )
      return b
        ? label(181, 23, 'X　CH₃COCH₃', edge, 16) +
            ray(127, 30, 127, 61, teal) +
            start(144, 51, '加 H₂', teal, 14) +
            label(180, 83, 'Y　CH₃CH(OH)CH₃', teal, 16) +
            ray(127, 91, 127, 122, brick) +
            start(144, 113, '脱 H₂O', brick, 14) +
            label(180, 148, 'Z　CH₃CH=CH₂', brick, 16)
        : label(73, 30, 'X　CH₃CH₂OH', edge, 16) +
            react(144, 29, 214, '氧化') +
            label(282, 30, 'Y　CH₃CHO', blue, 15) +
            ray(276, 41, 276, 78, teal) +
            end(255, 66, '再氧化', teal, 14) +
            label(273, 98, 'Z　CH₃COOH', teal, 16) +
            p('M73 43V117H179M273 105V117H179', edge, 1.9) +
            ray(179, 117, 179, 140, brick) +
            end(165, 133, '酯化', brick, 14) +
            label(180, 163, 'CH₃COOCH₂CH₃', brick, 17)
    }
    return {
      name: b
        ? '甲基区只有一组峰，积分面积对应全部氢。红外光谱检出羰基。'
        : '氢谱由左至右有三组峰，积分面积之比为 1∶2∶3。只示积分比，不标化学位移。',
      parts: [
        [
          '先数峰组，再看各组积分。忽略裂分和交换，不凭横坐标判断官能团。',
          '同一化学环境的氢归入一组信号。橙色阶梯的高度表示峰面积，据此比较各组氢原子数。',
          b
            ? '所有氢处于同一种化学环境。一组信号可以由多个等效氢共同产生。'
            : '有三种氢环境。将各组积分换成等大的格，从左至右氢数比为 1∶2∶3，反向读作 3∶2∶1。',
        ],
        [
          '燃烧 ' +
            m +
            ' g 样品得到 ' +
            co2 +
            ' g CO₂。质量条每格 0.100 g，氧气也参加燃烧，不能把产物质量之和当成样品质量。',
          '橙条标出样品质量。先算样品为 0.0100 mol。每个 CO₂ 含一个碳原子，所以 n(C) = ' +
            co2 +
            ' g ÷ 44 g/mol。',
          'n(C) ÷ n(X) = 0.0' + nC + '0 ÷ 0.0100 = ' + nC + '。每个分子含 ' + nC + ' 个碳原子。',
        ],
        [
          '改看燃烧生成的 0.540 g 水。质量条每格 0.100 g，同一份样品质量仍为 ' + m + ' g。',
          '橙条仍是同一份样品，沿用第二问的物质的量。水为 0.0300 mol，每个 H₂O 含两个氢原子，故 n(H) = 0.0600 mol。',
          'n(H) ÷ n(X) = 0.0600 ÷ 0.0100 = 6。每个分子含 6 个氢原子。',
        ],
        [
          '把燃烧数据、光谱证据和后续官能团变化放在同一条反应路线上。',
          '用第二、三问扣除碳和氢，剩余相对质量 ' +
            M +
            ' − ' +
            nC +
            ' × 12 − 6 = 16，得到 ' +
            formula +
            '。' +
            (b ? '羰基两侧的甲基等效，符合第一问。' : '按第一问把氢分给甲基、亚甲基和羟基。'),
          b
            ? 'X 是丙酮，加氢得 2-丙醇，再消去水得到丙烯。丙醛中有甲基、亚甲基和醛基三种氢环境，与单峰不符。'
            : 'X 是乙醇，氧化得乙醛 Y，再氧化得乙酸 Z。乙酸与乙醇酯化，生成乙酸乙酯和水。',
        ],
      ],
      draw(j, s) {
        return j < 1 ? spectrum(j, s) : j === 3 ? route(s) : combustion(j, s)
      },
    }
  })
  caseSeries('C09', ({ n, acid }, b) => {
    const M = b ? 76 : 90,
      links = n - 1,
      mass = n * M - 18 * links,
      modified = mass + (b ? -18 : 14)
    const change = b ? '首尾成环' : '甲醇封端'
    function monomer(j) {
      return (
        label(50, 75, 'HO', teal, 18) +
        l(71, 69, 115, 69, edge, 2.4) +
        label(140, 75, b ? 'CH₂' : 'CH', edge, 18) +
        (b ? '' : l(134, 54, 134, 33, edge, 2.4) + label(139, 23, 'CH₃', edge, 17)) +
        l(164, 69, 206, 69, edge, 2.4) +
        label(220, 75, 'C', edge, 18) +
        bond(220, 55, 220, 31, 2, edge, 6, 2.2) +
        label(220, 23, 'O', brick, 18) +
        l(233, 69, 280, 69, edge, 2.4) +
        label(303, 75, 'OH', brick, 18) +
        (j === 0
          ? focusBox(26, 50, 47, 35, teal) + focusBox(200, 4, 131, 82, brick)
          : label(181, 111, n + ' 个单体，形成一条直链', edge, 15)) +
        (j === 0 ? label(180, 123, '相邻分子间形成酯键', edge, 15) : '') +
        label(181, 151, '单体摩尔质量 ' + M + ' g/mol', teal, 15)
      )
    }
    function ester(s) {
      return (
        // 展开乳酸的甲基支链，和乙醇酸的亚甲基对照。把反应物整行下移给支链留白。
        end(195, 38, 'R 表示', edge, 15) +
        (b
          ? l(206, 31, 242, 31, edge, 2) + label(263, 36, 'CH₂', teal, 16) + l(284, 31, 320, 31, edge, 2)
          : l(206, 42, 245, 42, edge, 2) +
            l(281, 42, 320, 42, edge, 2) +
            l(258, 23, 258, 31, edge, 2) +
            label(263, 47, 'CH', teal, 16) +
            label(263, 19, 'CH₃', teal, 14)) +
        g(
          0,
          11,
          bond(108, 49, 108, 39, 2, edge, 5) +
            label(71, 65, 'HO—R—C', edge, 16) +
            label(108, 36, 'O', brick, 13) +
            l(115, 59, 132, 59, edge, 2) +
            label(148, 65, 'OH', brick, 16) +
            label(181, 65, '+', edge, 16) +
            label(207, 65, 'H', blue, 16) +
            l(215, 59, 230, 59, blue, 2) +
            label(284, 65, 'O—R—COOH', edge, 16) +
            focusBox(131, 44, 34, 29, brick) +
            focusBox(196, 44, 22, 29, blue)
        ) +
        ray(178, 91, 178, 116, teal) +
        (s === 3
          ? end(128, 148, 'HO—R—C', teal, 16) +
            bond(123, 130, 123, 113, 2, edge, 6) +
            label(123, 109, 'O', brick, 15) +
            l(132, 142, 153, 142, brick, 3.2) +
            start(156, 148, 'O—R—COOH', teal, 16) +
            label(307, 148, '+ H₂O', brick, 16) +
            p('M132 154v5h21v-5', brick, 1.7)
          : label(179, 142, '羧基脱去 OH，醇羟基脱去 H', edge, 15))
      )
    }
    function chain(s) {
      return (
        label(180, 22, '直链　' + n + ' 个单体残基', edge, 16) +
        rep(5, (i) => {
          const x = 45 + 67 * i
          return (
            panel(x - 16, 69, 32, 30, b ? 'azure' : 'jade') +
            label(x, 89, i < 3 ? String(i + 1) : i === 3 ? '…' : String(n), ink, 15) +
            (i === 4 ? '' : l(x + 16, 84, x + 51, 84, edge, 3) + (s > 1 ? mark(x + 33.5, 84, 9, brick) : ''))
          )
        }) +
        label(45, 54, 'HO—', teal, 15) +
        label(308, 54, '—COOH', brick, 15) +
        (s === 3
          ? p('M45 58v9M313 58v9M29 101v6h32v-6M297 101v6h32v-6', teal, 2.2) +
            label(179, 161, '两个端基仍然保留', teal, 14)
          : '') +
        label(
          179,
          135,
          s === 1
            ? '中间省略若干残基，首尾没有相连'
            : s === 2
              ? '第一段之后，每加入一段多一次连接'
              : n + ' − 1 = ' + links + ' 个酯键',
          s === 3 ? teal : edge,
          15
        )
      )
    }
    function massBalance(s) {
      const u = 28 + (302 * mass) / (n * M)
      return (
        span(28, 330, 39, n + ' × ' + M + ' = ' + n * M + ' g/mol', edge, -13) +
        panel(28, 55, u - 28, 27, b ? 'azure' : 'jade') +
        panel(u, 55, 330 - u, 27, 'clay') +
        (s === 3
          ? rep(2, (i) => {
              const x = i ? 320 : u + 4
              return l(x, 78, x + 5, 59, ivory, 1.6)
            })
          : '') +
        label((28 + u) / 2, 73, '聚酯', ink, 15) +
        label((330 + u) / 2, 73, '脱水', ink, 14) +
        label(180, 112, '扣去 ' + links + ' × 18 = ' + links * 18 + ' g/mol', brick, 15) +
        (s === 3
          ? p('M28 84v5h' + (u - 28) + 'v-5', teal, 1.8) + label(180, 150, 'M = ' + mass + ' g/mol', teal, 17)
          : '')
      )
    }
    function ends(s) {
      if (s === 1)
        return (
          label(180, 23, '原链　' + n + ' 个残基', edge, 15) +
          label(44, 67, 'HO—', teal, 16) +
          panel(66, 47, 174, 26, b ? 'azure' : 'jade') +
          label(151, 65, '直链中段', ink, 14) +
          label(287, 67, '—COOH', brick, 16) +
          (b
            ? p('M42 78v28H285V78', teal, 2, 'none', '4 4') + label(170, 141, '两端再缩合', teal, 15)
            : ray(282, 141, 282, 83, teal) + end(263, 123, '仅羧基与 CH₃OH 酯化', teal, 15))
        )
      return (
        label(180, 22, '每摩尔聚酯分子的耗碱量 / mol', edge, 15) +
        rep(3, (i) => {
          const row = [
            ['结构', '酯键', '游离羧基', '合计'],
            ['直链', links, 1, n],
            [change, n, 0, n],
          ][i]
          return (
            r(11, 34 + 30 * i, 338, 29, [fog, white, ice][i]) +
            (i
              ? r(291, 58 + 30 * i, 50, 3, '#bddcd6') +
                r(291, 58 + 30 * i, n * 0.5, 3, teal) +
                (b && i === 2
                  ? p('M24 105h8a5 5 0 0 1 0 10h-8a5 5 0 0 1 0-10Z', teal, 2)
                  : l(17, 49 + 30 * i, 39, 49 + 30 * i, teal, 2.4) +
                    bead(17, 49 + 30 * i, 4.3, 'jade') +
                    bead(39, 49 + 30 * i, 4.3, i === 1 ? 'clay' : 'azure'))
              : '') +
            row
              .map((value, k) =>
                t(
                  [78, 147, 231, 316][k],
                  54 + 30 * i,
                  String(value),
                  k === 3 ? teal : edge,
                  14,
                  'middle',
                  610
                )
              )
              .join('')
          )
        }) +
        (s === 3
          ? focusBox(283, 65, 65, 58, teal) +
            p('M118 123v5h141v-5', brick, 1.7) +
            label(
              181,
              153,
              'M′ = ' + mass + (b ? ' − 18' : ' + 32 − 18') + ' = ' + modified + ' g/mol',
              brick,
              15
            )
          : '')
      )
    }
    return {
      name:
        '单体 ' + acid + '，摩尔质量为 ' + M + ' g/mol。由 ' + n + ' 个单体缩合为一条直链，未封端且无支链。',
      parts: [
        [
          '找出两个单体之间能够形成酯键的官能团。左端是醇羟基，右端为羧基。',
          '按净变化计，羧基去掉一个 OH，另一分子的醇羟基去掉一个 H。两者余下的部分通过酯键相连。',
          '下方橙色单键连接羰基碳与醇羟基的氧。生成一个新酯键，净脱去一个 H₂O。后两问都按实际形成的酯键数计算。',
        ],
        [
          '一条链总计 ' + n + ' 个单体残基。观察首尾的两个端基。方块只示意连接关系。',
          '从第一个残基开始排。以后每加一个残基，就多形成一个酯键。两端之间没有额外的键。',
          '直链酯键数为 ' + n + ' − 1 = ' + links + '，保留一个醇羟基和一个游离羧基。',
        ],
        [
          '左侧每格代表 10 个单体。用右侧的相对原子质量核算第一问的产物，再按实际连接次数算整条链。',
          '第一问确定脱水比例，第二问得到 ' +
            links +
            ' 个酯键。按每摩尔链分子计，从单体总质量中扣去 ' +
            links +
            ' mol 水的质量。',
          'M = ' +
            n +
            ' × ' +
            M +
            ' − ' +
            links +
            ' × 18 = ' +
            mass +
            ' g/mol。若直接算 ' +
            n +
            ' 倍重复单元，会少计端基合计的 18 g/mol。',
        ],
        [
          '先算原链，再只改变端基。' +
            (b ? '两端在同一分子内缩合。' : '只把末端羧基用甲醇酯化。') +
            '普通醇羟基不计耗碱。',
          '原链的 ' +
            links +
            ' 个酯键和 1 个羧基各消耗一份碱。' +
            change +
            '后，多一个酯键、少一个游离羧基。合计栏满格为 100 mol' +
            (b ? '，本题两条色带均占半格。' : '，本题两条色带均为满格。'),
          '两种分子每摩尔都消耗 ' +
            n +
            ' mol NaOH。以第三问为基准，' +
            (b ? '再失去 1 mol 水，摩尔质量减少 18' : '引入甲醇再脱水，摩尔质量净增 14') +
            ' g/mol，变为 ' +
            modified +
            ' g/mol。',
        ],
      ],
      draw(j, s) {
        if (j < 0 || (j === 0 && s === 1)) return monomer(j)
        if (j === 2 && s === 1)
          return (
            // 三种元素并列给出，学生先判断第一问中的小分子，再自行组合其质量。
            label(95, 26, n + ' 个单体', edge, 16) +
            label(95, 65, acid, teal, 16) +
            label(95, 95, M + ' g/mol', teal, 16) +
            rep(n / 10, (i) => panel(95 - (n / 10) * 8 + 16 * i, 111, 13, 12, b ? 'azure' : 'jade')) +
            dash(190, 11, 190, 129) +
            label(274, 26, '相对原子质量', edge, 15) +
            rep(3, (i) => {
              const y = 53 + 29 * i
              return (
                bead(238, y, [7, 10, 9][i], [whiteSalt, 'slate', 'clay'][i]) +
                label(280, y + 5, ['H', 'C', 'O'][i], ink, 15) +
                end(326, y + 5, ['1', '12', '16'][i], teal, 16)
              )
            }) +
            label(180, 155, '未封端的直链聚酯', edge, 15)
          )
        return [ester, chain, massBalance, ends][j](s)
      },
    }
  })
  caseSeries('C10', ({ w, v }, b) => {
    const nitrogen = Math.round(v / 22.4),
      carbon = Math.round((1000 * w) / 44),
      urea = carbon * 60,
      pct = urea / 10
    const fault = b ? '干燥剂失效' : 'CO₂ 吸收不完全'
    function trap(x, k) {
      const d = 'M' + x + ' 51v43a28 28 0 0 0 56 0V51'
      return (
        p(d, edge, 21) +
        p(d, '#d1eced', 17) +
        p(d, white, 12) +
        rep(2, (i) => panel(x - 12 + i * 56, 44, 24, 12, 'sand')) +
        rep(14, (i) => {
          const [u, y] =
            i < 3
              ? [x, 69 + i * 10]
              : i > 10
                ? [x + 56, 89 - (i - 11) * 10]
                : xy(x + 28, 94, 28, 180 - ((i - 3) * 180) / 7)
          return bead(u + (i % 2 ? 1 : -1), y, 5.9, k ? 'ochre' : 'jade')
        })
      )
    }
    function apparatus(j) {
      const y = 50 + v / 6
      return (
        trap(29, 0) +
        trap(151, 1) +
        port('M5 35H29V50M85 50V35H151V50M207 50V35H303V50') +
        ray(99, 35, 135, 35, teal) +
        ray(221, 35, 257, 35, teal) +
        label(50, 21, '混合气', edge, 14) +
        label(181, 21, '增重 ' + w + ' g', brick, 15) +
        label(304, 21, '干气', blue, 15) +
        r(278, 49, 50, y - 49, ice) +
        p('M277 141V49H329V141', edge, 2.4) +
        rep(10, (i) => l(278, 57 + 8 * i, i % 2 ? 284 : 289, 57 + 8 * i, edge, 1.35)) +
        panel(278, y, 50, 10, 'slate') +
        strip(300, y + 10, 7, 145 - y - 10) +
        label(58, 158, '干燥除水', teal, 14) +
        label(180, 158, '吸收 CO₂', brick, 14) +
        label(303, 161, v + ' mL', blue, 14) +
        (j === 1 ? focusBox(263, 43, 82, 125, blue) : j === 2 ? focusBox(127, 4, 106, 135) : '')
      )
    }
    function sources(s) {
      return (
        label(181, 23, '样品 1.000 g　末端干气 ' + v + ' mL', gray, 14) +
        r(161, 29, 145, 5, '#d3e3df') +
        r(161, 29, Number(v) * 0.29, 5, blue) +
        rep(4, (i) => l(190 + 29 * i, 29, 190 + 29 * i, 34, ivory, 1.3)) +
        label(88, 61, 'CO(NH₂)₂', teal, 17) +
        label(177, 61, '+', edge, 18) +
        label(268, 61, '2 HNO₂', brick, 17) +
        (s === 1
          ? ray(179, 74, 179, 111, teal) + label(179, 142, 'CO₂ + 2 N₂ + 3 H₂O', edge, 18)
          : rep(4, (i) =>
              atom(59 + (i % 2) * 55 + Math.floor(i / 2) * 181, 95, 'N', 13, i < 2 ? 'jade' : 'ochre')
            ) +
            (s === 3
              ? dim(44, 119, 129, 119, teal) + dim(225, 119, 310, 119, brick)
              : dim(44, 119, 311, 119, edge)) +
            label(179, 150, s === 3 ? '两种反应物各提供一半氮原子' : '合计 4 个氮原子，生成 2 N₂', teal, 15))
      )
    }
    function gas(s) {
      const ratio = Number(v) / 448
      return (
        label(179, 24, '标准状况　22.4 mL/mmol', edge, 16) +
        panel(24, 46, 312, 43, 'slate') +
        r(28, 50, 304, 35, ivory) +
        r(28, 50, 304 * ratio, 35, '#97d9ea') +
        rep(21, (i) => l(28 + i * 15.2, 51, 28 + i * 15.2, i % 5 ? 58 : 64, edge, 1.4)) +
        label(28 + 152 * ratio, 80, v + ' mL', blue, 15) +
        label(181, 119, 'n(N₂) = ' + v + ' / 22.4', edge, 16) +
        (s === 3
          ? dim(28, 94, 28 + 304 * ratio, 94, blue, 3) + label(181, 154, nitrogen + ' mmol', teal, 18)
          : '')
      )
    }
    function mass(s) {
      return (
        label(180, 24, '只称量 CO₂ 吸收管', edge, 15) +
        weigh(73, 118, w + ' g', g(-14, -95, trap(0, 1), 0, 0.5)) +
        label(73, 157, '增重', brick, 14) +
        r(23, 129, 100, 6, '#d3e3df') +
        r(23, 129, Number(w) * 200, 6, brick) +
        rep(4, (i) => l(43 + 20 * i, 129, 43 + 20 * i, 135, ivory, 1.3)) +
        ray(134, 85, 176, 85, teal) +
        label(264, 58, 'CO₂　' + carbon + ' mmol', brick, 16) +
        label(264, 91, '尿素　' + carbon + ' mmol', teal, 16) +
        label(264, 122, urea + ' mg', edge, 16) +
        (s === 3
          ? focusBox(206, 104, 114, 24, teal) + label(216, 155, urea + ' / 1000 = ' + pct + '%', teal, 17)
          : '')
      )
    }
    function error(s) {
      return (
        label(180, 22, fault, edge, 16) +
        panel(27, 60, 107, 40, 'ochre') +
        label(81, 85, '称量管', ink, 16) +
        panel(233, 60, 104, 40, 'azure') +
        label(285, 85, '量气端', ink, 16) +
        (b
          ? droplet(80, 37, 'water', 1.2) +
            ray(81, 44, 81, 59, blue) +
            ray(144, 81, 220, 81, teal) +
            label(181, 69, '干气', teal, 14)
          : ray(144, 81, 220, 81, brick) + label(181, 69, '余下 CO₂', brick, 14)) +
        (s > 1
          ? ray(17, b ? 99 : 61, 17, b ? 61 : 99, brick) +
            (b
              ? l(340, 77, 353, 77, blue, 2.4) + l(340, 85, 353, 85, blue, 2.4)
              : ray(345, 99, 345, 61, blue)) +
            label(81, 123, b ? '增重偏大' : '增重偏小', brick, 15) +
            label(286, 123, b ? '体积不变' : '体积偏大', blue, 15)
          : '') +
        (s === 3 ? l(60, 163, 300, 163, teal, 1.6) : '') +
        label(
          179,
          154,
          s === 3
            ? '原样品核对　' + nitrogen / 2 + ' mmol，' + pct + '%'
            : '原读数 ' + v + ' mL　增重 ' + w + ' g',
          edge,
          14
        )
      )
    }
    return {
      name:
        '气体先经干燥管，再经称量的 CO₂ 吸收管，最后量取干气。正常增重 ' +
        w +
        ' g，标准状况下干气体积为 ' +
        v +
        ' mL。',
      parts: [
        [
          '上方蓝条记录干气读数，每格 100 mL。本问只按方程式数氮原子，分清化学式下标与式前的计量数。',
          '每个尿素分子有两个氮原子。两个 HNO₂ 分子也共含两个氮原子。',
          '生成的 N₂ 中，氮原子一半来自尿素，一半来自亚硝酸。总数守恒不能说明单个 N₂ 中的配对方式。',
        ],
        [
          '沿气路依次排除水蒸气和二氧化碳。末端体积已经折算为标准状况。',
          '由第一问的产物和气路可知，末端只剩 N₂。每摩尔气体占 22.4 L，即每毫摩尔占 22.4 mL。',
          'n(N₂) = ' + v + ' mL ÷ 22.4 mL/mmol = ' + nitrogen + ' mmol。',
        ],
        [
          '这次只取中间吸收管的增重。上游干燥剂有效，CO₂ 被定量吸收。',
          '橙色增重条每格 0.100 g。CO₂ 为 ' +
            w +
            ' g ÷ 44 g/mol = ' +
            carbon +
            ' mmol。每摩尔尿素生成 1 mol CO₂，故尿素质量为 ' +
            urea +
            ' mg。',
          '样品质量为 1.000 g，即 1000 mg。尿素质量分数为 ' + pct + '%。',
        ],
        [
          '原实验用末端干气体积核对。另一次实验中，' + fault + '，请分别追踪称量管和量气端。',
          b
            ? '多余的水蒸气全部留在称量管，质量被算入增重。末端气体仍为干燥氮气，体积不变。'
            : '逸出的 CO₂ 没有计入增重，却进入了量气端。称量管少称的气体会使末端体积偏大。',
          '由第二问，尿素为 ' +
            nitrogen +
            ' ÷ 2 = ' +
            carbon +
            ' mmol，质量分数 ' +
            pct +
            '%，与第三问相符。另一次实验中，' +
            (b ? '增重法偏高，体积法不变。' : '增重法偏低，体积法偏高。'),
        ],
      ],
      draw(j, s) {
        if (j < 0 || (s === 1 && (j === 1 || j === 2))) return apparatus(j)
        return [sources, gas, mass, error][j](s)
      },
    }
  })
})()
;
// case-archive.js
'use strict'
// 仅供调阅旧笔迹。保留 f411a07 的 20 套画稿，避免将旧坐标套在新版图层上。
// 只有对应小问确有笔迹且学生主动打开时才生成原图。
handlers.caseArchive = (trigger) => {
  if (!liveCase) return
  const { file, r } = liveCase
  const lines = r.scratch[file.tasks[r.pos].key]?.figure
  if (!lines?.length) return
  const holder = document.createElement('template')
  holder.innerHTML = archivedCaseImage(file, r.pos)
  const graphic = holder.content.querySelector('svg')
  showDrawing(graphic, 'figure', { title: '第 ' + (r.pos + 1) + ' 问 · 旧图笔迹', lines, trigger })
}

const archivedCaseArt = []
function archivedCaseImage(file, step = -1) {
  const raw = archivedCaseArt[file.i](file.art, file.alt, step)
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    ellipse,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
  } = plateKit
  const ground = (x, y, w) =>
    l(x, y, x + w, y) + rep(Math.floor(w / 11), (i) => l(x + 11 * i, y + 7, x + 11 * i + 6, y, gray, 1))
  const cart = (x, y, w, label, hot) =>
    g(
      x,
      y,
      b(0, 0, w, 35, hot ? warm : pale, hot ? rust : teal, 3) +
        t(w / 2, 23, label, hot ? rust : ink, 14) +
        rep(2, (k) => o(k ? w - 11 : 11, 40, 5, white, ink, 2))
    )
  function field(x, y, w, h, dots) {
    const nx = Math.floor(w / 30),
      ny = h === 138 ? 5 : 2
    return (
      b(x, y, w, h, sky, 'none', 0) +
      rep(nx * ny, (i) =>
        h === 86 && [1, 2, 6].includes(i % nx)
          ? ''
          : g(
              x + (w * ((i % nx) + 0.5)) / nx,
              y + (h * (Math.floor(i / nx) + 0.5)) / ny,
              dots ? o(0, 0, 2.4, blue, 'none') : p('M-4 -4L4 4M-4 4L4 -4', blue, 1.4)
            )
      )
    )
  }
  archivedCaseArt[0] = ({ v, u, L }, alt, j) =>
    pic(
      `传送带向右，速度 ${u} m/s，两端相距 ${L} m，物块初速度 ${v} m/s。`,
      b(22, 82, 316, 42, '#f2f6f5', ink, 21) +
        rep(2, (i) =>
          g(
            43 + 274 * i,
            103,
            o(0, 0, 16, pale, teal) +
              o(0, 0, 3, teal, 'none') +
              rep(5, (k) => g(0, 0, l(4, 0, 11, 0, teal), k * 72))
          )
        ) +
        rep(18, (k) => l(62 + k * 14, 90, 69 + k * 14, 90, gray, 1)) +
        b(22, 46, 44, 35, warm, rust, 2) +
        t(44, 68, '2 kg', rust, 13) +
        (alt ? arrow(43, 36, 108, 36, rust) + t(78, 22, `${v} m/s`, rust) : t(51, 31, '静止释放', rust)) +
        t(179, 113, 'μ＝0.20', ink, 15) +
        arrow(228, 66, 314, 66, teal, 2.4) +
        t(270, 50, '带速 ' + u + ' m/s', teal, 15) +
        dim(44, 141, 316, 'L＝' + L + ' m', j > 1 ? rust : gray),
      174
    )
  archivedCaseArt[1] = ({ m, M, d, u }, alt, j) =>
    pic(
      `向右刹车的 A 质量 ${m} kg，前方 B 质量 ${M} kg。A 到碰撞点行驶 ${d} m。`,
      ground(13, 98, 335) +
        cart(22, 53, 78, 'A  ' + m + ' kg', j === 1) +
        cart(245, 53, 78, 'B  ' + M + ' kg', j === 2) +
        arrow(32, 41, 114, 41, teal, 2) +
        t(73, 25, '10 m/s', teal) +
        (alt ? arrow(285, 41, 222, 41, blue, 2) + t(255, 25, '2 m/s', blue) : t(281, 36, '初始静止', blue)) +
        l(alt ? 192 : 245, 55, alt ? 192 : 245, 129, rust, 1.4, '4 3') +
        t(alt ? 167 : 217, 71, '碰撞', rust, 13) +
        dim(100, 126, alt ? 192 : 245, 'A 走 ' + d + ' m') +
        t(288, 143, '黏合后滑行', gray, 13),
      158
    )
  archivedCaseArt[2] = ({ r, h, x }, alt, j) =>
    pic(
      '滑道向下到 B，沿右半圆上升，到 C 时向左飞出。图示不按比例。',
      p('M57 15C104 20 101 122 232 122A49 49 0 0 0 232 24', ink, 3) +
        o(58, 9, 6, warm, rust) +
        o(232, 73, 3, ink) +
        o(232, 122, 3, ink) +
        o(232, 24, 4, warm, rust) +
        t(37, 16, 'A') +
        t(232, 143, 'B') +
        t(230, 15, 'C') +
        l(232, 24, 232, 122, gray, 1.2, '4 4') +
        l(232, 73, 281, 73, teal) +
        t(258, 62, 'R', teal, 15) +
        arrow(216, 25, 174, 25, rust) +
        t(227, 98, 'R＝' + r + ' m', teal, 13, 'end') +
        p('M27 15V122H112M287 24H322V' + (alt ? 122 : 163), gray, 1.2, 'none', '3 4') +
        b(1, 59, 52, 24, white, 'none') +
        t(27, 76, h + ' m', j === 1 ? rust : ink, 14) +
        b(296, alt ? 55 : 82, 53, 24, white, 'none') +
        t(322, alt ? 72 : 99, x + ' m', j === 3 ? rust : ink, 14) +
        ground(13, alt ? 122 : 163, 331),
      180
    )
  archivedCaseArt[3] = ({ k }, alt, j) =>
    pic(
      `椭圆近点在内圆上，远点在外圆上，半径比为 1∶${k}。图示不按比例。`,
      o(103, 95, 81, 'none', blue, 1.65) +
        o(103, 95, 33, 'none', teal, 1.6) +
        ellipse(79, 95, 57, Math.sqrt(81 * 33), 'none', rust) +
        o(103, 95, 8, warm, rust) +
        o(136, 95, 4, teal, 'none') +
        o(22, 95, 4, blue, 'none') +
        l(103, 95, 136, 95, teal, 1.2) +
        l(22, 95, 94, 95, blue, 1.2) +
        t(61, 88, k + 'r', blue, 14) +
        t(125, 85, 'r', teal, 14) +
        lab(263, 40, '近点 · 第一次', 143, false, 14) +
        p('M138 90L157 40H188', teal, 1.2, 'none', '3 3') +
        l(208, 93, 231, 93, rust) +
        t(242, 98, '转移轨道', rust, 14, 'start') +
        l(208, 137, 231, 137, blue) +
        t(242, 142, '高圆轨道', blue, 14, 'start') +
        t(253, 174, '示意，未按比例', gray, 12),
      189
    )
  archivedCaseArt[4] = ({ U, B, d }, alt, j) =>
    pic(
      `正粒子从加速区水平入射，垂直纸面向${alt ? '外' : '里'}的磁场宽 ${d} cm，两侧边界竖直。`,
      field(160, 10, alt ? 169 : 127, 138, alt) +
        l(160, 8, 160, 149, blue, 1.8) +
        l(alt ? 329 : 287, 8, alt ? 329 : 287, 149, blue, 1.8) +
        l(23, 46, 23, 114, ink, 3.4) +
        p('M99 46V72M99 88V114', ink, 3.4) +
        o(43, 80, 10, warm, rust) +
        t(43, 85, '＋', rust) +
        arrow(56, 80, 154, 80, teal, 2.5) +
        t(146, 101, 'O', ink, 15) +
        t(63, 28, '加速区', ink) +
        t(64, 139, U + ' V', j === 1 ? rust : ink) +
        lab(alt ? 245 : 224, 79, `B＝${B} T`, alt ? 108 : 114, false, 14) +
        dim(160, 161, alt ? 329 : 287, 'd＝' + d + ' cm'),
      191
    )
  archivedCaseArt[5] = ({ m, u }, alt, j) =>
    pic(
      `俯视。甲在左，乙在右。磁场向里，导轨相距一米。甲速度 ${u} m/s，乙速度 6 m/s。`,
      field(47, 55, 297, 86, false) +
        l(40, 55, 348, 55, ink, 3) +
        l(40, 141, 348, 141, ink, 3) +
        rep(2, (k) => b(99 + 160 * k, 47, 11, 102, k ? warm : pale, k ? rust : teal, 2)) +
        t(105, 166, `甲 · ${m} kg`, teal) +
        t(265, 166, '乙 · 1 kg', rust) +
        (alt ? arrow(105, 33, 44, 33, teal, 2.2) + t(75, 21, '2 m/s', teal) : t(105, 30, '初始静止', teal)) +
        arrow(265, 33, 332, 33, rust, 2.2) +
        t(298, 21, '6 m/s', rust) +
        p('M32 55H22V141H32', gray, 1.2) +
        b(3, 83, 38, 30, white, 'none') +
        t(22, 103, '1 m', gray) +
        lab(183, 98, 'B＝1 T', 84, false),
      181
    )
})()
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    ellipse,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    grid,
  } = plateKit
  archivedCaseArt[6] = ({ E, k }, alt, j) => {
    const data = [0.2, 0.4, 0.6].map((x) => [x.toFixed(2), (E - k * x).toFixed(2)])
    return pic(
      '电流表串联，电压表仅并联在可变电阻两端。测量数据 I/A、U/V 分别为 ' +
        data.map((d) => d.join('、')).join('；') +
        '。',
      p('M31 102V32H76M85 32H180V102H31M76 15V49M85 23V41M73 102V153H164V102', ink, 1.8) +
        t(130, 24, 'E，r') +
        t(56, 22, '＋', rust) +
        o(48, 102, 15, pale, teal) +
        t(48, 107, 'A', teal, 15) +
        b(89, 93, 59, 18, white, ink, 1) +
        arrow(104, 123, 136, 81, teal) +
        t(127, 75, 'R', teal) +
        o(119, 153, 15, sky, blue) +
        t(119, 158, 'V', blue, 15) +
        o(73, 102, 3, ink) +
        o(164, 102, 3, ink) +
        rep(4, (i) =>
          g(
            197,
            21 + i * 36,
            b(0, 0, 155, 34, i === 0 ? pale : i % 2 ? '#f4f7f7' : white, 'none', 2) +
              t(38, 22, i ? data[i - 1][0] : 'I / A', i ? ink : teal, 14) +
              t(116, 22, i ? data[i - 1][1] : 'U / V', i ? ink : teal, 14)
          )
        ),
      183
    )
  }
  archivedCaseArt[7] = ({ L, t: dt, dir }, alt, j) => {
    const path = (offset) =>
      'M' + rep(273, (x) => `${48 + x} ${(96 - 46 * Math.sin((x / 136 + offset) * Math.PI * 2)).toFixed(2)} `)
    return pic(
      `横轴 x，纵轴 y。实线从原点向右上方经过波峰，波长 ${L} m；虚线在原点处为${alt ? '波峰' : '波谷'}，经过相同位置的两个相邻波峰横坐标相差 ${L} m。`,
      l(33, 16, 61, 16, teal, 2.2) +
        t(68, 21, 't＝0', teal, 13, 'start') +
        l(171, 16, 211, 16, rust, 2, '6 4') +
        t(218, 21, `t＝${dt} s`, rust, 13, 'start') +
        grid(48, 50, 272, 92, 34, 23) +
        arrow(48, 155, 48, 33, ink, 1.5) +
        arrow(35, 96, 345, 96, ink, 1.5) +
        t(22, 39, 'y/cm', ink, 12) +
        t(30, 56, '2', gray, 12) +
        t(26, 146, '−2', gray, 12) +
        t(32, 111, 'O', ink, 13) +
        t(340, 115, 'x/m', ink, 12) +
        rep(
          4,
          (k) =>
            t(116 + k * 68, 166, (L * (k + 1)) / 2, ink, 13) +
            l(116 + k * 68, 146, 116 + k * 68, 150, gray, 1)
        ) +
        p(path(0), teal, 2.3) +
        p(path(alt ? 0.25 : -0.25), rust, 2.2, 'none', '6 4'),
      178
    )
  }
  archivedCaseArt[8] = ({ m, V, t: temp }, alt, j) => {
    const y = alt ? 119 : 37
    return pic(
      `活塞从 2.0 L 位置${alt ? '下降' : '上升'}到 ${V} L 处的限位，缸底固定。`,
      b(28, 87, 104, 70, sky, 'none', 1) +
        p('M26 21V159H134V21', ink, 2.8) +
        b(28, 74, 104, 13, pale, teal, 2) +
        b(55, 51, 50, 22, warm, rust, 2) +
        t(80, 67, m + ' kg', rust, 12) +
        rep(2, (k) => b(27 + k * 91, y - (alt ? 0 : 10), 15, 10, ink, ink, 1)) +
        l(44, y, 191, y, gray, 1.2, '4 4') +
        t(201, y + 5, `限位  ${V.toFixed(1)} L`, ink, 14, 'start') +
        l(137, 81, 190, 81, teal, 1.4, '3 3') +
        t(201, 86, '初态  2.0 L', teal, 14, 'start') +
        arrow(159, alt ? 90 : 72, 159, alt ? 111 : 45, rust) +
        t(81, 144, '气体', blue) +
        t(255, alt ? 37 : 126, alt ? '缓慢冷却' : '缓慢加热', rust) +
        t(255, 159, `300 K → ${temp} K`, ink, 15),
      180
    )
  }
  archivedCaseArt[9] = ({ n, f }, alt, j) => {
    const energy = ['−13.60', '−3.40', '−1.51', '−0.85'],
      level = [166, 117, 79, 47]
    return pic(
      `能级图未按比例。${energy
        .slice(0, n)
        .map((e, i) => 'n＝' + (i + 1) + ' 能量 ' + e + ' eV')
        .join('，')}。选用 n＝${n} 到 2 的跃迁。`,
      t(75, 21, '能级 / eV', teal) +
        t(257, 21, '阴极', rust) +
        rep(
          n,
          (k) =>
            l(72, level[k], 151, level[k], ink, 1.65) +
            t(63, level[k] + 4, energy[k], ink, 13, 'end') +
            t(162, level[k] + 4, 'n＝' + (k + 1), gray, 13, 'start')
        ) +
        arrow(112, level[n - 1] + 4, 112, 113, rust, 2.4) +
        b(239, 45, 12, 87, pale, teal, 2) +
        b(331, 45, 6, 87, sky, blue, 1) +
        arrow(221, 38, 238, 64, rust, 1.8) +
        rep(3, (k) => o(266 + 22 * k, 74 + (k % 2) * 21, 4, blue, blue)) +
        arrow(270, 111, 315, 111, gray, 1.3) +
        t(278, 159, 'W₀＝' + f.toFixed(2) + ' eV', rust, 14),
      186
    )
  }
})()
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    compare,
    cup,
    drop,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
  } = plateKit
  archivedCaseArt[10] = ({ ion, c }, alt, j) =>
    pic(
      `原溶液中有铁离子和 ${ion}。加氢氧化钠调 pH，问两种离子的去向。`,
      cup(16, 45, 92, 92, 0.8, alt ? '#d4e8cb' : sky) +
        t(64, 85, 'Fe³⁺', rust, 15) +
        t(64, 117, ion, teal, 15) +
        t(63, 162, '酸性溶液', gray) +
        arrow(113, 89, 212, 89, teal, 2) +
        t(160, 32, 'NaOH', ink, 15) +
        drop(162, 48) +
        t(162, 72, '调 pH', teal) +
        cup(230, 31, 105, 106, 0.74) +
        p('M232 123L246 115L258 120L271 114L291 122L318 114L333 123V135H232Z', rust, 1.1, warm) +
        t(283, 92, '溶液 ？', blue, 14) +
        t(283, 161, '沉淀 ？', rust, 14),
      178
    )
  archivedCaseArt[11] = ({ ion, V }, alt, j) =>
    pic(
      `样品 2.800 g 定容至 250.0 mL，取 25.00 mL。滴定剂 ${ion} 消耗 ${V} mL。`,
      t(61, 22, '2.800 g', ink) +
        p('M50 34V78Q49 88 32 104Q9 142 60 142Q111 142 88 104Q71 88 70 78V34', ink, 1.8) +
        p('M52 65V78Q50 90 34 105Q11 140 60 140Q109 140 86 105Q70 90 68 78V65Z', 'none', 0, pale) +
        l(43, 65, 79, 65, rust, 1.7) +
        t(59, 166, '250.0 mL', teal) +
        arrow(109, 87, 188, 87, teal, 2) +
        t(146, 70, '分取', gray) +
        t(143, 112, '25.00 mL', teal) +
        b(218, 8, 12, 54, alt ? '#f8c982' : '#aa87c6', ink, 1) +
        p('M217 62H232M224 62V75', ink) +
        drop(224, 87, alt ? rust : blue) +
        t(281, 25, ion, ink, 15) +
        t(292, 54, V + ' mL', rust, 14) +
        p('M214 97V111L194 140H255L234 111V97', ink, 1.7) +
        p('M210 121H238L250 138H198Z', teal, 1, pale) +
        t(224, 166, 'Fe²⁺', teal),
      181
    )
  archivedCaseArt[12] = ({ eq, h }, alt, j) =>
    compare(
      alt
        ? '给定标准摩尔生成焓，单位 kJ/mol。SO₂ 为 −297，O₂ 为 0，SO₃ 为 −396。'
        : '给定标准摩尔生成焓，单位 kJ/mol。N₂ 和 H₂ 为 0，NH₃ 为 −46。',
      ['物质', '初始 / mol', '生成焓'],
      alt
        ? [
            ['SO₂', '2.00', '−297'],
            ['O₂', '1.00', '0'],
            ['SO₃', '0', '−396'],
          ]
        : [
            ['N₂', '1.00', '0'],
            ['H₂', '3.00', '0'],
            ['NH₃', '0', '−46'],
          ]
    )
  // Solve charge balance continuously, including pH near equivalence. Use pOH for a weak base.
  archivedCaseArt[13] = ({ V, c }, alt) => {
    const yAt = (x) => {
      const added = (x - 37) / 9.2,
        total = +V + added
      let lo = 0,
        hi = 14
      for (let z = 0; z < 43; z++) {
        const mid = (lo + hi) / 2,
          H = 10 ** -mid,
          charge = (H - 1e-14 / H) * total + 0.1 * added - (V * c * 1e-5) / (H + 1e-5)
        if (charge > 0) lo = mid
        else hi = mid
      }
      return 144 - (alt ? 14 - lo : lo) * 8.5
    }
    return pic(
      `滴定曲线。纵轴表示 pH，横轴表示加入滴定剂的体积。${alt ? '加入酸，pH 下降' : '加入碱，pH 上升'}，在等当点附近变化最陡。`,
      arrow(37, 144, 344, 144, ink, 1.4) +
        arrow(37, 144, 37, 15, ink, 1.4) +
        t(16, 22, 'pH', ink, 13) +
        t(328, 166, 'V/mL', ink, 13) +
        p('M' + rep(294, (k) => 37 + k + ' ' + yAt(37 + k).toFixed(2) + ' '), teal, 2.2) +
        rep(2, (k) => {
          const x = 129 + k * 92,
            y = yAt(x)
          return (
            l(x, y, x, 144, gray, 1, '3 3') +
            o(x, y, 4, k ? warm : sky, k ? rust : blue, 2) +
            t(x, 166, k ? '等当点' : '半滴定点', k ? rust : blue, 13)
          )
        }) +
        t(123, 21, '滴定曲线', gray, 12),
      179
    )
  }
  archivedCaseArt[14] = ({ eff, Q }, alt, j) =>
    pic(
      '直流电源负极接左室，正极接右室。隔膜仅允许氢离子通过。',
      b(122, 7, 116, 27, pale, ink, 3) +
        t(179, 26, '直流电源', ink, 14) +
        p('M122 20H65V56M238 20H295V56', ink, 2) +
        t(90, 39, '−', teal, 17) +
        t(265, 39, '＋', rust, 16) +
        cup(28, 61, 304, 84, 0.78) +
        b(29, 80, 145, 63, '#d2eefa', 'none', 1) +
        b(175, 56, 10, 88, warm, rust, 2) +
        rep(7, (k) => l(177, 61 + 12 * k, 183, 65 + 12 * k, rust, 1.1)) +
        b(58, 54, 13, 76, gray, ink, 2) +
        b(288, 54, 13, 76, gray, ink, 2) +
        t(180, 52, 'H⁺ 交换膜', rust, 13) +
        t(121, 103, 'Cu²⁺', blue, 16) +
        t(121, 128, 'H⁺', blue, 16) +
        t(237, 114, '稀硫酸', ink, 14) +
        t(96, 168, '析铜效率 ' + eff + '%', teal) +
        t(260, 168, Q + ' C', gray),
      184
    )
  archivedCaseArt[15] = ({ k, d }, alt, j) =>
    pic(
      `未知元素 X 的原子有三个电子层，最外层有 ${k} 个电子，目标是分析 ${alt ? 'XO₂' : 'XCl₃'} 的结构。`,
      rep(3, (i) => o(93, 85, 24 + 22 * i, 'none', i === 2 ? teal : gray, 1.4)) +
        t(93, 90, 'X', ink, 17) +
        rep(3, (i) => {
          const num = [2, 8, k][i]
          return rep(num, (n) =>
            g(93, 85, o(0, -24 - i * 22, i === 2 ? 4.5 : 3.6, i === 2 ? teal : blue, 'none'), (360 * n) / num)
          )
        }) +
        t(253, 38, '第 3 周期', gray) +
        lab(253, 80, alt ? 'XO₂' : 'XCl₃', 127, false, 18) +
        t(252, 132, '分子构型 ？', rust, 14) +
        t(252, 156, '极性 ？', rust, 14),
      175
    )
  archivedCaseArt[16] = (art, alt, j) => {
    const cube = (cx, title, loc, edge, face, center) => {
      const a = [
        [24, 0],
        [99, 0],
        [99, 75],
        [24, 75],
        [0, 24],
        [75, 24],
        [75, 99],
        [0, 99],
      ]
      const points = (list, col, fill) => list.map(([x, y]) => o(x, y, 5, fill, col, 1.7)).join('')
      const edges = rep(4, (k) => l(...a[k], ...a[k + 4], gray, 1.3, k === 3 ? '3 3' : 'none'))
      return g(
        cx - 50,
        22,
        p('M24 0H99V75H75M0 24H75V99H0Z', gray, 1.4) +
          p('M24 0V75H75', gray, 1.3, 'none', '3 3') +
          edges +
          (loc ? points(a, teal, pale) : '') +
          (face
            ? points(
                [
                  [12, 61.5],
                  [87, 37.5],
                  [61.5, 37.5],
                  [37.5, 61.5],
                  [49.5, 12],
                  [49.5, 87],
                ],
                blue,
                sky
              )
            : '') +
          (edge
            ? points(
                [
                  [61.5, 0],
                  [99, 37.5],
                  [61.5, 75],
                  [24, 37.5],
                  [37.5, 24],
                  [75, 61.5],
                  [37.5, 99],
                  [0, 61.5],
                  [12, 12],
                  [87, 12],
                  [87, 87],
                  [12, 87],
                ],
                rust,
                warm
              )
            : '') +
          (center ? o(49.5, 49.5, 5, warm, rust, 2) : '') +
          t(50, 133, title, ink, 14)
      )
    }
    return pic(
      alt ? '顶点为钙离子，体心为钛离子，各面心为氧离子。' : '顶点和面心为氧离子，棱心和体心为铁离子。',
      cube(89, alt ? 'Ca²⁺ 与 Ti⁴⁺' : 'O²⁻ 的位置', true, false, !alt, alt) +
        l(180, 19, 180, 159, gray, 1, '4 5') +
        cube(270, alt ? 'O²⁻ 的位置' : 'Fe²⁺ 的位置', false, !alt, alt, !alt),
      173
    )
  }
  archivedCaseArt[17] = ({ m }, alt, j) => {
    const peaks = alt
      ? [[185, 44, '1 组']]
      : [
          [95, 105, '1'],
          [179, 75, '2'],
          [275, 36, '3'],
        ]
    return pic(
      alt ? '氢谱只有一组峰。' : '氢谱含三组峰，积分面积比为 1∶2∶3。',
      t(22, 23, '¹H NMR', teal, 15, 'start') +
        t(334, 23, '峰面积比示意', gray, 12, 'end') +
        p(
          'M21 132' +
            peaks
              .map(
                ([x, y]) =>
                  `H${x - 7}Q${x - 3} 132 ${x - 2} ${y + 14}L${x} ${y}L${x + 2} ${y + 14}Q${x + 3} 132 ${x + 7} 132`
              )
              .join('') +
            'H334',
          teal,
          2
        ) +
        peaks.map(([x, y, v]) => t(x, 155, v, rust, 15)).join('') +
        t(177, 180, '仅表示峰组与积分，不标化学位移', gray, 12),
      192
    )
  }
  archivedCaseArt[18] = ({ n, acid }, alt, j) =>
    pic(
      `单体 ${acid}，含一个醇羟基和一个羧基。${n} 个单体缩聚成一条无支链聚酯。`,
      lab(57, 76, 'HO', 57, false, 17) +
        l(87, 76, 117, 76, ink) +
        t(141, 82, alt ? 'CH₂' : 'CH', ink, 18) +
        (alt ? '' : l(141, 60, 141, 40) + t(141, 32, 'CH₃', ink, 17)) +
        l(165, 76, 205, 76) +
        t(220, 82, 'C', ink, 18) +
        p('M216 58V35M224 58V35', ink) +
        t(220, 26, 'O', rust, 17) +
        l(233, 76, 269, 76) +
        lab(299, 76, 'OH', 57, true, 17) +
        arrow(180, 94, 180, 136, gray) +
        t(160, 120, '缩聚', teal, 13, 'end') +
        t(199, 120, `${n} 个单体`, ink, 14, 'start') +
        b(56, 146, 248, 23, pale, 'none', 4) +
        rep(
          7,
          (k) =>
            o(72 + k * 36, 157, 6, white, teal, 1.7) +
            (k < 6 ? l(78 + k * 36, 157, 102 + k * 36, 157, teal) : '')
        ) +
        t(180, 190, '仅示意连接方式', gray, 12),
      202
    )
  archivedCaseArt[19] = ({ v, w }, alt, j) =>
    pic(
      '样品反应后的气体依次经过干燥管、二氧化碳吸收管和量气端。',
      rep(2, (k) =>
        g(
          18 + 126 * k,
          56,
          p('M0 15V60Q0 91 34 91Q68 91 68 60V15', ink, 20) +
            p('M0 15V60Q0 91 34 91Q68 91 68 60V15', white, 17) +
            p('M0 36V60Q0 91 34 91Q68 91 68 60V36', k ? rust : teal, 14) +
            rep(5, (i) => o(i * 17, 65 + 24 * Math.sin((i * Math.PI) / 4), 3, white, 'none')) +
            t(34, 119, k ? '吸收 CO₂' : '除水', k ? rust : teal, 14)
        )
      ) +
        p('M18 71V46H4M86 71V46H144V71M212 71V46H301V76', ink, 2.5) +
        arrow(99, 46, 131, 46, teal, 2) +
        arrow(229, 46, 268, 46, teal, 2) +
        t(46, 27, '混合气', ink, 13) +
        t(175, 27, `增重 ${w} g`, rust, 14) +
        b(276, 77, 50, 76, sky, ink, 3) +
        b(279, 126, 44, 10, gray, ink, 1) +
        l(301, 136, 301, 156, ink, 4) +
        rep(5, (k) => l(279, 84 + 8 * k, 286 + (k % 2) * 4, 84 + 8 * k, gray, 1)) +
        t(300, 114, '干气', blue, 13) +
        t(301, 176, v + ' mL', blue, 14),
      193
    )
})()
;
// case-records.js
'use strict'
// Case work has its own four-part answer sheet, never touching a student's current course run.
const caseSteps = ['建模', '列式', '求解', '论证']
let liveCase = null
function blankCase(file, previous = {}) {
  return {
    rounds: previous.rounds || 0,
    completed: previous.completed ?? null,
    best: previous.best || 0,
    solo: previous.solo || 0,
    weak: previous.weak || 0,
    day: today(),
    when: Date.now(),
    mode: file.alt ? 'exam' : 'coach',
    status: 'solve',
    checked: 0,
    help: 0,
    flags: 0,
    paper: false,
    seed: Math.floor(Math.random() * 6),
    pos: 0,
    draft: {},
    marked: {},
    scratch: {},
    times: [0, 0, 0, 0],
  }
}
function validCases(cases) {
  if (cases === undefined) return true
  const map = (x) => x && typeof x === 'object' && !Array.isArray(x)
  const natural = (n) => Number.isSafeInteger(n) && n >= 0
  return (
    map(cases) &&
    Object.entries(cases).every(([id, r]) => {
      const f = caseFiles[id]
      if (
        !f ||
        !map(r) ||
        !['solve', 'mark', 'done'].includes(r.status) ||
        !['coach', 'exam'].includes(r.mode) ||
        !['checked', 'pos', 'weak', 'help', 'rounds', 'best', 'solo', 'when', 'day', 'seed', 'flags'].every(
          (k) => natural(r[k])
        ) ||
        r.pos > 3 ||
        r.seed > 5 ||
        r.best > 12 ||
        r.solo > r.best ||
        typeof r.paper !== 'boolean' ||
        [r.help, r.checked, r.flags, r.weak].some((x) => x > 15) ||
        (r.pending !== undefined &&
          (!natural(r.pending) ||
            r.pending > 7 ||
            (r.pending & r.checked) !== r.pending ||
            f.tasks.some((_, j) => r.pending & (1 << j) && caseStudyOpen(r, j)))) ||
        !Array.isArray(r.times) ||
        r.times.length !== 4 ||
        !r.times.every(natural) ||
        !map(r.draft) ||
        !map(r.marked) ||
        !map(r.scratch)
      )
        return false
      if (r.rounds ? !natural(r.completed) : r.completed !== null) return false
      if (
        (r.status === 'done') !== (r.checked === 15) ||
        (r.status === 'done' && !r.rounds) ||
        (r.status === 'mark' && (r.pos !== 3 || r.checked & 8)) ||
        (r.mode === 'exam' && (r.help || r.checked !== { solve: 0, mark: 7, done: 15 }[r.status]))
      )
        return false
      const keys = f.tasks.map((q) => q.key)
      return (
        Object.entries(r.draft).every(([k, value]) => {
          const i = keys.indexOf(k)
          if (i === 0) return [0, 1, 2].includes(value)
          return i > 0 && typeof value === 'string' && value.length <= (i === 3 ? 1600 : 64)
        }) &&
        Object.entries(r.marked).every(
          ([k, list]) =>
            k === keys[3] &&
            Array.isArray(list) &&
            new Set(list).size === list.length &&
            list.every((n) => natural(n) && n < 4)
        ) &&
        validInk({ keys, scratch: r.scratch }) &&
        Object.values(r.scratch).every((sheet) => {
          if (sheet.views === undefined) return true
          if (!map(sheet.views)) return false
          // 复用原笔迹校验，控制每个附加图层的点数、颜色和坐标范围。
          return Object.entries(sheet.views).every(
            ([layer, figure]) =>
              ['0', '1', '2', '3'].includes(layer) &&
              validInk({ keys: [layer], scratch: { [layer]: { grid: [], figure } } })
          )
        })
      )
    })
  )
}
function saveCase() {
  if (!liveCase) return
  const { file, r } = liveCase
  r.when = Date.now()
  r.day = today()
  db.cases[file.id] = r
  save()
}
function caseDrawing(part) {
  if (!liveCase) return null
  const { file, r } = liveCase,
    key = file.tasks[part ?? r.pos]?.key
  if (!key) return null
  db.cases[file.id] = r
  return (r.scratch[key] ??= { grid: [], figure: [] })
}
function casePause() {
  if (!liveCase?.at) return
  const { file, r, at } = liveCase
  r.times[r.pos] += Math.max(0, Date.now() - at)
  liveCase.at = 0
  if (db.cases[file.id] === r) save()
}
function leaveCase() {
  casePause()
  liveCase = null
}
function casePlay() {
  if (!liveCase || liveCase.at || document.hidden) return
  const r = liveCase.r
  if (r.status === 'solve' && !(r.checked & (1 << r.pos))) liveCase.at = Date.now()
}
function caseElapsed(r, withCurrent = false) {
  const live = withCurrent && liveCase?.at && r === liveCase.r ? Math.max(0, Date.now() - liveCase.at) : 0
  return elapsed((r.times.reduce((a, b) => a + b, 0) + live) / 1000)
}
function setCaseTime() {
  if (liveCase && $('caseClock')) $('caseClock').textContent = caseElapsed(liveCase.r, true)
}
setInterval(setCaseTime, 1000)
document.addEventListener('visibilitychange', () => (document.hidden ? casePause() : casePlay()))
window.addEventListener('pagehide', casePause)
window.addEventListener('pageshow', casePlay)
function caseAnswered(q, r) {
  const a = r.draft[q.key]
  if (q.type === 'pick') return a != null
  if (q.type === 'number') return Number.isFinite(parseNumber(a, q.unit))
  return r.paper || !!a?.trim()
}
function partScore(q, r) {
  if (q.type === 'written') return r.marked[q.key]?.length || 0
  return grade(q, r.draft[q.key]) ? q.marks : 0
}
function caseScore(file, r, independent = false) {
  return file.tasks.reduce(
    (n, q, j) => n + (r.checked & (1 << j) && (!independent || !(r.help & (1 << j))) ? partScore(q, r) : 0),
    0
  )
}
function caseLock(file, r, i) {
  const mask = 1 << i
  if (r.checked & mask) return
  r.checked |= mask
  // 跳问时连错题本和学习报告也暂缓记分。旧版已确认的小问已记过，不能重复累计。
  r.pending = (r.pending || 0) | mask
  for (const [j, q] of file.tasks.entries()) {
    const bit = 1 << j
    if (!(r.pending & bit) || !caseStudyOpen(r, j)) continue
    const independent = partScore(q, r) === q.marks && !(r.help & bit)
    logStudy('scenario', independent, 1, file.sub)
    if (independent) r.weak &= ~bit
    else r.weak |= bit
    r.pending &= ~bit
  }
  if (r.checked === 15) {
    r.status = 'done'
    r.rounds++
    r.completed ??= today()
    r.best = Math.max(r.best, caseScore(file, r))
    r.solo = Math.max(r.solo, caseScore(file, r, true))
  }
}
function pendingCaseChecks() {
  // The two variants diagnose the same prerequisite. Show a single fresh prompt for it.
  const entries = new Map()
  for (const [id, r] of Object.entries(db.cases)) {
    const file = caseFiles[id]
    if (!file || file.sub !== ss() || !r.weak) continue
    file.tasks.forEach(({ s }, i) => {
      if (!(r.weak & (1 << i))) return
      const key = file.code + '~task' + i
      if (entries.get(key)?.when > r.when) return
      const task = caseChecks[file.code][i]
      entries.set(key, {
        key,
        code: s.code,
        day: r.day,
        when: r.when,
        kind: '综合题 · 第 ' + (i + 1) + ' 问',
        title: links[file.i].name,
        text: task.prompt,
        s,
        task,
        i,
        caseFile: file,
      })
    })
  }
  return Array.from(entries.values())
}
function correctCaseCheck(item, k) {
  logStudy('check', item.task.key === k)
  if (item.task.key !== k) return save()
  for (const version of ['a', 'b']) {
    const r = db.cases[item.caseFile.code + version]
    if (r) r.weak &= ~(1 << item.i)
  }
  save()
}
function casePath(file) {
  return 'go:cases/' + file.sub + '/' + file.id
}
function hasCaseWork(r) {
  return (
    r &&
    (r.checked ||
      r.flags ||
      r.help ||
      r.paper ||
      Object.keys(r.draft).length ||
      Object.values(r.scratch).some(
        ({ grid, figure, views }) =>
          grid.length || figure.length || Object.values(views || {}).some((lines) => lines.length)
      ) ||
      r.status === 'mark')
  )
}
function caseProgress(file) {
  const r = db.cases[file.id]
  if (!r || !hasCaseWork(r)) return '未开始'
  if (r.status === 'done') return `本次 ${caseScore(file, r)} / 12`
  if (r.status === 'mark') return '待自评'
  return '继续第 ' + (r.pos + 1) + ' 问'
}
function recentCase() {
  const a = Object.entries(db.cases)
    .filter(([id, r]) => caseFiles[id]?.sub === ss() && r.status !== 'done' && hasCaseWork(r))
    .sort((a, b) => b[1].when - a[1].when)
  return a.length ? caseFiles[a[0][0]] : null
}
// Offer the unseen version once, three local days from the first completed scenario.
function caseSchedule() {
  const queue = new Map()
  for (const path of links) {
    if (path.sub !== ss()) continue
    const code = caseCode(path.i)
    const a = db.cases[code + 'a'],
      b = db.cases[code + 'b']
    if (!!a?.rounds === !!b?.rounds) continue
    const base = a?.rounds ? a : b
    const day = Math.max(0, (base.completed ?? base.day) + 3 - today())
    if (!queue.has(day)) queue.set(day, [])
    queue.get(day).push(caseFiles[code + (a?.rounds ? 'b' : 'a')])
  }
  return queue
}
;
// case-list.js
'use strict'
function caseCount() {
  return Object.keys(caseFiles).filter((id) => id[0] === ss() && db.cases[id]?.rounds).length
}
function caseNeeds(path) {
  const files = ['a', 'b'].map((s) => caseFiles[caseCode(path.i) + s])
  return [
    ...new Set(
      [...path.ids.map((id) => bySkill[id]), ...files.flatMap((f) => f.tasks.map((t) => t.s))]
        .filter(mainline)
        .map((s) => s.code)
    ),
  ]
}
function caseInScope(path) {
  const codes = new Set(schoolChapters().map((c) => c.code))
  const topics = caseNeeds(path)
  return topics.length > 0 && topics.every((code) => codes.has(code))
}
function chooseCase(path) {
  const code = caseCode(path.i),
    a = caseFiles[code + 'a'],
    b = caseFiles[code + 'b']
  const r = recentCase()
  if (r?.code === code) return r
  return db.cases[a.id]?.rounds && !db.cases[b.id]?.rounds ? b : a
}
function caseDoor(current) {
  const pending = recentCase()
  const active = pending && current.includes(links[pending.i]) ? pending : null
  const next = active ? '继续综合题 · ' + caseReadingTitle(active) : '跨章综合题'
  const hint = active
    ? caseProgress(active) + ' · 作答和草稿已保存'
    : current.length
      ? `在学范围内有 ${current.length} 个专题。先分步练 A 题，再独立练 B 题。`
      : '当前范围还没覆盖完整专题。可以提前浏览，或先做本章练习。'
  return btn(
    `${pixelArt(active?.tasks[0].s.code || 'map', 34)}<span><b>${esc(next)}</b><small>${esc(hint)}</small></span><small>${active ? '继续' : current.length ? '在学专题' : '看全部'}</small>${icon('right', 18)}`,
    active ? casePath(active) : 'openCases:' + (current.length ? 'range' : 'all'),
    'case-door'
  )
}
handlers.openCases = (filter) => {
  const sub = ss()
  caseQuery[sub] = ''
  caseSelection[sub] = filter
  jump('cases/' + sub)
}
function relatedCase(s) {
  const match =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => caseFiles[caseCode(l.i) + 'a'].tasks.some((q) => q.s === s))
  if (!match) return ''
  const file = chooseCase(match)
  return `<div class="case-related">${btn(`<span><small>跨章综合题　·　${caseProgress(file)}</small><b>${esc(caseReadingTitle(file))}</b></span>${icon('right', 18)}`, casePath(file), 'text')}</div>`
}
const caseSelection = { P: 'all', C: 'all' },
  caseQuery = { P: '', C: '' }
function caseCatalogue() {
  const sub = ss(),
    paths = links.filter((l) => l.sub === sub),
    active = recentCase()
  const weak = paths.filter((l) => ['a', 'b'].some((k) => db.cases[caseCode(l.i) + k]?.weak))
  if (caseSelection[sub] === 'weak' && !weak.length) caseSelection[sub] = 'all'
  const scope = paths.filter(caseInScope)
  const options = [
    ['all', '全部'],
    ['range', '在学范围 ' + scope.length],
    ['pending', '未完成'],
    ['weak', '待辨析 ' + weak.length],
  ]
  const card = (path) => {
    const code = caseCode(path.i),
      file = caseFiles[code + 'a'],
      other = caseFiles[code + 'b']
    const line = (f) => {
      const r = db.cases[f.id]
      return btn(
        `<span class="case-letter">${f.alt ? 'B' : 'A'}</span><b>${esc(caseReadingTitle(f))}</b>
      <span class="case-go${r?.weak ? ' miss' : ''}">${r?.weak && r.status === 'done' ? '待辨析' : r?.status === 'done' || hasCaseWork(r) ? caseProgress(f) : f.alt ? '独立练' : '分步练'}${icon('right', 15)}</span>`,
        casePath(f),
        'case-start'
      )
    }
    return `<section class="surface case-card">
      <div class="case-row">${pixelArt(file.tasks[0].s.code, 39)}<div><small>专题 ${code.slice(1)}${scope.includes(path) ? '　·　在学范围' : '　·　跨章拓展'}</small><h2>${esc(path.name)}</h2></div></div>
      <p>${esc(path.how)}</p>
      <div class="case-points">${caseNeeds(path)
        .map((code) => btn(esc(chapters[code].title), 'atlas:' + code, 'case-topic', 'title="查看相关关卡"'))
        .join('<span aria-hidden="true">·</span>')}</div>
      <div>${line(file)}${line(other)}</div>
      </section>`
  }
  $('app').innerHTML = `
   <div class="lessontrail">${btn(icon('back', 16) + '返回复习', 'go:review', 'text muted')}<small>已完成 ${caseCount()} / 20 题</small></div>
   ${title(subjects[sub] + '跨章综合题', '同一份材料连做四问。A 题分步练，B 题换条件独立做。每题 12 分，最后一问按步骤自评。', active ? action('继续上次作答', casePath(active)) : weak.length ? action('去辨析', 'go:errors/checks/' + sub) : '')}
   <div class="tools case-tools"><div class="segments">${options.map(([k, label]) => btn(label, 'filterCases:' + k, k === caseSelection[sub] ? 'active' : '')).join('')}</div>
     <label class="search">${icon('search', 18)}<input type="search" id="caseQuery" value="${esc(caseQuery[sub])}" maxlength="100" placeholder="题目、考点或条件" aria-label="搜索综合题"></label></div>
   <div class="case-range">
      ${btn(icon('map', 16) + '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 14), 'range', 'text')}
      <small role="status" id="caseCount"></small>
   </div><div id="caseList"></div>`
  const draw = () => {
    caseQuery[sub] = $('caseQuery').value
    const terms = caseQuery[sub].trim().split(/\s+/).map(searchKey)
    const visible = paths.filter((path) => {
      const f = caseFiles[caseCode(path.i) + 'a'],
        other = caseFiles[f.code + 'b']
      if (caseSelection[sub] === 'weak' && !weak.includes(path)) return false
      if (caseSelection[sub] === 'pending' && db.cases[f.id]?.rounds && db.cases[other.id]?.rounds)
        return false
      if (caseSelection[sub] === 'range' && !scope.includes(path)) return false
      if (!terms[0]) return true
      const row = searchKey(
        [
          path.name,
          path.how,
          ...path.ids.map((id) => bySkill[id].name),
          ...[f, other].flatMap((file) => [
            caseReadingTitle(file),
            file.setup,
            ...file.tasks.flatMap((q) => [q.text, q.s.name]),
          ]),
        ].join(' ')
      )
      return terms.every((x) => row.includes(x))
    })
    visible.sort((a, b) => Number(scope.includes(b)) - Number(scope.includes(a)) || a.i - b.i)
    $('caseCount').textContent = visible.length + ' 个专题'
    $('caseList').innerHTML = visible.length
      ? `<div class="case-grid">${visible.map(card).join('')}</div>`
      : caseSelection[sub] === 'range' && !scope.length
        ? blank(
            '当前进度还没覆盖完整专题',
            `学习范围为${rangeName(sub, currentScope())}。也可提前浏览全部综合题。`,
            '查看全部',
            'filterCases:reset'
          )
        : blank('没有符合条件的专题', '试试其他关键词或放宽筛选条件。', '查看全部', 'filterCases:reset')
  }
  $('caseQuery').oninput = draw
  draw()
}
handlers.filterCases = (key) => {
  if (key === 'reset') caseQuery[ss()] = ''
  caseSelection[ss()] = key === 'reset' ? 'all' : key
  caseCatalogue()
}
function caseHandout(file, r) {
  let key = false
  const order = pairOrders[r.seed]
  const prompts = file.tasks
    .map(
      (q, j) => `
   <section class="case-print-q"><h3>（${j + 1}）${esc(q.text)} <small>（${q.marks} 分${q.rounding ? '，' + esc(q.rounding) : ''}）</small></h3>
    ${!j ? choiceList(q, order) : j === 3 ? '<div class="writing-area"></div>' : `<p>___________________　${esc(q.unit)}</p>`}
    </section>`
    )
    .join('')
  const solutions = () =>
    file.tasks
      .map(
        (q, j) => `
   <section class="sheet-solution case-print-model">
    ${caseImage(file, j, 3)}
    <div><h3>（${j + 1}）${esc(q.s.name)}　${q.marks} 分</h3>
    <div class="sheet-answer">${j === 0 ? 'ABC'[order.indexOf(0)] + '　' : ''}${caseAnswerText(q)}</div>
    <p>${esc(q.solution)}</p></div></section>`
      )
      .join('')
  const show = () => {
    paperPreview(
      '综合题 · 纸笔练习',
      subjects[file.sub] + '综合题 · ' + file.code.slice(1) + (file.alt ? 'B' : 'A'),
      `<div class="case-print"><h2>${esc(caseReadingTitle(file))}</h2><p class="sheet-student">姓名　____________　　　　用时　________　　　　得分　______ / 12</p>
    <p>${esc(file.setup)}</p>${caseImage(file)}${prompts}
    ${key ? `<div class="sheet-answers"><h2>参考答案与评分要点 <small>${subjects[file.sub]} · ${file.id.slice(1).toUpperCase()}　${esc(caseReadingTitle(file))}</small></h2>${solutions()}<div class="case-print-trail"><b>串起四问</b><p>${esc(caseTrail(file))}</p></div><footer>前 3 问按结果核对，第 4 问每个要点 1 分，等效推理也可计分。分值仅供本次练习使用。</footer></div>` : ''}</div>`,
      r.status === 'done'
        ? `<label class="toggle"><input type="checkbox" id="includeKey" ${key ? 'checked' : ''}>另附解析页</label>`
        : '<small>交卷并完成自评后可另附解析。</small>'
    )
    keepStudyMeasures($('modal').querySelector('.case-print'))
    if ($('includeKey'))
      $('includeKey').onchange = (e) => {
        key = e.target.checked
        show()
        $('includeKey').focus({ preventScroll: true })
      }
  }
  show()
}
handlers.printCase = () => {
  if (liveCase) caseHandout(liveCase.file, liveCase.r)
}
pages.cases = (sub, id) => {
  const file = caseFiles[id]
  if (file?.sub === ss()) showCase(file)
  else caseCatalogue()
}
;
// case-study.js
'use strict'
function caseReview(file, r) {
  const score = caseScore(file, r),
    alone = caseScore(file, r, true),
    pairs = file.tasks.map((q, i) => ({ q, i, points: partScore(q, r) }))
  const improve = pairs.find(({ q, i, points }) => points !== q.marks || r.help & (1 << i))
  const next = caseFiles[file.code + (file.alt ? 'a' : 'b')]
  const other = db.cases[next.id]
  const reviewed = other?.rounds
    ? `另一题最高 ${other.best} 分`
    : `另一题${r.completed + 3 > today() ? '将于 ' + dayStamp(r.completed + 3) + ' 提醒' : '已到复习日'}`
  return `<section class="case-outcome surface" id="caseReport" tabindex="-1">
     <div class="case-summary"><div><small>本次得分</small><div><strong>${score}</strong> / 12</div></div>
     <div><h2>${improve ? '再看第 ' + (improve.i + 1) + ' 问 · ' + esc(improve.q.s.name) : '四问都独立完成了'}</h2>
     <p>未用提示得 ${alone} 分　·　用时 ${caseElapsed(r)}　·　最高 ${r.best} 分${reviewed ? '　·　' + reviewed : ''}</p></div></div>
     <div class="case-scores">${pairs.map(({ q, i, points }) => btn(`<span>${i + 1}　${caseSteps[i]}${r.flags & (1 << i) ? ' ' + icon('flag', 13) : ''}</span><b>${points} / ${q.marks}</b><small>${r.help & (1 << i) ? '用过提示　' : ''}${elapsed(r.times[i] / 1000)}</small>`, 'caseGo:' + i, (q.marks === points && !(r.help & (1 << i)) ? 'good' : 'lost') + (r.pos === i ? ' current' : ''), 'aria-label="回看第 ' + (i + 1) + ' 问，得 ' + points + ' 分"')).join('')}</div>
     <div class="case-end"><div><div class="case-row"><small>解题顺序</small>${btn(icon('sheet', 16) + '四问连看', 'caseTrace', 'text case-trace-open')}</div><p>${esc(caseTrail(file))}</p></div>
       <div class="actions">${btn(icon('repeat', 16) + '重做', 'caseAgain', 'text')}${r.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : ''}${action(other?.status === 'done' ? '对照另一题' : hasCaseWork(other) ? '继续另一题' : file.alt ? '分步跟练' : '换条件再练', casePath(next))}</div></div>
    </section>`
}
// 参考结果按题设保留末尾的零，原始答案仍用于评分，作答记录保留学生的写法。
function caseAnswerText(q) {
  if (q.type !== 'number' || !Number.isInteger(q.decimals)) return answerText(q)
  return answerText({ ...q, ans: q.ans.toFixed(q.decimals) })
}
function caseResponse(q, r) {
  const v = r.draft[q.key]
  return q.type === 'pick'
    ? q.ans[v] || '未选'
    : q.type === 'number'
      ? v?.trim()
        ? v.trim() + (q.unit && !v.trim().endsWith(q.unit) ? ' ' + q.unit : '')
        : '未填'
      : v?.trim() || (r.paper ? '纸上作答' : '未作答')
}
function caseMenu(file, r) {
  return file.tasks
    .map((q, i) => {
      const checked = r.checked & (1 << i),
        flagged = r.flags & (1 << i)
      // 跳问确认后，分数、颜色和读屏标签都要等前问确认后再揭示。
      let level = '',
        label = `${q.marks} 分`
      if (caseStudyOpen(r, i)) {
        const marks = partScore(q, r)
        level = marks === q.marks ? 'good' : 'lost'
        label = `${marks} / ${q.marks} 分`
      } else if (checked) label = '已确认'
      else if (caseAnswered(q, r)) {
        level = 'filled'
        label = '已答'
      }
      return btn(
        `<b>${i + 1}　${caseSteps[i]}</b><small>${flagged ? icon('flag', 12) : ''}${label}</small>`,
        'caseGo:' + i,
        level + (i === r.pos ? ' current' : ''),
        `aria-label="第 ${i + 1} 问，${caseSteps[i]}，${label}${flagged ? '，已标记' : ''}" ${i === r.pos ? 'aria-current="step"' : ''}`
      )
    })
    .join('')
}
function caseBacklog(file, r) {
  if (!r.pos) return ''
  const rows = file.tasks
    .slice(0, r.pos)
    .map((q, i) => {
      const spot = caseStudyOpen(r, i),
        answer = caseResponse(q, r)
      return `<div><span>${i + 1}</span><p><b>${esc(spot ? caseThreads[file.code][i] : caseSteps[i])}</b>　${esc(answer)}</p>${spot && partScore(q, r) !== q.marks ? `<small>核对后　${caseAnswerText(q)}</small>` : ''}</div>`
    })
    .join('')
  return `<details class="case-recall"${r.pos >= 2 ? ' open' : ''}><summary>前面写了什么${icon('down', 15)}</summary>${rows}</details>`
}
function caseFeedback(file, r) {
  const i = r.pos
  if (!caseStudyOpen(r)) {
    const pending = file.tasks.findIndex((_, j) => j < i && !(r.checked & (1 << j)))
    return `<div id="caseReply" tabindex="-1" class="case-pending">
      <b>已确认本问</b>
      <p>请先完成第 ${pending + 1} 问。前面各问都确认后，即可查看本问得分和解析。</p></div>`
  }
  const q = file.tasks[i],
    marks = partScore(q, r),
    full = marks === q.marks
  return `<div id="caseReply" tabindex="-1" class="${full ? 'hit' : 'revise'}">
    <div class="case-row"><b>${icon(full ? 'check' : 'pen', 17)}${full ? '这一步正确' : q.type === 'written' ? '对照评分点' : '回看这一步'}</b>
    <small>${marks} / ${q.marks} 分${r.help & (1 << i) ? '　·　用过提示' : ''}</small></div>
    ${q.type === 'number' ? `<div class="case-result">参考结果　<b>${caseAnswerText(q)}</b></div>` : ''}
    <p>${esc(q.solution)}</p>${btn(icon('sheet', 16) + '看本问推导图', 'caseProof', 'text case-proof')}</div>
    <div class="case-links">${btn(icon('book', 16) + esc(q.s.name), 'go:lesson/' + q.s.id, 'text')}${pairDoorSmall(q)}${journalButton(file.id)}</div>`
}
function pairDoorSmall(q) {
  return comparisons[q.s.id]
    ? btn('真题对读' + icon('right', 15), 'go:pairs/' + q.s.sub + '/' + q.s.id, 'text')
    : ''
}
function caseMode(file, r) {
  if (r.status === 'done') return ''
  if (r.status === 'mark')
    return `<div class="case-state"><span>${icon('pen', 17)}自评</span>作答已锁定，按第四问的 4 个得分点核对。</div>`
  const coached = r.mode === 'coach'
  const desc = coached ? '每问可以看提示，按顺序确认后查看解析。' : '四问都能改答，整题提交后再看解析。'
  const buttons = [
    ['coach', '分步练'],
    ['exam', '独立练'],
  ]
    .map(([k, label]) =>
      btn(label, 'caseMode:' + k, k === r.mode ? 'active' : '', `aria-pressed="${k === r.mode}"`)
    )
    .join('')
  const fixed = r.checked || r.help
  return `<div class="case-state">${fixed ? '<span>' + icon('book', 15) + '分步练</span>' : `<div class="segments">${buttons}</div>`}<small>${desc}</small>
   <span class="case-clock">${icon('time', 16)}<span id="caseClock">${caseElapsed(r)}</span></span></div>`
}
function caseActions(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    mark = r.status === 'mark'
  if (mark)
    return `<div class="case-actions">${btn('确认自评' + icon('check', 16), 'caseConfirmMark', 'btn primary')}</div>`
  const locked = r.checked & (1 << i),
    done = r.status === 'done'
  const prev = i > 0 ? btn(icon('back', 16) + '上一问', 'caseGo:' + (i - 1), 'text muted') : ''
  const next = btn('下一问' + icon('arrow', 16), 'caseGo:' + (i + 1), 'btn')
  if (done)
    return `<div class="case-actions">${prev}${btn('查看总分', 'caseTop', 'text')}${i < 3 ? next : ''}</div>`
  if (locked) {
    const pending = file.tasks.findIndex((_, j) => j < i && !(r.checked & (1 << j)))
    const onward =
      pending < 0
        ? action('继续作答', 'caseNext')
        : action('去第 ' + (pending + 1) + ' 问', 'caseGo:' + pending)
    return `<div class="case-actions">${prev}${onward}</div>`
  }
  if (r.mode === 'exam')
    return `<div class="case-actions">${prev}${i < 3 ? btn('检查交卷', 'caseSubmit', 'text') + action('下一问', 'caseGo:' + (i + 1)) : action('检查交卷', 'caseSubmit')}</div>`
  return `<div class="case-actions">${r.help & (1 << i) ? '' : btn(icon('bulb', 17) + '给点提示', 'caseClue', 'text')}${action(q.type === 'written' ? '核对得分点' : '确认答案', 'caseLock')}</div>`
}
function caseClueText(file, r) {
  // 跳问时，先保留对前问的判断，避免从后续提示反推出功的正负或缩合产物。
  if (file.code === 'P05' && r.pos === 1 && !(r.checked & 1))
    return '把入射前的加速区单独画出。先判断电场做功的正负，再用题给比荷联系电压和速率。'
  if (file.code === 'C09' && r.pos === 2 && !(r.checked & 1))
    return '先用第一问判断缩合时脱去什么，再按第二问的连接次数核算质量。'
  return file.tasks[r.pos].hint
}
function casePrompt(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    locked = !!(r.checked & (1 << i)),
    mask = 1 << i
  const mark = r.status === 'mark'
  const editable = r.status === 'solve' && !locked
  const waiting = locked && !caseStudyOpen(r)
  const answer =
    q.type === 'written' && waiting
      ? '<div class="written"><label for="answer">你的作答</label><textarea id="answer" readonly>' +
        esc(r.draft[q.key] || '') +
        '</textarea></div>'
      : q.type === 'pick'
        ? probeOptions({ options: q.ans }, pairOrders[r.seed])
        : entry({ ...r, revealed: { [q.key]: mark } }, q, locked ? { points: r.marked[q.key] || [] } : null)
  return `<div class="case-current">
    ${r.status === 'solve' ? `<div id="caseMenu" class="case-menu">${caseMenu(file, r)}</div>` : ''}
    <section class="surface case-work" id="caseQuestion" tabindex="-1">
     <div class="case-row"><b>第 ${i + 1} 问 · ${label(q)}</b>${btn(icon('sheet', 15) + '材料', 'casePeek', 'text case-peek')}
      ${editable ? btn(icon('flag', 15) + (r.flags & mask ? '已标记' : '标记'), 'caseFlag', 'text case-flag', `aria-pressed="${!!(r.flags & mask)}"`) : waiting ? '' : `<small>${q.marks} 分</small>`}
     </div>
     <h2>${esc(q.text)}</h2>
     ${!locked && r.help & mask ? `<div class="case-hint" role="status">${icon('bulb', 18)}<p>${esc(caseClueText(file, r))}</p></div>` : ''}
     ${answer}
     ${q.type === 'written' && editable ? `<label class="toggle case-paper"><input type="checkbox" id="caseOnPaper" ${r.paper ? 'checked' : ''}>已在纸上或草稿区作答</label>` : ''}
     ${locked ? caseFeedback(file, r) : ''}
     ${caseActions(file, r)}
    </section>
    </div>`
}
function caseLayout(file, r) {
  return `<div class="lessontrail">${btn(icon('back', 16) + '全部综合题', 'go:cases/' + file.sub, 'text muted')}${btn(icon('sheet', 16) + '纸笔练习', 'printCase', 'text')}</div>
    <div class="case-title">${pixelArt(file.tasks[0].s.code, 43)}<div><small>${esc(links[file.i].name)}　/　${file.code.slice(1)}${file.alt ? 'B' : 'A'}</small><h1>${esc(caseReadingTitle(file))}</h1></div></div>
    ${caseMode(file, r)}${r.status === 'done' ? caseReview(file, r) : ''}
    <div class="case-desk">
     <section class="surface case-reference" id="caseRef">
      <div class="case-row"><h2>共用材料</h2>${btn(icon('pen', 16) + '草稿纸', 'caseScratch', 'text')}</div>
      <p>${esc(file.setup)}</p>
      ${caseStudyPanel(file, r)}
      ${caseBacklog(file, r)}
     </section>${casePrompt(file, r)}
    </div>`
}
function focusCase(id, force = false) {
  const el = $(id)
  if (!el) return
  const box = el.getBoundingClientRect()
  el.focus({ preventScroll: true })
  if (force || box.top < 75 || box.bottom > innerHeight - 12) el.scrollIntoView({ block: 'start' })
}
function paintCase(focus = '') {
  if (!liveCase) return
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  $('app').innerHTML = caseLayout(file, r)
  keepStudyMeasures($('app'))
  function update() {
    saveCase()
    if ($('caseMenu')) $('caseMenu').innerHTML = caseMenu(file, r)
  }
  if (q.type === 'pick') {
    const group = $('caseQuestion')
    const buttons = Array.from(group.querySelectorAll('[data-forecast]'))
    const select = () =>
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.forecast === r.draft[q.key])))
    select()
    if (r.checked & 1) markForecast(group, { options: q.ans, key: 0 }, r.draft[q.key])
    else
      for (const button of buttons)
        button.onclick = () => {
          r.draft[q.key] = +button.dataset.forecast
          select()
          update()
        }
  } else if (!(r.checked & (1 << r.pos))) {
    wireAnswers(r, q, update)
    if ($('caseOnPaper'))
      $('caseOnPaper').onchange = (e) => {
        r.paper = e.target.checked
        update()
      }
  }
  casePlay()
  if (focus) focusCase(focus)
}
function showCase(file) {
  document.title = plainMath(caseReadingTitle(file)) + ' · 跨章综合题 · 理化岛'
  const r = db.cases[file.id] || blankCase(file)
  // 旧版允许跳到第四问直接自评。恢复时保留草稿，先完成前三问再显示评分点。
  if (r.status === 'mark' && !caseStudyOpen(r, 2)) r.status = 'solve'
  liveCase = { file, r, at: 0 }
  paintCase()
}
function caseMove(i, focus = true, stage) {
  if (!liveCase || ![0, 1, 2, 3].includes(i) || liveCase.r.status === 'mark') return
  casePause()
  liveCase.r.pos = i
  if (liveCase.r.status === 'done' && [1, 2, 3].includes(stage)) rememberCaseView(liveCase.r, stage)
  saveCase()
  paintCase(focus ? 'caseQuestion' : '')
}
handlers.caseGo = (k) => caseMove(+k)
handlers.caseNext = () => {
  const r = liveCase.r
  for (let step = 1; step <= 4; step++) {
    const j = (r.pos + step) % 4
    if (!(r.checked & (1 << j))) return caseMove(j)
  }
}
handlers.caseTop = () => focusCase('caseReport', true)
handlers.caseMode = (k) => {
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked || r.help || k === r.mode) return
  r.mode = k
  saveCase()
  paintCase()
}
handlers.caseFlag = () => {
  const { r } = liveCase
  r.flags ^= 1 << r.pos
  saveCase()
  paintCase()
  document.querySelector('.case-flag')?.focus({ preventScroll: true })
}
handlers.caseClue = () => {
  const { r } = liveCase
  if (r.mode !== 'coach' || r.status !== 'solve') return
  r.help |= 1 << r.pos
  saveCase()
  paintCase('caseQuestion')
}
handlers.caseProof = () => {
  if (!liveCase || !caseStudyOpen(liveCase.r)) return
  const plate = $('caseRef').querySelector('.study-plate')
  const proof = plate.querySelector('[data-act="studyLayer:3"]')
  if (!proof) return
  proof.click()
  if (matchMedia('(max-width:820px)').matches) {
    handlers.casePeek()
    const current = $('modal').querySelector('.study-plate')
    current.scrollIntoView({ block: 'center' })
    current.querySelector('[aria-current="step"]').focus({ preventScroll: true })
    return
  }
  plate.scrollIntoView({ block: 'center' })
  plate.querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
handlers.casePeek = () => {
  if (!liveCase) return
  const { file, r } = liveCase
  pop(
    '第 ' + (r.pos + 1) + ' 问 · 共用材料',
    `<section class="case-reference case-peek-ref"><p>${esc(file.setup)}</p>${caseStudyPanel(file, r)}${caseBacklog(file, r)}<div class="case-actions">${btn('草稿纸', 'caseScratch', 'text')}${btn('返回本问', 'close', 'btn primary')}</div></section>`
  )
  keepStudyMeasures($('modal'))
  carrySites($('caseRef'), $('modal'))
}
handlers.caseScratch = () =>
  showDrawing(
    document.querySelector('#modal[open] .case-peek-ref .artboard svg') ||
      document.querySelector('#caseRef .artboard svg'),
    'grid'
  )
handlers.caseLock = () => {
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  if (r.mode !== 'coach' || r.status !== 'solve' || r.checked & (1 << r.pos)) return
  // 末问的评分点常直接包含前问的数值。允许跳问写草稿，确认前面三问后再核分。
  if (r.pos === 3 && !caseStudyOpen(r, 2)) {
    const pending = file.tasks.findIndex((_, j) => !(r.checked & (1 << j)))
    pop(
      '先核对前面的作答',
      `<p>第四问的评分点会用到前面的结果。已写下的内容会保留，确认前三问后再回来核分。</p>
      <div class="actions">${btn('继续写', 'close', 'text')}${action('去第 ' + (pending + 1) + ' 问', 'caseEdit:' + pending)}</div>`
    )
    return
  }
  if (q.type === 'number' && r.draft[q.key]?.trim() && !numberMessage(q, true)) {
    $('answer').focus()
    return
  }
  if (!caseAnswered(q, r)) {
    const skip = r.pos && !caseStudyOpen(r, r.pos - 1) ? '确认跳过' : '跳过并看解析'
    pop(
      '还没写下答案',
      `<p>${q.type === 'written' ? '如果已在纸上推导，勾选「已在纸上或草稿区作答」后按步骤自评。' : '可以先看提示，或把这一步留到最后再做。'}</p><div class="actions">${btn(skip, 'caseSkip', 'btn')}${action('继续作答', 'close')}</div>`
    )
    return
  }
  casePause()
  if (r.pos === 3) r.status = 'mark'
  else caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : r.status === 'mark' ? 'caseQuestion' : 'caseReply')
}
handlers.caseSkip = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'coach' || r.checked & (1 << r.pos)) return
  closePop()
  casePause()
  caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseSubmit = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  const invalid = file.tasks.findIndex(
    (q) => q.type === 'number' && r.draft[q.key]?.trim() && !caseAnswered(q, r)
  )
  if (invalid !== -1) {
    caseMove(invalid)
    numberMessage(file.tasks[invalid], true)
    $('answer').focus()
    return
  }
  const missing = file.tasks.filter((q) => !caseAnswered(q, r))
  pop(
    '检查四问',
    `<p>${missing.length ? '还有 ' + missing.length + ' 问未作答，空白按零分计。' : '四问均已作答。'}确认后锁定答案，第四问按得分点自评。</p>
    <div class="case-prefinal">${file.tasks.map((q, j) => btn(`<span>${j + 1}</span><span>${esc(caseResponse(q, r))}</span>${r.flags & (1 << j) ? icon('flag', 16) : ''}${icon('right', 16)}`, 'caseEdit:' + j, 'case-line')).join('')}</div>
   <div class="actions">${btn('返回修改', 'close', 'text')}${action('确认交卷', 'caseFinish')}</div>`
  )
}
handlers.caseEdit = (i) => {
  closePop()
  caseMove(+i)
}
handlers.caseFinish = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  casePause()
  closePop()
  for (let i = 0; i < 3; i++) caseLock(file, r, i)
  r.pos = 3
  if (caseAnswered(file.tasks[3], r)) r.status = 'mark'
  else caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'mark' ? 'caseQuestion' : 'caseReport')
}
handlers.caseConfirmMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  if (!r.marked[file.tasks[3].key]?.length) {
    pop(
      '第四问计 0 分',
      `<p>还没有勾选要点。等价推导同样可以计分。</p><div class="actions">${btn('再核对一下', 'close', 'text')}${action('确认 0 分', 'caseSaveMark')}</div>`
    )
    return
  }
  handlers.caseSaveMark()
}
handlers.caseSaveMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  closePop()
  r.status = 'solve'
  caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseAgain = () => {
  pop(
    '重做这道综合题',
    `<p>本次作答和草稿会被替换。保留最高分、完成次数、笔记和待订正项。</p><div class="actions">${btn('返回复盘', 'close', 'text')}${btn('分步练', 'resetCase:coach', 'btn')}${action('独立练', 'resetCase:exam')}</div>`
  )
}
handlers.resetCase = (mode) => {
  if (!liveCase || liveCase.r.status !== 'done') return
  closePop()
  const { file, r } = liveCase
  liveCase.r = blankCase(file, r)
  liveCase.r.mode = mode
  saveCase()
  paintCase()
  window.scrollTo(0, 0)
}
document.addEventListener('keydown', (e) => {
  if (
    !liveCase ||
    $('modal').open ||
    e.repeat ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey
  )
    return
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked & (1 << r.pos)) return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    if (r.mode === 'coach') handlers.caseLock()
    else if (numberMessage(liveCase.file.tasks[r.pos], true)) caseMove(r.pos + 1)
    return
  }
  if (e.target.closest('input,textarea,select,a,summary')) return
  const k = e.key.toUpperCase()
  if (!r.pos && /^[ABC123]$/.test(k)) {
    e.preventDefault()
    const i = 'ABC'.includes(k) ? 'ABC'.indexOf(k) : Number(k) - 1
    $('caseQuestion').querySelectorAll('[data-forecast]')[i].click()
  }
})
;
// worksheets.js
'use strict'
// One stable order per worksheet. Re-opening the key can never reshuffle the letters.
function choiceList(q, order) {
  if (q.type !== 'pick') return ''
  return `<ol class="sheet-options" type="A">${order.map((i) => `<li>${esc(q.ans[i])}</li>`).join('')}</ol>`
}
function sheetOrder(q, r) {
  if (q.type !== 'pick') return []
  const choices = r?.order?.[q.key]
  if (
    Array.isArray(choices) &&
    choices.length === q.ans.length &&
    new Set(choices).size === choices.length &&
    choices.every((n) => Number.isInteger(n) && q.ans[n] !== undefined)
  )
    return choices
  const indices = q.ans.map((_, j) => j)
  if (!r) return shuffle(indices)
  // Earlier releases stored the answer text but no permutation. Rebuild a stable order for that report.
  let seed = r.date % 2147483647
  for (const c of q.key) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647
    const j = Math.abs(seed) % (i + 1)
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}
function worksheet(questions, title, includeAnswers = false, r = null) {
  const list = questions.filter(Boolean).map((q, i) => ({ q, n: i + 1, order: sheetOrder(q, r) }))
  if (!list.length) {
    toast('先选择题目。')
    return
  }
  const problems = list
    .map(
      ({ q, n, order }) => `<section class="sheet-item" data-number="${n}">
   <h3><b>${n}.</b> ${esc(q.text)}</h3>
   ${diagram(q)}
   ${q.type === 'pick' ? choiceList(q, order) : q.type === 'number' ? `<p class="number-gap">结果　________________　${esc(q.unit)}</p>` : '<div class="writing-area"></div>'}
   </section>`
    )
    .join('')
  const solutions = list
    .map(
      ({ q, n, order }) => `<section class="sheet-solution">
     <h3>${n}.　${esc(q.s.name)}</h3>
     <div class="sheet-answer">${q.type === 'pick' ? 'ABCD'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
     <p>${esc(q.solution)}</p>
     <small>再检查　${esc(q.s.trap)}</small></section>`
    )
    .join('')
  const topic = subjects[ss()] + ' · ' + list.length + ' 题'
  function preview() {
    paperPreview(
      '纸笔练习',
      topic,
      `
      <h2>${esc(title)}</h2><p class="sheet-student">姓名　__________　　　　用时　__________　　　　独立完成　__________ 题</p>
      ${problems}
      ${includeAnswers ? `<div class="sheet-answers"><h2>参考答案与解析</h2>${solutions}</div>` : ''}`,
      `<label class="toggle"><input type="checkbox" id="includeKey" ${includeAnswers ? 'checked' : ''}>另附解析页</label>`
    )
    $('includeKey').onchange = (e) => {
      includeAnswers = e.target.checked
      preview()
      $('includeKey').focus({ preventScroll: true })
    }
  }
  preview()
}
handlers.printReport = (date, subset) => {
  const r = db.reports.find((x) => x.date == date && x.sub === ss())
  if (!r) return
  const selected =
    subset === 'gaps'
      ? reportGaps(r)
      : r.keys.filter((k) =>
          subset === 'marked' ? r.flags?.includes(k) : subset !== 'weak' || !reportGood(r.results[k])
        )
  if (subset === 'duration') selected.sort((a, b) => r.results[b].time - r.results[a].time)
  const suffix = { gaps: ' · 待补练', weak: ' · 订正练习', marked: ' · 标记题' }
  worksheet(
    selected.map((k) => questions[k]),
    r.name + (suffix[subset] || ''),
    false,
    r
  )
}
