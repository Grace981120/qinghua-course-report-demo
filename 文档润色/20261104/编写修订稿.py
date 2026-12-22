from pathlib import Path
import json,xml.etree.ElementTree as ET
P=Path(__file__).resolve().parent
patches=[]
def patch(name,start,end,xml):
 ET.fromstring('<root>'+xml+'</root>')
 path=P/f'{len(patches)+1:02d}-{name}.xml';path.write_text(xml,encoding='utf-8')
 patches.append(dict(name=name,start=start,end=end,file=str(path.relative_to(Path.cwd()))))
def h(n,s):return f'<h{n} seq="auto"><b>{s}</b></h{n}>'
def p(s):return '<p>'+s+'</p>'
patch('导语与设计框架','doxcnywn2jNT0WjUeQRIEDheILf','Iwx7dWJ0Uok4i4xOkLLcR87insc',
 '<p align="center"><b>AI赋能课堂教学评价，支持教学质量持续改进</b></p>'
 '<callout emoji="💡" background-color="light-blue"><p>以<b>提升教学质量、促进学生素养发展</b>为目标，将AI应用于课堂观察、教学评价和改进支持，为学校常态督导与教师专业发展提供依据。</p></callout>'
 +h(1,'设计框架')
 +p('本方案以<b>教育智能中枢数据库</b>为基础，贯通<b>监测、评价、反馈与优化</b>四个环节：以全量监测发现课堂表现，以多元评价形成教学判断，以分层报告反馈质量结论，以智能助手和跨期对比支持持续改进。日常课堂数据与周期评价结果持续积累，形成从课堂观察到成效追踪的改进闭环。'))
for id_,name,body in [
 ('ILa6d7mnBoYQhvxdJIPclJt5n3n','监测','通过<b>AI实时智能分析</b>辅助督导观察课堂，通过<b>AI智能监测</b>识别异常课堂与示范课堂，为重点督导和示范借鉴提供线索。'),
 ('AJewdNTlBoCSDWxOARvcMSUOnWh','评价','以<b>五大维度、42类指标、100余个观测点</b>组织评价内容，汇集校院两级督导、学生、教师与AI的评价结果，形成综合判断。'),
 ('IqEXdOhXloLbrXxNqsWcISAWnRb','反馈','形成<b>学校、学院、课程、教师</b>四级报告，将具体课堂表现逐层汇总为质量结论，服务不同层级的教学管理。'),
 ('B3vjdoa2GoQ5ESx1m1ecRcqFnXg','优化','通过<b>AI教评助手、教学质量报告助手和成效对比</b>，支持教师成长与学校质量提升，并将改进后的课堂重新纳入监测。')]:
 patch('框架'+name,id_,id_,'<li><b>'+name+'：</b>'+body+'</li>')
patch('监测总述与智能监测','doxcnFoyWkaidfATRXV1rg4I6fW','AUuldpV79oS9ZDxsP81cj4F7nab',
 h(1,'实施方案')+h(2,'监测：开展全量实时课堂体检')
 +p('<b>以常态监测扩大课堂观察覆盖，以实时分析辅助督导判断。</b>平台将AI逐课巡查与实时督导相结合，帮助学校及时发现值得关注的课堂，为后续评价提供数据与观察线索。')
 +h(3,'AI智能监测：识别异常课堂与示范课堂')
 +p('依据管理员设置的监测指标，平台对课堂进行<b>逐课筛查与分类标记</b>，自动筛选异常课堂和示范课堂。督导可据此安排重点听课，管理者也可从示范课堂中发现值得借鉴的教学实践，使日常巡课更加有针对性。'))
patch('实时智能分析','Irawd17RuoXjp3xLrIVcb4zMnKc','Rz0md799coNxoUxiJpdcTFFEnUc',
 h(3,'AI实时智能分析：为督导评价提供量化依据')
 +p('在实时督导过程中，平台同步呈现<b>教师教学态度、教学方法与学生状态</b>等方面的分析数据。教师考勤、着装、异常行为，以及学生课堂“三率”、参与度等具体指标，为督导提供可参照的课堂信息，支持其结合教学情境作出专业判断。'))
patch('评价总述与多角色','Ab0gdZWfwoetWlxdwJ9cSD5znJg','RXeBdca0SoA4IrxCuZvcSCx1nqY',
 h(2,'评价：形成多维度与多角色的综合判断')
 +p('<b>以多维度评价观察教学全过程，以多角色参与补充不同视角。</b>平台统一组织评价任务、归集评价结果，为课堂诊断、课程分析和教师发展提供多源依据。')
 +h(3,'多角色评教：汇集不同主体的观察')
 +p('评价主体包括<b>校院两级督导、学生、教师与AI</b>。督导侧重专业教学判断，学生反馈学习体验，教师开展自我反思，AI提供课堂数据分析。各类评价按任务归集至课程与教师档案，支持从不同视角理解同一课堂，并持续观察教学变化。'))
