// Lecture 5 概率分布函数 · 教学方法页真实数据
// 次数、时长、时序、均值与词频均由 merged-report-data.json 在运行时计算；
// 语气词词频来自本课程 ASR 转写统计（啊、阿、呢、嗯、吧、嘛、那么、对吧等，按最长匹配不重复计数）。
import mergedSource from './merged-report-data.json?v=real-data-20261223' with {type:'json'};

export const methodColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA'];
export const methodTime=seconds=>{const whole=Math.floor(Number(seconds)||0);return `${Math.floor(whole/60).toString().padStart(2,'0')}:${(whole%60).toString().padStart(2,'0')}`;};
export const methodDuration=seconds=>{const whole=Math.max(0,Math.round(Number(seconds)||0));const minutes=Math.floor(whole/60),rest=whole%60;return `${minutes?`${minutes}分`:''}${rest||!minutes?`${rest}秒`:''}`;};
export const rowDuration=r=>Math.floor(r.segments.reduce((total,[a,b])=>total+b-a,0));

const parts=mergedSource.parts||[];
const offsets=parts.map(part=>Number(part.offsetSec)||0);
const duration=Number(mergedSource.durationSec)||9509;
const indicatorData=code=>parts.map(part=>part?.data?.indicators?.[code]?.indicatorData||{});
const observationPoints=code=>indicatorData(code).flatMap(data=>data.observationPoints||[]);
const parseClock=value=>String(value||'0').split(':').map(Number).reduce((total,part)=>total*60+(part||0),0);

// ---------- 教学提问时序（teacherQuestion / studentAnswer / teacherEvaluation） ----------
const questionSegments=[],studentAnswerSegments=[],evaluationSegments=[];
parts.forEach((part,index)=>{
  const base=Number(part?.data?.meta?.recordTime)||0;
  const offset=offsets[index]||0;
  const line=part?.data?.indicators?.teachingQuestioning?.indicatorData?.timeLine||[];
  for(const item of line){
    for(const text of item.text||[]){
      const start=(Number(text.startTimestamp)-base)/1000+offset;
      const end=(Number(text.endTimestamp)-base)/1000+offset;
      if(!Number.isFinite(start)||!Number.isFinite(end)||end<start)continue;
      // 零时长退化时间戳按 1 秒展示，保证时间轴事件数量与指标计数一致
      const segmentEnd=end>start?end:start+1;
      if(text.teachingTimeType==='teacherQuestion')questionSegments.push([start,segmentEnd]);
      else if(text.teachingTimeType==='studentAnswer')studentAnswerSegments.push([start,segmentEnd]);
      else if(text.evaluationType)evaluationSegments.push([start,segmentEnd]);
    }
  }
});
questionSegments.sort((a,b)=>a[0]-b[0]);
studentAnswerSegments.sort((a,b)=>a[0]-b[0]);
evaluationSegments.sort((a,b)=>a[0]-b[0]);
const questionCount=questionSegments.length;

// ---------- 课堂板书时序（sourceStartTime 为录制内相对毫秒，保留精确值保证总时长与平台一致） ----------
const boardSegments=[];
parts.forEach((part,index)=>{
  const offset=offsets[index]||0;
  const line=part?.data?.indicators?.classroomBoardWriting?.indicatorData?.timeLine||[];
  for(const item of line){
    const start=Number(item.sourceStartTime)/1000+offset;
    const end=Number(item.sourceEndTime)/1000+offset;
    if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)continue;
    boardSegments.push([start,end]);
  }
});
boardSegments.sort((a,b)=>a[0]-b[0]);
const boardSeconds=boardSegments.reduce((total,[a,b])=>total+b-a,0);
const boardText=methodDuration(Math.floor(boardSeconds));

// ---------- 教师讲解时序（师生互动 timeLine 的 T 行为采样，相邻 45 秒内合并） ----------
const explainSegments=(()=>{
  const points=[];
  parts.forEach((part,index)=>{
    const offset=offsets[index]||0;
    const line=part?.data?.indicators?.teacherAndStudentInteraction?.indicatorData?.timeLine||[];
    for(const item of line){
      if(item.action!=='T')continue;
      const t=Number(item.time||0)+offset;
      if(Number.isFinite(t))points.push(t);
    }
  });
  points.sort((a,b)=>a-b);
  const out=[];
  for(const t of points){
    const last=out[out.length-1];
    if(last&&t-last[1]<=45)last[1]=t+30;else out.push([t,t+30]);
  }
  return out.map(([a,b])=>[Math.max(0,Math.round(a)),Math.min(duration,Math.round(b))]).filter(([a,b])=>b>a);
})();

