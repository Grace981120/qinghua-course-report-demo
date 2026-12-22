from pathlib import Path
import json,xml.etree.ElementTree as E,shutil
P=Path(__file__).resolve().parent
ops=[]
def op(name,start,end,s):
 E.fromstring('<r>'+s+'</r>');f=P/f'{len(ops)+1:02d}-{name}.xml';f.write_text(s)
 ops.append(dict(name=name,start=start,end=end,file=str(f.relative_to(Path.cwd()))))
op('数据基础与双层目标','doxcnOXjW3edMH6LgPaK7eXUoLr','doxcnOXjW3edMH6LgPaK7eXUoLr',
 '<p text-indent="1">本方案以<b>构建全面、持续积累的教育智能中枢数据库</b>为基础，系统汇聚课堂音视频、教学设计文件与多主体评价数据，并结合AI分析能力，在<b>微观层面支持教师教学能力提升，在宏观层面驱动学校教学发展</b>。监测、评价、反馈与优化四个环节，将课堂观察、问题诊断、改进支持和长期研判连接起来。</p>'
 '<p><b>教师侧：从精准诊断走向针对性改进。</b>通过AI课堂分析报告发现具体教学问题，再由AI智慧教研助手提供解决思路和改善建议，支持教师将评价结果转化为教学行动。</p>'
 '<p><b>学校侧：从日常巡课走向长期质量研判。</b>赋能教学评估中心开展智能巡课，及时发现问题、组织干预，并通过长期课堂数据积累开展趋势分析，为学校确定教学改善方向提供依据。</p>')
op('框架监测摘要','doxcnFdAeQ0lsUtEBYmNevkSOSb','doxcnFdAeQ0lsUtEBYmNevkSOSb',
 '<li><b>监测：</b>通过<b>AI实时智能分析与AI智能监测</b>支持教学评估中心开展智能巡课，识别异常课堂与示范课堂，为及时发现问题、组织重点督导和干预提供线索。</li>')
op('框架反馈摘要','doxcn1xuprGykQnuDHNURlIF9Se','doxcn1xuprGykQnuDHNURlIF9Se',
 '<li><b>反馈：</b>以<b>AI课堂分析报告</b>呈现具体教学问题，并形成学校、学院、课程和教师四级报告，将个体课堂表现逐层汇总为教学质量结论。</li>')
op('框架优化摘要','doxcnFmsZ6m19i0d4r0EQf3iVac','doxcnFmsZ6m19i0d4r0EQf3iVac',
 '<li><b>优化：</b>以<b>AI教评智能体</b>提供智慧教研支持，助力教师改进教学；以<b>教学质量报告智能体和量化对比</b>分析长期趋势，为学校教学发展提供依据。</li>')
op('中心智能巡课','doxcn1FGoDftRXacv8C2OSZLqhg','doxcn1FGoDftRXacv8C2OSZLqhg',
 '<p text-indent="1"><b>以智能巡课支持教学评估中心及时发现问题、组织干预。</b>平台将AI逐课巡查与实时督导相结合，扩大日常课堂观察范围，帮助评估中心确定重点关注对象，并为后续诊断与跟进提供课堂依据。</p>')
op('监测后的干预与借鉴','doxcnvHKuu9eqAFC3gEM2HeG71g','doxcnvHKuu9eqAFC3gEM2HeG71g',
 '<p text-indent="1">依据管理员设置的监测指标，平台对课堂进行<b>逐课筛查与分类标记</b>，自动筛选异常课堂和示范课堂。教学评估中心可据此安排重点听课、核查问题并组织跟进干预，也可从示范课堂中发现可供借鉴的教学实践，为日常教学支持提供方向。</p>')
op('评价连接诊断报告','doxcnFqehIfWGIAnHrBuYpeJdAd','doxcnFqehIfWGIAnHrBuYpeJdAd',
 '<p text-indent="1"><b>以多维度、多角色评价形成有据可查的教学诊断。</b>平台结合课堂数据与不同主体的评价结果，识别教师教学中的优势及具体问题，通过AI课堂分析报告呈现诊断依据，为后续教研与教学改进提供起点。</p>')
