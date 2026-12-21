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