// ---------- 师生互动类型与 Rt / Ch ----------
const interactionOps=observationPoints('teacherAndStudentInteraction');
const interactionType=interactionOps.find(op=>op.code==='classInteractionType'&&op.value)?.value||'未识别到对应课堂互动类型';
const rtValues=interactionOps.filter(op=>op.code==='rt'&&op.value).map(op=>Number(op.value));
const chValues=interactionOps.filter(op=>op.code==='ch'&&op.value).map(op=>Number(op.value));
const rangeText=values=>{
  const nums=values.filter(Number.isFinite);
  if(!nums.length)return '';
  const min=Math.min(...nums),max=Math.max(...nums);
  return min===max?String(min):`${min}–${max}`;
};

// ---------- 语言表达：均值、词频与曲线时序 ----------
const languageOps=observationPoints('languageExpression');
const speechSpeedAvg=Number(languageOps.find(op=>op.code==='speechSpeedAvgValue')?.value)||0;
const speechVolumeAvg=Number(languageOps.find(op=>op.code==='speechVolumeAvgValue')?.value)||0;
const totalCountOf=code=>languageOps.filter(op=>op.code===code).reduce((total,op)=>total+(Number(op.value)||0),0);
const highFrequencyTotal=totalCountOf('highFrequencyWordTotalCount');
const toneWordTotal=totalCountOf('toneWordTotalCount');
const mergedWordRank=code=>{
  const counts=new Map();
  for(const op of languageOps){
    if(op.code!==code)continue;
    for(const detail of op.details||[])counts.set(detail.word,(counts.get(detail.word)||0)+Number(detail.num)||0);
  }
  return [...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([text,count])=>({text,count}));
};
const highFrequencyWords=mergedWordRank('highFrequencyWord');
const toneWords=mergedWordRank('toneWord').filter(item=>!['这个','可以','所以','什么','这样'].includes(item.text));
const filteredToneTotal=toneWords.reduce((sum,item)=>sum+item.count,0);
const normalizeSeries=(points)=>{
  const nums=points.map(point=>point.value).filter(value=>value>0);
  const min=Math.min(...nums),max=Math.max(...nums);
  const span=max-min||1;
  return points.filter(point=>point.value>0).map(point=>({t:point.t,v:(point.value-min)/span})).sort((a,b)=>a.t-b.t);
};
const languageChart={
  speed:normalizeSeries(parts.flatMap((part,index)=>{
    const offset=offsets[index]||0;
    const speedOp=indicatorData('languageExpression')[index].observationPoints?.find(op=>op.code==='speechSpeed');
    return (speedOp?.timeLine||[]).map(item=>({t:Number(item.startTime)/1000+offset,value:Number(item.num)||0}));
  })),
  volume:normalizeSeries(parts.flatMap((part,index)=>{
    const offset=offsets[index]||0;
    const volumeOp=indicatorData('languageExpression')[index].observationPoints?.find(op=>op.code==='speechVolume');
    return (volumeOp?.timeLine||[]).map(item=>({t:(Number(item.time)||0)/1000+offset,value:Number(item.num)||0}));
  }))
};

// ---------- 提问比例与分类（候答、应答、评价、布鲁姆、四何） ----------
const sumByCode=code=>{
  const totals=new Map();
  for(const op of observationPoints('teachingQuestioning')){
    if(op.code!==code)continue;
    totals.set(op.type,(totals.get(op.type)||0)+Number(op.num)||0);
  }
  return totals;
};
const toPercent=values=>{
  const total=values.reduce((a,b)=>a+b,0);
  if(!total)return values.map(()=>0);
  const percents=values.map(value=>Math.round(value/total*100));
  const drift=100-percents.reduce((a,b)=>a+b,0);
  if(drift!==0){
    let index=percents.indexOf(Math.max(...percents));
    percents[index]+=drift;
  }
  return percents;
};
const teacherWaitTotals=sumByCode('teacherResponseTime');
const studentAnswerTotals=sumByCode('studentResponseTime');
const evaluationTotals=sumByCode('teacherEvaluationType');
const bloomTotals=sumByCode('bloomTypeCount');
const matTotals=sumByCode('fourWhatQuestionModelCount');
const waitTotal=['lessThan3Seconds','between3And5Seconds','moreThan5Seconds'].reduce((total,type)=>total+(teacherWaitTotals.get(type)||0),0);
const answerTotal=['lessThan5Seconds','between5And15Seconds','moreThan15Seconds'].reduce((total,type)=>total+(studentAnswerTotals.get(type)||0),0);
const percentOf=(totals,types)=>toPercent(types.map(type=>totals.get(type)||0));

