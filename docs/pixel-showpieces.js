'use strict'
// Hand-pixelled flagship scenes drawn natively on the target pixel grid and
// exported at exact integer 2x (720×300 or 720×308). They are frameless:
// no plate border, number, header or footer. The surrounding HTML and viewBox
// stay untouched; title/aria are updated where the new scene shows more detail.
const pixelShowpieces = {
  PB315c: { w: 720, h: 300, href: 'vendor/showpieces/PB315c.png' },
  PB113b: { w: 720, h: 300, href: 'vendor/showpieces/PB113b.png' },
  CS24b: { w: 720, h: 300, alt: "晶胞均摊的四种位置：金色球为顶点，海绿球为棱心，珊瑚球为面心，淡紫球为体心；右侧标本图例分别标出 1/8、1/4、1/2、1，左下标注晶体标本与 27 个格点。", href: 'vendor/showpieces/CS24b.png' },
  CB34b: { w: 720, h: 308, alt: "锌铜双液原电池：Zn 为负极、Cu 为正极，KCl 盐桥连通两杯溶液，灵敏电流计 G 接入外电路；电子从 Zn 经外电路流向 Cu，K⁺ 向 CuSO₄ 一侧迁移，Cl⁻ 向 ZnSO₄ 一侧迁移。", href: 'vendor/showpieces/CB34b.png' },
  PS131a: { w: 720, h: 300, alt: "光从空气斜射入玻璃：灯塔光源发出一束光，入射光线与水平界面成 30°，折射光线进入下方玻璃块，与法线成 30°；虚线法线垂直于界面，标有空气、玻璃与法线。", href: 'vendor/showpieces/PS131a.png' },
  CB35c: { w: 720, h: 308, href: 'vendor/showpieces/CB35c.png' },
  'lesson:P01-1': { w: 660, h: 272, href: 'vendor/showpieces/P01-1.png' },
  'question:P01-2_3': { w: 660, h: 332, href: 'vendor/showpieces/P01-2_3.png' },
  PS132a: { w: 720, h: 300, href: 'vendor/showpieces/PS132a.png' },
  PB211a: { w: 720, h: 276, href: 'vendor/showpieces/PB211a.png' },
  'lesson:P02-1': { w: 660, h: 272, href: 'vendor/showpieces/P02-1.png' },
  CB24a: { w: 720, h: 300, href: 'vendor/showpieces/CB24a.png' },
  'lesson:P02-2': { w: 660, h: 272, href: 'vendor/showpieces/P02-2.png' },
  'lesson:P03-1': { w: 660, h: 272, href: 'vendor/showpieces/P03-1.png' },
  CB25a: { w: 720, h: 300, href: 'vendor/showpieces/CB25a.png' },
  PB313a: { w: 720, h: 266, href: 'vendor/showpieces/PB313a.png' },
  'lesson:P15-2': { w: 660, h: 272, href: 'vendor/showpieces/P15-2.png' },
  'lesson:P19-1': { w: 660, h: 272, href: 'vendor/showpieces/P19-1.png' },
  PS111a: { w: 720, h: 300, href: 'vendor/showpieces/PS111a.png' },
  'lesson:C11-4': { w: 720, h: 384, href: 'vendor/showpieces/C11-4.png' },
  'lesson:P16-1': { w: 660, h: 272, href: 'vendor/showpieces/P16-1.png' },
  PS131b: { w: 720, h: 300, href: 'vendor/showpieces/PS131b.png' },
  PB321b: { w: 720, h: 258, href: 'vendor/showpieces/PB321b.png' },
  CB31a: { w: 720, h: 272, href: 'vendor/showpieces/CB31a.png' },
  'lesson:C06-1': { w: 720, h: 384, href: 'vendor/showpieces/C06-1.png' },
  'lesson:C09-1': { w: 720, h: 384, href: 'vendor/showpieces/C09-1.png' },
  PS112c: { w: 720, h: 276, href: 'vendor/showpieces/PS112c.png' },
  PB333b: { w: 720, h: 300, href: 'vendor/showpieces/PB333b.png' },
  'lesson:P05-2': { w: 660, h: 272, href: 'vendor/showpieces/P05-2.png' },
  PS133c: { w: 720, h: 300, href: 'vendor/showpieces/PS133c.png' },
  'lesson:C18-3': { w: 720, h: 384, href: 'vendor/showpieces/C18-3.png' },
  'lesson:C12-1': { w: 720, h: 384, href: 'vendor/showpieces/C12-1.png' },
  'lesson:C05-3': { w: 720, h: 384, href: 'vendor/showpieces/C05-3.png' },
  PB225a: { w: 720, h: 300, href: 'vendor/showpieces/PB225a.png' },
  'lesson:P02-3': { w: 660, h: 272, href: 'vendor/showpieces/P02-3.png' }
}
