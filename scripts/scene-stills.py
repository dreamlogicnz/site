"""Makes the pictures in public/film/: three for "One job, start to finish" on the home page, and one of all forty
invoices in the air for the picture shown when the site is shared. Run it again if scripts/scene.ts,
src/scripts/paper.ts or the numbers change. Needs Playwright and Chrome, and `npm run dev` running in another window.

    python3 scripts/scene-stills.py [http://localhost:4321]
"""
import base64, os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321'
AT = {'all-forty': 0.5, 'checked': 1.5, 'match': 2.8, 'need-you': 3.9}  # how far through the job each picture is
DRAW = """async (at) => {
  const { Paper } = await import('/src/scripts/paper.ts'), { all, gateAt } = await import('/scripts/scene.ts');
  const c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;left:0;top:0;width:960px;height:720px';
  document.body.append(c);
  const paper = await Paper.make(c, 600), out = [];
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
    for name, picture in zip(AT, page.evaluate(DRAW, list(AT.values()))):
        with open(f'public/film/{name}.webp', 'wb') as f:
            f.write(base64.b64decode(picture.split(',')[1]))
        print(f'public/film/{name}.webp', os.path.getsize(f'public/film/{name}.webp') // 1024, 'KB')
    browser.close()
