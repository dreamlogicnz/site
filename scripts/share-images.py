# Makes the pictures shown when a link is shared: 1200 x 630, put together from the built site's own parts.
# Needs Python with Playwright and Pillow. Serve the site first (npm run build && npx astro preview --port 4399),
# run this from the project folder, then build again.
import glob, json, os, shutil, subprocess
from PIL import Image
from playwright.sync_api import sync_playwright

B = 'http://localhost:4399'
OUT = 'public/share'
os.makedirs(OUT, exist_ok=True)
jobs=json.loads(subprocess.run(['node','--input-type=module','-e',"const {jobs}=await import('./src/data/jobs.ts');console.log(JSON.stringify(jobs.map(j=>({slug:j.slug,name:j.name,heading:j.heading}))))"],capture_output=True,text=True).stdout)
BASE="""<style>
 .shot{position:fixed;inset:0;z-index:99;width:1200px;height:630px;overflow:hidden;background:radial-gradient(ellipse at 80% 20%,#2c3f4d 0%,#16212a 60%);color:#f3f5f6;font-family:Outfit}
 .shot .logo{position:absolute;left:64px;top:52px;font-size:38px}
 .shot h1{position:absolute;left:64px;margin:0;font-weight:300;letter-spacing:-0.035em;line-height:1.04;text-wrap:balance}
 .shot .name{position:absolute;left:66px;bottom:56px;font-size:28px;color:#c9d4dc}
 .shot .art{position:absolute}
</style>"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('google-chrome')); pg=b.new_page(viewport={'width':1200,'height':630},reduced_motion='reduce',device_scale_factor=1)
    # home: the headline and the forty invoices in the air (public/film/all-forty.webp, from scene-stills.py)
    pg.goto(B+'/'); pg.wait_for_timeout(200)
    pg.evaluate("""(css)=>{const s=document.createElement('div');s.className='shot';s.innerHTML=css;
      const i=new Image();i.src='/film/all-forty.webp';i.className='art';i.style.cssText='left:500px;top:-18px;width:830px';s.append(i);
      const l=document.querySelector('.home .logo').cloneNode(true);l.style.setProperty('--logo-word','38px');s.append(l);
      const h=document.createElement('h1');h.textContent=document.querySelector('h1').textContent;h.style.cssText='top:196px;font-size:84px;width:500px;color:#fff';s.append(h);
      document.body.append(s);return i.decode()}""",BASE); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/home.png')
    for j in jobs:
        pg.goto(f"{B}/jobs/{j['slug']}/"); pg.wait_for_timeout(200)
        pg.evaluate("""([css,j])=>{const s=document.createElement('div');s.className='shot';s.innerHTML=css;
          const l=document.querySelector('.home .logo').cloneNode(true);l.style.setProperty('--logo-word','38px');s.append(l);
          const h=document.createElement('h1');h.textContent=j.heading;h.style.cssText='top:176px;font-size:70px;width:600px;color:#fff';s.append(h);
          const d=document.querySelector('.pic svg').cloneNode(true);d.classList.add('art');d.style.cssText='left:718px;top:182px;width:420px';s.append(d);
          const n=document.createElement('p');n.className='name';n.textContent=j.name;s.append(n);document.body.append(s)}""",[BASE,j]); pg.wait_for_timeout(200); pg.screenshot(path=f"{OUT}/{j['slug']}.png")
    pg.goto(B+'/pricing/'); pg.wait_for_timeout(200)
    pg.evaluate("""(css)=>{const s=document.createElement('div');s.className='shot';s.innerHTML=css;
      const l=document.querySelector('.home .logo').cloneNode(true);l.style.setProperty('--logo-word','38px');s.append(l);
      const h=document.createElement('h1');h.textContent=document.querySelector('h1').textContent;h.style.cssText='top:196px;font-size:76px;width:560px;color:#fff';s.append(h);
      const m=document.querySelector('.paper.sheet').cloneNode(true);m.classList.add('art');m.style.cssText='left:716px;top:48px;width:400px;color:#16212a;font-size:15px';s.append(m);
      const n=document.createElement('p');n.className='name';n.textContent='Pricing';s.append(n);document.body.append(s)}""",BASE); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/pricing.png')
    pg.goto(B+'/security/'); pg.wait_for_timeout(200)
    pg.evaluate("""(css)=>{const s=document.createElement('div');s.className='shot';s.innerHTML=css;
      const l=document.querySelector('.home .logo').cloneNode(true);l.style.setProperty('--logo-word','38px');s.append(l);
      const h=document.createElement('h1');h.textContent=document.querySelector('h1').textContent;h.style.cssText='top:210px;font-size:84px;width:520px;color:#fff';s.append(h);
      const m=document.querySelector('.plan').cloneNode(true);m.classList.add('art');m.style.cssText='left:640px;top:64px;width:500px;color:#16212a;padding:26px';s.append(m);
      const n=document.createElement('p');n.className='name';n.textContent='Data and security';s.append(n);document.body.append(s)}""",BASE); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/security.png'); b.close()
for f in sorted(glob.glob(OUT + '/*.png')):
    Image.open(f).convert('RGB').save(f[:-4] + '.jpg', quality=86, optimize=True, progressive=True)
    os.remove(f)
    print(f[:-4] + '.jpg')
