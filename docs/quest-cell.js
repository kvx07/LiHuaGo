'use strict'
// The same displacement reaction, first in one beaker and then in two half-cells.
// All quantities and diagrams below describe discharge. No competing reactions.
;(() => {
  const observe = {
    title: '红色的铜从哪里来',
    lead: '把一小块锌片浸入硫酸铜溶液。过了一会儿，锌片表面析出红色的铜，溶液的蓝色变浅。',
    figure: (i, done) => trialFigure(done),
    steps: [
      {
        prompt: '如果用这个反应供电，哪种粒子要从外电路接收电子？',
        options: [
          String.raw`溶液中的 $\ce{Cu^2+}$`,
          String.raw`锌片中的 $\ce{Zn}$ 原子`,
          String.raw`溶液中的 $\ce{SO4^2-}$`,
        ],
        hints: [
          '盯住新析出的红色固体。反应前，铜元素在哪儿？',
          String.raw`原来溶液中的 $\ce{Cu^2+}$ 变成了电中性的铜原子。`,
          '电子带负电。带两个单位正电荷的离子变成中性原子，需要得到还是失去电子？',
        ],
        feedback: [
          '铜元素的化合价从 +2 降到 0。每个铜离子得到两个电子。',
          String.raw`锌片溶解时，锌原子变为 $\ce{Zn^2+}$。形成带正电的离子时，锌失去了电子。`,
          '蓝色变浅，说明溶液中的铜离子减少。硫酸根离子在这个反应中没有得失电子。',
        ],
        why: String.raw`直接接触时，$\ce{Cu^2+}$ 在锌片表面就能得到电子，电子不必经过用电器。试着把锌和铜离子分开，让电子绕道去做功。`,
      },
    ],
  }

  const operate = {
    title: '让岸边的信号灯闪起来',
    lead: '用锌和铜离子的反应组装一节原电池。信号器能升压、储能，接反时会自动切断电路。',
    mount,
  }

  const discover = {
    title: '有了导线，为什么还要盐桥',
    lead: '两支电极始终通过电流表相连。保持其他条件相同，只改变两杯溶液之间的连接，等指针稳定后再比较。',
    figure: (i, done) => (i ? balanceFigure(done) : testFigure(done)),
    steps: [
      {
        prompt: '玻璃棒和盐桥都能跨过杯沿。为什么只有装上盐桥才能维持电流？',
        options: [
          '盐桥里有能移动的离子，可以补偿两杯溶液中电荷的变化',
          '盐桥把锌片放出的电子直接送进右杯溶液',
          '盐桥提供铜离子，使铜极附近的蓝色保持不变',
        ],
        hints: [
          '三次实验中，金属导线都接好了。缺少的是两杯溶液之间的通路。',
          String.raw`盐桥的凝胶里含有 $\ce{KNO3}$，有能移动的 $\ce{K+}$ 和 $\ce{NO3-}$。`,
          '金属靠自由电子导电。电解质溶液中，哪些带电粒子能定向移动？',
        ],
        feedback: [
          '离子在盐桥中定向移动，构成内电路的一部分。',
          '电子沿金属导线传递。盐桥里没有让自由电子穿过两杯溶液的金属通路。',
          String.raw`盐桥里装的是硝酸钾，不能补充 $\ce{Cu^2+}$。随着放电，右杯的蓝色会变浅。`,
        ],
        why: '若两杯间没有离子通路，电荷稍有积累就会阻碍电子继续转移，电流很快趋近于零。单液原电池中，两极浸在同一份电解质溶液里，可以不用盐桥。',
      },
      {
        prompt: String.raw`放电时，$\ce{KNO3}$ 盐桥里的两种离子主要向哪边迁移？`,
        options: [
          String.raw`$\ce{NO3-}$ 向锌极，$\ce{K+}$ 向铜极`,
          String.raw`$\ce{NO3-}$ 向铜极，$\ce{K+}$ 向锌极`,
          String.raw`两种离子都向 $\ce{Cu^2+}$ 浓度降低的一侧`,
        ],
        hints: [
          '暂时不考虑盐桥。锌片溶解和铜离子消耗，分别使哪杯溶液里的正电荷增加、哪杯减少？',
          String.raw`左杯生成 $\ce{Zn^2+}$，右杯消耗 $\ce{Cu^2+}$。两杯中的硫酸根离子都没有参加电极反应。`,
          '要维持电中性，产生阳离子的一侧需要补入负电荷，消耗阳离子的一侧需要补入正电荷。',
        ],
        feedback: [
          '左侧生成锌离子，阴离子向左迁移。右侧消耗铜离子，阳离子向右迁移。',
          String.raw`若再把 $\ce{K+}$ 送到产生 $\ce{Zn^2+}$ 的一侧，这边溶液的正电荷会更多。`,
          '右杯少的是正电荷。若等量移入两种一价离子，正、负电荷正好相抵，不能补偿这种变化。',
        ],
        why: '判断离子流向，先看电极反应使附近溶液增加或减少哪种电荷。电极的正、负号表示两极电势的相对高低。两杯溶液整体都保持近似电中性。',
      },
    ],
  }

  const derive = {
    title: '从电子守恒推出两极的质量变化',
    lead: '只考虑锌被氧化、铜离子被还原这一对反应。把电极反应式写出来，检查原子数和电荷是否分别守恒。',
    figure: (i, done) => (i < 2 ? electrodeFigure(i, done) : countingFigure(done)),
    steps: [
      {
        prompt: String.raw`锌原子进入溶液成为 $\ce{Zn^2+}$。锌极的反应式和极性应怎样写？`,
        options: [
          String.raw`负极，$\ce{Zn -> Zn^2+ + 2e-}$`,
          String.raw`正极，$\ce{Zn -> Zn^2+ + 2e-}$`,
          String.raw`负极，$\ce{Zn^2+ + 2e- -> Zn}$`,
        ],
        hints: [
          '锌片变薄。反应式左边应是锌原子，还是溶液中的锌离子？',
          String.raw`一个锌原子电中性，生成的 $\ce{Zn^2+}$ 带两个单位正电荷。把失去的电子写在生成物一边。`,
          '放电时，向外电路提供电子的电极是负极。',
        ],
        feedback: [
          '锌失去电子，发生氧化反应。式子右边的总电荷为零，与左边相等。',
          '反应式正确。电子从锌片进入外电路，放电时提供电子的这一极是负极。',
          '你写的是锌离子得到电子、析出锌的过程。这会使锌片增重，与观察相反。',
        ],
        why: String.raw`锌的化合价由 $0$ 升到 $+2$。试题中也常写成 $\ce{Zn - 2e- -> Zn^2+}$。两种写法都表示每个锌原子失去两个电子。`,
      },
      {
        prompt: '电子沿导线到达铜片。铜片增重，铜极上发生了什么反应？',
        options: [
          String.raw`$\ce{Cu^2+ + 2e- -> Cu}$`,
          String.raw`$\ce{Cu -> Cu^2+ + 2e-}$`,
          String.raw`$\ce{Cu^2+ + e- -> Cu}$`,
        ],
        hints: [
          '蓝色变浅说明溶液中的铜离子被消耗。铜片增加的质量来自析出的铜。',
          '在得到电子的反应中，把电子放在反应物一边。',
          String.raw`式子右边的 $\ce{Cu}$ 不带电。左边要用多少个电子抵消 $\ce{Cu^2+}$ 所带的电荷？`,
        ],
        feedback: [
          '铜离子在铜片表面得到两个电子，发生还原反应。铜片是正极。',
          '这个反应会消耗铜片，并使蓝色加深。这里铜片上有新的铜析出。',
          '检查电荷。一个铜离子只得到一个电子，净电荷仍为 +1。',
        ],
        why: String.raw`铜片导电，真正得到电子的是溶液中的 $\ce{Cu^2+}$。两式相加，消去电子，得到总反应 $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$。原电池把自发氧化还原反应释放的部分化学能转化为电能。`,
      },
      {
        prompt: String.raw`锌铜原电池按 $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ 放电，析出的铜全部附着在铜片上。若锌片减轻 $0.65\ \mathrm{g}$，铜片增重多少？取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Cu})=64\ \mathrm{g/mol}$。`,
        answer: 0.64,
        unit: 'g',
        hints: [
          '先把锌片减少的质量除以锌的摩尔质量。',
          String.raw`$1\ \mathrm{mol}$ 锌失去 $2\ \mathrm{mol}$ 电子。这些电子能让多少摩尔铜离子变成铜？`,
          String.raw`两式中电子的系数相同。先用 $0.65\div 65$ 求析出铜的物质的量，再乘以铜的摩尔质量。`,
        ],
        feedback: '电子得失数相等，消耗的锌和析出的铜物质的量也相等。注意两种金属的摩尔质量不同。',
        why: String.raw`消耗 $0.010\ \mathrm{mol}$ 锌，转移 $0.020\ \mathrm{mol}$ 电子，析出 $0.010\ \mathrm{mol}$ 铜。铜片增重 $0.010\times64\ \mathrm{g}=0.64\ \mathrm{g}$。若有锌直接与其他物质反应，就要扣除这部分锌。`,
      },
    ],
  }

  const guide = {
    title: '换电极、换位置，判据还成立吗',
    lead: String.raw`前三问研究备用锌银电池，放电时发生 $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$。最后换一种电池，检验判断正负极的方法。`,
    figure: (i, done) => (i === 3 ? alkalineFigure(done) : silverFigure(i, done)),
    steps: [
      {
        prompt: '放电时，金属导线中电子的定向移动方向与电流方向分别怎样？',
        options: ['电子从右向左，电流从左向右', '电子从左向右，电流从右向左', '电子和电流都从右向左'],
        hints: [
          '先从总反应中找化合价升高的元素，再去图中定位它所在的电极。',
          String.raw`$\ce{Zn -> Zn^2+ + 2e-}$。锌片在图的右边。`,
          '电子从负极经外电路移向正极。金属导线中，规定的电流方向与电子定向移动的方向相反。',
        ],
        feedback: [
          '右侧锌极发生氧化，电子沿外电路移向左侧银极。',
          '试着遮住左右位置，先判断谁提供电子。这次锌片在右边。',
          '电子带负电。电流方向按正电荷定向移动的方向规定。',
        ],
        why: '先判断得失电子，再把方向标回图中。左右位置可以交换，放电时负极氧化、正极还原的关系不变。',
      },
      {
        prompt: String.raw`若有 $\ce{KCl}$ 和 $\ce{KNO3}$ 两种盐桥，已知氯化银难溶于水。选哪一种？其中的 $\ce{K+}$ 主要向哪里迁移？`,
        options: [
          String.raw`选 $\ce{KNO3}$，向左侧银极迁移`,
          String.raw`选 $\ce{KCl}$，向左侧银极迁移`,
          String.raw`选 $\ce{KNO3}$，向右侧锌极迁移`,
        ],
        hints: [
          '盐桥两端都浸在溶液里，接触处的离子可以相遇。先检查有没有干扰反应。',
          String.raw`$\ce{Ag+}$ 与 $\ce{Cl-}$ 可能在盐桥口生成沉淀。再看放电时哪侧在消耗阳离子。`,
          String.raw`$\ce{K+}$ 的迁移要能补偿 $\ce{Ag+}$ 得电子析出银带来的电荷变化。`,
        ],
        feedback: [
          '硝酸钾不干扰两极反应。左侧消耗银离子，盐桥阳离子主要向左侧迁移。',
          String.raw`离子流向判断正确。即使 $\ce{Cl-}$ 主要向锌极迁移，盐桥左端的 $\ce{Cl-}$ 仍能与 $\ce{Ag+}$ 接触。`,
          '盐桥选对了。右侧锌片溶解，溶液中正电荷有增多的趋势，再移入钾离子会怎样？',
        ],
        why: String.raw`选盐桥要检查它与两侧溶液接触时是否反应。这里要避开 $\ce{Ag+ + Cl- -> AgCl v}$。选定盐桥后，再由电极反应判断离子迁移的方向。`,
      },
      {
        prompt: String.raw`两极没有副反应，锌片减轻 $1.30\ \mathrm{g}$，析出的银全部附着在银片上。银片增重多少？取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Ag})=108\ \mathrm{g/mol}$。`,
        answer: 4.32,
        unit: 'g',
        hints: [
          '把质量换成物质的量，再读总反应中的系数。',
          String.raw`每个锌原子失去两个电子，每个 $\ce{Ag+}$ 只得到一个电子。`,
          String.raw`银片增重的数值为 $(1.30\div 65)\times 2\times 108$。`,
        ],
        feedback: '先算消耗锌的物质的量。原来一个铜离子接收的电子，现在需要几个银离子来接收？',
        why: String.raw`消耗 $0.0200\ \mathrm{mol}$ 锌，转移 $0.0400\ \mathrm{mol}$ 电子，析出 $0.0400\ \mathrm{mol}$ 银。增重 $0.0400\times108\ \mathrm{g}=4.32\ \mathrm{g}$。若题目问溶液质量变化，还要考虑离子的迁入和迁出。`,
      },
      {
        prompt: String.raw`另取镁片、铝片组成原电池，电解质为氢氧化钠溶液。放电时铝溶解生成 $\ce{[Al(OH)4]-}$，镁片表面有氢气逸出。假设镁本身不反应，哪一极是负极？`,
        options: ['铝极，铝元素的化合价升高', '镁极，金属活动性顺序中镁排在铝前', '镁极，气体一定在负极生成'],
        hints: [
          '注意电解质已经换成了碱溶液。',
          String.raw`$\ce{[Al(OH)4]-}$ 中铝元素为 $+3$ 价。铝的化合价怎样变化？`,
          '发生氧化反应的一极才是放电负极。析出氢气时，水中的氢从 +1 价变为 0 价。',
        ],
        feedback: [
          '铝由 0 价变为 +3 价，失去电子。铝极是负极。',
          '金属活动性顺序可以作参考。题设已说明，在这种介质中镁本身没有被氧化。',
          '这里的气泡是水在镁片表面得到电子产生的氢气。这是还原反应。',
        ],
        why: String.raw`在题设条件下，铝失去电子，水在镁片上发生 $\ce{2H2O + 2e- -> H2 ^ + 2OH-}$。电极材料、反应介质和实际现象都要看，不能只按金属活动性顺序判定负极。`,
      },
    ],
  }

  islandMissions['C06-2'] = {
    title: '灯塔电源室',
    brief: '组装锌铜原电池，恢复岸边的低功耗信号灯',
    intro:
      '风暴切断了岸边的电缆，返航的小艇还在等靠岸信号。电源室里留下两种金属和两杯溶液，能不能用它们发出灯光？',
    observe,
    operate,
    discover,
    derive,
    guide,
  }

  // Observation and reasoning plates. Keep the givens layer separate from each
  // solution layer, including the description a screen reader will announce.
  function plate(name, drawing, h = 204) {
    return `<div class="q-cell-plate">${fieldSvg(name, drawing, h, 360, '#fbfaf1')}</div>`
  }
  const silver = ['#2e4057', '#6b7e93', '#a9bbca', '#cddbe4', '#e4eef4', '#fff']
  const zinc = ['#233b4a', '#4a667d', '#7890a2', '#9cb3be', '#cedfe4', '#f5ffff']
  const copper = ['#603432', '#943e28', '#c35e38', '#f08f53', '#ffc383', '#fff0c3']

  function bench(y) {
    const { r, crisp, rep, ink, edge, white, shelf } = islandInk
    return crisp(
      r(17, y - 3, 326, 4, '#e3dfc8') +
        shelf(8, y, 352, 10, 'sand') +
        rep(2, (i) => {
          const x = i ? 317 : 27
          return (
            r(x, y, 16, 10, ink) +
            r(x + 1, y + 1, 14, 7, edge) +
            r(x + 1, y + 1, 14, 2, '#95b8bb') +
            r(x + 7, y + 4, 2, 2, white)
          )
        })
    )
  }
  function metal(x, y, w, h, color) {
    const { r, crisp, tint } = islandInk
    return (
      inkLab.strip(x - w / 2, y, w, h, color) +
      crisp(
        tint(0.58, r(x - w / 2 + 4, y + 3, w / 5, h - 6, color[4]) + r(x + 2, y + 4, 2, h - 9, color[4])) +
          r(x - w / 2 + 1, y + 2, w / 2, 1, color[5])
      )
    )
  }
  function trialFigure(done) {
    const { caption, t, crisp, r, rep, arrow, tag, ink, brick, blue, pine, gray, tint } = islandInk
    return plate(
      '锌片浸入蓝色的硫酸铜溶液，过一段时间，锌片表面析出红色固体，蓝色变浅。' +
        (done ? '铜离子得到电子，生成铜。' : ''),
      caption(89, 22, '刚浸入') +
        caption(271, 22, '静置一段时间') +
        bench(147) +
        rep(2, (k) => {
          const x = k ? 271 : 89
          return (
            inkLab.vessel(x, 147, 117, 86, 0.72, k ? '#b9e3f5' : '#4facdf', '', true) +
            metal(x, 36, 32, 95, zinc) +
            t(x, 55, 'Zn', ink, 15, 'middle', 700) +
            tint(0.16, r(x - 15, 86, 30, 44, '#417ba5')) +
            (k
              ? crisp(
                  rep(17, (i) => {
                    const y = 90 + 2.4 * i
                    const left = x - 15 - ((i * 7) % 5),
                      width = 32 + ((i * 5) % 6)
                    return (
                      r(left, y, width, 3, copper[1]) +
                      r(left + 2, y, width - 5, 3, copper[2]) +
                      rep(5, (j) =>
                        r(
                          left + 1 + ((8 * j + 3 * i) % 26),
                          y + ((i + j) % 2),
                          2 + ((i * j) % 6),
                          2,
                          copper[1 + ((i * 7 + j) % 4)]
                        )
                      )
                    )
                  })
                )
              : '')
          )
        }) +
        arrow(158, 97, 202, 97, gray, 2.8, 10) +
        t(89, 178, '硫酸铜溶液', blue) +
        t(271, 178, '红色固体附着', brick) +
        (done
          ? tag(180, 204, 'Cu²⁺ + 2e⁻ → Cu', pine, 15, 178, '#dcf2e7')
          : t(180, 204, '同一烧杯，溶液的蓝色变浅', ink, 14)),
      218
    )
  }

  function wire(x, u, top, bottom, color) {
    const { p } = islandInk
    const s = `M${x} ${bottom}V${top + 4}l4 -4H${u - 4}l4 4V${bottom}`
    return p(s, '#122e3b', 4) + p(s, color || '#688892', 1.5)
  }

  function meter(x, y, on) {
    const { ink, r, p, rep, panel, crisp, chip, l } = islandInk
    return (
      panel(x - 17, y - 12, 34, 26, 'slate') +
      crisp(chip(x - 13, y - 9, 26, 18, '#fff4ce', 2) + r(x - 3, y + 5, 6, 3, ink)) +
      rep(5, (j) => {
        const a = (j - 2) * 0.48
        return l(
          x + 11 * Math.sin(a),
          y + 5 - 11 * Math.cos(a),
          x + 9 * Math.sin(a),
          y + 5 - 9 * Math.cos(a),
          ink,
          1
        )
      }) +
      p(`M${x} ${y + 5}l${on ? '7 -10' : '-9 -7'}`, '#a33824', 2)
    )
  }

  function testFigure(done) {
    const { ink, edge, rep, p, caption, t, pine, tag, split, fog } = islandInk
    return plate(
      '左杯为锌片和硫酸锌溶液，右杯为铜片和硫酸铜溶液。两杯之间不连接或搭玻璃棒，指针稳定后都不偏转。搭硝酸钾盐桥，指针持续偏转。' +
        (done ? '需要离子通路。' : ''),
      split(120, 8, 147) +
        split(240, 8, 147) +
        rep(3, (i) => {
          const x = 60 + i * 120
          return (
            caption(x, 22, ['不连接', '玻璃棒', '硝酸钾盐桥'][i], i === 2 ? pine : ink) +
            wire(x - 40, x + 40, 48, 78) +
            meter(x, 48, i === 2) +
            inkLab.vessel(x - 30, 128, 40, 47, 0.7, '#edf6f5', '', false) +
            inkLab.vessel(x + 30, 128, 40, 47, 0.7, 'cu', '', false) +
            metal(x - 40, 69, 11, 52, zinc) +
            metal(x + 40, 69, 11, 52, copper) +
            (i === 2
              ? inkLab.salt(x - 21, 108, x + 21, 30)
              : i
                ? p(`M${x - 21} 108V82q0 -4 4 -4h34q4 0 4 4v26`, '#3b6677', 7) +
                  p(`M${x - 21} 108V82q0 -4 4 -4h34q4 0 4 4v26`, '#cadce4', 4)
                : '') +
            t(x, 151, i === 2 ? '持续偏转' : '无偏转', i === 2 ? pine : edge, 14, 'middle', 650)
          )
        }) +
        t(180, 178, '左杯  Zn、ZnSO₄ 溶液　右杯  Cu、CuSO₄ 溶液', ink, 14) +
        (done
          ? tag(180, 202, '盐桥让离子能够迁移', pine, 14, 168, fog)
          : t(180, 202, '三组的外电路相同', edge, 14)),
      217
    )
  }

  function twoCups(ag) {
    const { ink, t, panel, chip, crisp } = islandInk
    const a = ag ? silver : zinc,
      b = ag ? zinc : copper
    return (
      bench(148) +
      wire(54, 306, 30, 64) +
      panel(148, 17, 64, 28, 'slate') +
      crisp(chip(152, 20, 56, 20, '#fff6d5')) +
      t(180, 35, ag ? '用电器' : '电流表', ink, 14) +
      inkLab.vessel(83, 148, 126, 73, 0.75, '#eef7f6', '', false) +
      inkLab.vessel(277, 148, 126, 73, 0.75, ag ? '#eef7f6' : 'cu', '', false) +
      metal(54, 56, 30, 78, a) +
      metal(306, 56, 30, 78, b) +
      inkLab.clamp(54, 49) +
      inkLab.clamp(306, 49) +
      t(54, 81, ag ? 'Ag' : 'Zn', ink, 15, 'middle', 700) +
      t(306, 81, ag ? 'Zn' : 'Cu', ink, 15, 'middle', 700) +
      inkLab.salt(119, 119, 241, 50)
    )
  }

  function balanceFigure(done) {
    const { ink, t, edge, pine, brick, arrow, label } = islandInk
    return plate(
      '硝酸钾盐桥连接两杯。左侧锌片生成锌离子，右侧铜离子被消耗。' +
        (done ? '硝酸根离子向左迁移，钾离子向右迁移。' : ''),
      twoCups(false) +
        t(180, 58, 'KNO₃ 盐桥', ink, 14) +
        t(82, 179, 'Zn²⁺ 增多', pine, 15) +
        t(278, 179, 'Cu²⁺ 减少', brick, 15) +
        arrow(67, 127, 100, 127, pine, 2.3, 8) +
        arrow(259, 127, 291, 127, brick, 2.3, 8) +
        label(88, 116, 'Zn²⁺', pine, 14) +
        label(272, 116, 'Cu²⁺', brick, 14) +
        (done
          ? arrow(173, 69, 120, 69, pine, 2.6) +
            arrow(187, 69, 240, 69, brick, 2.6) +
            label(151, 94, 'NO₃⁻', pine, 15) +
            label(212, 94, 'K⁺', brick, 15)
          : t(180, 101, 'K⁺', edge, 15) + t(180, 128, 'NO₃⁻', edge, 15)) +
        t(180, 204, done ? '补偿正电荷的变化，维持电中性' : '哪一种离子补偿左杯的电荷变化？', edge, 14),
      220
    )
  }

  function electrodeFigure(cu, done) {
    const { t, label, tag, rep, arrow, ball, ink, brick, pine, blue, edge, fog, warm, crisp, chip } =
      islandInk
    const x = cu ? 282 : 78
    const name = cu ? '铜' : '锌'
    const reaction = cu ? 'Cu²⁺ + 2e⁻ → Cu' : 'Zn → Zn²⁺ + 2e⁻'
    return plate(
      (cu ? '铜片表面有铜析出，溶液中的铜离子减少。' : '锌片逐渐溶解，溶液中出现更多锌离子。') +
        (done ? (cu ? '铜离子在正极得到两个电子。' : '锌在负极失去两个电子。') : ''),
      t(x, 23, name + '片 ' + (cu ? 'Cu' : 'Zn'), ink, 16, 'middle', 650) +
        t(360 - x, 23, (cu ? 'CuSO₄' : 'ZnSO₄') + ' 溶液', ink, 15) +
        crisp(
          chip(18, 39, 324, 104, cu ? '#b4e4f9' : '#e3f0ed', 4) +
            chip(cu ? 221 : 18, 39, 121, 104, cu ? '#efd2b9' : '#d2dfe1', 4)
        ) +
        rep(4, (j) =>
          rep(3, (k) => ball(cu ? 242 + 27 * j : 118 - 27 * j, 63 + 27 * k, 13, cu ? copper : zinc))
        ) +
        ball(cu ? 97 : 263, 89, 15, cu ? 'azure' : 'slate') +
        label(cu ? 97 : 263, 63, cu ? 'Cu²⁺' : 'Zn²⁺', blue, 15) +
        arrow(cu ? 119 : 137, 90, cu ? 224 : 239, 90, blue, 2.7, 10) +
        t(180, 117, cu ? '铜析出' : '锌溶解', ink, 14) +
        (done
          ? label(180, 80, cu ? '得到 2e⁻' : '失去 2e⁻', brick, 15) +
            tag(180, 169, reaction, cu ? brick : pine, 16, 189, cu ? warm : fog) +
            t(180, 199, cu ? '正极发生还原反应' : '负极发生氧化反应', ink, 15)
          : t(180, 169, cu ? '铜片增重，蓝色变浅' : '锌片变薄，锌离子增多', ink, 15) +
            t(180, 199, '电极表面局部示意，粒子大小不按比例', edge, 13)),
      216
    )
  }

  function countingFigure(done) {
    const { ink, t, arrow, rep, brick, pine, edge, caption, ball, label } = islandInk
    return plate(
      '左边的锌片减轻 0.65 克。每个锌原子失去两个电子，一个铜离子得到两个电子。' +
        (done ? '铜片增重 0.64 克。' : '求铜片增重。'),
      caption(65, 24, '消耗锌') +
        caption(180, 24, '转移电子') +
        caption(295, 24, '析出铜') +
        ball(65, 67, 23, zinc) +
        label(65, 73, 'Zn', ink, 16) +
        ball(295, 67, 23, copper) +
        label(295, 73, 'Cu', ink, 16) +
        rep(2, (i) => ball(161 + 38 * i, 67, 15, 'ochre') + label(161 + 38 * i, 72, 'e⁻', ink, 15)) +
        t(120, 75, '∼', edge, 28) +
        t(241, 75, '∼', edge, 28) +
        t(65, 115, '1 mol', ink, 16) +
        t(180, 115, '2 mol', ink, 16) +
        t(295, 115, '1 mol', ink, 16) +
        rep(3, (i) => arrow(65 + 115 * i, 127, 65 + 115 * i, 147, edge, 1.8, 6)) +
        t(65, 169, done ? '0.010 mol' : '？', ink, 15) +
        t(180, 169, done ? '0.020 mol' : '？', ink, 15) +
        t(295, 169, done ? '0.010 mol' : '？', ink, 15) +
        t(65, 199, '减 0.65 g', pine, 15, 'middle', 650) +
        t(295, 199, done ? '增 0.64 g' : '增多少克？', brick, 15, 'middle', 650),
      216
    )
  }

  function silverFigure(i, done) {
    const { ink, edge, t, arrow, pine, brick, label } = islandInk
    const reveal = i > 0 || done
    return plate(
      '银片浸在左杯硝酸银溶液中，锌片浸在右杯硝酸锌溶液中，两杯以盐桥连接。' +
        (reveal ? '电子从右向左，电流从左向右。' : '') +
        (i > 1 || (i === 1 && done) ? '硝酸钾盐桥的钾离子向左迁移。' : '') +
        (i === 2 ? (done ? '银片增重 4.32 克。' : '锌片减轻 1.30 克。') : ''),
      twoCups(true) +
        (reveal
          ? arrow(139, 30, 71, 30, pine, 2.7, 9) +
            t(104, 20, 'e⁻', pine, 15) +
            arrow(221, 30, 289, 30, brick, 2.7, 9) +
            t(255, 20, 'I', brick, 15) +
            t(32, 63, '+', brick, 21) +
            t(328, 63, '−', pine, 21)
          : t(105, 20, '？', edge, 16) + t(255, 20, '？', edge, 16)) +
        t(180, 57, i === 1 && !done ? '盐桥待选' : i === 0 ? '盐桥' : 'KNO₃ 盐桥', ink, 14) +
        label(91, 120, 'Ag⁺', edge, 15) +
        label(270, 120, 'Zn²⁺', edge, 15) +
        t(83, 178, 'AgNO₃ 溶液', ink, 15) +
        t(277, 178, 'Zn(NO₃)₂ 溶液', ink, 15) +
        (i > 1 || (i === 1 && done)
          ? arrow(172, 69, 121, 69, pine, 2.5) + label(145, 94, 'K⁺', pine, 15)
          : '') +
        (i === 2
          ? t(83, 204, done ? '增 4.32 g' : '增多少克？', brick, 15) + t(277, 204, '减 1.30 g', pine, 15)
          : t(180, 204, i ? '盐桥两端均与溶液接触' : '放电时的外电路', edge, 14)),
      220
    )
  }

  function alkalineFigure(done) {
    const { t, ink, brick, pine, edge, arrow, label } = islandInk
    return plate(
      '镁片和铝片浸在同一杯氢氧化钠溶液里，镁片表面有氢气，铝片溶解。' + (done ? '铝作负极，镁作正极。' : ''),
      bench(153) +
        wire(82, 278, 33, 60) +
        meter(180, 33, true) +
        inkLab.vessel(180, 153, 290, 76, 0.78, '#e8f5f3', '', false) +
        metal(82, 60, 34, 79, silver) +
        metal(278, 60, 34, 79, zinc) +
        inkLab.clamp(82, 53) +
        inkLab.clamp(278, 53) +
        t(82, 85, 'Mg', ink, 16, 'middle', 650) +
        t(278, 85, 'Al', ink, 16, 'middle', 650) +
        inkLab.bubbles(109, 139, 7) +
        inkLab.bubbles(55, 137, 6) +
        label(136, 113, 'H₂', pine, 15) +
        label(214, 124, '铝溶解', edge, 14) +
        arrow(260, 118, 240, 118, edge, 2, 7) +
        t(180, 183, 'NaOH 溶液', ink, 15) +
        (done
          ? arrow(267, 33, 210, 33, pine, 2.5) +
            t(238, 22, 'e⁻', pine, 15) +
            arrow(151, 33, 94, 33, pine, 2.5) +
            t(123, 22, 'e⁻', pine, 15) +
            t(82, 207, '正极 · 还原', brick, 15) +
            t(278, 207, '负极 · 氧化', pine, 15)
          : t(180, 207, '已知镁本身不参与反应', edge, 14)),
      222
    )
  }

  // The two leads are independent paths; an intact-looking wire alone must
  // never start the indicator. All coordinates on the workbench share this grid.
  const W = 360,
    H = 236
  const X = [0, 62, 298]
  const leadRoute = [
    [62, 72],
    [62, 56],
    [64, 51],
    [70, 46],
    [76, 44],
    [112, 44],
    [126, 48],
    [139, 48],
  ]
  const wireTo = (positive, side) => {
    const normal = positive ? side === 2 : side === 1
    if (positive && !normal)
      return [
        [221, 48],
        [221, 61],
        [215, 75],
        [207, 81],
        [145, 81],
        [132, 78],
        [82, 51],
        [73, 49],
        [67, 51],
        [62, 58],
        [62, 72],
      ]
    const points = normal
      ? leadRoute
      : [
          [298, 72],
          [298, 57],
          [292, 50],
          [283, 48],
          [271, 49],
          [251, 56],
          [213, 72],
          [163, 72],
          [147, 65],
          [139, 55],
          [139, 48],
        ]
    return positive ? points.map(([x, y]) => [W - x, y]).reverse() : points
  }
  const circuit = (s) => {
    const pair = s.z === 1 && s.c === 2
    const wired = pair && s.m === 1 && s.p === 2
    const live = wired && s.b === 2
    return { pair, live, reverse: pair && s.m === 2 && s.p === 1 }
  }

  function paintRoom(canvas) {
    canvas.width = W
    canvas.height = H
    const view = canvas.getContext('2d', { alpha: false })
    const { round, abs, sqrt, sin, cos, max, min } = Math
    const black = '#131e30',
      deep = '#192c40',
      navy = '#243a4c',
      steel = '#365366',
      ivory = '#fff5d3',
      amber = '#efac57',
      ochre = '#b96834',
      brown = '#663c39',
      plum = '#443044'
    let c = view,
      seed = 87101
    const roll = (n) => Math.floor(((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * n)
    const layer = (draw) => {
      const out = document.createElement('canvas')
      out.width = W
      out.height = H
      c = out.getContext('2d')
      draw()
      c = view
      return out
    }
    function rect(x, y, w, h, col) {
      c.fillStyle = col
      c.fillRect(round(x), round(y), round(w), round(h))
    }
    function line(x, y, u, v, col, width = 1) {
      const n = max(1, abs(u - x), abs(v - y))
      const a = Math.floor(width / 2)
      for (let i = 0; i <= n; i++)
        rect(x + ((u - x) * i) / n - a, y + ((v - y) * i) / n - a, width, width, col)
    }
    function path(points, col, width = 1) {
      for (let i = 1; i < points.length; i++) line(...points[i - 1], ...points[i], col, width)
    }
    function oval(x, y, w, h, col) {
      for (let j = -h; j <= h; j++) {
        const dx = round(w * sqrt(1 - (j / (h + 0.3)) ** 2))
        rect(x - dx, y + j, 2 * dx + 1, 1, col)
      }
    }
    function stepped(x, y, w, h, col, k = 2) {
      rect(x + k, y, w - 2 * k, h, col)
      rect(x, y + k, w, h - 2 * k, col)
    }
    function halo(x, y, r, col) {
      const fill = c.createRadialGradient(x, y, 0, x, y, r)
      fill.addColorStop(0, col)
      fill.addColorStop(1, col.slice(0, 7) + '00')
      rect(x - r, y - r, 2 * r, 2 * r, fill)
    }
    function shading(y, h, stops) {
      const paint = c.createLinearGradient(0, y, 0, y + h)
      stops.forEach((col, i) => paint.addColorStop(i / (stops.length - 1), col))
      rect(0, y, W, h, paint)
    }
    function bolt(x, y, light = amber) {
      stepped(x - 2, y - 2, 5, 5, black, 1)
      rect(x - 1, y - 1, 3, 3, ochre)
      rect(x - 1, y - 1, 3, 1, light)
      rect(x - 1, y, 1, 1, light)
    }
    function framed(x, y, w, h, face = steel, rim = '#86adad', side = navy) {
      stepped(x, y, w, h, black)
      stepped(x + 1, y + 1, w - 2, h - 2, side)
      stepped(x + 2, y + 2, w - 5, h - 5, face, 1)
      rect(x + 3, y + 1, w - 6, 1, rim)
      rect(x + 1, y + 3, 1, h - 6, rim)
    }

    // Sunset harbour. The tower and the moving boat are unpowered scenery.
    function harbour() {
      shading(0, 68, ['#263966', '#735d8a', '#d58182', '#ffbc76', '#ffe2a7'])
      for (let i = 0; i < 22; i++) {
        const x = roll(W) - 18,
          y = 8 + roll(49),
          w = 10 + roll(39)
        const color = y < 26 ? '#4840698f' : '#99567188'
        rect(x, y, w, 1 + roll(2), color)
        rect(x + 8, y - 2, w * 0.45, 2, color)
        rect(x - 3, y + 2, w * 0.6, 1, '#ffcb9380')
      }
      halo(304, 29, 59, '#ffb362bf')
      oval(304, 29, 12, 12, '#ffdf92')
      oval(304, 28, 11, 11, ivory)
      rect(287, 34, 17, 1, '#ffc480')
      rect(300, 39, 22, 1, '#ffe2ab')
      for (let i = 0; i < 17; i++) {
        const x = roll(W)
        const y = 6 + roll(20)
        rect(x, y, 1, 1, '#ffe4b9ae')
      }
      for (let i = 0; i < 3; i++) {
        for (let x = 0; x < W; x += 2) {
          const y = round(54 + 5 * i - 8 * cos(0.037 * x + 2 * i) - 3 * sin(0.111 * x + 1.4 * i) + roll(3))
          if (y < 68) rect(x, y, 2, 69 - y, ['#b97479', '#845874', '#525070'][i])
        }
      }
      shading(67, 22, ['#c78280', '#715d80', '#345474'])
      rect(0, 67, W, 1, '#ffc597')
      for (let i = 0; i < 370; i++) {
        const x = roll(W),
          y = 68 + roll(18)
        rect(
          x,
          y,
          1 + roll(9),
          1,
          abs(x - 302) < 4 + roll(18) ? '#ffd680' : ['#f4a87c88', '#624c7a91', '#ffe1ac80'][roll(3)]
        )
      }
      for (let x = 0; x < 112; x += 2) {
        const y = round(74 - 17 * max(0, 1 - abs(x - 30) / 48) - 2 * cos(0.22 * x) + roll(3))
        rect(x, y, 2, 76 - y, '#383c58')
        if (roll(3) === 0) rect(x, y, 2, 3, '#5c475e')
      }
      // A masonry lighthouse, with the light in its lantern room still dark.
      for (let i = 0; i < 30; i++) {
        const r = 4 + Math.floor(i / 11)
        rect(30 - r, 30 + i, 2 * r + 1, 1, deep)
        const paint = i >= 9 && i < 17
        rect(31 - r, 30 + i, 2 * r - 1, 1, paint ? '#b74643' : '#c6aca0')
        rect(31, 30 + i, r - 1, 1, paint ? '#f9724b' : '#ffddb1')
      }
      rect(28, 52, 3, 8, navy)
      rect(30, 34, 2, 4, navy)
      rect(30, 48, 2, 2, navy)
      rect(23, 29, 15, 2, deep)
      rect(24, 28, 13, 1, steel)
      rect(26, 21, 9, 7, black)
      rect(27, 22, 3, 5, steel)
      rect(31, 22, 3, 5, '#515a6c')
      rect(24, 20, 13, 2, deep)
      rect(26, 18, 9, 2, '#b34b41')
      rect(28, 16, 5, 2, deep)
      rect(30, 12, 1, 5, deep)
      for (let i = 0; i < 4; i++) {
        const x = 42 + i * 12,
          y = 57 + 2 * i
        rect(x, y, 12, 8, '#343c55')
        rect(x + 8, y + 2, 1, 3, '#f39561')
        rect(x + 2, y - 2, 7, 2, '#593b50')
        rect(x + 4, y - 4, 3, 3, '#593b50')
      }
      for (const [x, y] of [
        [72, 26],
        [82, 22],
        [64, 20],
      ]) {
        path(
          [
            [x - 4, y - 2],
            [x - 2, y - 2],
            [x, y],
            [x + 2, y - 2],
            [x + 4, y - 2],
          ],
          '#54384d'
        )
      }
      halo(303, 73, 29, '#ffb3515b')
    }
    function boat(x, y, on) {
      rect(x - 18, y + 5, 28, 1, '#f5c197aa')
      rect(x - 5, y + 7, 11, 1, '#f5c1976b')
      rect(x - 11, y, 22, 2, deep)
      rect(x - 9, y + 2, 16, 2, plum)
      rect(x - 11, y, 20, 1, '#e66945')
      rect(x - 6, y - 5, 11, 5, navy)
      rect(x - 4, y - 4, 3, 2, on ? '#fff6b1' : steel)
      rect(x + 1, y - 4, 2, 2, on ? '#fff6b1' : steel)
      rect(x - 7, y - 6, 13, 1, ivory)
      rect(x - 1, y - 16, 1, 10, deep)
      rect(x - 1, y - 15, 5, 2, '#ea5745')
      line(x - 1, y - 10, x + 8, y, navy)
      if (on) halo(x - 2, y - 2, 8, '#ffb54899')
    }
    function cabin() {
      rect(0, 86, W, 74, '#1e3246')
      for (const edge of [0, 119, 231, 350]) {
        rect(edge, 0, 10, 88, deep)
        rect(edge + 1, 0, 2, 87, steel)
        rect(edge + 8, 0, 1, 87, brown)
        for (const y of [13, 69]) bolt(edge + 5, y)
      }
      for (const x of [10, 241]) {
        for (let i = 0; i < 6; i++) {
          rect(x, 6 + i * 2, 12 - 2 * i, 2, deep)
          rect(x + 97 + 2 * i, 6 + i * 2, 12 - 2 * i, 2, deep)
        }
        rect(x, 83, 109, 2, '#ffc279')
        rect(x, 85, 109, 2, brown)
        for (const dx of [9, 91]) {
          line(x + dx, 8, x + dx - 9, 29, '#fff4cc18', 4)
          line(x + dx + 4, 9, x + dx - 5, 30, '#fff4cc20')
        }
      }
      rect(0, 0, W, 6, black)
      rect(0, 1, W, 2, '#55434a')
      rect(0, 6, W, 1, '#a3614d')
      rect(0, 87, W, 7, navy)
      rect(0, 87, W, 1, '#7a9091')
      rect(0, 91, W, 2, black)
      for (let x = -12; x < W; x += 32) {
        rect(x, 94, 30, 60, '#284558')
        rect(x + 2, 94, 1, 60, '#3d6070')
        rect(x + 27, 94, 3, 60, '#23394b')
        for (let i = 0; i < 6; i++) rect(x + 3 + roll(23), 98 + roll(38), 1, roll(7), '#46647681')
      }
      for (const x of [0, 333]) {
        framed(x, 99, 27, 54)
        for (let i = 0; i < 7; i++) {
          rect(x + 6, 106 + i * 5, 15, 3, deep)
          rect(x + 6, 109 + i * 5, 15, 1, '#749398')
        }
      }
      rect(0, 149, W, 4, black)
      rect(0, 149, W, 1, '#59747e')
      rect(0, 153, W, 54, '#996049')
      for (let y = 153; y < 205; y += 13) {
        rect(0, y, W, 1, '#d18b54')
        rect(0, y + 11, W, 2, '#653f3b')
        for (let j = 0; j < 34; j++) {
          rect(roll(W), y + 1 + roll(9), 2 + roll(20), 1, roll(2) ? '#a86c51' : '#8a5445')
        }
      }
      rect(0, 206, W, 30, black)
      rect(0, 206, W, 2, '#ebad67')
      rect(0, 208, W, 3, '#75453d')
      rect(0, 212, W, 23, '#4f3540')
      for (let i = 0; i < 130; i++)
        rect(roll(W), 212 + roll(22), 1 + roll(22), 1, roll(2) ? '#603c3e' : '#432e3b')
      for (const x of [87, 273]) {
        oval(x + 3, 190, 79, 13, '#311d3580')
        stepped(x - 73, 174, 146, 28, deep, 5)
        stepped(x - 72, 174, 144, 25, '#547079', 5)
        stepped(x - 67, 177, 134, 20, '#243d50', 4)
        rect(x - 67, 199, 134, 1, '#82a6a7')
        framed(x - 63, 209, 126, 25, '#f9e4b4', '#fff0bf', '#b17c4b')
        for (const dx of [-54, 53]) bolt(x + dx, 221)
      }
      for (const x of [3, 163, 341]) {
        framed(x, 207, 16, 29)
        bolt(x + 8, 216)
        bolt(x + 8, 228)
      }
      framed(182, 207, 16, 29)
      bolt(190, 216)
      bolt(190, 228)
    }
    const background = layer(() => {
      harbour()
      cabin()
    })

    // Low-power signalling module. The dial is qualitative; this isn't a
    // measurement of the cell voltage or a lamp directly across a single cell.
    function moduleBox(live) {
      framed(121, 5, 118, 77, '#3e5865', '#8aabb1', deep)
      framed(124, 8, 112, 70, '#427276', '#93bea7', '#275360')
      for (const x of [130, 229]) for (const y of [14, 71]) bolt(x, y)
      for (const x of [140, 215]) {
        for (let i = 0; i < 4; i++) rect(x, 15 + i * 4, 6, 2, '#254858')
      }
      framed(153, 27, 54, 36, '#bf7b41', '#ffd888', brown)
      stepped(157, 30, 46, 28, '#302d3c')
      stepped(158, 31, 44, 25, '#fbd9a3')
      stepped(159, 33, 42, 23, '#fff1cb', 1)
      for (let i = -5; i <= 5; i++) {
        const a = i * 0.218
        const v = i % 5 ? 16 : 14
        line(
          180 + 18 * sin(a),
          53 - 18 * cos(a),
          180 + v * sin(a),
          53 - v * cos(a),
          i === 5 ? '#b6462b' : navy
        )
      }
      const a = live ? 0.67 : -1.08
      line(180, 53, 180 + 16 * sin(a), 53 - 16 * cos(a), '#ba4231', 2)
      oval(180, 53, 3, 3, deep)
      rect(179, 51, 2, 2, '#69838a')
      rect(160, 65, 40, 7, deep)
      for (const x of [139, 221]) {
        const red = x > 180
        oval(x, 49, 12, 12, deep)
        oval(x, 48, 11, 11, '#794d3d')
        oval(x, 47, 11, 11, '#e6a353')
        oval(x, 47, 9, 9, red ? '#912e2c' : black)
        oval(x, 47, 8, 8, red ? '#c83f2b' : navy)
        rect(x - 4, 40, 7, 1, red ? '#ff9871' : '#668d91')
      }
      // A small caged amber lamp; the cap stays visible when charged.
      framed(162, 20, 36, 7, '#82543e', '#ffc45a', brown)
      stepped(168, 1, 24, 21, deep, 4)
      stepped(170, 2, 20, 18, '#915243', 4)
      stepped(171, 3, 18, 15, '#b06444', 4)
      rect(173, 7, 3, 8, '#e59055')
      rect(175, 5, 5, 2, '#efbd79')
      rect(169, 13, 22, 1, deep)
      rect(179, 2, 2, 18, '#594147')
      rect(167, 18, 26, 3, black)
      rect(169, 18, 22, 1, '#ffe6ad')
    }
    function indicator(on, f) {
      const size = on ? (f === null ? 5 : Math.floor((f % 38) / 6)) : 0
      for (let i = 0; i < 5; i++) rect(162 + 7 * i, 66, 6, 4, i < size ? '#95ffd0' : '#345460')
      if (!on) return
      const glow = f === null ? 1 : max(0, 1 - abs((f % 38) - 32) / 5)
      if (glow <= 0) return
      c.globalAlpha = glow
      halo(180, 12, 49, '#ffd06fdd')
      stepped(170, 3, 20, 15, amber, 3)
      stepped(172, 4, 16, 13, '#fff992', 2)
      stepped(175, 6, 10, 10, '#fffdec')
      rect(170, 13, 20, 1, '#cd8439')
      rect(179, 3, 2, 15, '#e4a447')
      rect(168, 18, 24, 1, '#ffe272')
      for (const x of [-1, 1]) {
        line(180 + 16 * x, 8, 180 + 28 * x, 6, '#ffe7ae')
        line(180 + 16 * x, 13, 180 + 23 * x, 14, ivory)
      }
      c.globalAlpha = 1
    }

    function cable(positive, side) {
      const points = wireTo(positive, side)
      path(points, black, 7)
      path(points, positive ? '#963a37' : '#315267', 5)
      path(
        points.map(([x, y]) => [x, y - 1]),
        positive ? '#ff8654' : '#84b2b4',
        2
      )
      const x = positive ? 221 : 139
      oval(x, 48, 9, 9, positive ? '#861f20' : black)
      oval(x, 47, 8, 8, positive ? '#c44131' : '#1a3646')
      rect(x - 4, 40, 8, 1, positive ? '#fb9467' : '#7ebaba')
    }
    function clip(x, positive) {
      const main = positive ? '#d95335' : '#345968'
      const light = positive ? '#ffad66' : '#87b8b7'
      framed(x - 5, 70, 10, 21, '#a88960', ivory, brown)
      framed(x - 10, 68, 21, 15, main, light, positive ? '#812f34' : black)
      rect(x - 6, 71, 1, 9, light)
      rect(x - 4, 71, 1, 9, light)
      bolt(x + 4, 75)
      rect(x - 2, 84, 3, 4, ivory)
    }

    // A neutral backing makes the zinc sulfate visibly colourless. Only the
    // copper side fades. Surface sheen and glass refraction sit above the solids.
    function jar(x, blue, amount) {
      const azure = `rgb(${81 + amount * 15},${172 + amount * 6},${226 + amount * 2})`
      const liquid = blue ? azure : '#f1f5f2'
      const mid = blue ? '#4478ac' : '#9bbabb'
      const rim = blue ? '#58aee2' : '#c9dddc'
      oval(x, 190, 66, 9, deep)
      oval(x, 189, 64, 8, '#84a8b2')
      oval(x, 187, 62, 8, mid)
      rect(x - 66, 111, 133, 79, deep)
      rect(x - 64, 111, 129, 79, '#8bafba')
      rect(x - 62, 111, 125, 79, '#445d70')
      rect(x - 58, 111, 117, 78, '#396071')
      rect(x - 52, 111, 105, 78, '#39556a')
      oval(x, 111, 67, 8, '#b6dae0')
      oval(x, 112, 65, 7, '#537989')
      oval(x, 112, 61, 6, '#223e51')
      rect(x - 22, 103, 48, 1, '#d4f9ff')
      rect(x - 34, 103, 9, 1, ivory)
      rect(x - 62, 128, 125, 60, mid)
      oval(x, 186, 61, 7, liquid)
      rect(x - 61, 128, 123, 58, liquid)
      rect(x - 60, 130, 6, 57, '#1e537217')
      rect(x + 50, 130, 10, 57, '#1e53721a')
      rect(x + 55, 127, 4, 57, '#1e53722b')
      oval(x, 128, 61, 7, rim)
      oval(x, 128, 59, 6, liquid)
      rect(x - 21, 122, 44, 1, '#efffff85')
      rect(x + 31, 124, 15, 1, ivory)
      rect(x - 57, 126, 9, 1, ivory)
      rect(x - 35, 193, 66, 1, '#ffffff7c')
      rect(x - 31, 194, 27, 1, '#adf4ff93')
    }

    function plateMetal(x, isCu, amount, direct) {
      const [ink, side, body, face, light, glint] = isCu ? copper : zinc
      const top = 79
      stepped(x - 16, top, 33, 104, ink, 2)
      rect(x - 15, top + 1, 30, 101, side)
      rect(x - 15, top + 1, 28, 99, body)
      rect(x - 14, top + 1, 25, 98, face)
      rect(x - 14, top + 2, 3, 97, light)
      rect(x - 14, top + 1, 25, 1, glint)
      rect(x - 10, top + 2, 1, 95, glint)
      rect(x + 8, top + 1, 3, 97, body)
      rect(x + 4, top + 1, 1, 97, light)
      for (let j = 0; j < 5; j++) {
        rect(x - 8, 114 + j * 2, 5 + j * 2, 2, light)
      }
      if (!isCu && amount) {
        // Slightly irregular recession of the *immersed* part of the zinc.
        for (let j = 0; j < 18; j++) {
          const d = round(amount * 0.42) + (j % 3)
          rect(x - 16, 129 + j * 3, d, 3, '#f1f5f2')
          rect(x - 16 + d, 129 + j * 3, 1, 3, side)
          rect(x + 17 - d, 129 + j * 3, d, 3, '#f1f5f2')
          rect(x + 17 - d, 129 + j * 3, 1, 3, side)
        }
      }
      if (direct || (isCu && amount)) {
        const depth = direct ? 4 : amount
        for (let j = 0; j < 18; j++) {
          const w = round(depth * 0.45) + ((j * 5) % 3)
          const y = 130 + j * 3
          rect(x - 15 - w, y, 30 + 2 * w, 3, copper[1])
          rect(x - 13 - w, y, 27 + 2 * w, 3, copper[2])
          for (let k = 0; k < 6; k++)
            rect(
              x - 14 - w + ((3 * j + 7 * k) % 28),
              y + (k % 2),
              2 + ((j + k) % 4),
              2,
              copper[2 + (((j * 5 + k * 3) % 7) % 3)]
            )
        }
        rect(x - 13, 183, 29, 2, copper[1])
        rect(x - 9, 184, 19, 1, copper[3])
      }
      rect(x - 10, 130, 20, 50, isCu || direct ? '#3275ab33' : '#c9eef330')
    }

    function front(x) {
      // The meniscus runs behind the metal at the back and across it at the front.
      for (let i = -64; i <= 64; i++) {
        const arc = sqrt(1 - (i / 64) ** 2)
        const y = 111 + round(8 * arc)
        rect(x + i, y - 1, 1, 3, '#4e748997')
        rect(x + i, y - 1, 1, 1, '#daf9ffc0')
        if (abs(i) < 61) rect(x + i, 128 + 7 * arc, 1, 1, '#dcfdff94')
      }
      rect(x - 64, 112, 1, 75, '#f4fffb')
      rect(x - 61, 116, 2, 67, '#adf3faca')
      rect(x - 57, 120, 4, 36, '#f8ffffa8')
      rect(x - 57, 161, 3, 18, '#f8ffff9c')
      rect(x + 60, 117, 3, 58, '#d3fcff88')
      rect(x + 64, 114, 1, 74, '#bdd9dd')
      rect(x + 57, 120, 1, 11, '#e2fcffb8')
      rect(x + 60, 180, 2, 7, ivory)
      rect(x - 49, 193, 9, 1, '#d8fcff')
      rect(x - 58, 190, 8, 1, '#d8fcff')
      rect(x - 56, 115, 12, 1, ivory)
      rect(x - 31, 117, 7, 1, '#c8eced')
      rect(x + 25, 117, 16, 1, ivory)
      // Spouts face away from the central bridge.
      const sign = x < 180 ? -1 : 1
      for (let i = 0; i < 6; i++) {
        const pos = x + sign * (65 + i)
        rect(pos, 109 - i / 2, 2, 4, '#79a6b2')
        rect(pos, 109 - i / 2, 2, 1, ivory)
      }
      for (let j = 0; j < 7; j++) {
        const w = j % 2 ? 5 : 10
        const pos = x + sign * 52 - (sign > 0 ? w : 0)
        rect(pos, 138 + j * 7, w, 1, '#31536cbe')
        rect(pos, 139 + j * 7, w, 1, '#ffffff90')
      }
    }
    const arch = [
      [119, 159],
      [119, 102],
      [121, 99],
      [126, 95],
      [234, 95],
      [239, 99],
      [241, 102],
      [241, 159],
    ]
    function bridge(filled) {
      const size = filled ? 15 : 9
      path(arch, deep, size + 4)
      path(arch, '#73a0af', size + 1)
      path(arch, filled ? '#e3faf0' : '#82b0bf', size - 3)
      path(
        arch.map(([x, y]) => [x - 1, y - 1]),
        filled ? '#a0dece' : '#9dc8dc',
        size - 6
      )
      path(
        arch.map(([x, y]) => [x - 3, y - 3]),
        '#f3ffff',
        2
      )
      if (!filled) return
      for (const x of [119, 241]) {
        rect(x - 7, 151, 15, 16, '#806349')
        rect(x - 6, 151, 13, 14, '#ead6a6')
        rect(x - 6, 151, 12, 2, ivory)
        rect(x - 3, 153, 1, 2, '#976342')
        rect(x + 3, 155, 2, 2, '#976342')
        rect(x - 4, 159, 3, 2, '#c69571')
        rect(x + 2, 160, 2, 2, '#c69571')
        rect(x - 5, 162, 10, 2, '#be9768')
      }
    }

    const sparks = Array.from({ length: 24 }, () => [245 + roll(100), 68 + roll(15), 1 + roll(6), roll(30)])
    let assembly, state
    function prepare(s) {
      state = s
      assembly = layer(() => {
        moduleBox(s.live)
        for (const side of [1, 2]) {
          const x = side === 1 ? 87 : 273
          const direct = side === 2 && s.z === 2
          jar(x, side === 2, direct ? 5 : s.extent)
          if (s.z === side || s.c === side) plateMetal(X[side], s.c === side, direct ? 0 : s.extent, direct)
        }
        if (s.b) bridge(s.b === 2)
        front(87)
        front(273)
        if (s.m) {
          cable(false, s.m)
          clip(X[s.m], false)
        }
        if (s.p) {
          cable(true, s.p)
          clip(X[s.p], true)
        }
      })
    }

    // Symbols encode direction, not flux or a literal transit through the device.
    function stream(points, t, col, interval = 23, radius = 2) {
      let d = t % interval
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1],
          [u, v] = points[i]
        const a = Math.hypot(u - x, v - y)
        while (d < a) {
          const px = x + ((u - x) * d) / a,
            py = y + ((v - y) * d) / a
          oval(px, py, radius + 1, radius + 1, black)
          oval(px, py, radius, radius, col)
          rect(px - 1, py - 1, 2, 1, ivory)
          d += interval
        }
        d -= a
      }
    }
    function draw(frame) {
      const f = frame ?? 17
      view.drawImage(background, 0, 0)
      for (const [x, y, w, phase] of sparks) {
        if ((phase + f) % 30 < 10) rect(x, y, w, 1, ivory)
      }
      boat(318 + round(5 * sin(f / 70)), 74 + round(0.6 * cos(f / 8)), state.live)
      view.drawImage(assembly, 0, 0)
      indicator(state.live, frame)
      if (state.live && state.trace === 1) {
        stream([[62, 65], ...leadRoute.slice(1, -1)], f * 2, '#ffe565')
        stream([...wireTo(true, 2).slice(1, -1), [298, 65]], f * 2, '#ffe565')
        stream(
          [
            [170, 95],
            [126, 95],
            [119, 102],
            [119, 150],
          ],
          f,
          '#54e3c4',
          39,
          3
        )
        stream(
          [
            [190, 95],
            [234, 95],
            [241, 102],
            [241, 150],
          ],
          f,
          '#ff914c',
          43,
          3
        )
        stream(
          [
            [77 - state.extent / 3, 149],
            [106, 149],
          ],
          f,
          '#a8bfd2',
          36,
          3
        )
        stream(
          [
            [253, 149],
            [282 - state.extent / 3, 149],
          ],
          f,
          '#92f0ff',
          36,
          3
        )
      }
    }
    return { prepare, draw }
  }

  function benchLabels(s) {
    const { t, label, chip, arrow } = islandInk
    const ivory = '#fff8d9',
      ink2 = '#1f3245',
      red = '#a73822',
      green = '#0a655d'
    const flow = s.live && s.trace
    const particles = flow === 1
    const current = flow === 2
    let alt = '左杯为无色硫酸锌溶液，右杯为蓝色硫酸铜溶液。'
    let body =
      t(87, 227, 'ZnSO₄ 溶液', ink2, 15, 'middle', 700) +
      t(273, 227, 'CuSO₄ 溶液', ink2, 15, 'middle', 700) +
      t(180, 49, 'A', ink2, 10, 'middle', 600) +
      t(139, 53, '−', ivory, 18, 'middle', 700) +
      t(221, 53, '+', ivory, 18, 'middle', 700)
    for (const side of [1, 2]) {
      const material = s.z === side ? 'Zn' : s.c === side ? 'Cu' : ''
      const pole = s.m === side ? '负端' : s.p === side ? '正端' : ''
      alt +=
        (side === 1 ? '左' : '右') +
        '杯' +
        (material ? (material === 'Zn' ? '装了锌片' : '装了铜片') : '没有电极') +
        (pole ? '，接信号器' + pole : '') +
        '。'
      if (material) body += t(X[side], 106, material, ink2, 15, 'middle', 700)
    }
    alt += ['两杯未跨接。', '搭了玻璃棒。', '硝酸钾盐桥浸入两杯。'][s.b]
    if (s.z === 2) alt += '锌片表面附着红色的铜，蓝色变浅。'
    if (s.live) alt += '电流表持续偏转，信号灯闪烁。'
    else alt += '没有持续电流，信号灯不亮。'
    if (s.extent) alt += '锌片变薄，铜片上析出铜，右杯蓝色变浅。'
    if (s.b && !particles) body += t(180, 147, s.b === 2 ? 'KNO₃' : '玻璃棒', '#ddfffc', 15, 'middle', 650)
    if (flow) {
      const sign = particles ? 'e⁻' : 'I'
      for (const x of [94, 266]) {
        const dx = particles ? 11 : -11
        body +=
          chip(x - 26, 17, 52, 20, ink2, 2) +
          t(x - 13, 32, sign, ivory, 16, 'middle', 700) +
          arrow(x + 10 - dx, 27, x + 10 + dx, 27, '#ffe066', 2.5, 8)
      }
      if (particles) {
        body +=
          chip(128, 106, 46, 31, ivory) +
          chip(186, 106, 46, 31, ivory) +
          arrow(167, 113, 134, 113, green, 2.5, 8) +
          arrow(193, 113, 226, 113, red, 2.5, 8) +
          t(151, 133, 'NO₃⁻', green, 15, 'middle', 650) +
          t(209, 133, 'K⁺', red, 15, 'middle', 650) +
          arrow(79, 158, 107, 158, ink2, 2.5) +
          arrow(253, 158, 278 - s.extent / 2, 158, ink2, 2.5) +
          label(99, 181, 'Zn²⁺', ink2, 15) +
          label(260, 181, 'Cu²⁺', ink2, 15)
        alt +=
          '电子经外电路从锌极移向铜极。锌生成锌离子，铜离子在铜片上还原。盐桥中硝酸根离子向左，钾离子向右。'
      }
      if (current) {
        body += arrow(146, 95, 214, 95, green, 3, 11) + t(180, 123, 'I', ivory, 16, 'middle', 700)
        alt += '外电路电流从铜极流向锌极，盐桥中的电流从锌极一侧流向铜极一侧。'
      }
    }
    return `<svg class="q-cell-labels" data-ink="scene" data-pxf="1" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt)}"><title>${esc(alt)}</title>${body}</svg>`
  }

  const tools = {
    z: '锌片',
    c: '铜片',
    m: '负端夹',
    p: '正端夹',
    d: '玻璃棒',
    b: '硝酸钾盐桥',
  }
  const plateKey = (k) => k === 'z' || k === 'c'
  const leadKey = (k) => k === 'm' || k === 'p'
  const partInstalled = (s, k) => (k === 'd' ? s.b === 1 : k === 'b' ? s.b === 2 : !!s[k])
  function toolIcon(k) {
    const { ink, t, p, panel, g } = islandInk
    let img
    if (plateKey(k))
      img =
        metal(16, 2, 25, 29, k === 'c' ? copper : zinc) +
        t(16, 22, k === 'c' ? 'Cu' : 'Zn', ink, 14, 'middle', 700)
    else if (leadKey(k)) {
      const pos = k === 'p'
      img =
        p('M9 1H13L16 4V9', ink, 4) +
        panel(11, 17, 10, 14, 'ochre') +
        panel(4, 6, 24, 18, pos ? 'clay' : 'slate') +
        t(16, 20, pos ? '+' : '−', ink, 16, 'middle', 700)
    } else
      img =
        k === 'b'
          ? g(1, 3, inkLab.salt(9, 34, 34, 28), 0, 0.72)
          : p('M5 27V10L9 6H23L27 10V27', ink, 8) + p('M5 27V10L9 6H23L27 10V27', '#b6cfd6', 5)
    return `<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" data-pxf="1">${img}</svg>`
  }
  function rack() {
    return [
      ['电极', 'z', 'c'],
      ['导线', 'm', 'p'],
      ['跨接', 'd', 'b'],
    ]
      .map(
        ([name, ...keys]) =>
          `<div class="q-cell-row" role="group" aria-label="${name}"><b>${name}</b>${keys
            .map(
              (k) =>
                `<button type="button" data-part="${k}"><span class="q-cell-sprite">${toolIcon(k)}</span><span>${tools[k]}</span></button>`
            )
            .join('')}</div>`
      )
      .join('')
  }
  function stage() {
    return String.raw`<div class="q-cell">
      <div class="q-cell-space">
        <div class="q-cell-room" role="group" aria-label="信号灯电源装配台">
          <canvas aria-hidden="true"></canvas><div class="q-cell-overlay"></div>
          <button type="button" data-cup="1"></button>
          <button type="button" data-cup="2"></button>
        </div>
        <div class="q-cell-bar">
          <button type="button" data-motion></button>
          <button type="button" data-reset>${icon('repeat', 16)}重新组装</button>
        </div>
      </div>
      <section class="q-cell-panel" aria-label="电源室操作">
        <div class="q-cell-report" role="status" aria-live="polite" aria-atomic="true">
          <h3 tabindex="-1"></h3><p></p>
        </div>
        <div class="q-cell-assembly">
          ${rack()}
          <div class="q-cell-tutor">
            <button type="button" data-tip></button><p role="status" hidden></p>
          </div>
        </div>
        <div class="q-cell-test" hidden>
          <div class="q-cell-trace" role="group" aria-label="观察角度">
            <button type="button" data-trace="0">看实物</button>
            <button type="button" data-trace="1">跟踪粒子</button>
            <button type="button" data-trace="2">标电流</button>
          </div>
          <p class="q-cell-key"></p>
          <div class="q-cell-cuts">
            <button type="button" data-cut="b"></button>
            <button type="button" data-cut="m"></button>
          </div>
          <div class="q-cell-account">
            <div class="q-cell-time">
              <strong>累计转移电子 <output data-total></output></strong>
              <button type="button" data-film></button>
            </div>
            <input type="range" min="0" max="16" step="2" value="0" aria-label="累计转移电子的物质的量">
            <div class="q-cell-masses">
              <span>锌片 <output data-loss></output></span>
              <span>铜片 <output data-gain></output></span>
            </div>
          </div>
        </div>
      </section>
      <details class="q-cell-notes">
        <summary>装置说明与实验条件</summary>
        <p>信号器内有低压升压电路和储能电容，间歇点亮一盏小灯。在 $25\ ^\circ\mathrm{C}$ 时，锌铜原电池的标准电动势约为 $1.10\ \mathrm V$。实际带负载时端电压会降低。表针只表示有无持续电流，电源接反时保护电路断开。</p>
        <p>两杯溶液各 $20\ \mathrm{mL}$，初始浓度均为 $0.50\ \mathrm{mol/L}$。盐桥里装有硝酸钾凝胶。两电极材料和盐桥内的电解质充足，忽略副反应、体积变化和溶液互混。取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Cu})=64\ \mathrm{g/mol}$。</p>
        <p>放电演示压缩了时间，$1\ \mathrm{mmol}=10^{-3}\ \mathrm{mol}$。粒子动画表示定向移动的方向，数量和速度不按比例。金属厚度变化经过放大。真实实验须由教师指导，含铜、锌的废液应分类回收。</p>
      </details>
      <div class="q-cell-ghost" aria-hidden="true" hidden></div>
    </div>`
  }

  function restore(raw, done) {
    const blank = { z: 0, c: 0, m: 0, p: 0, b: 0, extent: 0, trace: 1, level: 0, hinted: false, test: false }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.v !== 1)
      return done ? { ...blank, z: 1, c: 2, m: 1, p: 2, b: 2, test: true } : blank
    const s = { ...blank }
    for (const k of ['z', 'c', 'm', 'p', 'b', 'extent', 'trace', 'level']) {
      const max = k === 'extent' ? 8 : k === 'level' ? 3 : 2
      if (!Number.isInteger(raw[k]) || raw[k] < 0 || raw[k] > max) return blank
      s[k] = raw[k]
    }
    s.hinted = raw.hinted === true || s.level > 0
    const { pair, live } = circuit(s)
    if ((s.z && s.z === s.c) || (s.m && s.m === s.p) || (!pair && (s.m || s.p))) return blank
    s.test = !!done && (live || (raw.test === true && pair && s.p === 2 && s.m !== 2 && s.b !== 1))
    if (!s.test) s.extent = 0
    if (live && !done) s.b = 0
    return s
  }

  function nextTool(s) {
    if (s.test) return ''
    if (s.z === 2) return 'z'
    if (s.c === 1) return 'c'
    if (!s.z) return 'z'
    if (!s.c) return 'c'
    if (!s.m) return 'm'
    if (!s.p) return 'p'
    return s.m === 2 ? 'm' : ''
  }

  function report(s, selected) {
    const { pair, reverse, live } = circuit(s)
    if (s.test) {
      if (live) return ['信号灯已恢复供电', '小艇亮灯回应了。试着断开一条通路，比较指针稳定后的情况。', 'ok']
      if (!s.b && !s.m) return ['两条通路都断了', '把盐桥插回去，只保留外电路断开。再看电流表的指针。']
      if (!s.b) return ['移走了盐桥', '导线仍接着，但两杯之间的离子通路已断。电流很快趋近于零。']
      return ['松开了负端夹', '盐桥仍在，但电子不能沿导线到达铜片。电流也无法维持。']
    }
    if (s.z === 2)
      return [
        '锌片表面析出了铜',
        '锌直接把电子交给了铜离子。试着把锌片放到另一杯，模拟器会自动换用新的锌片和溶液。',
        'warn',
      ]
    if (s.c === 1)
      return ['这杯里没有铜离子', '铜不能从硫酸锌溶液里置换出锌。试着把铜片移到含铜离子的那一杯。', 'warn']
    if (plateKey(selected)) {
      const title = !s.z && !s.c ? '把两种金属放入合适的溶液' : pair ? '调整金属片' : '接着放入另一块金属片'
      return [title, `已选${tools[selected]}。点杯中的标记放入，或把金属片拖到烧杯上。`]
    }
    if (reverse)
      return [
        '两个线夹接反了',
        '信号器有防反接保护。选中一个线夹，移到另一块金属片，再接回剩下的线夹。',
        'warn',
      ]
    if (leadKey(selected))
      return ['给信号器接线', `已选${tools[selected]}。点电极接上，或把线夹拖到金属片上。`]
    if (s.b === 1)
      return ['玻璃棒架好了，灯却不亮', '玻璃棒不能传导电流。换一种器件，把两杯溶液也连通。', 'warn']
    return ['外电路接好了，灯还没亮', '两杯溶液彼此分离。选一种器件，跨接两杯溶液。']
  }

  // A new task starts without an open hint. A prior request for help still
  // belongs to this attempt even when the learner closes the hint.
  function checkpoint(s) {
    if (!circuit(s).pair) return 0
    return s.m === 1 && s.p === 2 ? 2 : 1
  }
  const clues = [
    [
      '找出含铜离子的那杯溶液。还记得锌片浸进去会怎样吗？',
      '把锌和铜离子分开，避免电子在锌片表面直接转移。',
      '左杯是硫酸锌溶液，插入锌片。右杯含有铜离子，放入铜片。',
    ],
    [
      '先找出哪种金属失去电子，再定正、负极。',
      '锌原子生成锌离子时失去电子。放电时，向外电路提供电子的是负极。',
      '把负端夹接到锌片，把正端夹接到铜片。',
    ],
    [
      '导线连接了两片金属。再看两杯溶液之间能否传递电荷。',
      '电解质靠离子定向移动导电。比较两个跨接件，哪一个含有能移动的离子？',
      '在两杯之间装上硝酸钾盐桥，让凝胶中的离子能够迁移。',
    ],
  ]

  function mount(root, ctx) {
    root.innerHTML = stage()
    const box = root.querySelector('.q-cell')
    const one = (sel) => box.querySelector(sel)
    const all = (sel) => Array.from(box.querySelectorAll(sel))
    const scene = one('.q-cell-room')
    const room = paintRoom(one('canvas'))
    const gauge = one('input[type=range]')
    const ghost = one('.q-cell-ghost')
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let s = restore(ctx.saved, ctx.done),
      selected = nextTool(s)
    let disposed = false,
      visible = true,
      paused = ctx.reduced,
      cursor = 0,
      frame = 0,
      request = 0,
      last = 0
    let running = false,
      askedHere = false,
      dragging = null,
      swallow = false
    const active = () => !disposed && ctx.active() && box.isConnected
    const saveInput = () => ctx.save({ v: 1, ...s })

    function totals() {
      gauge.value = String(2 * s.extent)
      const total = `${2 * s.extent} mmol`
      gauge.setAttribute('aria-valuetext', total)
      one('[data-total]').textContent = total
      one('[data-loss]').textContent = `${s.extent ? '减 ' : ''}${((65 * s.extent) / 1000).toFixed(3)} g`
      one('[data-gain]').textContent = `${s.extent ? '增 ' : ''}${((64 * s.extent) / 1000).toFixed(3)} g`
    }

    function targets() {
      const valid = !!selected && !s.test
      scene.dataset.action = plateKey(selected) ? 'plate' : leadKey(selected) ? 'lead' : ''
      for (const button of all('[data-cup]')) {
        button.hidden = !valid
        if (!valid) continue
        const side = +button.dataset.cup,
          left = side === 1
        const dest = left ? '左杯硫酸锌溶液' : '右杯硫酸铜溶液'
        const same = s[selected] === side
        const action = plateKey(selected) ? (same ? '取下' : '放入') : same ? '取下' : '接上'
        const label = action + tools[selected]
        button.innerHTML = `<span>${plateKey(selected) ? label : (same ? '取下' : '接') + (selected === 'm' ? '负端夹' : '正端夹')}</span>`
        button.setAttribute(
          'aria-label',
          dest + (plateKey(selected) ? '' : left ? '的锌片' : '的铜片') + '，' + label
        )
      }
    }
    function controls() {
      one('[data-motion]').innerHTML = paused ? icon('play', 16) + '播放动画' : icon('pause', 16) + '暂停动画'
      one('[data-film]').innerHTML = running
        ? icon('arrow', 16) + '跳到最后'
        : paused
          ? icon('eye', 16) + (s.extent === 8 ? '看放电前' : '看放电后')
          : icon('play', 16) + (s.extent ? '重播放电' : '演示放电')
    }

    function draw() {
      const data = { ...s, ...circuit(s) }
      room.prepare(data)
      room.draw(paused ? null : frame)
      one('.q-cell-overlay').innerHTML = benchLabels(data)
    }

    function update() {
      const { pair, live } = circuit(s)
      const [title, text, mode = ''] = report(s, selected)
      one('.q-cell-report').dataset.tone = mode
      one('.q-cell-report h3').innerHTML =
        icon(mode === 'warn' ? 'undo' : mode === 'ok' ? 'bolt' : 'hand', 19) + title
      one('.q-cell-report p').textContent = text
      one('.q-cell-test').hidden = !s.test
      one('.q-cell-assembly').hidden = s.test
      for (const b of all('[data-part]')) {
        const k = b.dataset.part
        const placed = partInstalled(s, k)
        const name = tools[k]
        b.disabled = leadKey(k) && !pair
        b.dataset.fit = placed ? 'yes' : 'no'
        b.setAttribute('aria-pressed', String(selected === k))
        b.setAttribute(
          'aria-label',
          placed
            ? name + (k === 'b' || k === 'd' ? '，点击取下' : s[k] === 1 ? '，已装在左杯' : '，已装在右杯')
            : name
        )
      }
      targets()
      const tip = one('.q-cell-tutor p')
      tip.hidden = !s.level
      tip.textContent = clues[checkpoint(s)][s.level - 1] || ''
      one('[data-tip]').innerHTML = icon('bulb', 16) + (s.level === 3 ? '收起提示' : `提示 ${s.level} / 3`)
      for (const b of all('[data-trace]'))
        b.setAttribute('aria-pressed', String(s.trace === +b.dataset.trace))
      one('.q-cell-key').textContent = live
        ? [
            '拖动下方滑块，比较两极质量和溶液颜色。',
            '电子沿外电路从锌极移向铜极。盐桥中两种离子的迁移方向相反。',
            '箭头表示电流方向。外电路中，电流方向与电子定向移动的方向相反。',
          ][s.trace]
        : '当前没有持续电流，两极的质量不再变化。'
      one('[data-cut=b]').textContent = s.b ? '拔出盐桥' : '插回盐桥'
      one('[data-cut=m]').textContent = s.m ? '断开导线' : '接回导线'
      one('[data-film]').disabled = gauge.disabled = !live
      box.dataset.power = live ? 'on' : 'off'
      controls()
      totals()
      draw()
    }

    function startTest() {
      s.test = true
      selected = ''
      frame = 31
      update()
      saveInput()
      ctx.complete('锌片接负端，铜片接正端，硝酸钾盐桥连通两杯溶液。岸边的信号灯恢复供电。', s.hinted)
      ctx.sound('finish')
      const bounds = scene.getBoundingClientRect()
      if (bounds.top < -40 && bounds.height < innerHeight - 120) scene.scrollIntoView({ block: 'start' })
    }

    function place(k, side, keyboard) {
      if (!active() || s.test) return
      const prior = checkpoint(s)
      if (plateKey(k) || leadKey(k)) {
        if (leadKey(k) && !circuit(s).pair) return
        if (plateKey(k)) s.m = s.p = 0
        const other = { z: 'c', c: 'z', m: 'p', p: 'm' }[k]
        if (s[other] === side) s[other] = 0
        s[k] = s[k] === side ? 0 : side
      } else {
        const bridge = k === 'b' ? 2 : 1
        s.b = s.b === bridge ? 0 : bridge
      }
      if (checkpoint(s) !== prior) s.level = 0
      if (circuit(s).live) {
        startTest()
        if (keyboard && active()) one('.q-cell-report h3').focus({ preventScroll: true })
        return
      }
      selected = nextTool(s)
      update()
      saveInput()
      const warning = one('.q-cell-report').dataset.tone === 'warn'
      ctx.sound(warning ? 'bad' : plateKey(k) && partInstalled(s, k) ? 'good' : 'tap')
      if (keyboard && !selected) one('[data-part=d]').focus({ preventScroll: true })
    }

    function motion() {
      const canRun = active() && visible && !document.hidden && !paused
      if (canRun && !request) request = requestAnimationFrame(tick)
      if (!canRun && request) {
        cancelAnimationFrame(request)
        request = 0
      }
    }
    function tick(time) {
      request = 0
      if (!active()) return
      if (time - last >= 80) {
        last = time
        frame++
        if (running && frame - cursor >= 10) {
          cursor = frame
          s.extent++
          if (s.extent === 8) {
            running = false
            controls()
            saveInput()
          }
          totals()
          draw()
        } else room.draw(frame)
      }
      motion()
    }
    function pause(value) {
      paused = value
      controls()
      motion()
    }
    function reduced(event) {
      if (event.matches) pause(true)
    }
    function slide() {
      if (!active() || !circuit(s).live) return
      running = false
      s.extent = Number(gauge.value) / 2
      controls()
      totals()
      draw()
    }
    function use(event) {
      const button = event.target.closest('button')
      if (!active() || !button || button.disabled) return
      if (swallow && event.detail) return
      const keyboard = event.detail === 0
      const d = button.dataset
      if (d.part) {
        if (d.part === 'b' || d.part === 'd') {
          place(d.part, 0, keyboard)
          return
        }
        selected = d.part
        if (keyboard) {
          targets()
          one('[data-cup="1"]').focus()
        }
      } else if (d.cup && selected) {
        place(selected, +d.cup, keyboard)
        return
      } else if ('motion' in d) {
        pause(!paused)
        ctx.sound('tap')
        return
      } else if ('reset' in d) {
        running = false
        const { level, hinted } = s
        s = restore(null, false)
        if (!ctx.done || askedHere) {
          s.level = level
          s.hinted = hinted
        }
        selected = nextTool(s)
      } else if ('tip' in d) {
        s.level = (s.level + 1) % 4
        askedHere = s.hinted = true
      } else if (d.cut) {
        running = false
        const key = d.cut
        s[key] = s[key] ? 0 : key === 'b' ? 2 : 1
        if (circuit(s).live) frame = 31
      } else if ('trace' in d) {
        s.trace = +d.trace
      } else if ('film' in d && circuit(s).live) {
        if (running || paused) {
          s.extent = s.extent === 8 ? 0 : 8
          running = false
        } else {
          s.extent = 0
          cursor = frame
          running = true
        }
      } else return
      ctx.sound('tap')
      update()
      saveInput()
    }
    function dragStart(event) {
      swallow = false
      if (event.button !== 0 || !event.isPrimary || !active()) return
      const b = event.target.closest('[data-part]')
      if (!b || b.disabled || s.test) return
      if (event.pointerType === 'touch' && !event.target.closest('.q-cell-sprite')) return
      dragging = { id: event.pointerId, k: b.dataset.part, x: event.clientX, y: event.clientY }
      b.setPointerCapture(event.pointerId)
    }
    function hit(event) {
      const b = scene.getBoundingClientRect()
      const x = (event.clientX - b.left) / b.width,
        y = (event.clientY - b.top) / b.height
      if (x < 0 || x > 1 || y < 0 || y > 1) return 0
      if (dragging.k === 'd' || dragging.k === 'b') return 3
      return x < 0.5 ? 1 : 2
    }
    function dragMove(event) {
      if (!dragging || event.pointerId !== dragging.id) return
      const { k, x, y } = dragging
      if (!swallow && Math.hypot(event.clientX - x, event.clientY - y) < 7) return
      if (!swallow) {
        swallow = true
        ghost.hidden = false
        ghost.innerHTML = toolIcon(k)
      }
      ghost.style.transform = `translate(${event.clientX - 24}px,${event.clientY - 43}px)`
      scene.dataset.over = String(hit(event))
    }
    function dragEnd(event) {
      if (!dragging || event.pointerId !== dragging.id) return
      const k = dragging.k
      const where = hit(event)
      dragging = null
      ghost.hidden = true
      delete scene.dataset.over
      if (swallow && where && event.type === 'pointerup') place(k, where, false)
    }
    box.addEventListener('click', use)
    box.addEventListener('pointerdown', dragStart)
    box.addEventListener('pointermove', dragMove)
    box.addEventListener('pointerup', dragEnd)
    box.addEventListener('pointercancel', dragEnd)
    box.addEventListener('lostpointercapture', dragEnd)
    gauge.addEventListener('input', slide)
    gauge.addEventListener('change', saveInput)
    document.addEventListener('visibilitychange', motion)
    media.addEventListener?.('change', reduced)
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            visible = entries[entries.length - 1].isIntersecting
            motion()
          })
    observer?.observe(scene)
    update()
    motion()
    return () => {
      disposed = true
      observer?.disconnect()
      document.removeEventListener('visibilitychange', motion)
      media.removeEventListener?.('change', reduced)
      motion()
      box.remove()
    }
  }
})()
