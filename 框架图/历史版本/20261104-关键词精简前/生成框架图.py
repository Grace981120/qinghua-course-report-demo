from pathlib import Path
from html import escape
OUT=Path(__file__).resolve().parent
S=[]
def add(v): S.append(v)
def rect(x,y,w,h,c='#ffffff',r=20,stroke=None):
 add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"'+(f' stroke="{stroke}" stroke-width="2"' if stroke else '')+'/>')
def text(x,y,content,size=28,weight=400,c='#26455c',anchor='start'):
 add(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{c}">{escape(content)}</text>')
def line(x1,y1,x2,y2,arrow=False):
 add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#759bae" stroke-width="4" stroke-linecap="round"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
add('''<svg xmlns="http://www.w3.org/2000/svg" width="2600" height="1510" viewBox="0 0 2600 1510"><defs><style>text{font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif}</style><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#759bae"/></marker></defs><rect width="2600" height="1510" fill="#f3f7fa"/>''')
rect(80,60,12,83,'#15818e',6)
text(122,122,'AI驱动的教学质量持续改进框架',64,700,'#133e5c')
rect(80,173,2440,88,'#e2edf4',20)
rect(80,173,160,88,'#17678f',20)
text(160,230,'目标',35,700,'#ffffff','middle')
text(345,230,'提升教学质量，促进学生素养发展',38,600,'#173f5b')
text(80,328,'以教育智能中枢数据库为底座，AI 贯穿教学质量的监测、评价、反馈与优化',35,600,'#204c68')
xs=[80,648,1326,1834]; ws=[540,650,480,686]
heads=['监测','评价','反馈','优化']; desc=['全量实时课堂体检','多维度与多角色评教','多层级教学质量报告','智能辅助改进与成效对比']
for i,(x,w) in enumerate(zip(xs,ws)):
 rect(x,380,w,850,'#ffffff',24)
 rect(x,380,w,123,'#17688f',24)
 # Fill lower header corners for a crisp boundary with the card body.
 rect(x,465,w,38,'#17688f',0)
 text(x+28,433,heads[i],39,700,'#ffffff')
 text(x+28,477,desc[i],27,400,'#ddecf4')
 if i<3: line(x+w+4,440,x+w+23,440,True)
# Monitoring content
x=xs[0]
text(x+30,563,'AI自动巡查每一节课',32,700,'#1d536f')
text(x+30,610,'从全校课堂中筛选异常与示范表现',25,c='#526e82')
rect(x+30,656,480,117,'#edf4f8',17)
text(x+55,702,'全校实时监看',31,650,'#1c5878')
text(x+55,744,'了解全校课堂的实时情况',26,c='#526e82')
rect(x+30,804,480,344,'#edf4f8',17)
text(x+55,856,'AI实时智能监测',31,650,'#1c5878')
text(x+55,900,'自动识别并标记课堂表现',26,c='#526e82')
rect(x+55,945,430,70,'#fff0e8',14)
text(x+270,990,'异常课堂',30,600,'#8d5738','middle')
rect(x+55,1040,430,70,'#e4f2eb',14)
text(x+270,1085,'示范课堂',30,600,'#286b55','middle')
# Evaluation content
x=xs[1]
text(x+30,563,'多维度评教',33,700,'#1c5878')
text(x+30,610,'五大维度、42类指标、100+观测点',29,600,'#2d5e79')
for j,(name,c) in enumerate([('教学态度','#eaf2f8'),('教学内容','#fff1e3'),('教学方法','#eaf5f5'),('课堂素养','#edf0f8'),('课堂效果','#e8f3ec')]):
 y=641+j*62
 rect(x+30,y,590,49,c,12)
 text(x+55,y+34,name,28,600)
text(x+30,1023,'多角色评教',33,700,'#1c5878')
roles=['校院两级督导','学生评教','教师自评','AI评价']
for i,name in enumerate(roles):
 xx=x+30+(i%2)*304; yy=1052+(i//2)*70
 rect(xx,yy,286,55,'#edf4f8',12)
 text(xx+143,yy+37,name,27,500,'#264e68','middle')
# Reports
x=xs[2]
text(x+30,563,'从学校到教师逐层呈现',30,700,'#1c5878')
text(x+30,610,'看清整体态势与个体表现',25,c='#526e82')
for j,(name,desc) in enumerate([('学校报告','学校整体教学质量态势'),('学院报告','学院教学表现与共性问题'),('课程报告','课程教学情况与改进重点'),('教师报告','教师个人课堂表现')]):
 y=656+j*126
 rect(x+30,y,420,101,'#eaf3f4',16)
 text(x+53,y+41,name,30,650,'#1f5966')
 text(x+53,y+78,desc,24,c='#526e82')
# Improvement
x=xs[3]
rect(x+30,542,626,159,'#edf4f8',17)
text(x+56,591,'AI教评助手',33,700,'#1c5878')
text(x+56,638,'为教师提供教学改进路径',28)
rect(x+30,726,626,198,'#edf4f8',17)
text(x+56,775,'教学质量报告助手',33,700,'#1c5878')
text(x+56,821,'协助管理者挖掘问题成因',28)
text(x+56,864,'生成符合本校校情、教情的改善对策',27)
rect(x+30,949,626,246,'#edf4f8',17)
text(x+56,998,'成效对比',33,700,'#1c5878')
text(x+56,1043,'教师质量台账持续记录督导评价、',27)
text(x+56,1084,'学生评教和AI评价等多维数据',27)
text(x+56,1132,'管理者可随时调取任意教师、任意维度',26)
text(x+56,1171,'进行跨期对比，了解教学改进成效',26)
# Return loop from improvement to monitoring
line(2177,1234,2177,1287)
line(2177,1287,350,1287)
line(350,1287,350,1237,True)
rect(872,1263,820,47,'#f3f7fa',10)
text(1282,1295,'持续记录评价数据，以跨期对比支撑后续改进',27,500,'#4b728a','middle')
# Database supports the entire workflow
rect(80,1365,2440,85,'#dceaf1',20)
text(1300,1420,'教育智能中枢数据库',37,700,'#1d526f','middle')
add('</svg>')
svg=''.join(S)
(OUT/'教学质量持续改进框架.svg').write_text(svg,encoding='utf-8')
print(OUT/'教学质量持续改进框架.svg')