op('报告连接教师与学校','doxcn7aWjEYCEgy6WUoU6SGBgSe','doxcn3qBZCu9r5IIj3wzMXTR0dh',
 '<p><b>以课堂分析报告支持教师反思，以四级质量报告支持分层研判。</b>AI课堂分析报告聚焦具体课堂，呈现教学问题及其依据；学校、学院、课程和教师四级报告则分别回应整体质量态势、学院共性问题、课程教学情况和教师个人表现等不同需求。</p>'
 '<p>报告将<b>个体课堂诊断与学校质量研判</b>衔接起来。教师据此确定需要调整的教学环节，教学评估中心及相关管理者则可追溯具体课堂、识别共性问题，并结合长期数据观察变化，为教学改善方向和支持措施提供数据依据。</p>')
op('优化双层发展总述','doxcnXwr1NAMuKKkalFUX1zJNKh','doxcnXwr1NAMuKKkalFUX1zJNKh',
 '<p><b>教师侧重问题解决与能力提升，学校侧重趋势研判与发展决策。</b>平台以报告诊断为起点，通过智能体提供针对性的教研与管理支持，并依托长期数据积累和量化对比，持续观察教师教学表现与学校教学质量的变化。</p>')
op('教师诊断与智慧教研','doxcnint8BaAfNJ9xn2ZqJiwjLl','doxcnrj6DfQW120socqKfWT5xSg',
 '<h3 seq="auto"><b>AI教评智能体：以诊断与教研支持教师成长</b></h3>'
 '<p><b>先诊断问题，再支持改进。</b>AI课堂分析报告依据课堂数据定位具体教学问题，帮助教师理解问题出现的环节及其表现；在此基础上，AI智慧教研助手围绕问题提供<b>解决思路、具体改善建议与教学调整路径</b>，支持教师开展有针对性的教学反思和实践改进。</p>')
op('长期趋势与学校发展','doxcnOUHTqYePmzDgPN0DJWAG2c','doxcnzwYrZur3tsnZ7yNszLQMuf',
 '<h3 seq="auto"><b>教学质量报告智能体：以长期数据支持学校教学发展</b></h3>'
 '<p><b>以长期课堂数据积累支撑趋势分析。</b>教学质量报告智能体协助教学评估中心和管理者梳理不同阶段的教学表现、识别持续出现的共性问题，并分析可能成因。结合本校校情、教情提出改善对策，为学校确定教学改善方向、安排教学支持和开展后续跟进提供依据。</p>')
op('量化对比支撑长期观察','doxcn2jc43EbY9L3zI8QeT2xZnb','doxcn2jc43EbY9L3zI8QeT2xZnb',
 '<p><b>教师质量台账持续积累督导评价、学生评教和AI评价等多源数据。</b>管理者可按需选择教师、评价维度及时间范围，比较不同教师的表现差异，观察同一教师或课程的跨期变化。量化对比将单次课堂诊断连接到长期趋势分析，为教师发展支持与学校教学改善提供数据参考。</p>')
op('优势总述','doxcn52XIW9gYH8D2RJCHDBv24b','doxcn52XIW9gYH8D2RJCHDBv24b',
 '<p>方案围绕<b>量表适配、内容分析和数据贯通</b>形成三项优势，以学校既有评价标准组织课堂分析，将微观层面的教师成长与宏观层面的学校教学发展相衔接。</p>')
op('数据贯通价值','doxcniQNuAEqaMYZUsMmtdhbzUg','doxcniQNuAEqaMYZUsMmtdhbzUg',
 '<p><b>数据贯通：从个体课堂诊断延伸到学校教学发展。</b>教育智能中枢数据库持续积累课堂与评价数据，教师侧通过报告诊断和智慧教研获得改进支持，学校侧通过智能巡课及时发现问题，并依据长期趋势确定改善方向。四级报告和量化对比连接日常观察与长期研判，使课堂数据能够持续服务教师成长与学校发展。</p>')
(P/'修订操作.json').write_text(json.dumps(ops,ensure_ascii=False,indent=2))
shutil.copy2(P.parent/'20261104-智能体名称与量化对比'/'执行修订.py',P/'执行修订.py')
print('局部修订',len(ops),'组')
