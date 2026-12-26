"""End-to-end touch checks for seven student journeys on a built site.

Run python3 tools/mobile_journeys.py [https://kvx07.github.io/LiHuaGo/]
with optional --shots DIR, --desktop or --webkit (Playwright WebKit required). Each learner starts at the homepage with a new
browser profile. No URL shortcuts, imported progress, or access to answer keys.
The answers below are derived from the problems, independent of the app.
"""
from argparse import ArgumentParser
from contextlib import contextmanager
import os
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.parse import unquote

from playwright.sync_api import sync_playwright, expect
from offline import serve


class Journey:
    def __init__(self, browser, url, key, width, height, shots):
        self.touch = width < 900
        self.profile = browser.new_context(
            viewport=dict(width=width, height=height), screen=dict(width=width, height=height),
            locale='zh-CN', timezone_id='Asia/Shanghai', device_scale_factor=2,
            is_mobile=self.touch, has_touch=self.touch,
            reduced_motion='reduce' if key in ('foundation', 'verify') else 'no-preference',
        )
        self.key, self.shots, self.errors, self.count = key, shots, [], 0
        self.page = p = self.profile.new_page()
        p.on('pageerror', lambda e: self.errors.append(str(e)))
        p.on('response', lambda r: self.errors.append((r.status, r.url)) if r.status >= 400 else None)
        p.set_default_timeout(9000)
        p.goto(url, timeout=90000)
        p.wait_for_selector('#app h1')
        self.release = p.locator('meta[name="island-release"]').get_attribute('content')
        assert self.release, 'test the packaged entry'
        self.layout()

    def layout(self):
        p = self.page
        widths = p.evaluate("""() => {
          const m = document.getElementById('modal')
          return [innerWidth, document.documentElement.scrollWidth, m.open ? m.scrollWidth - m.clientWidth : 0]
        }""")
        assert widths[1] <= widths[0] + 1 and widths[2] <= 1, (p.url, widths)
        assert not self.errors, self.errors
        assert not p.locator('.katex-error:visible').count(), p.url

    def photo(self, name):
        self.page.evaluate('document.fonts.ready')
        self.layout()
        if self.shots:
            self.page.screenshot(path=self.shots / f'{self.key}-{name}.png', scale='css')

    def tap(self, *names):
        p = self.page
        for name in names:
            if not isinstance(name, str):
                el = name
            elif name.startswith(('#', '.', '[')):
                el = p.locator(name + ':visible')
            elif name.startswith('~'):
                el = p.get_by_text(name[1:], exact=False)
            else:
                el = p.get_by_text(name, exact=True)
            button = el.first
            if self.touch:
                button.tap()
            else:
                button.click()
            self.count += 1
            self.layout()

    def route(self, path):
        assert unquote(self.page.url).endswith('#/' + path), (path, unquote(self.page.url))

    def see(self, selector, text):
        expect(self.page.locator(selector).first).to_contain_text(text)

    def visible(self, selector):
        self.page.wait_for_function("""sel => {
          const el = document.querySelector(sel)
          if (!el) return false
          const r = el.getBoundingClientRect()
          const top = document.elementFromPoint(r.left+r.width/2, r.top+r.height/2)
          return r.height && r.top >= 0 && r.bottom <= innerHeight+1 && el.contains(top)
        }""", arg=selector, timeout=4000)

    def contrast(self, selector):
        # Compare the rendered text with its first opaque ancestor, including
        # hover/focus and the sound switch's selected state on a dark mast.
        ratio = self.page.locator(selector).first.evaluate("""el=>{
            const lum = (color) => {
              const rgb=color.match(/[0-9.]+/g).slice(0,3).map(val=>Number(val)/255)
              return rgb.reduce((sum,c,i) => sum + [0.2126,0.7152,0.0722][i] *
                (c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4),0)
            }
            let parent=el
            while (parent && getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)')
              parent=parent.parentElement
            const a=lum(getComputedStyle(el).color)
            const b=lum(parent ? getComputedStyle(parent).backgroundColor : 'rgb(255,255,255)')
            return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)
        }""")
        assert ratio >= 4.5, (selector, ratio)

    def reload(self):
        self.page.reload(timeout=60000)
        self.page.wait_for_selector('#app h1')
        self.layout()

    def answer(self, reply):
        if isinstance(reply, str):
            self.tap(reply)
        else:
            self.page.fill('#questField', str(reply))
        self.tap('检查答案')

    def mark(self, text, all_points=True):
        self.page.fill('#questField', text)
        self.tap('写完了，核对得分点')
        points = self.page.locator('.quest-rubric label')
        assert points.count() >= 2
        for i in range(points.count() if all_points else 1):
            self.tap(points.nth(i))
        self.tap('确认自评')

    def option(self, pattern):
        # Read the visible option typesetting, ignoring the shuffled A/B/C.
        el = self.page.locator('.quest-choice').filter(has_text=pattern)
        expect(el).to_have_count(1)
        self.tap(el, '检查答案')
        self.see('#questFeedback', '独立答对')

    def search(self):
        self.tap('课程')
        self.page.fill('#search', '平抛运动')
        self.see('#app', '找到 1 个考点')
        self.tap('探索')
        self.route('quest/P05-2')