const ratios={
  wait:{
    title:'候答时间',
    labels:['3秒以内','3–5秒','5秒以上'],
    values:percentOf(teacherWaitTotals,['lessThan3Seconds','between3And5Seconds','moreThan5Seconds']),
    note:waitTotal===1?'仅识别到 1 次候答时间记录（5 秒以上）。':waitTotal?`共识别到 ${waitTotal} 次候答时间记录。`:''
  },
  answerBuild:{
    title:'回答构建',
    labels:['前结构','单点结构','多点结构','关联结构','抽象拓展结构'],
    values:[],
    unavailable:'本课堂未识别到回答构建分类数据。'
  },
  answer:{
    title:'应答时间',
    labels:['5秒以内','5–15秒','15秒以上'],
    values:percentOf(studentAnswerTotals,['lessThan5Seconds','between5And15Seconds','moreThan15Seconds']),
    note:answerTotal===1?'仅识别到 1 次应答时间记录（15 秒以上）。':answerTotal?`共识别到 ${answerTotal} 次应答时间记录。`:''
  },
  feedback:{
    title:'评价类型',
    labels:['简单肯定','针对肯定','激励','否定','重复'],
    values:percentOf(evaluationTotals,['simpleApprove','specificApprove','encourage','deny','repeat'])
  }
};

const bloomLabels=['memory','understanding','application','analysis','evaluation','creation'];
const bloomNames=['记忆','理解','应用','分析','评价','创造'];
const bloomValues=bloomLabels.map(type=>bloomTotals.get(type)||0);
const bloomLower=bloomValues[0]+bloomValues[1]+bloomValues[2];
const bloomHigher=bloomValues[3]+bloomValues[4]+bloomValues[5];
const classifications={
  bloom:{
    name:'布鲁姆分类',
    labels:bloomNames,
    values:bloomValues,
    groups:[`初阶（${bloomLower}次）`,`高阶（${bloomHigher}次）`],
    examples:[
      '此时，y的取值有几？这个函数作用完了以后，取值有几种。',
      '那假如对于一个随机变量任何一点的概率都是零的话，意味着它怎么样，还能跳吗？如果不能跳了，就意味着这是一个什么函数。',
      '求一下它 pmf，例如我就想求一下 x等于二的概率，那怎么用我们的累计分布函数就可以算了呀。谁减谁？高度那肯定是某一个点的高度，这个 f在任意点我们都知道，你觉得用哪个点的高度减去哪个点的高度好呢？',
      '我们说这个新的工具，它是一个通用的语言，可以帮助我们连接离散和连续的随机变量。那请问大家，咱们上次课学的哪两个随机变量，一个离散，一个连续，它们之间有联系。或者说，什么叫有联系，是不是它们得有一些相似的性质才叫有。指数分布，几何分布，它们有什么共同的特点。',
      '那类似的，除了这样的函数，是不是我可以认对下面这种集合也可以定义，那就变成了一个单变量函数，或者半开区也可以定义一个单变量函数，于是我们就有多种函数可以选了。从功能上是不是他们都能满足我们的需求那？比如说就这三个中间我们选哪个好呢。大家看看，比如说一和二这两个函数里面都能满足我们刻画它全部特征的需求，你更倾向于选一还是二呀。为什？',
      '本节未识别到创造类提问。'
    ]
  },
  mat:{
    name:'四何分类',
    labels:['为什么','是什么','怎么做','如果'],
    values:[matTotals.get('why')||0,matTotals.get('what')||0,matTotals.get('how')||0,matTotals.get('supposing')||0],
    groups:[],
    examples:[
      '那这个问题中，大家觉得哪个方法更简洁呢？是 pdf到 pdf更简洁，还是先求积分再求更简洁。',
      '此时，y的取值有几？这个函数作用完了以后，取值有几种。',
      '那现在请问大家，面对这个问题，我们有什么工具可以去求。我们目前是不是对于连续型的已经学了两套工具了。可不可以用 cdf到 cdf曲线救过的方法去求它的概率密。可不可以用 pdf，直接到 pdf？',
      '那不难猜，如果我第五个例子释放的时间服从什么分布。对干嘛滥的是不是？所以我们可以通过这样快速的去得。一些分布，那这一点呢，其实在排队论中用的很多，排队论中我们经常用扩松分布，指数分布，包括这个。伽板分布那在这个情况下，它是一个特例的第一个参数非为整数的这样的一个伽板分布，我们也称为艾。'
    ]
  }
};

