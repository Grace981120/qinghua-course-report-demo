"""Build the editable course slide and update only the classroom screen (Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json

root = Path(__file__).resolve().parent.parent
out = root / 'assets' / 'smart-health'
out.mkdir(exist_ok=True)
font_path = root / 'assets/fonts/AlibabaPuHuiTi-2-55-Regular.ttf'
bold_path = root / 'assets/fonts/AlibabaPuHuiTi-2-85-Bold.ttf'
svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="675" viewBox="0 0 1280 675">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#edf7fc"/><stop offset="1" stop-color="#dcebf6"/></linearGradient></defs>
<rect width="1280" height="675" fill="url(#bg)"/>
<circle cx="1160" cy="85" r="280" fill="#fff" opacity=".28"/>
<g fill="none" stroke="#1d70f2" opacity=".12" stroke-width="2"><circle cx="1120" cy="280" r="160"/><circle cx="1120" cy="280" r="120"/><path d="M940 280h360M1120 100v360"/></g>
<g font-family="PingFang SC,Microsoft YaHei,sans-serif">
<rect x="86" y="82" width="66" height="66" rx="18" fill="#1d70f2"/>
<path d="M119 97v36M101 115h36" stroke="white" stroke-width="8" stroke-linecap="round"/>
<text x="176" y="125" font-size="28" fill="#526c84">医学信息工程学院 · 专业课程</text>
<text x="86" y="293" font-size="88" font-weight="600" fill="#182f49">智慧医疗</text>
<text x="90" y="363" font-size="36" fill="#376b8b">临床辅助决策与医疗数据应用</text>
<path d="M90 410h92" stroke="#1d70f2" stroke-width="6"/>
<text x="90" y="463" font-size="25" fill="#536b80">MYCIN · 医学影像 · 电子病历 · 医疗知识检索</text>
<rect y="560" width="1280" height="115" fill="#183d5a"/>
<text x="90" y="628" font-size="26" fill="#e4eff7">以临床问题为起点 · 以证据核验为依据 · 以患者权益为边界</text>
</g></svg>'''
(out/'course-slide.svg').write_text(svg,encoding='utf-8')
# Raster artwork for perspective composition into the existing classroom photograph.
slide = Image.new('RGB',(1280,675),'#edf7fc')
d=ImageDraw.Draw(slide)
d.ellipse((900,-180,1420,340),fill='#e5f0f8')
d.rounded_rectangle((86,82,152,148),18,fill='#1d70f2')
d.line((119,98,119,132),fill='white',width=8);d.line((102,115,136,115),fill='white',width=8)
def text(x,y,value,size,color,bold=False):d.text((x,y),value,font=ImageFont.truetype(str(bold_path if bold else font_path),size),fill=color)
text(176,91,'医学信息工程学院 · 专业课程',28,'#526c84')
text(86,198,'智慧医疗',88,'#182f49',True)
text(90,320,'临床辅助决策与医疗数据应用',36,'#376b8b')
d.line((90,410,182,410),fill='#1d70f2',width=6)
text(90,432,'MYCIN · 医学影像 · 电子病历 · 医疗知识检索',25,'#536b80')
d.rectangle((0,560,1280,675),fill='#183d5a')
text(90,592,'以临床问题为起点 · 以证据核验为依据 · 以患者权益为边界',26,'#e4eff7')
photo=Image.open(root/'assets/figma/recording-imgRectangle3467770.png').convert('RGB')
# Map the slide into the photographed screen's four inner corners.
quad=[(1134,327),(1566,313),(1566,556),(1134,556)]
source=[(0,0),(1280,0),(1280,675),(0,675)]
mat=[]
for (x,y),(u,v) in zip(quad,source):
 mat.extend([[x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v]])
for i in range(8):
 k=max(range(i,8),key=lambda k:abs(mat[k][i]));mat[i],mat[k]=mat[k],mat[i]
 factor=mat[i][i];mat[i]=[x/factor for x in mat[i]]
 for j in range(8):
  if j!=i:
   factor=mat[j][i];mat[j]=[a-factor*b for a,b in zip(mat[j],mat[i])]
coeffs=[row[-1] for row in mat]
warped=slide.transform(photo.size,Image.Transform.PERSPECTIVE,coeffs,Image.Resampling.BICUBIC)
mask=Image.new('L',photo.size);ImageDraw.Draw(mask).polygon(quad,fill=255)
# Preserve the foreground student's hair along the lower right screen edge.
for y in range(538,557):
 for x in range(1430,1567):
  red,green,blue=photo.getpixel((x,y))
  if red<155 and green<120 and blue<110:mask.putpixel((x,y),0)
photo.paste(warped,(0,0),mask)
photo.save(out/'teacher-classroom.png',optimize=True)
(out/'manifest.json').write_text(json.dumps({'course':'智慧医疗','slide':'course-slide.svg','classroom':'teacher-classroom.png','originalClassroom':'../figma/recording-imgRectangle3467770.png','notes':'保留原始课堂照片，仅将屏幕课件替换为智慧医疗主题；课件 SVG 可直接编辑。','generator':'scripts/build-health-assets.py'},ensure_ascii=False,indent=2)+'\n')
print('Built smart-health course slide and classroom screen')