def classroom(j):
    # Only visible actions. Distinguish the displacement from the path length,
    # then apply the idea in a different reference frame without consulting a key.
    p = j.page
    j.tap('.hero .primary')
    j.route('lesson/P01-1')
    j.see('.class-copy header', '背包')
    j.see('.class-term', '参考系')
    j.photo('first-lesson')
    j.tap('走一圈', '#insight .class-forward', '先写下思路')
    p.fill('#working', '向东为正，乘客向西走的位移记成负值。')
    j.reload()
    expect(p.locator('#working')).to_have_value('向东为正，乘客向西走的位移记成负值。')
    j.tap('看解题步骤')
    j.see('#classModel', '方向向东')
    j.photo('example')
    j.tap('#worked .class-forward')
    j.tap(p.locator('.class-choice').filter(has_text='13'))
    j.see('#classReply', '路程')
    j.photo('feedback')
    j.tap('回看「路程与位移」')
    j.see('.class-focus', '起点和终点')
    j.reload()
    j.visible('#backToQuiz')
    j.tap('回到随堂题')
    j.tap(p.locator('.class-choice').filter(has_not_text='13'))
    j.see('#classReply', '答对了')
    j.tap('.class-proceed .primary')
    j.route('quest/P01-1/6/1')
    j.answer('估算它跨省行驶的平均速度')
    j.see('#questFeedback', '独立答对')
    j.tap('下一题')
    p.fill('#questField', '18')
    j.tap('保存并退出', '[href="#/exams"]', '.practice-set .primary')
    j.route('quest/P01-1/6/2')
    expect(p.locator('#questField')).to_have_value('18')
    j.tap('检查答案')
    j.see('#questFeedback', '独立答对')
    j.tap('保存并退出', '化学', '课程', '电离与离子方程式')
    j.route('lesson/C01-2')
    j.see('.class-term', '阳离子')
    j.tap('.reading-nav [data-act="readPart:tryIt"]', '一个', '回看板书')
    j.see('.class-focus', '每个钙离子对应两个氯离子')
    j.photo('ionic-charge')
    j.tap('回到随堂题', '两个')
    j.see('#classReply', '答对了')


