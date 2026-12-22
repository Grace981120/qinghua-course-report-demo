from pathlib import Path
from html import escape
OUT=Path(__file__).resolve().parent
S=[]
def add(v):S.append(v)
def rect(x,y,w,h,c='#ffffff',r=18):
 add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>')
def text(x,y,s,size=30,weight=400,c='#26455c',anchor='start'):
 add(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{c}">{escape(s)}</text>')
add('''<svg xmlns="http://www.w3.org/2000/svg" width="2600" height="1180" viewBox="0 0 2600 1180"><defs><style>text{font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif}</style><marker id="forward" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#547f96"/></marker><marker id="return" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L11 6L1 11Z" fill="#087e89"/></marker></defs><rect width="2600" height="1180" fill="#f3f7fa"/>''')
rect(80,59,12,84,'#15818e',6)
text(122,121,'AI驱动的教学质量持续改进框架',64,700,'#133e5c')
rect(80,169,2440,88,'#e2edf4',20)
rect(80,169,160,88,'#17678f',20)
text(160,227,'目标',35,700,'#ffffff','middle')
text(345,227,'提升教学质量，促进学生素养发展',38,600,'#173f5b')
text(80,309,'以教育智能中枢数据库为底座，AI 贯穿教学质量的监测、评价、反馈与优化',35,600,'#204c68')
xs=[80,648,1326,1834];ws=[540,650,480,686]
heads=['监测','评价','反馈','优化']
desc=['全量实时课堂体检','多维度与多角色评教','多层级教学质量报告','智能支持与量化对比']
for i,(x,w) in enumerate(zip(xs,ws)):
 rect(x,350,w,640,'#ffffff',24)
 rect(x,350,w,122,'#17688f',24)
 rect(x,441,w,31,'#17688f',0)
 text(x+30,403,heads[i],40,700,'#ffffff')
 text(x+30,446,desc[i],28,400,'#ddecf4')
 if i<3:
  add(f'<path d="M{x+w-7} 411H{xs[i+1]-7}" fill="none" stroke="#547f96" stroke-width="5" marker-end="url(#forward)"/>')
# Monitoring keywords
x=xs[0]
text(x+30,525,'AI逐课巡查',34,700,'#1c5878')
rect(x+30,553,480,86,'#edf4f8',17)
text(x+270,609,'AI实时智能分析',34,600,'#1c5878','middle')
rect(x+30,666,480,281,'#edf4f8',17)
text(x+270,726,'AI智能监测',33,650,'#1c5878','middle')
rect(x+55,769,430,65,'#fff0e8',14)
text(x+270,812,'异常课堂',32,600,'#8d5738','middle')
rect(x+55,855,430,65,'#e4f2eb',14)
text(x+270,898,'示范课堂',32,600,'#286b55','middle')
# Three equally weighted dimension labels.
x=xs[1]
text(x+30,525,'多维度评教',34,700,'#1c5878')
for j,(label,col) in enumerate([('五大维度','#eaf2f8'),('42类指标','#eaf2f8'),('100+观测点','#eaf2f8')]):
 xx=x+30+j*202
 rect(xx,553,186,104,col,15)
 text(xx+93,616,label,29,650,'#285f7b','middle')
text(x+30,729,'多角色评教',34,700,'#1c5878')
for i,name in enumerate(['校院两级督导','学生评教','教师自评','AI评价']):
 xx=x+30+(i%2)*304;yy=760+(i//2)*106
 rect(xx,yy,286,82,'#edf4f8',15)
 text(xx+143,yy+52,name,29,500,'#264e68','middle')
# Four report levels.
x=xs[2]
text(x+30,525,'四级质量报告',34,700,'#1c5878')
for j,name in enumerate(['学校报告','学院报告','课程报告','教师报告']):
 y=553+j*104;inset=j*10;w=420-2*inset
 rect(x+30+inset,y,w,82,'#eaf3f4',15)
 text(x+240,y+53,name,33,650,'#1f5966','middle')
# Three optimization capabilities use concise, audience-oriented labels.
x=xs[3]
rect(x+30,510,626,128,'#edf4f8',17)
text(x+58,562,'AI教评智能体',35,700,'#1c5878')
text(x+58,608,'助力教师成长',30,500,'#47677d')
rect(x+30,661,626,128,'#edf4f8',17)
text(x+58,713,'教学质量报告智能体',35,700,'#1c5878')
text(x+58,759,'提升学校教学质量',30,500,'#47677d')
rect(x+30,812,626,154,'#edf4f8',17)
text(x+58,862,'量化对比',35,700,'#1c5878')
for i,label in enumerate(['任意教师','任意维度','任意时间']):
 xx=x+58+i*189
 rect(xx,891,171,48,'#e0edf4',12)
 text(xx+85,924,label,28,500,'#47677d','middle')
# Continuous return path from optimization to monitoring.
add('<path d="M2177 991 V1080 Q2177 1102 2155 1102 H372 Q350 1102 350 1080 V1001" fill="none" stroke="#087e89" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#return)"/>')
rect(1005,1025,575,55,'#e1f0ef',27)
text(1292,1063,'闭环迭代，优化后再次监测',30,650,'#087781','middle')
add('</svg>')
svg=''.join(S)
(OUT/'教学质量持续改进框架.svg').write_text(svg,encoding='utf-8')
print(OUT/'教学质量持续改进框架.svg')
