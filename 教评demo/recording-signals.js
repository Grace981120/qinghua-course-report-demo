// 标签名称和结果格式来自飞书《课堂监测默认值》工作表的 F/G 列。
// value 是概率论与数理统计课程 Demo 的示例结果；实际接入时由课堂监测数据替换。
// 不使用 D 列阈值作为展示结果；纯文字结果直接展示。
const sourceLabels = [
 {label:'AI评分低',resultTemplate:'N分',value:'72.9',kind:'anomaly'},
 {label:'教师缺课',resultTemplate:'',value:'无法评估',kind:'anomaly'},
 {label:'疑似代课',resultTemplate:'',value:'无法评估',kind:'anomaly'},
 {label:'教师迟到',resultTemplate:'',value:'无法评估',kind:'anomaly'},
 {label:'教师早退',resultTemplate:'',value:'无法评估',kind:'anomaly'},
 {label:'就坐时长比例高',resultTemplate:'N%',value:'0',kind:'anomaly'}
];

const toMetric = item => {
  const template=item.resultTemplate;
  const parts=template.match(/^(.*?)N(.*)$/);
  const hasValue=item.value!==null;
  // 教师迟到/早退的结果由后端 displayName 直接提供，示例也按原文展示。
  const backendText=template.startsWith('后端文案');
  const backendParts=backendText&&hasValue?item.value.match(/^(\d+(?:\.\d+)?)(.*)$/):null;
  return {
    ...item,
    value:hasValue?(backendParts?backendParts[1]:item.value):'',
    prefix:hasValue&&!backendText&&parts?parts[1]:'',
    unit:hasValue?(backendParts?backendParts[2]:!backendText&&parts?parts[2]:''):'',
    result:hasValue?(backendText?item.value:parts?`${parts[1]}${item.value}${parts[2]}`:item.value):'',
    color:item.kind==='anomaly'?'#ff7626':item.kind==='neutral'?'#8b95a7':'#1d70f2'
  };
};

export const recordingSignal = {
  id:'labels',
  label:'课堂标签',
  metrics:sourceLabels.map(toMetric)
};
