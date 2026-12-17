'use strict'

// 题图仅呈现已知条件。每张图的标记均为局部元素，整套练习可重复排印。
function chemistryFig(q) {
  const ink = '#1b3536',
    pine = '#106a60',
    clay = '#c45933',
    pale = '#e8f3ef',
    grid = '#b4c9c3'
  const text = (x, y, label, pigment = ink, align = 'middle', size = 14) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    pigment +
    '" font-size="' +
    size +
    '" text-anchor="' +
    align +
    '">' +
    label +
    '</text>'
  const path = (d, c = ink, w = 1.6, dash = '') =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' +
    (dash || 'none') +
    '"/>'
  const rect = (x, y, w, h, fill, stroke = 'none', r = 0) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '"/>'
  const dot = (x, y, c = pine, r = 4, edge = 'white') =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    edge +
    '" stroke-width="1.2"/>'
  const arrow = (x1, y1, x2, y2, c = ink) => {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    return (
      path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c) +
      '<path transform="translate(' +
      x2 +
      ' ' +
      y2 +
      ') rotate(' +
      angle +
      ')" fill="' +
      c +
      '" d="M0 0L-7 -3.5V3.5Z"/>'
    )
  }
  const box = (x, y, w, label) => rect(x, y, w, 32, pale, grid, 4) + text(x + w / 2, y + 21, label, pine)
  const frame = (height, alt, svg) =>
    '<div class="chem-figure" style="width:100%;max-width:480px;margin:16px auto;background:#fff;break-inside:avoid">' +
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
    alt +
    '" width="100%" viewBox="0 0 360 ' +
    height +
    '" style="display:block;width:100%;height:auto;font-family:inherit"><title>' +
    alt +
    '</title>' +
    rect(0, 0, 360, height, '#fff') +
    svg +
    '</svg></div>'
  const cup = (x, solution) =>
    rect(x, 79, 122, 56, pale) +
    path('M' + x + ' 63v72h122V63') +
    path('M' + x + ' 79h122', pine, 1) +
    text(x + 61, 120, solution)
  const wire = (x1, x2) =>
    path('M' + x1 + ' 51V24H' + x2 + 'V51') + dot(180, 24, 'white', 15, ink) + text(180, 29, 'A')
  const electrode = (x, c) => rect(x - 6, 47, 12, 57, c, ink, 1)
  const axes = (x, y, top, right) => arrow(x, y, x, top) + arrow(x, y, right, y)
  function cell(type) {
    // 沿正方形底面的两条边与后退方向做平行投影。
    const proj = (x, y, z) => [34 + 122 * x + 62 * z, 63 + 122 * y - 42 * z]
    const point = (x, y, z) => proj(x, y, z).join(' ')
    let image = '',
      atoms = []
    for (let z = 0; z <= 1; z++) {
      image += path(
        'M' + point(0, 0, z) + 'h122v122H' + (34 + 62 * z) + 'Z',
        z ? grid : ink,
        1.5,
        z ? '5 3' : ''
      )
    }
    for (const x of [0, 1])
      for (const y of [0, 1]) {
        image += path('M' + point(x, y, 0) + 'l62 -42', x || !y ? ink : grid, 1.5, x || !y ? '' : '5 3')
      }
    if (type === 'body') image += path('M' + point(0, 1, 0) + 'L' + point(1, 0, 1), clay, 1.7, '4 3')
    for (const z of [1, 0.5, 0])
      for (const y of [0, 0.5, 1])
        for (const x of [0, 0.5, 1]) {
          const mids = [x, y, z].filter((a) => a === 0.5).length
          let color
          if (type === 'oxide') color = mids === 1 || mids === 3 ? clay : pine
          else if (mids === 0) color = pine
          else if (mids === 3) color = clay
          else if (type === 'mixed' && mids === 2) color = ink
          if (color)
            atoms.push(
              color === ink ? dot(...proj(x, y, z), 'white', 5.5, ink) : dot(...proj(x, y, z), color, 6)
            )
        }
    image += atoms.join('')
    const legend = (y, c, l) =>
      (c === ink ? dot(244, y, 'white', 5.5, ink) : dot(244, y, c, 6)) + text(258, y + 5, l, ink, 'start')
    if (type === 'mixed')
      image += legend(65, pine, 'A · 顶点') + legend(102, clay, 'B · 体心') + legend(139, ink, 'O · 面心')
    if (type === 'oxide')
      image +=
        legend(67, pine, 'O²⁻') + legend(102, clay, 'Fe 位点') + text(237, 143, '理想晶胞', pine, 'start')
    if (type === 'body')
      image +=
        text(96, 207, 'a') +
        text(238, 78, '体心立方', pine, 'start') +
        text(238, 106, '只标球心', ink, 'start')
    return frame(
      215,
      type === 'mixed'
        ? 'A 位于顶点、B 位于体心、O 位于面心的立方晶胞'
        : type === 'oxide'
          ? '氧离子与铁位点在理想晶胞中的分布'
          : '标出一条体对角线的体心立方晶胞，棱长为 a',
      image
    )
  }
  switch (q.key) {
    case 'C01-2_2':
      return frame(
        153,
        '水样与氢氧化钠混合，过滤后得到滤液与沉淀，待分别核算微粒去向',
        rect(7, 12, 130, 62, pale, grid, 4) +
          text(72, 37, '3 mmol MgCl₂') +
          text(72, 59, '2 mmol NaCl') +
          rect(7, 96, 130, 34, pale, grid, 4) +
          text(72, 118, '4 mmol NaOH') +
          path('M137 43h21v70h-21') +
          arrow(158, 78, 178, 78) +
          box(178, 62, 64, '混合') +
          arrow(242, 78, 284, 78) +
          text(263, 62, '过滤') +
          path('M284 42v72') +
          arrow(284, 42, 301, 42) +
          arrow(284, 114, 301, 114) +
          text(327, 47, '滤液', clay) +
          text(327, 119, '沉淀')
      )
    case 'C06-2_1':
      return frame(
        163,
        '锌铜原电池。锌片和铜片经电流表相连，两室由盐桥连接',
        cup(20, 'ZnSO₄') +
          cup(218, 'CuSO₄') +
          wire(49, 311) +
          electrode(49, '#a8c1c5') +
          electrode(311, clay) +
          text(71, 58, 'Zn') +
          text(288, 58, 'Cu') +
          path('M111 95V59H249V95', ink, 12) +
          path('M111 95V59H249V95', '#cce8de', 9) +
          text(180, 88, '盐桥', pine)
      )
    case 'C09-1_3': {
      const levels = [
        [72, 81, 'A'],
        [126, 27, '过渡态 1'],
        [180, 111, 'I'],
        [238, 39, '过渡态 2'],
        [311, 161, 'B'],
      ]
      return frame(
        235,
        '两步反应相对焓曲线。反应物、过渡态一、中间体、过渡态二、产物依次为 0、54、−30、42、−80 kJ/mol',
        text(12, 18, '相对焓 / (kJ·mol⁻¹)', ink, 'start', 13) +
          '<g transform="translate(0 24)">' +
          axes(48, 179, 10, 345) +
          levels
            .map(
              ([x, y]) =>
                path('M48 ' + y + 'H' + x, grid, 1, '4 3') +
                text(
                  40,
                  y + (y === 27 ? 1 : y === 39 ? 9 : 5),
                  String(81 - y).replace('-', '−'),
                  ink,
                  'end',
                  13
                )
            )
            .join('') +
          path('M52 81H72C96 81 101 27 126 27S157 111 180 111S214 39 238 39S280 161 311 161H332', pine, 2.6) +
          levels
            .map(
              ([x, y, v]) => dot(x, y, clay, 3.5) + text(x, y + (v === 'I' ? 22 : -10), v, ink, 'middle', 13)
            )
            .join('') +
          text(343, 201, '反应进程', ink, 'end', 13) +
          '</g>'
      )
    }
    case 'C10-3_2': {
      const cylinder = (x, top, label) =>
        rect(x, top, 97, 133 - top, pale) +
        path('M' + x + ' 14V133h97V14') +
        rect(x + 1, top - 6, 95, 7, ink) +
        path('M' + (x + 49) + ' ' + (top - 6) + 'V8', ink, 5) +
        text(x + 48, 120, label, pine)
      return frame(
        167,
        '加入氩气前后，等截面积活塞下的气体体积由 V 增至 2V，温度和总压不变',
        cylinder(20, 81, 'V') +
          cylinder(243, 29, '2V') +
          arrow(133, 80, 225, 80) +
          text(179, 61, '加入 Ar') +
          text(179, 104, '恒温恒压', pine) +
          text(68, 155, '原平衡') +
          text(292, 155, '充入瞬间')
      )
    }
    case 'C10-4_3': {
      const bar = (x, r, c) =>
        rect(x, 160 - r * 1.6, 22, r * 1.6, c) + text(x + 11, 153 - r * 1.6, r, ink, 'middle', 13)
      return frame(
        194,
        '氮气转化率随温度的分组柱图，比较同一有限时间与充分平衡两组数据',
        text(9, 18, '转化率 / %', ink, 'start', 13) +
          rect(131, 7, 11, 11, pine) +
          text(149, 18, '同一时间', ink, 'start', 13) +
          rect(241, 7, 11, 11, clay) +
          text(259, 18, '充分平衡', ink, 'start', 13) +
          [0, 20, 40, 60]
            .map(
              (v) =>
                path('M35 ' + (160 - v * 1.6) + 'H347', grid, 1) + text(28, 164 - v * 1.6, v, ink, 'end', 12)
            )
            .join('') +
          [
            [18, 70],
            [32, 45],
            [24, 25],
          ]
            .map(
              ([a, b], i) =>
                bar(63 + i * 104, a, pine) +
                bar(88 + i * 104, b, clay) +
                text(87 + i * 104, 182, 350 + i * 100 + ' ℃')
            )
            .join('')
      )
    }
    case 'C11-4_2': {
      // 在与题设近似一致的 Kₐ = 10⁻⁵ 下，按电中性方程求 pH。
      const x = (v) => 35 + 9.4 * v,
        y = (p) => 162 - 10 * p
      const pts = []
      for (let i = 0; i <= 600; i++) {
        const v = i / 20,
          total = (0.1 * 20) / (20 + v),
          na = (0.1 * v) / (20 + v)
        let lo = 0,
          hi = 14
        for (let j = 0; j < 32; j++) {
          const p = (lo + hi) / 2,
            h = 10 ** -p
          if (h + na > 1e-14 / h + (total * 1e-5) / (1e-5 + h)) lo = p
          else hi = p
        }
        pts.push(x(v).toFixed(2) + ' ' + y(lo).toFixed(2))
      }
      return frame(
        213,
        '滴定曲线示意，加入 10 mL 碱液时 pH 为 5，20 mL 附近出现突跃',
        axes(35, 162, 8, 344) +
          text(46, 20, 'pH', ink, 'start', 13) +
          [0, 5, 10, 14]
            .map((v) => text(27, y(v) + 5, v, ink, 'end', 13) + path('M31 ' + y(v) + 'h4'))
            .join('') +
          [0, 10, 20, 30]
            .map((v) => text(x(v), 181, v, ink, 'middle', 13) + path('M' + x(v) + ' 162v4'))
            .join('') +
          path('M35 112H129V162', clay, 1.3, '4 3') +
          path('M' + pts.join('L'), pine, 2.5) +
          dot(129, 112, clay, 4.5) +
          text(129, 87, '(10, 5)', clay) +
          text(340, 203, 'V(NaOH) / mL', ink, 'end', 13)
      )
    }
    case 'C12-2_3':
      return frame(
        159,
        '放电中的锂离子电池，石墨侧与磷酸铁侧由只允许锂离子通过的膜隔开',
        path('M36 80V24H324V80') +
          box(140, 8, 80, '负载') +
          rect(28, 48, 304, 76, pale, ink, 2) +
          rect(28, 48, 18, 76, ink) +
          rect(314, 48, 18, 76, pine) +
          rect(174, 48, 12, 76, 'white', pine) +
          [56, 69, 82, 95, 108].map((y) => path('M176 ' + y + 'h8', pine, 1)).join('') +
          text(109, 76, '石墨侧') +
          text(109, 100, 'LiC₆ → C₆', pine) +
          text(251, 76, '磷酸铁侧') +
          text(251, 100, 'FePO₄ → LiFePO₄', pine) +
          text(180, 148, '隔膜仅允许 Li⁺ 通过')
      )
    case 'C12-3_2':
      return frame(
        172,
        '甲乙两电解槽串联，甲阴极析银，乙阴极析铜，金属析出效率依次为 100% 和 80%',
        cup(23, '甲 · Ag⁺') +
          cup(215, '乙 · Cu²⁺') +
          [42, 125, 235, 318].map((x) => electrode(x, ink)).join('') +
          path('M42 47V19H136M224 19H318V47M125 47V36H235V47') +
          rect(133, 4, 94, 26, pale, grid, 3) +
          text(180, 22, '+  电源  −') +
          text(102, 65, 'Ag', pine) +
          text(293, 65, 'Cu', clay) +
          text(84, 157, '效率 100%') +
          text(276, 157, '效率 80%')
      )
    case 'C13-2_1':
      return frame(
        193,
        '某元素前四级电离能的柱形图，依次为 738、1451、7733、10543 kJ/mol',
        text(12, 18, '电离能 / (kJ·mol⁻¹)', ink, 'start', 13) +
          path('M25 155H338', ink, 1.2) +
          [738, 1451, 7733, 10543]
            .map(
              (v, i) =>
                rect(45 + 78 * i, 155 - v / 95, 37, v / 95, pine) +
                text(63 + 78 * i, 148 - v / 95, v) +
                text(63 + 78 * i, 178, ['I₁', 'I₂', 'I₃', 'I₄'][i])
            )
            .join('')
      )
    case 'C15-2_1':
      return cell('mixed')
    case 'C15-4_3':
      return cell('body')
    case 'C26-1_3':
      return cell('oxide')
    case 'C24-1_3':
      return frame(
        164,
        '含亚铁离子的锌浸出液依次加入过氧化氢和氧化锌，过滤分出滤液与滤渣',
        box(4, 57, 78, '浸出液') +
          box(115, 57, 60, '氧化') +
          box(203, 57, 85, '调节 pH') +
          arrow(82, 73, 115, 73) +
          arrow(175, 73, 203, 73) +
          text(145, 22, 'H₂O₂', pine) +
          text(246, 22, 'ZnO', pine) +
          arrow(145, 29, 145, 57) +
          arrow(246, 29, 246, 57) +
          arrow(288, 73, 320, 73) +
          text(335, 78, '过滤') +
          arrow(335, 57, 335, 36) +
          text(335, 24, '滤液') +
          arrow(335, 88, 335, 122) +
          text(335, 144, '滤渣') +
          text(10, 116, 'Fe²⁺ 0.20 mol', ink, 'start', 13)
      )
    case 'C24-3_2':
      return frame(
        159,
        '每小时新鲜进料 90 mol，分离器回收 75% 产品，余料中 40% 返回入口',
        text(7, 23, '新鲜料', ink, 'start') +
          text(7, 44, '90 mol/h', pine, 'start') +
          arrow(71, 32, 130, 32) +
          box(130, 16, 81, '分离器') +
          arrow(211, 32, 268, 32) +
          text(312, 37, '产品 75%') +
          arrow(170, 48, 170, 84) +
          text(180, 71, '未回收部分', ink, 'start', 13) +
          dot(170, 89, ink, 4) +
          arrow(175, 89, 268, 89) +
          text(312, 94, '排出') +
          path('M170 94v33H96') +
          arrow(96, 127, 96, 33) +
          dot(96, 32, ink, 4) +
          text(135, 149, '余料的 40% 返回', pine)
      )
    case 'C25-1_3': {
      const tube = (x, name, fill) => {
        const glass = 'M' + x + ' 58v33q0 20 20 20t20 -20V58'
        let s = path(glass, ink, 18) + path(glass, fill, 15) + text(x + 20, 140, name)
        for (let j = 0; j < 4; j++) for (const i of [0, 40]) s += dot(x + i, 61 + 11 * j, 'white', 3.9, grid)
        for (const [dx, y] of [
          [5, 104],
          [14, 110],
          [25, 110],
          [35, 104],
        ])
          s += dot(x + dx, y, 'white', 3.9, grid)
        return s + rect(x - 11, 46, 22, 7, ink, ink, 1) + rect(x + 29, 46, 22, 7, ink, ink, 1)
      }
      return frame(
        170,
        '接入称量装置后，气体依次经过反应瓶、干燥管、碱石灰吸收管和防护管',
        text(13, 18, '反应阶段 · 气流从左向右', ink, 'start', 13) +
          arrow(6, 41, 34, 41) +
          path('M34 41V72M53 70V33H108V46M148 46V33H198V46M238 46V33H288V46M328 46V33') +
          path('M28 54V69L12 112H74L58 69V54Z') +
          rect(25, 52, 36, 6, ink) +
          path('M24 87H62', pine, 2) +
          text(43, 140, '反应瓶') +
          tube(108, '干燥管', pale) +
          tube(198, '吸收管', '#f9e9dd') +
          tube(288, '防护管', pale) +
          arrow(328, 33, 355, 33) +
          text(218, 161, '称量', clay, 'middle', 13)
      )
    }
    default:
      return ''
  }
}
