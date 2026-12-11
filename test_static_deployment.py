"""Run against a static server (Python Playwright + Chromium needed).
Example: FEYDA_BASE_URL=http://127.0.0.1:3011/ python tests/test_static_deployment.py
"""
import os
from playwright.sync_api import sync_playwright

base = os.environ.get('FEYDA_BASE_URL', 'http://127.0.0.1:3011/')
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    errors, failed = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda response: failed.append((response.status, response.url))
            if response.status >= 400 and response.url.startswith(base) else None)
    # The website must remain usable if the optional Google Fonts stylesheet is unavailable.
    page.route('https://fonts.googleapis.com/**', lambda route: route.abort())
    page.goto(base, wait_until='domcontentloaded')
    page.evaluate('localStorage.clear()')
    page.reload(wait_until='domcontentloaded')
    page.wait_for_function("Array.from(document.images).every(img => img.complete && img.naturalWidth > 0)")
    img_info = page.locator('img').evaluate_all('(xs) => xs.map(i => ({alt: i.alt, width: i.naturalWidth, inline: i.currentSrc.startsWith("data:")}))')
    assert len(img_info) >= 7 and all(x['width'] > 0 and x['inline'] for x in img_info), img_info
    print('Inline images:', img_info)
    assert page.evaluate('document.documentElement.scrollWidth - innerWidth') == 0
    page.locator('.landing-nav [data-lang=ar]').click()
    assert page.locator('html').get_attribute('dir') == 'rtl'
    page.locator('.landing-nav .btn-primary').click()
    for tab in ['dashboard', 'suppliers', 'missions', 'academy', 'bpp', 'messages', 'pricing']:
        page.locator('.mobile-menu-btn').click()
        page.locator(f'[data-tab={tab}]').click()
        assert len(page.locator('#appContent').inner_text()) > 10, tab
    page.locator('.mobile-menu-btn').click()
    page.locator('[data-tab=academy]').click()
    page.locator('#compChips button').first.click()
    page.locator('#compChips [data-action="comp_goal:learn"]').click()
    assert page.locator('#compMessages .quiz-option:not([disabled])').count() > 0
    page.locator('#botFab').click()
    page.locator('#botInput').fill('واش هو SEO')
    page.locator('#botInput').press('Enter')
    assert 'SEO' in page.locator('#botMessages .bot-msg.bot').last.inner_text()
    print('All main tabs, RTL, quiz, assistant and mobile width passed.')
    print('JavaScript errors:', errors, 'Failed local requests:', failed)
    assert not errors and not failed
    browser.close()