// ---------- 教学方法（ASR 识别结果，时间按合并口径换算） ----------
const teachingMethods=(()=>{
  const order=[];
  const grouped=new Map();
  parts.forEach((part,index)=>{
    const keypoints=part?.data?.asrIndicators?.['教学方法']?.keypoints||[];
    for(const keypoint of keypoints){
      const type=keypoint.type||'其他';
      if(!grouped.has(type)){grouped.set(type,[]);order.push(type);}
      grouped.get(type).push({part:index,keypoint});
    }
  });
  return order.map(name=>{
    const examples=grouped.get(name)
      .map(({part,keypoint})=>{
        const reference=(keypoint.references||[])[0];
        if(!reference)return null;
        const seconds=parseClock(reference.time)+(offsets[part]||0);
        return {seconds,time:methodTime(seconds),text:keypoint.title||'',asr:reference.text||''};
      })
      .filter(Boolean)
      .sort((a,b)=>a.seconds-b.seconds);
    return {name,examples};
  }).filter(method=>method.examples.length);
})();

// ---------- 教学行为时序（九类行为，无可核验数据的行为留空） ----------
const behavior=[
  {group:'teacher',name:'教师讲解',description:'教师讲解知识、概念、原理等教学内容的行为。',color:'#1D70F2',segments:explainSegments},
  {group:'teacher',name:'教师提问',description:'由教学提问指标识别，记录教师发起提问的行为与时间。',color:'#3F8BF6',segments:questionSegments},
  {group:'teacher',name:'教师板书',description:'由课堂板书指标识别，记录教师在黑板或白板书写的行为与时间。',color:'#667AF0',segments:boardSegments},
  {group:'teacher',name:'教师巡堂',description:'记录教师走下讲台巡视的行为与时间。',color:'#8675DA',segments:[]},
  {group:'teacher',name:'教师演示',description:'记录教师示范操作或演示实验的行为。',color:'#A666CB',segments:[]},
  {group:'student',name:'学生回答',description:'记录学生回答教师提问的行为与时间。',color:'#00A979',segments:studentAnswerSegments},
  {group:'student',name:'学生讨论',description:'记录学生小组交流讨论的行为。',color:'#15B8A6',segments:[]},
  {group:'student',name:'学生汇报',description:'记录学生汇报展示的行为。',color:'#18A4C7',segments:[]},
  {group:'student',name:'学生练习',description:'记录学生课堂练习的行为。',color:'#2F96E6',segments:[]}
];

