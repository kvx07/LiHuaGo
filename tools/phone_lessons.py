"""Touch walkthroughs of whole lessons on the built site or a live Pages URL.

python3 tools/phone_lessons.py [URL] [--only P01-1] [--shots DIR] [--webkit]
Use --sources to also open the external exam readers for the two advanced
lessons. Starts with a clean profile for each lesson. No test reads application
state, opens a shortcut URL or looks up a correct answer in the app.
"""
from argparse import ArgumentParser
from pathlib import Path
import os
import re
import traceback

from playwright.sync_api import expect, sync_playwright

from mobile_journeys import Journey, site


class Phone(Journey):
    def open_class(self, title=None):
        p = self.page
        if self.key.startswith('C'):
            self.tap('化学')
        if title:
            self.tap('课程')
            p.fill('#search', title)
            self.see('#app', '找到 1 个考点')
            self.tap('讲解')
        else:
            self.tap('.hero .primary')
        self.route('lesson/' + self.key)
        self.photo('first')
        assert not p.locator('.class-after[open],#classModel .solution,.class-proceed:visible').count()
        # Follow the actual mobile order. The diagrams have a different position on desktop.
        sections = p.locator('.class-term,.teachingfig,.class-board').all()
        for el in sorted(sections, key=lambda n: n.bounding_box()['y']):
            el.scroll_into_view_if_needed()
            assert el.inner_text().strip()
        assert not p.locator('.class-layout .math-scroll:visible').count()
        self.layout()

    def views(self, *labels):
        for label in labels:
            self.tap(self.page.get_by_role('button', name=label, exact=True))
        self.photo('diagram')

    def example(self, right, wrong=None, *, rapid=False):
        p = self.page
        self.tap('#insight .class-forward')
        expect(p.locator('#worked .class-steps li:visible')).to_have_count(3)
        self.photo('worked')
        self.tap('#worked .class-forward')
        self.photo('try')
        choices = p.locator('.class-choice')
        if wrong is not None:
            miss = choices.filter(has_text=wrong)
            expect(miss).to_have_count(1)
            self.tap(miss)
            self.see('#classReply', '正确的是')
            assert not p.locator('.skip-check:visible,.class-proceed:visible,.class-skip.quick:visible').count()
            self.photo('retry')
            self.tap('#classReply .primary')
            expect(p.locator('.class-focus #backToQuiz')).to_be_visible()
            self.photo('revisit')
            self.tap('#backToQuiz')
            expect(p.locator('#classReply')).to_be_empty()
        answer = choices.filter(has_text=right)
        if wrong is not None:
            answer = answer.filter(has_not_text=wrong)
        expect(answer).to_have_count(1)
        self.tap(answer)
        self.see('#classReply', '答对了')
        self.visible('.class-proceed .primary')
        self.photo('correct')
        self.tap('已学过？用两题验证' if rapid else '.class-proceed .primary')
        self.route('quest/' + self.key + '/6/1')

    def solve(self, *answers):
        for index, ans in enumerate(answers):
            if index:
                self.tap('下一题')
            self.route(f'quest/{self.key}/6/{index+1}')
            assert not self.page.locator('#questPage .worked-caption,#questFeedback,#questHints,.quest-aid').count()
            if index == 2:
                self.photo('independent')
            if isinstance(ans, tuple):
                # Check a paper solution against each individual marking criterion.
                self.mark(ans[0])
                self.see('#questFeedback', '自评已达标')
            elif isinstance(ans, str):
                self.option(ans)
            else:
                self.answer(ans)
                self.see('#questFeedback', '独立答对')
            self.visible('.quest-response .primary')
            if index == 2:
                self.photo('variant')
        self.see('.quest-next-note', '4 题')
        expect(self.page.locator('.quest-tutor .primary:visible')).to_have_count(1)
        self.photo('end')

    def home(self):
        self.route('home')
        expect(self.page.get_by_text(re.compile(r'^\d+ 项未完成$'))).to_have_count(0)
        expect(self.page.locator('.outside-study')).to_have_count(0)
        self.photo('home')

    def finish(self, next_id=None):
        p = self.page
        target = p.locator('.quest-response .primary').get_attribute('data-act')
        if next_id:
            assert target == 'go:lesson/' + next_id, target
            self.tap('.quest-response .primary')
            self.route('lesson/' + next_id)
            self.photo('direct')
            # Enter as a new course, not as help for the previous question.
            assert p.locator('#tryIt .primary').get_attribute('data-act') == 'learn:' + next_id
            p.go_back()
            expect(p.locator('.trip-back')).to_be_visible()
            self.see('.quest-next-note', '4 题')
        self.tap('保存并退出')
        self.home()
        if next_id:
            assert p.locator('.hero .primary').get_attribute('data-act') == target
            self.tap('.hero .primary')
            self.route('lesson/' + next_id)
            self.photo('next')
        elif target.startswith('go:lesson/'):
            assert p.locator('.hero .primary').get_attribute('data-act') == target
        else:
            assert target == 'go:quest/' + self.key + '/7', target

    def original(self, name, answers, selector):
        p = self.page
        def expect_paper():
            # A downloaded text stem is not enough: wait for its diagrams.
            p.locator(selector).first.wait_for(timeout=45000)
            expect(p.locator('#examImages .source-failed,#examImages .photo-error')).to_have_count(0)
            assert p.locator('#examImages img').evaluate_all(
                'imgs => imgs.length && imgs.every(img => img.complete && img.naturalWidth > 0)'
            )
        self.see('.quest-followup', '两道改编题已通过')
        self.photo('challenge')
        self.tap('研读原题')
        self.see('#app', name)
        if self.sources:
            self.tap('#readHere')
            expect_paper()
            self.photo('read')
        self.tap('答原题')
        expect(p.locator('#app [data-act="sheetEnd"]')).to_have_count(1)
        expect(p.locator('#sheetMap,#sheetProgress,.sheet-heading h2')).to_have_count(0)
        if self.sources:
            expect_paper()
            assert not p.locator('#readHere').count()
        else:
            expect(p.locator('#readHere')).to_be_visible()
        self.photo('sheet')
        for letter in answers:
            self.tap(p.locator('#sheetBubbles button').filter(has_text=letter))
        self.tap('检查并交卷')
        self.see('#modal', '你选了 ' + answers)
        self.tap('提交核对')
        self.see('#app', '完全答对')
        self.see('#app', '1 / 1')
        self.photo('result')
        self.tap('学习台')
        self.home()