patch('评教进展管理','CGPud2yptoO6aFxxhqhce4b5nyg','CGPud2yptoO6aFxxhqhce4b5nyg',
 p('<b>评价方案可配置，实施进度可追踪。</b>平台支持配置评价方案和查看任务进展，帮助管理者掌握听评课的组织实施情况，及时跟进尚未完成的任务，为评价工作有序开展提供支持。'))
patch('多维度评教','CQCndvxLfooLdlxyhWFccMPcnnb','USmtdj6ieovvBlxBBdLcBbAMn3i',
 h(3,'多维度评教：由课堂行为深入教学内容')
 +p('<b>多维度评价以学校现有督导量表为依据，覆盖五大维度、42类指标和100余个观测点。</b>评价关注教师的教学投入、内容组织、方法运用及学生的课堂表现，以学生素养发展为导向，分析课堂教学如何支持学习。')
 +p('<b>多源材料共同构成评价依据。</b>系统将教案、教学大纲、课件等教学设计文件，与教师、学生和电脑画面的音视频信息结合，关联教学设计与课堂实施。')
 +p('<b>量化分析呈现表现，质性分析解释依据。</b>评价既关注行为的次数、时长和分布，也分析原话、知识内容与活动安排，识别教学亮点和需要进一步关注的问题。内容分析重点围绕“两性一度”、课程思政、教学目标、理论联系实际及内容深广度展开。'))
patch('两性一度','doxcnn0CBZMRrAQAcPPP9yUjO6g','doxcnBtI8Lz9tiSxjcAxg8v5vlh',
 h(4,'两性一度：关注高阶性、创新性与挑战度')
 +p('研究型量表以<b>学生发展为中心</b>，从课程内容的前沿性、教学活动的探究性以及学习任务的挑战性等方面观察课堂。评价关注教学是否为知识理解、能力运用和素养发展提供支持，以及是否通过具有适当难度的问题与任务，引导学生开展深度思考、分析复杂问题。'))
patch('课程思政引导','doxcnKRJx0YNKaJ527YeOK6yDFd','SHZ2dHx75oipNsxPppvcs9Svnqb',
 h(4,'课程思政：分析价值引领与专业教学的融合')
 +p('参考《高等学校课程思政建设指导纲要》，评价从<b>思政元素挖掘、思政与课程融合、教学组织与实施</b>三个方面设置八项观察点，关注价值引领如何融入专业教学。')
 +p('具体分析政治认同、家国情怀、文化素养、法治意识和职业素养等元素的呈现情况，考察其与专业知识、学科素养及课程目标的联系，并结合案例、讨论和技术运用等教学方式判断融合的适切性。分析结果为教师优化课程思政设计提供具体依据。'))
patch('教学目标','L0ZmdIyYKopfNsxIuZ7cAN1knKf','I5nQdG0NToxZvexDJ34c3bNMn3b',
 h(4,'教学目标：考察目标表述与教学实施的一致性')
 +p('<b>目标表达是否清晰。</b>通过课堂语音转写与电脑画面识别，分析教师是否向学生说明学习目标和预期成果，并与课程大纲中的相关要求进行对照。')
 +p('<b>内容与活动是否围绕目标展开。</b>结合大纲、课件与课堂记录，考察教学内容和学习活动对目标的支撑关系，为分析教学一致性和目标达成提供课堂证据。')
 +p('<b>目标是否体现学生发展要求。</b>结合目标表述，分析其对知识、能力与情感等方面的关注，帮助教师完善清晰、具体、可落实的学习目标。'))
patch('理论联系实际','doxcnBGAlVwKRxLWu5R41NW4Dld','doxcnsGnGcu0q15GnC7TzaepXgc',
 h(4,'理论联系实际：关注知识向问题解决的迁移')
 +p('评价关注教师是否将<b>抽象理论与工程实践、社会问题及案例情境</b>建立联系，是否引导学生运用所学分析实际问题。通过考察理论解释、案例运用和问题分析之间的关系，呈现课堂对知识迁移与综合应用能力培养的支持。'))
patch('内容深广度','doxcnnP9HXhd8ztqIa43iJzz0sc','doxcnws6uAuEsNZ4JRSNtni1rzd',
 h(4,'内容深度与广度：考察知识覆盖与讲解推进')
 +p('评价关注<b>核心知识的覆盖范围、概念解释的深入程度及知识之间的联系</b>，分析课堂是否由现象描述推进到原理解释和综合应用。结合开放性问题与挑战性任务，观察教学内容如何支持学生形成系统理解，并与高阶性、挑战度的评价要求相衔接。'))