def foundation(j):
    p = j.page
    j.tap('入岛诊断')
    j.visible('[data-act="diagnose"]')
    j.tap('开始诊断', '沿正方向运动且速率增大', '提交答案')
    j.visible('#feedback [data-act="next"]')
    j.see('#feedback', '速度')
    j.photo('diagnostic')
    j.tap('分步看图', '后来的箭头')
    j.see('.step-reason', '绝对值')
    j.tap('回到诊断', '下一题')
    p.fill('#answer', '12')
    j.tap('提交答案')
    j.see('#feedback', '16')
    j.visible('#feedback [data-act="next"]')
    for _ in range(3):
        j.tap('下一题', '暂时不会')
        j.visible('#feedback [data-act="next"]')
    j.tap('下一题', '大于静止时的示数', '提交答案')
    j.visible('#feedback [data-act="finish"]')
    j.tap('查看结果')
    j.see('.placement .first-stop', '摩擦方向')
    j.photo('prescription')
    j.tap('拆解第 3 题')
    j.see('#modal', '箱底记号')
    assert not p.locator('.step-reason').count()
    j.tap('在带面记号左边')
    j.see('.step-reason', '向左滑')
    j.photo('relative-motion')
    j.tap('看图解第 1 步')
    j.see('#stepBody', '箱底点')
    j.tap('.step-picture')
    assert p.locator('.step-art').evaluate('e=>e.scrollWidth>e.clientWidth')
    j.tap('.step-picture', '合上图解重做')
    j.route('quest/P03-2/6/1')
    assert not p.locator('.worked-figure').count()
    j.answer('向左')
    j.see('#questFeedback', '拆解这道题')
    j.answer('向右')
    j.see('#questFeedback', '订正正确')
    j.tap('遮住解法重做')
    j.reload()
    j.answer('向右')
    j.see('#questFeedback', '独立答对')
    j.see('.quest-next-note', '还有 4 道诊断题')
    j.tap('回看诊断')
    j.see('.resultstats', '1 / 6')
    assert '摩擦方向' not in p.locator('.first-stop').inner_text()
    p.go_back()
    j.route('quest/P03-2/6/1')
    j.tap('练习选项', '[aria-label="现场地图"]', '[data-landing="1"]', '观察现场')
    j.answer('墙给打磨头的支持力')
    j.answer('墙给打磨头向上的静摩擦力')
    j.see('#questFeedback', '订正正确')
    j.tap('下一步 · 操作', '[data-station="set.0.2"]', '24 N', '试放打磨头', '下一步 · 发现')
    j.answer('大小不变，方向由上变下')
    j.tap('下一步 · 推导')
    j.answer(20)
    j.tap('下一题')
    j.answer('向下 5 N')
    j.tap('下一题')
    j.answer(8)
    expect(p.locator('#questField')).to_be_editable()
    j.answer(6)
    j.see('#questFeedback', '订正正确')
    j.tap('下一题')
    j.answer('仍向上 6 N')
    j.tap('下一步 · 引导')
    j.answer('前者为静摩擦，后者为滑动摩擦')
    j.tap('下一题')
    j.answer(0.3)
    j.tap('下一题')
    j.answer('会，水平拉力超过新的静摩擦上限')
    j.tap('下一步 · 独立训练')
    j.route('quest/P03-2/6/2')
    j.answer(12)
    j.tap('下一题')
    j.answer(9.5)
    j.tap('下一题', '[data-quest="hint"]')
    j.tap('拆解这道题')
    j.see('#stepBody', '摩擦力的代数值')
    j.tap('继续作答')
    j.see('.quest-aid', '已查阅讲解，本次记为辅助练习')
    j.mark('N=8 N，最大静摩擦力6.4 N，沿斜面向下的重力分量为6 N。', False)
    j.tap('先到真题')
    j.route('quest/P03-2/7/1/P2024-广西-2')
    j.answer('一样大')
    j.tap('.quest-response .primary')
    j.route('quest/P03-2/7/2/P2024-广西-2')
    j.option('25')
    j.see('.quest-followup', '斜面静止范围')
    j.photo('return-to-gap')
    j.tap('独立重做第 4 题')
    assert not p.locator('.worked-figure,.quest-rubric,#questHints').count()
    expect(p.locator('#questField')).to_have_value('')
    j.mark('N=8 N，最大静摩擦力6.4 N。f=6−F，|6−F|≤6.4，与F≥0取交集为0到12.4 N，含端点。'
           'F从小到大经过6 N时，摩擦力由向上变零再向下。')
    j.see('.quest-followup', '广西')
    j.tap('返回现场')
    j.see('.room-name', '7 / 7')
    j.tap('回看真题')
    j.route('quest/P03-2/7/1/P2024-广西-2')
    j.tap('换一份材料')
    assert '/7/1/' in p.url and '广西' not in unquote(p.url)
    assert not p.locator('#questFeedback').count()
    j.reload()
    assert '/7/1/' in p.url