def position(j):
    j.open_class()
    j.views('走一圈', '走四分之三圈')
    j.tap('标出整车出隧道的瞬间')
    plus = '#modal [aria-label="增加车头位移"]'
    j.tap(*([plus]*15), '检查操作')
    j.see('#modal', '车尾')
    j.tap(*([plus]*6), '检查操作')
    j.see('#modal', '校验通过')
    j.tap('完成')
    j.example('3', '13')
    j.solve('估算它跨省行驶的平均速度', 6-(-12), (160+120)//(30-20),
            ('车头到东端，车尾还差一个车长。多用的 21−15=6 s 让车再前进 120 m。'
             '速度大小为 120/6=20 m/s，站台长 20×15=300 m。',))
    j.finish('P01-2')


def graph(j):
    j.open_class('速度与加速度图像')
    j.views('3 s', '4.5 s')
    j.example('1', '0')
    j.answer('沿负方向运动且速率增大')
    j.see('#questFeedback', '再检查一步')
    j.photo('wrong')
    j.tap('再试一次')
    j.answer('沿负方向运动且速率减小')
    j.see('#questFeedback', '订正正确')
    j.photo('assisted')
    j.tap('遮住解法重做')
    # Negative motion slows down. At rebound the acceleration is -14/0.02.
    # The last question asks for speed: add all three unsigned areas.
    j.solve('沿负方向运动且速率减小', -700, 0.8, (4+1+4)/5)
    j.finish('P02-1')


def colloid(j):
    j.open_class()
    j.tap('.field-switch button:nth-child(2)', '.field-switch button:nth-child(3)')
    j.example('不能')
    j.solve('冰水混合物', 'CaCO', 30,
            ('用半透膜袋装样，浸入蒸馏水，多次换水。胶粒留在袋内，钠离子和氯离子可透过膜。'
             '取最后一次充分渗析的外液，滴加硝酸银，若无白色沉淀可认为除盐基本完成。',))
    j.finish('C01-2')


