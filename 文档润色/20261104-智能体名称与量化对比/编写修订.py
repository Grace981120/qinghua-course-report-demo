from pathlib import Path
import json,xml.etree.ElementTree as E,shutil
P=Path(__file__).resolve().parent
ops=[]
def op(name,start,end,xml):
 E.fromstring('<r>'+xml+'</r>')
 f=P/f'{len(ops)+1:02d}-{name}.xml';f.write_text(xml)
 ops.append(dict(name=name,start=start,end=end,file=str(f.relative_to(Path.cwd()))))
op('框架总述','doxcnxVdj8PZKDxPOqwepPx7oFp','doxcnxVdj8PZKDxPOqwepPx7oFp','<p text-indent="1">本方案以教育智能中枢数据库为基础，贯通<b>监测、评价、反馈与优化</b>四个环节：以全量监测发现课堂表现，以多元评价形成教学判断，以分层报告反馈质量结论，以智能体支持和量化对比促进持续改进。日常课堂数据与周期评价结果持续积累，形成从课堂观察到教学改进的闭环。</p>')
op('框架优化摘要','doxcn4LNMwUDWaO6OBzAohdUUOc','doxcn4LNMwUDWaO6OBzAohdUUOc','<li><b>优化：</b>通过<b>AI教评智能体</b>助力教师成长，通过<b>教学质量报告智能体</b>支持学校教学质量提升，并以<b>任意教师、任意维度、任意时间的量化对比</b>支持教学研判。</li>')
op('优化总述','doxcneXoTEfPxlqoLm62lNQuzjd','doxcneXoTEfPxlqoLm62lNQuzjd','<p><b>以智能体支持教师成长与学校教学质量提升，以量化对比提供持续观察依据。</b>平台分别面向教师和管理者提供分析支持，并依托教师质量台账，支持按需选择比较对象、评价维度和时间范围。</p>')
op('AI教评智能体','doxcndKCfRUaI2Knh0uuwsgxJPe','doxcn2kYDKiLMFY2J8zmfyGp1Re','<h3 seq="auto"><b>AI教评智能体：助力教师专业成长</b></h3><p>AI教评智能体围绕教师的课堂评价结果，帮助其理解教学表现、识别潜在薄弱环节，提供<b>个性化改进建议与可操作的教学调整路径</b>。教师可结合课程特点创建个性化教学辅助技能，将评价结果用于教学反思与实践改进，逐步积累适合自身教学需求的支持方式。</p>')
op('教学质量报告智能体','doxcnh1nkMz6wac97eCawK5A4Pe','doxcn6uQ33MkGSV7dtTvO11Layb','<h3 seq="auto"><b>教学质量报告智能体：支持学校教学质量提升</b></h3><p>教学质量报告智能体面向管理者，围绕多层级报告中的重点问题，协助<b>梳理教学表现、分析可能成因、提出校本改善对策</b>。通过结合本校校情、教情，为确定教学支持重点和改进措施提供参考，促进质量报告向学校教学改进决策转化。</p>')
op('量化对比标题与总述','doxcnn7JTqiX7hTvq8gpoYW7wre','doxcnN4HtTpZIVwWT03V0hShqP0','<h3 seq="auto"><b>量化对比：任意教师、任意维度、任意时间</b></h3><p><b>教师质量台账持续记录督导评价、学生评教和AI评价等多源数据。</b>管理者可按需选定教师、评价维度及时间范围，比较相应评价结果，了解不同教师的表现差异或同一教师的跨期变化，为教学质量研判提供量化依据。</p>')
for id_,name,xml in [
 ('doxcnnqaLVopLxLoi575Qf1dMte','任意教师','<li><b>任意教师：</b>按需选择教师，调取相关评价记录开展比较。</li>'),
 ('doxcnuZ5ae0eM3oPwXa3WCSp97g','任意维度','<li><b>任意维度：</b>围绕关注的评价维度比较结果，识别表现差异。</li>'),
 ('doxcnUDdsSd7R0Yl0yOadNzlkcb','任意时间','<li><b>任意时间：</b>自主选择时间范围，查看同一教师或课程的跨期变化。</li>')]:op(name,id_,id_,xml)
op('方案优势对应表述','doxcntcoK7LNAFMG5ERajlIEzxf','doxcntcoK7LNAFMG5ERajlIEzxf','<p><b>多级应用：连接课堂评价与持续改进。</b>单课评价结果可汇集至课程、学院和学校层级，既呈现教师个体表现，也识别反复出现的共性问题；再通过AI教评智能体、教学质量报告智能体和量化对比，将评价结论、改进支持与后续观察衔接起来。</p>')
(P/'修订操作.json').write_text(json.dumps(ops,ensure_ascii=False,indent=2))
# Reuse the sequential, logged update-and-fetch workflow.
src=P.parent/'20261104'/'执行修订.py'
shutil.copy2(src,P/'执行修订.py')
print('正文修订组数',len(ops))