def intermediate(j):
    p = j.page
    j.tap('化学')
    assert not p.locator('.time-chooser, .story .eyebrow, #foot .wrap > span').count()
    j.tap('.choose-range')
    expect(p.locator('#studyMinutes')).to_be_hidden()
    p.select_option('#diagScope', 'C06')
    j.tap('只练本章', '.study-options summary')
    p.select_option('#studyPhase', 'term')
    p.select_option('#studyMinutes', '15')
    j.visible('#studyMinutes')
    j.visible('[data-act="saveScope"]')
    j.see('#rangePreview', '本次 4 项')
    j.see('#rangePreview', '解题第一步')
    j.photo('scope')
    j.tap('保存路线')
    j.see('.hero', '速率曲线与反应限度')
    j.visible('.hero .primary')
    j.tap('物理')
    expect(p.locator('.hero .open-today')).to_have_count(0)
    j.tap('化学')
    j.see('.hero .open-today','0 / 4')
    j.tap('先判第一步', '~两种物质浓度是否相等', '看结果与下一题', '独立解题')
    j.answer('正逆反应仍在进行且速率相等')
    j.see('.quest-next-note', '确认自己能辨清条件')
    j.tap('再判第一步', '~颜色对应的浓度', '看结果与下一题')
    j.see('.decision-question', '系数换速率')
    j.tap('下一题')
    j.route('quest/C06-3/6/2')
    j.answer(0.03)
    j.see('#questFeedback', '消耗')
    j.tap('拆解这道题')
    j.see('#stepBody', '氨的浓度变化量')
    j.photo('mole-ratio')
    j.tap(p.locator('.step-picks button').filter(has_text='÷3'))
    j.see('.step-reason', '两份')
    j.tap('回到原题订正')
    j.reload()
    expect(p.locator('#questField')).to_have_value('0.03')
    j.see('.quest-aid', '辅助练习')
    j.answer(0.02)
    j.tap('遮住解法重做')
    j.answer(0.02)
    j.see('#questFeedback', '独立答对')
    j.see('.session-cue', '3 / 4')
    j.tap('.logo')
    j.see('.hero', '改变条件')
    p.go_back()
    j.route('quest/C06-3/6/2')
    j.tap('动手验证', '不移动', '相等且非零', '检验推断')
    j.see('#handsLab .session-cue', '4 / 4')
    j.tap('#modal [aria-label="关闭"]')
    j.see('.session-cue', '4 / 4')
    j.tap('.logo')
    j.see('.hero', '本次安排已完成')
    j.reload()
    j.see('.hero', '4 / 4')
    j.photo('completed')
    p.go_back()
    j.route('quest/C06-3/6/2')
    j.see('.session-cue', '4 / 4')
    j.tap('查看本次安排')
    j.see('#modal', '本次安排已完成')


def advanced(j):
    p = j.page
    j.search()
    j.tap('冲刺')
    j.route('quest/P05-2/6/4')
    j.mark('5t²=8t×0.75，取非零解1.2s。水平位移9.6m，沿斜面距离9.6/0.8=12m。'
           '末速度竖直向下12m/s，tanα=12/8=1.5。')
    j.see('.quest-next-note', '3 道')
    j.photo('sprint')
    j.tap('下一步 · 真题挑战')
    j.route('quest/P05-2/7/1/P2024-浙江（1月）-8')
    assert '根据两段落差' not in p.locator('.quest-intro').inner_text()
    assert not p.locator('.quest-choice.right,#questFeedback,#questHints').count()
    j.photo('challenge')
    # h, 2h give two times. Horizontal displacement inside the bucket is D/2.
    j.option(re.compile(r'4.*[-−].*2.*D/2', re.S))
    j.tap('.quest-response .primary')
    j.route('quest/P05-2/7/2/P2024-浙江（1月）-8')
    j.option('3')
    j.see('.quest-followup', '重庆')
    j.photo('advance')
    j.tap('挑战进阶题')
    j.route('quest/P05-2/7/1/P2022-重庆-14')
    # Horizontal distance 2sqrt(2)H/3, duration sqrt(H/(2g)).
    j.option(re.compile(r'43gH'))
    j.tap('.quest-response .primary')
    j.option('6')
    j.tap('研读原题')
    j.route('item/P/P2022-重庆-14')
    j.tap('返回本题')
    j.route('quest/P05-2/7/2/P2022-重庆-14')
    j.see('.quest-followup', '重庆')
    j.tap('返回现场')
    j.see('.room-name', '1 / 7')


def verify(j):
    j.search()
    j.tap('已学过？用两题验证')
    j.answer('同时落地，甲落地速率更大')
    j.tap('验证第二题')
    j.route('quest/P05-2/6/3')
    j.page.fill('#questField', '300 cm/s')
    j.tap('检查答案')
    j.see('.check-band', '两题独立通过')
    j.tap('直接挑战真题')
    assert '/7/1/' in j.page.url
    j.tap('练习选项', '[aria-label="现场地图"]')
    j.see('.room-name', '0 / 7')