patch('反馈报告','J2pudssrzoDlmqxrVqocLZeInAc','O9f5dYGuSoxSIoxpohRckN6Znwf',
 h(2,'反馈：以四级报告连接课堂诊断与质量治理')
 +p('<b>学校、学院、课程、教师四级报告，分别回应不同层级的质量研判需求。</b>教师报告呈现个人课堂表现，课程报告归纳课程教学情况，学院报告识别所属课程的共性问题，学校报告把握整体质量态势。')
 +p('报告依托多源评价数据逐层汇总，并保留与具体课堂记录的联系，使管理者能够从整体趋势进一步定位需要关注的课程和教师，为确定督导重点与教学支持措施提供依据。'))
patch('优化总述与教师成长','AffJdqlIQosT4sxNE6scyHx9nbe','doxcnh2HPssbU4vgCzh64loA0Ze',
 h(2,'优化：支持教师成长与学校教学质量提升')
 +p('<b>以智能助手支持改进行动，以质量台账持续观察变化。</b>平台分别面向教师和管理者提供分析支持，并通过跨期对比连接评价结果与后续教学实践。')
 +h(3,'AI教评助手：支持教师专业成长')
 +p('围绕教师课堂表现与潜在薄弱环节，AI教评助手提供<b>个性化改进建议和可操作的教学调整路径</b>，帮助教师将评价结果转化为具体行动。教师还可创建个性化教学辅助技能，积累适合自身课程与教学需求的支持方式。'))
patch('学校报告助手','HLazdkVEgoKg8zxugkFcf5m6nff','VxsJdJXP3o9aROxjx1sc4kn5nzF',
 h(3,'教学质量报告助手：支持学校质量研判')
 +p('教学质量报告助手面向管理者，围绕报告中的重点问题进一步<b>梳理表现、分析可能成因、提出校本改善对策</b>。通过结合学校的课程特点与教学实际，为确定教学支持重点和改进措施提供参考，使质量报告更好地服务学校教学治理。'))
patch('成效对比','WmNwdEnJ5obnHpxfHWqcXZ2hnHb','Nr4PdW71lo1bk8xTt7TceVngngl',
 h(3,'成效对比：支持任意教师、任意维度、任意周期的比较')
 +p('<b>教师质量台账持续记录督导评价、学生评教和AI评价等多源数据。</b>管理者可按教师、评价维度和周期调取结果，观察教学表现的阶段变化，为跟进改进措施和判断后续支持需求提供依据。')
 +'<ul><li><b>持续积累：</b>评价数据按学期沉淀，形成教师质量档案。</li><li><b>跨期比较：</b>选择相应周期与评价维度，查看同一教师的表现变化。</li><li><b>台账追踪：</b>按教师和课程汇总记录，使后续监测与评价能够衔接已有结果。</li></ul>')
patch('方案优势','doxcnUEA3oduZJ96iE33soVbGGc','doxcnqxIDkzRET2kV2Nyxtdxduf',
 h(1,'方案优势')
 +p('方案围绕<b>量表适配、内容分析和多级应用</b>形成三项优势，将学校既有评价要求与课堂分析、教师发展及教学质量管理相衔接。')
 +p('<b>量表适配：承接学校既有评价标准。</b>依托与清华大学围绕五维评价模型和多模态算法开展的研究合作，方案以学校督导量表为基础组织评价。指标、权重与量表可结合校情和课型调整，新增需求可与专家共同研究，支持评价标准持续完善。')
 +p('<b>内容分析：深入课程育人与高阶学习。</b>围绕“两性一度”、课程思政、理论联系实际及内容深广度，分析知识组织、任务挑战和价值引领如何进入课堂，使评价进一步关注教学内容对学生思考、知识应用和综合素养发展的支撑。')
 +p('<b>多级应用：连接课堂评价与持续改进。</b>单课评价结果可汇集至课程、学院和学校层级，既呈现教师个体表现，也识别反复出现的共性问题；再通过智能助手和质量台账，将报告分析、改进建议与后续观察衔接起来。'))
(P/'修订操作.json').write_text(json.dumps(patches,ensure_ascii=False,indent=2))
# Construct a review copy while leaving resource blocks exactly as fetched.
root=ET.fromstring('<root>'+(P/'润色前正文.xml').read_text()+'</root>')
for op in patches:
 found=False
 for parent in root.iter():
  children=list(parent);ids=[el.get('id') for el in children]
  if op['start'] in ids and op['end'] in ids:
   a,b=ids.index(op['start']),ids.index(op['end']);assert a<=b
   for el in children[a:b+1]:
    assert el.tag not in ('img','grid','table'),(op['name'],el.tag)
    parent.remove(el)
   new=list(ET.fromstring('<root>'+Path(op['file']).read_text()+'</root>'))
   for i,el in enumerate(new):parent.insert(a+i,el)
   found=True;break
 if not found:raise RuntimeError(op['name'])
(P/'整体修订预览.xml').write_text(''.join(ET.tostring(el,encoding='unicode') for el in root))
print('修订分组',len(patches))
print('原文字符数',len(''.join(ET.fromstring('<root>'+(P/'润色前正文.xml').read_text()+'</root>').itertext())))
print('修订后字符数',len(''.join(root.itertext())))