def ions(j):
    j.open_class('电离与离子方程式')
    j.views('拆写', '沉淀', '约去')
    j.tap('配平反应，核对守恒')
    plus = [f'[aria-label="{x}加一"]' for x in ('OH⁻', 'H⁺', 'H₂O')]
    j.tap(*plus, '检验推断')
    j.see('.hc-result', '来源')
    j.photo('ratio')
    j.tap(*plus, '检验推断')
    j.see('.hc-result', '验证通过')
    j.tap('#modal [aria-label="关闭"]')
    j.example('两个', '一个')
    j.solve('NaCl', '稀硝酸', 3-4//2+2+4,
            ('各离子的量以 mmol 计。2 Ba²⁺＋2 SO₄²⁻＋3 H⁺＋3 OH⁻ → 2 BaSO₄↓＋3 H₂O。'
             '剩余 Na⁺ 3、SO₄²⁻ 1、OH⁻ 1，总电荷为零。',))
    # Check the displayed chemistry, not just the width of the surrounding card.
    eq = j.page.locator('#questFeedback .math-inline[data-tex*="2BaSO4"]')
    expect(eq).to_have_attribute('data-tex', r'\ce{2Ba^2+ + 2SO4^2- + 3H+ + 3OH- -> 2BaSO4 v + 3H2O}')
    expect(eq.locator('.katex-mathml')).to_have_count(1)
    expect(eq.locator('.katex-html .x-arrow')).to_have_count(1)
    assert eq.evaluate("""el=>{
      const pane = document.getElementById('questFeedback').getBoundingClientRect()
      const terms = [...el.querySelector('.katex-html').children].map(x=>x.getBoundingClientRect())
      return !el.classList.contains('math-scroll') &&
        terms.every(t=>t.left>=pane.left && t.right<=pane.right && t.width>0) &&
        (innerWidth>360 || terms.at(-1).top>terms[0].bottom)
    }""")
    j.finish('C01-3')


def belt(j):
    j.open_class('传送带分段运动')
    j.views('1 秒', '2 秒', '3 秒')
    j.tap('换带速，找共速时刻')
    plus = j.page.locator('#modal .hp-tick').filter(has_text='+').first
    j.tap(*([plus]*4), '检查操作', '#modal .hp-primary')
    j.tap(*([plus]*10), '检查操作', '#modal .hp-primary', '~小于 4 m/s', '确认判断')
    j.see('#modal', '判断正确')
    j.tap('#modal .hp-primary')
    j.example('4', '3')
    j.solve('为零', 4, 1.83, 4.17)
    j.finish()


def cell(j):
    j.open_class('原电池与电子路径')
    j.views('外电路', '盐桥', '取走盐桥')
    j.tap('追踪原电池的电子与离子', '闭合开关', '推进一份', '微观粒子', '符号表达')
    left = j.page.get_by_role('button', name='左侧锌池', exact=True)
    j.tap(left.nth(0), left.nth(1), j.page.locator('#modal .hc-key').filter(has_text='＋'), '检验推断')
    j.see('#modal', '验证通过')
    j.tap('#modal [aria-label="关闭"]')
    j.example('减为一半')
    j.solve('由锌片沿导线流向铜片', '向锌一侧', 9.6, 448)
    j.finish()


def projectile(j):
    j.open_class('平抛运动')
    j.views('同时释放', '减小初速', '比较间距')
    j.tap('用频闪点倒推平抛初速')
    j.tap(*([j.page.locator('#modal .hp-tick').filter(has_text='+')]*5), '检查操作')
    j.see('#modal', '校验通过')
    j.tap('#modal .hp-primary')
    j.example('两倍')
    j.solve('同时落地，甲落地速率更大', 12, 3,
            ('向右向下为正。x=8t，y=5t²。落点在斜面上，y=0.75x，即 5t²=6t，舍去 t=0，得 t=1.2 s。'
             'x=9.6 m，y=7.2 m，沿斜面距离 √(9.6²+7.2²)=12 m。碰前 vx=8 m/s，vy=12 m/s，tanα=1.5。',))
    j.finish()