def chapter(j):
    """The order is random. Mark a plausible error when its question appears."""
    p = j.page
    j.tap('课程')
    p.fill('#search', '有界磁场')
    j.see('#app', '找到 1 个考点')
    j.tap('章节测试')
    j.see('#app', '安培力与洛伦兹力')
    for i in range(6):
        wrong = p.get_by_text('向上，速率不变', exact=True)
        if wrong.count():
            j.tap(wrong, '提交答案')
        elif '首次返回' in p.locator('.question').inner_text() and p.locator('#answer').count():
            p.fill('#answer', '12')
            j.tap('提交答案')
        else:
            j.tap('暂时不会')
        j.visible('#feedback [data-act="' + ('finish' if i == 5 else 'next') + '"]')
        if i == 0:
            j.photo('feedback')
        if not j.touch:
            p.keyboard.press('Enter')
            j.layout()
        else:
            j.tap('下一题' if i < 5 else '查看结果')
    j.see('.resultstats', '0 / 6')
    j.photo('results')
    # Work through the six actual assignments, even when their order changes.
    # Use the text on the screen, never an answer stored by the application.
    solved = set()
    for left in range(5, -1, -1):
        j.tap('~拆解第', '合上图解重做')
        assert p.url not in solved
        solved.add(p.url)
        prompt = p.locator('#questPrompt').inner_text()
        if '一段水平直导线' in prompt:
            j.answer('沿纸面向上')
        elif '直导线通' in prompt:
            j.answer(0.30)
        elif '半圆弧导线' in prompt:
            j.answer(0.4)
        elif '导体棒' in prompt:
            j.mark('BIL=mg sin30°，B=0.25 T。反向后两力都沿斜面向下，合力1.0 N，故a=10 m/s²，沿斜面向下。')
        elif '电子以水平' in prompt:
            j.answer('向下，速率不变')
        elif '轨迹半径是多少' in prompt:
            j.answer(20)
        elif '首次返回' in prompt:
            j.answer(24)
        elif '条形区域' in prompt:
            j.mark('圆心在(0,0.50 m)，sinθ=0.30/0.50，θ约37°，速度向右上与x轴正向成37°。'
                   '离场位置(0.30 m,0.10 m)。时间为37/360 × 2πr/v，约1.6×10⁻⁷ s。')
        elif '带相反电荷' in prompt:
            j.answer('仍沿直线匀速通过')
        elif '选速器的电场强度' in prompt:
            j.answer(200)
        elif '一价正离子' in prompt:
            j.answer(2.25)
        elif '回旋加速器' in prompt:
            j.mark('基频f=qB/(2πm)=10⁷/π Hz，最大速率为qBR/m=1.0×10⁷ m/s。'
                   '提高电压只会增大每次加速的动能增量，半径受限，最大速率不变。')
        else:
            raise AssertionError(prompt)
        j.see('.quest-next-note', f'还有 {left} 道题' if left else '都已独立做对')
        if left == 5:
            j.tap('回看报告')
            j.see('.resultstats', '0 / 6')
            j.see('.result-key', '重练 5 题')
            j.see('.resultstats > div:last-child strong', '5')
            j.see('.reader-head', '已补完 1 / 6')
            p.select_option('#resultFilter', 'gaps')
            expect(p.locator('[data-result-key]:visible')).to_have_count(5)
            j.tap('#printReportSet')
            expect(p.locator('.sheet-item')).to_have_count(5)
            j.tap('#modal [aria-label="关闭"]')
            p.select_option('#resultFilter', 'all')
            p.evaluate('window.scrollTo(0,0)')
            j.photo('after-one')
    j.tap('回看报告')
    j.see('.resultstats', '0 / 6')
    j.see('.result-key', '已独立补完')
    j.see('.reader-head', '6 题已全部补完')
    j.see('.resultstats > div:last-child strong', '0')
    expect(p.locator('.result-mark.ok')).to_have_count(6)
    assert not p.locator('.result-key [data-act^="redo:"]').count()
    j.photo('repaired')


