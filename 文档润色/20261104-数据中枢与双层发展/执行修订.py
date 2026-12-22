from pathlib import Path
import subprocess,json,xml.etree.ElementTree as ET,re
P=Path(__file__).resolve().parent
DOC='BvFIdFTV1o1pkCxHpspcwHkknLf'
ops=json.loads((P/'修订操作.json').read_text())
statepath=P/'执行状态.json'
state=json.loads(statepath.read_text()) if statepath.exists() else []
def call(argv):
 r=subprocess.run(['lark-cli',*argv,'--as','user'],capture_output=True,text=True,timeout=90)
 if r.returncode!=0:raise RuntimeError(r.stderr or r.stdout)
 d=json.loads(r.stdout)
 if not d.get('ok'):raise RuntimeError(d)
 return d
def norm(s):return re.sub(r'\s+','',s)
if not state and not (P/'01-写入结果.json').exists():
 latest=call(['docs','+fetch','--doc',DOC,'--detail','full'])
 original=json.loads((P/'润色前完整文档.json').read_text())
 if latest['data']['document']['content']!=original['data']['document']['content']:
  (P/'写入前变化.json').write_text(json.dumps(latest,ensure_ascii=False))
  before=ET.fromstring('<r>'+original['data']['document']['content']+'</r>')
  after=ET.fromstring('<r>'+latest['data']['document']['content']+'</r>')
  bm={e.get('id'):ET.tostring(e,encoding='unicode') for e in before.iter() if e.get('id')}
  am={e.get('id'):ET.tostring(e,encoding='unicode') for e in after.iter() if e.get('id')}
  for op in ops:
   for target in [op['start'],op['end']]:
    if bm.get(target)!=am.get(target):raise RuntimeError('目标内容已变化: '+op['name'])
  (P/'写入基准文档.json').write_text(json.dumps(latest,ensure_ascii=False,indent=2))
for i,op in enumerate(ops):
 if any(s['index']==i for s in state):continue
 args=['docs','+update','--doc',DOC,'--command','block_replace','--doc-format','xml','--content','@./'+op['file']]
 if op['start']==op['end']:args+=['--block-id',op['start']]
 else:args+=['--start-block-id',op['start'],'--end-block-id',op['end']]
 logpath=P/f'{i+1:02d}-写入结果.json'
 if logpath.exists():
  d=json.loads(logpath.read_text())
 else:
  d=call(args)
  logpath.write_text(json.dumps(d,ensure_ascii=False,indent=2))
 data=d['data']
 if data.get('result')!='success' or data.get('warnings'):raise RuntimeError(d)
 expected=ET.fromstring('<r>'+Path(op['file']).read_text()+'</r>')
 firsttext=next(t for t in list(expected)[0].itertext() if t.strip())
 keyword=firsttext[:20]
 verify=call(['docs','+fetch','--doc',DOC,'--scope','keyword','--keyword',keyword,'--context-before','0','--context-after',str(len(list(expected))+2),'--detail','full'])
 (P/f'{i+1:02d}-核对结果.json').write_text(json.dumps(verify,ensure_ascii=False,indent=2))
 got=ET.fromstring('<r>'+verify['data']['document']['content']+'</r>')
 if norm(''.join(expected.itertext())) not in norm(''.join(got.itertext())):raise RuntimeError('内容核对未通过: '+op['name'])
 ids=[el.get('id') for el in got.iter() if el.get('id')]
 entry=dict(index=i,name=op['name'],ids=ids,verified=False);state.append(entry)
 entry['verified']=True;statepath.write_text(json.dumps(state,ensure_ascii=False,indent=2))
 print(f'{i+1}/{len(ops)} {op["name"]} 已写入并核对',flush=True)
final=call(['docs','+fetch','--doc',DOC,'--detail','full'])
(P/'润色后完整文档.json').write_text(json.dumps(final,ensure_ascii=False,indent=2))
(P/'润色后正文.xml').write_text(final['data']['document']['content'])
print('已完成全部修订',flush=True)
