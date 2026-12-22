from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    for w,h in [(390,844),(1440,900)]:
        p=browser.new_page(viewport={'width':w,'height':h})
        errors=[]
        p.on('pageerror',lambda err: errors.append(str(err)))
        p.goto('http://127.0.0.1:8765/')
        p.evaluate("localStorage.times='bad'")
        p.reload()
        def start():
            p.evaluate("active=0;D.showModal();play(1)")
            p.keyboard.press('Space')
            assert p.evaluate('!playing')
        start()
        p.keyboard.press('ArrowRight')
        p.reload()
        start()
        assert p.evaluate('saved["0-1"]')==10
        p.evaluate("let slider=D.querySelector('input');slider.value=slider.max;slider.oninput()")
        p.get_by_label('重新播放').click()
        assert p.evaluate('playing && saved["0-1"]===0')
        p.keyboard.press('Escape')
        assert not p.locator('.demo').count()
        assert not errors,errors
        print(w,'OK')
        p.close()
    browser.close()