def story(j):
    """Use the optional story and a night palette, then leave a real draft."""
    p = j.page
    j.tap('化学', '入岛故事', '~去灯塔', '铜离子')
    j.see('#pierFeedback', '提供电子的是')
    assert not p.get_by_text('直接登记角色', exact=False).first.is_visible()
    j.tap('登记角色')
    p.fill('#captain', '海风')
    j.tap('高马尾', '眼镜')
    expect(p.locator('#styleForm [data-shore]')).to_have_count(0)
    j.tap('登记并出发', '#mast [aria-label="学习设置"]', '夜航', '#modal [aria-label="关闭"]')
    assert p.evaluate("shoreSeason()==='night' && db.traveler.look.gear===2")
    j.see('#app', '海风')
    j.photo('island')
    j.tap('6 题入岛诊断')
    p.select_option('#diagScope', 'C06')
    j.tap('只练本章', '开始诊断')
    j.contrast('#mast [data-act="leave"]')
    j.photo('night')
    j.tap('吸热，因为必须点燃', '提交答案', '分步看图', '起点与终点的能量')
    j.see('.step-reason', '能垒')
    j.tap('回到诊断', '下一题')
    p.fill('#answer', '93')
    j.tap('保存并退出')
    j.see('.hero', '已作答 1 / 6')
    j.reload()
    j.tap('继续训练')
    expect(p.locator('#answer')).to_have_value('93')
    j.tap('提交答案', '下一题', '由锌片穿过溶液流向铜片', '提交答案')
    j.see('#feedback', '阴阳离子')
    j.tap('下一题', '暂时不会', '下一题', '正逆反应仍在进行且速率相等', '提交答案', '下一题')
    p.fill('#answer', '0.02')
    j.tap('提交答案', '查看结果')
    j.see('.resultstats', '3 / 6')
    j.tap('拆解第 3 题', '得到电子', '合上图解重做')
    j.route('quest/C06-2/6/1')
    j.contrast('#mast .trip-back')
    j.tap('练习选项')
    j.contrast('#practiceOptions .trip-sound')
    j.tap('#practiceOptions .trip-sound')
    j.contrast('#practiceOptions .trip-sound')
    j.tap('#practiceOptions .trip-sound', '练习选项')
    j.photo('electrodes')
    j.tap('[aria-label="知识讲解"]')
    j.see('.exercise-lead', '稀硫酸')
    j.see('.exercise-lead', '硫酸铜溶液')
    j.photo('bridge')
    j.tap('看本题图解')
    j.see('#stepBody', '氢离子')
    j.tap('#stepBody [data-step-action="resume"]')
    j.route('quest/C06-2/6/1')
    j.see('.quest-aid', '已查阅讲解')
    j.answer('由锌片沿导线流向铜片')
    j.see('#questFeedback', '借助提示完成')
    j.tap('遮住解法重做')
    j.reload()
    j.answer('由锌片沿导线流向铜片')
    j.see('.quest-next-note', '还有 2 道诊断题待补')
    j.tap('回看诊断')
    j.see('.resultstats', '3 / 6')
    j.see('.reader-head', '已补完 1 / 3')
    j.photo('progress')


@contextmanager
def site(url):
    if url:
        yield url
        return
    with TemporaryDirectory() as folder:
        server, base, _ = serve(folder)
        try:
            yield base
        finally:
            server.shutdown()
            server.server_close()


if __name__ == '__main__':
    tests = [(classroom, 375, 734), (foundation, 360, 710), (intermediate, 390, 760), (advanced, 412, 832), (verify, 320, 610),
             (chapter, 360, 722), (story, 375, 667)]
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?')
    parser.add_argument('--only', choices=[t.__name__ for t, _, _ in tests])
    parser.add_argument('--shots', type=Path)
    parser.add_argument('--desktop', action='store_true')
    parser.add_argument('--webkit', action='store_true')
    args = parser.parse_args()
    if args.shots:
        args.shots.mkdir(exist_ok=True, parents=True)
    failed = []
    with site(args.url) as base, sync_playwright() as pw:
        browser = (pw.webkit.launch(executable_path=os.getenv('WEBKIT')) if args.webkit else
                   pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium')))
        for test, width, height in tests:
            if args.only and args.only != test.__name__:
                continue
            if args.desktop:
                width, height = 1280, 820
            j = Journey(browser, base, test.__name__, width, height, args.shots)
            try:
                test(j)
                print(f'PASS {j.release} {browser.browser_type.name} {j.key} {width}x{height}, {j.count} actions', flush=True)
            except Exception as exc:
                failed.append(j.key)
                if j.shots:
                    j.page.screenshot(path=j.shots / f'{j.key}-failure.png', scale='css')
                import traceback
                traceback.print_exc()
                print(j.page.url, j.errors, flush=True)
            finally:
                j.profile.close()
        browser.close()
    if failed:
        raise SystemExit('FAILED ' + ', '.join(failed))
