"""Makes public/film/1.webp to 4.webp: the still pictures shown in place of the scrolling scene when somebody
has motion turned off, or a browser that can't draw it. Run again if src/scripts/film.ts or paper.ts changes how
things look. Needs Playwright and Chrome, and `npm run dev` running in another window.

    python3 scripts/film-stills.py [http://localhost:4321]
"""
import base64, os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321'
AT = [0.5, 1.5, 2.8, 3.9]  # how far through the scene each picture is, in screens
DRAW = """async (at) => {
  const { Paper } = await import('/src/scripts/paper.ts'), { all, gateAt } = await import('/src/scripts/film.ts');
  await Promise.all([300, 400, 600].map((w) => document.fonts.load(`${w} 40px Outfit`)));
  const c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;left:0;top:0;width:960px;height:720px';
  document.body.append(c);
  const paper = new Paper(c, 1.25), out = [];
  const stage = { w: 960, h: 720, room: { x: 0, y: 0, w: 900, h: 620 }, spots: [-298, 0, 298].map((x) => ({ x, y: 0, w: 272, h: 385 })), unit: 720, start: -1 };
  for (const s of at) {
    paper.draw(all(s, 4, stage), gateAt(s, stage));
    out.push(c.toDataURL('image/webp', 0.8));
  }
  return out;
}"""

with sync_playwright() as p:
    chrome = '/usr/bin/google-chrome'
    browser = p.chromium.launch(executable_path=chrome if os.path.exists(chrome) else None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    page = browser.new_page(viewport={'width': 960, 'height': 720})
    page.goto(BASE + '/privacy/')
    os.makedirs('public/film', exist_ok=True)
    for i, picture in enumerate(page.evaluate(DRAW, AT)):
        with open(f'public/film/{i + 1}.webp', 'wb') as f:
            f.write(base64.b64decode(picture.split(',')[1]))
        print(f'public/film/{i + 1}.webp', os.path.getsize(f'public/film/{i + 1}.webp') // 1024, 'KB')
    browser.close()