def rods(j):
    j.open_class('双棒')
    j.views('两棒同速', '左棒较快')
    j.tap('逐步推导', '下一步', '下一步')
    j.example('6', rapid=True)
    j.option('为零，两棒的动生电动势沿回路相互抵消')
    j.tap('验证第二题')
    j.answer(4.5)
    j.see('.check-band', '两题独立通过')
    j.tap('直接挑战真题')
    j.option('0.80')
    j.tap('.quest-response .primary')
    j.option('0.60')
    j.original('2023 山东 · 第 12 题', 'BD', '#examImages[aria-busy="false"] .source-paper img')


def magnet(j):
    j.open_class('有界磁场')
    j.views('只加倍速率', '两者都加倍')
    j.example('不变')
    j.solve('向下，速率不变', 20, 24,
            ('正粒子初受力向上，圆心(0,0.50 m)。d<r，先从右边界出射。'
             'sinθ=d/r=0.60，θ=37°，y=r(1−cosθ)=0.10 m，故出射点(0.30 m, 0.10 m)。'
             '速度沿切线向右上，与+x轴成37°。t=(37/360)×2πr/v=1.6×10⁻⁷ s。',))
    j.tap('真题挑战')
    j.see('#app', '2024 重庆 · 第 14 题')
    j.option('8\xa0cm')
    j.tap('.quest-response .primary')
    j.option('5v')  # (4r)²+(R−2r)²=R² hence R=5r, same particle and field.
    j.see('.quest-followup', '研读原题')
    j.tap('保存并退出')
    j.home()


def pressure(j):
    j.open_class('分压')
    j.views('固定活塞', '保持总压')
    j.example('1', '4')
    j.solve('不移动', 12, 4,
            ('总物质的量为 (1+α) mol。α=1/2 时，n(A)=0.5 mol，n(B)=1 mol，分压为 1 和 2 bar。'
             'Kp=p(B)²/p(A)=4。同温下 Kp 不变。α=1/3 时两气体等量，分压均为 p/2。4=p/2，p=8 bar。',))
    j.tap('真题挑战')
    j.option('4\xa0kPa')
    j.tap('.quest-response .primary')
    j.option('9\xa0kPa')
    j.original('2022 重庆 · 第 14 题', 'B', '#examImages .photo-loaded img')


LESSONS = {
    'P01-1': (position, 360, 710), 'P01-2': (graph, 375, 720),
    'C01-1': (colloid, 375, 720), 'C01-2': (ions, 360, 710),
    'P04-3': (belt, 390, 800), 'C06-2': (cell, 390, 800), 'P05-2': (projectile, 390, 800),
    'P32-2': (rods, 412, 832), 'C10-3': (pressure, 412, 832), 'P18-2': (magnet, 412, 832),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?')
    parser.add_argument('--only', choices=LESSONS, action='append')
    parser.add_argument('--width', type=int)
    parser.add_argument('--height', type=int)
    parser.add_argument('--shots', type=Path)
    parser.add_argument('--sources', action='store_true')
    parser.add_argument('--webkit', action='store_true')
    args = parser.parse_args()
    if args.shots:
        args.shots.mkdir(exist_ok=True, parents=True)
    failed = []
    with site(args.url) as base, sync_playwright() as pw:
        browser = (pw.webkit.launch(executable_path=os.getenv('WEBKIT')) if args.webkit else
                   pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium')))
        for key in args.only or LESSONS:
            task, width, height = LESSONS[key]
            j = Phone(browser, base, key, args.width or width, args.height or height, args.shots)
            j.sources = args.sources
            try:
                task(j)
                print('PASS', key, j.release, browser.browser_type.name, j.page.viewport_size, j.count, 'actions')
            except Exception:
                traceback.print_exc()
                print('FAIL', key, j.page.url, j.errors)
                if args.shots:
                    j.page.screenshot(path=args.shots / (key+'-failure.png'), scale='css')
                failed.append(key)
            finally:
                j.profile.close()
        browser.close()
    if failed:
        raise SystemExit('FAILED ' + ', '.join(failed))


if __name__ == '__main__':
    main()