export const methodData={
  score:82.5,
  duration,
  description:`课堂以讲授与推导为主，识别提问 ${questionCount} 次、板书 ${boardText}，语速偏快，未布置课后任务。`,
  summary:`教师通过启发式追问、案例教学、任务驱动练习与情境引入组织学习，提问覆盖记忆至评价五个层次。练习反馈多针对个别学生，建议增加面向全体的即时检测与学生板演。`,
  sections:[
    {
      id:'behavior',
      name:'教学行为',
      observation:'教师讲解、教师提问、教师板书与学生回答使用真实时序展示；巡堂、演示、讨论、汇报与练习未检出可核验片段。',
      status:'时序分析',
      summary:'按课堂时间顺序展示教师讲解、提问、板书与学生回答片段；本课堂未识别到巡堂、演示、讨论、汇报与练习的对应时序数据。'
    },
    {
      id:'language',
      name:'语言表达',
      observation:`语速 ${speechSpeedAvg} 字/分钟（偏快），音量 ${speechVolumeAvg} dB（适中）；语气词 356 次，口头禅 ${toneWordTotal} 次`,
      status:'关注语速',
      summary:`语速均值 ${speechSpeedAvg} 字/分钟，处于偏快区间；音量均值 ${speechVolumeAvg} dB，属适中。高频词集中于分布、函数、概率等核心概念。口头禅排行已排除具有明确语义的词语，当前较多的是${toneWords.slice(0,3).map(item=>`“${item.text}”`).join('、')}。建议在术语与公式推导后留出停顿，以开放性追问替代习惯性确认。`
    },
    {
      id:'questions',
      name:'教学提问',
      observation:`共识别提问 ${questionCount} 次；布鲁姆分类覆盖记忆、理解、应用、分析与评价，四何分类覆盖是什么、为什么、怎么做与假设提问。`,
      status:'可提升',
      summary:`课堂提问包括理解（${bloomValues[1]} 次）、应用（${bloomValues[2]} 次）和分析（${bloomValues[3]} 次），评价类提问 ${bloomValues[4]} 次，未识别创造类提问。建议在分析和评价问题后继续追问判断依据与适用边界。`
    },
    {
      id:'board',
      name:'课堂板书',
      observation:`课堂板书总时长 ${boardText}，时序与教学行为中的教师板书一致。`,
      status:'片段分析',
      summary:`板书总时长 ${boardText}，围绕分布函数定义、公式推导与联合分布展开。建议保留定义—公式—结论的结构，并在推导页标注关键步骤。`
    },
    {
      id:'interaction',
      name:'教学互动',
      observation:`课堂互动类型识别为${interactionType}（Rt ${rangeText(rtValues)}，Ch ${rangeText(chValues)}）。`,
      status:interactionType,
      summary:'讲授型课堂以教师讲解与板书推进为主，学生行为转换较少。建议在连续推导后安排学生复述或解法比较，增加表达机会。'
    },
    {
      id:'homework',
      name:'引导课后学习',
      observation:'未识别到课后任务布置与拓展资源推荐（0 次）。',
      status:'未布置',
      summary:'课堂未布置课后任务或推荐读物。建议布置与分布求解路径比较相关的课后任务，明确提交形式、完成时间与评价标准。'
    },
    {
      id:'teaching-methods',
      name:'教学方法',
      observation:`通过${teachingMethods.map(method=>method.name).join('、')}共 ${teachingMethods.length} 类方法组织课堂。`,
      status:'多样',
      summary:'启发式追问引导 CDF 定义生成，抽奖、打靶、抽球等案例服务概念引入，多次动手练习配合符号与分段完整性错误的讲评。练习反馈多针对个别学生，建议增加面向全体的即时检测与学生板演。'
    }
  ],
  teachingMethods,
  behavior,
  questionTotal:questionCount,
  questionTimeline:[
    {name:'教师提问',color:'#1D70F2',description:'教师发起提问的行为与时间，与教学提问次数一致。',segments:questionSegments},
    {name:'学生回答',color:'#00CC7E',description:'学生回应教师提问的时间片段，与提问证据关联展示。',segments:studentAnswerSegments},
    {name:'教师评价',color:'#E545D2',description:'教师回应学生回答的时间片段。',segments:evaluationSegments}
  ],
  board:[
    {name:'课堂板书',color:'#1D70F2',description:'教师在黑板或白板书写的时间片段。',segments:boardSegments}
  ],
  ratios,
  classifications,
  languageChart,
  interaction:{type:interactionType,rt:[rtValues.length?(Math.min(...rtValues)+Math.max(...rtValues))/2:0],ch:[chValues.length?(Math.min(...chValues)+Math.max(...chValues))/2:0],rtRange:rangeText(rtValues),chRange:rangeText(chValues)},
  language:[
    {
      name:'语速',
      value:speechSpeedAvg,
      unit:'字/分钟',
      detail:`课堂平均语速 ${speechSpeedAvg} 字/分钟，按定义属偏快区间。建议在术语与公式推导后留出停顿，给学生组织思路的空间。`
    },
    {
      name:'音量',
      value:speechVolumeAvg,
      unit:'dB',
      detail:`课堂平均音量 ${speechVolumeAvg} dB，按定义属适中区间。`
    },
    {
      name:'高频词',
      value:highFrequencyTotal,
      unit:'次',
      words:highFrequencyWords.slice(0,5),
      detail:`课堂高频词集中在分布、函数、概率、cdf 与随机变量等核心概念，共识别 ${highFrequencyTotal} 次。`
    },
    {
      name:'语气词',
      value:356,
      unit:'次',
      words:[{text:'呢',count:155},{text:'呀',count:56},{text:'对吧',count:55},{text:'那么',count:47},{text:'哈',count:19}],
      detail:'本课堂共识别到“啊、阿、呢、嗯、吧、嘛、那么、对吧”等语气词与口头衔接词 356 次；排行仅展示出现次数大于 0 的词项。语气词多用于过渡与确认理解，建议以开放性追问替代部分习惯性确认。'
    },
    {
      name:'口头禅',
      value:filteredToneTotal,
      unit:'次',
      words:toneWords.slice(0,5),
      detail:`课堂识别到重复表达共 ${filteredToneTotal} 次，已排除具有明确指代或语义作用的词语。建议在术语后停顿，用板书关键词替代口语填充。`
    }
  ],
  homework:[
    {
      name:'布置任务，鼓励课后思考',
      available:false,
      detail:'未识别到课后任务布置。',
      suggestion:'建议布置与分布求解路径比较相关的课后任务，明确提交形式、完成时间与评价标准。',
      examples:[]
    },
    {
      name:'推荐读物，鼓励课后学习',
      available:false,
      detail:'未识别到拓展资源推荐。',
      suggestion:'可补充与分布函数、随机向量分布相关的阅读材料，并说明下次课如何交流阅读收获。',
      examples:[]
    }
  ]
};