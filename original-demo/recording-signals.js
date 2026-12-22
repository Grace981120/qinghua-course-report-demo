// Course-recording signals are demonstration observations aligned with the report data.
export const recordingSignals = [
  {
    id:'anomalies',label:'异常标签',description:'课堂异常线索 · 点击时序定位片段',
    metrics:[
      {label:'看手机',value:'5',unit:'次',color:'#FF7626'},
      {label:'交头接耳',value:'1',unit:'次',color:'#E545D2'},
      {label:'吃东西',value:'2',unit:'次',color:'#FFB743'},
      {label:'随意走动',value:'6',unit:'次',color:'#8066F5'}
    ],
    events:[
      [480,'看手机','影像筛查前的手机使用线索'],[950,'随意走动','课程导入期间的走动线索'],
      [1420,'看手机','规则推理讲解期间的手机使用线索'],[2080,'吃东西','课堂进食线索'],
      [2550,'随意走动','案例切换期间的走动线索'],[3200,'看手机','影像案例讨论中的手机使用线索'],
      [3750,'随意走动','分组核验期间的走动线索'],[4380,'交头接耳','同伴交流线索，需结合分组任务核查'],
      [5100,'看手机','病历摘要环节的手机使用线索'],[5740,'随意走动','资料核验期间的走动线索'],
      [6450,'吃东西','课堂进食线索'],[7150,'看手机','知识检索环节的手机使用线索'],
      [7830,'随意走动','方案评议期间的走动线索'],[8440,'随意走动','课堂小结期间的走动线索']
    ]
  },
  {
    id:'examples',label:'示范标签',description:'智慧医疗案例中的示范片段 · 点击时序定位',
    metrics:[
      {label:'规则推理',value:'10:42',unit:'',color:'#1D70F2'},
      {label:'影像复核',value:'26:18',unit:'',color:'#00B89D'},
      {label:'证据核验',value:'46:35',unit:'',color:'#8066F5'},
      {label:'方案评议',value:'104:00',unit:'',color:'#E545D2'}
    ],
    events:[
      [642,'规则推理','用 MYCIN 讲解规则、事实与推理结果'],
      [1578,'影像复核','示范区分模型提示与临床判断'],
      [2795,'证据核验','指导小组解释影像案例的判断依据'],
      [5480,'证据核验','核对医疗知识检索的引用来源'],
      [6240,'方案评议','从临床价值、算法验证和隐私保护评议方案']
    ]
  },
  {
    id:'rates',label:'三率',description:'出勤率、前排就座率与学生抬头率时序',
    metrics:[],events:[]
  }
];

export function recordingRateAt(seconds,duration) {
  const sample=seconds/duration*60;
  const headsUp=Math.max(58,Math.min(96,Math.round(81.4+7*Math.sin(sample*.38)+4*Math.sin(sample*.91)-3*Math.cos(sample*.16))));
  return {attendance:66,frontRow:20,headsUp};
}

export function renderRateTrace(duration) {
  const width=1000,height=80;
  const point=(index,value)=>`${(index/60*width).toFixed(1)},${(8+(100-value)*.64).toFixed(1)}`;
  const values=Array.from({length:61},(_,i)=>recordingRateAt(i/60*duration,duration).headsUp);
  const line=values.map((value,i)=>point(i,value)).join(' ');
  const area=`M0,80 L${values.map((value,i)=>point(i,value).replace(',',' ')).join(' L')} L1000,80 Z`;
  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="recording-rate-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1D70F2" stop-opacity=".22"/><stop offset="1" stop-color="#1D70F2" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#recording-rate-fill)"/><line x1="0" x2="1000" y1="29.8" y2="29.8" stroke="#00B89D" stroke-width="2" stroke-dasharray="5 5"/><line x1="0" x2="1000" y1="59.2" y2="59.2" stroke="#8066F5" stroke-width="2" stroke-dasharray="5 5"/><polyline points="${line}" fill="none" stroke="#1D70F2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}
