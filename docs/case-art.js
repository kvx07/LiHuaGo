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
