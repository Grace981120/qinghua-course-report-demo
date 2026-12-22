from pathlib import Path
from html import escape
OUT=Path(__file__).resolve().parent
S=[]
def add(v):S.append(v)
def rect(x,y,w,h,c='#ffffff',r=18):
 add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>')
def text(x,y,s,size=30,weight=400,c='#26455c',anchor='start'):
 add(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{c}">{escape(s)}</text>')
add('''<svg xmlns="http://www.w3.org/2000/svg" width="2600" height="1360" viewBox="0 0 2600 1360"><defs><style>text{font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif}</style><marker id="forward" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#547f96"/></marker><marker id="return" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L11 6L1 11Z" fill="#087e89"/></marker></defs><rect width="2600" height="1360" fill="#f3f7fa"/>''')
rect(80,59,12,84,'#15818e',6)
text(122,121,'AI驱动的教学质量持续改进框架',64,700,'#133e5c')
rect(80,169,2440,88,'#e2edf4',20)
rect(80,169,160,88,'#17678f',20)
text(160,227,'目标',35,700,'#ffffff','middle')
text(345,227,'提升教学质量，促进学生素养发展',38,600,'#173f5b')
text(80,320,'以教育智能中枢数据库为底座，AI 贯穿教学质量的监测、评价、反馈与优化',35,600,'#204c68')
xs=[80,648,1326,1834];ws=[540,650,480,686]
heads=['监测','评价','反馈','优化']
desc=['全量实时课堂体检','多维度与多角色评教','多层级教学质量报告','智能改进与成效对比']
for i,(x,w) in enumerate(zip(xs,ws)):
 rect(x,372,w,770,'#ffffff',24)
 rect(x,372,w,122,'#17688f',24)
 rect(x,463,w,31,'#17688f',0)
 text(x+30,425,heads[i],40,700,'#ffffff')
 text(x+30,468,desc[i],28,400,'#ddecf4')
 if i<3:
  add(f'<path d="M{x+w-7} 433H{xs[i+1]-7}" fill="none" stroke="#547f96" stroke-width="5" marker-end="url(#forward)"/>')
# Monitoring keywords
x=xs[0]
text(x+30,560,'AI逐课巡查',34,700,'#1c5878')
rect(x+30,600,480,95,'#edf4f8',17)
text(x+270,660,'全校实时监看',34,600,'#1c5878','middle')
rect(x+30,726,480,359,'#edf4f8',17)
text(x+270,790,'AI实时智能监测',33,650,'#1c5878','middle')
rect(x+57,830,426,91,'#fff0e8',15)
text(x+270,888,'异常课堂',34,600,'#8d5738','middle')
rect(x+57,949,426,91,'#e4f2eb',15)
text(x+270,1007,'示范课堂',34,600,'#286b55','middle')
# Evaluation keywords
x=xs[1]
text(x+30,558,'多维度评教',34,700,'#1c5878')
text(x+30,604,'五大维度、42类指标、100+观测点',29,600,'#2d5e79')
for j,(name,c) in enumerate([('教学态度','#eaf2f8'),('教学内容','#fff1e3'),('教学方法','#eaf5f5'),('课堂素养','#edf0f8'),('课堂效果','#e8f3ec')]):
 y=631+j*59
 rect(x+30,y,590,47,c,12)
 text(x+325,y+33,name,29,600,'#26455c','middle')
text(x+30,982,'多角色评教',34,700,'#1c5878')
for i,name in enumerate(['校院两级督导','学生评教','教师自评','AI评价']):
 xx=x+30+(i%2)*304;yy=1005+(i//2)*59
 rect(xx,yy,286,47,'#edf4f8',12)
 text(xx+143,yy+33,name,28,500,'#264e68','middle')
# Reports: hierarchy expressed by progressive inset.
x=xs[2]
text(x+30,560,'四级质量报告',34,700,'#1c5878')
for j,name in enumerate(['学校报告','学院报告','课程报告','教师报告']):
 y=600+j*127;inset=j*10;w=420-2*inset
 rect(x+30+inset,y,w,100,'#eaf3f4',17)
 text(x+240,y+63,name,34,650,'#1f5966','middle')
# Optimization: short purpose keywords preserve meaning.
x=xs[3]
rect(x+30,533,626,155,'#edf4f8',17)
text(x+58,589,'AI教评助手',35,700,'#1c5878')
text(x+58,643,'教师改进路径',30,500,'#47677d')
rect(x+30,715,626,183,'#edf4f8',17)
text(x+58,773,'教学质量报告助手',35,700,'#1c5878')
text(x+58,824,'问题归因',30,500,'#47677d')
text(x+58,867,'校本改善对策',30,500,'#47677d')
rect(x+30,925,626,182,'#edf4f8',17)
text(x+58,983,'成效对比',35,700,'#1c5878')
text(x+58,1034,'教师质量台账',30,500,'#47677d')
text(x+58,1077,'任意教师、任意维度、跨期对比',29,500,'#47677d')
# Continuous, visible return path runs from optimization back into monitoring.
add('<path d="M2177 1143 V1235 Q2177 1257 2155 1257 H372 Q350 1257 350 1235 V1153" fill="none" stroke="#087e89" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#return)"/>')
rect(1005,1180,575,55,'#e1f0ef',27)
text(1292,1218,'闭环迭代，优化后再次监测',30,650,'#087781','middle')
add('</svg>')
svg=''.join(S)
(OUT/'教学质量持续改进框架.svg').write_text(svg,encoding='utf-8')
print(OUT/'教学质量持续改进框架.svg')
