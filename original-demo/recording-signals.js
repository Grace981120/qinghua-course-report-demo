// 标签名称和结果格式来自飞书《课堂监测默认值》工作表的 F/G 列。
// value 是概率论与数理统计课程 Demo 的示例结果；实际接入时由课堂监测数据替换。
// 不使用 D 列阈值作为展示结果；纯文字结果直接展示。
const sourceLabels = [
  {"label":"AI评分低","resultTemplate":"N分","value":"68.2","kind":"anomaly"},
  {"label":"教师缺课","resultTemplate":"未识别到教师","value":null,"kind":"anomaly"},
  {"label":"疑似代课","resultTemplate":"非本人授课","value":null,"kind":"anomaly"},
  {"label":"教师迟到","resultTemplate":"后端文案，如N分钟以上，N分钟，M-N分钟","value":"5分钟","kind":"anomaly"},
  {"label":"教师早退","resultTemplate":"后端文案，如N分钟以上，N分钟","value":"6分钟","kind":"anomaly"},
  {"label":"就坐时长比例高","resultTemplate":"N%","value":"42","kind":"anomaly"},
  {"label":"学生区域巡堂不足","resultTemplate":"累计N分钟","value":"1","kind":"anomaly"},
  {"label":"着装不规范","resultTemplate":"下装不规范","value":null,"kind":"anomaly"},
  {"label":"敏感词","resultTemplate":"累计N次","value":"6","kind":"anomaly"},
  {"label":"教师异常行为","resultTemplate":"累计N次","value":"16","kind":"anomaly"},
  {"label":"知识性错误","resultTemplate":"累计N次","value":"3","kind":"anomaly"},
  {"label":"播放视频时间长","resultTemplate":"N%","value":"35","kind":"anomaly"},
  {"label":"课件与讲授重合度高","resultTemplate":"N%","value":"81","kind":"anomaly"},
  {"label":"语速偏慢","resultTemplate":"N字/分钟","value":"105","kind":"anomaly"},
  {"label":"语速偏快","resultTemplate":"N字/分钟","value":"275","kind":"anomaly"},
  {"label":"音量偏小","resultTemplate":"NdB","value":"58","kind":"anomaly"},
  {"label":"音量偏大","resultTemplate":"NdB","value":"89","kind":"anomaly"},
  {"label":"语气词","resultTemplate":"累计N次","value":"520","kind":"anomaly"},
  {"label":"口头禅","resultTemplate":"累计N次","value":"530","kind":"anomaly"},
  {"label":"课堂板书少","resultTemplate":"累计N分钟","value":"0","kind":"anomaly"},
  {"label":"学习参与度低","resultTemplate":"N%","value":"56","kind":"anomaly"},
  {"label":"学生出勤率低","resultTemplate":"N%","value":"62","kind":"anomaly"},
  {"label":"学生迟到率高","resultTemplate":"N%","value":"22","kind":"anomaly"},
  {"label":"学生早退率高","resultTemplate":"N%","value":"21","kind":"anomaly"},
  {"label":"前排就坐率低","resultTemplate":"N%","value":"18","kind":"anomaly"},
  {"label":"学生抬头率低","resultTemplate":"N%","value":"9","kind":"anomaly"},
  {"label":"学生异常行为","resultTemplate":"累计N次","value":"24","kind":"anomaly"},
  {"label":"AI评分高","resultTemplate":"N分","value":"91.5","kind":"example"},
  {"label":"学生区域巡堂充足","resultTemplate":"累计N分钟","value":"8","kind":"example"},
  {"label":"课堂管理","resultTemplate":"累计N次","value":"16","kind":"example"},
  {"label":"教学目标","resultTemplate":"累计N分钟","value":"3","kind":"example"},
  {"label":"教学重难点","resultTemplate":"累计N分钟","value":"4","kind":"example"},
  {"label":"理论联系实际次数多","resultTemplate":"累计N次","value":"18","kind":"example"},
  {"label":"课后任务","resultTemplate":"累计N分钟","value":"3","kind":"example"},
  {"label":"课外资源","resultTemplate":"累计N分钟","value":"3","kind":"example"},
  {"label":"学科思维","resultTemplate":"累计N分钟","value":"13","kind":"example"},
  {"label":"学科历史","resultTemplate":"累计N分钟","value":"4","kind":"example"},
  {"label":"学科前沿","resultTemplate":"累计N分钟","value":"2","kind":"example"},
  {"label":"跨学科联系","resultTemplate":"累计N分钟","value":"3","kind":"example"},
  {"label":"4MAT类型多","resultTemplate":"累计N类","value":"4","kind":"example"},
  {"label":"布鲁姆类型多","resultTemplate":"累计N类","value":"6","kind":"example"},
  {"label":"师生互动","resultTemplate":"对话型","value":"对话型","kind":"example"},
  {"label":"教学方法","resultTemplate":"累计N种","value":"4","kind":"example"},
  {"label":"审辩思维","resultTemplate":"累计N分钟","value":"5","kind":"example"},
  {"label":"表达能力","resultTemplate":"累计N分钟","value":"3","kind":"example"},
  {"label":"合作能力","resultTemplate":"累计N分钟","value":"2","kind":"example"},
  {"label":"课程思政","resultTemplate":"累计N分钟","value":"8","kind":"example"},
  {"label":"高阶性","resultTemplate":"累计N分钟","value":"2","kind":"example"},
  {"label":"创新性","resultTemplate":"累计N分钟","value":"2","kind":"example"},
  {"label":"挑战度","resultTemplate":"累计N分钟","value":"2","kind":"example"},
  {"label":"学习参与度高","resultTemplate":"N%","value":"92","kind":"example"},
  {"label":"学生出勤率高","resultTemplate":"N%","value":"99","kind":"example"},
  {"label":"前排就坐率高","resultTemplate":"N%","value":"83","kind":"example"},
  {"label":"学生抬头率高","resultTemplate":"N%","value":"38","kind":"example"},
  {"label":"学习行为类型多","resultTemplate":"累计N类","value":"5","kind":"example"},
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
    color:item.kind==='anomaly'?'#ff7626':'#1d70f2'
  };
};

export const recordingSignal = {
  id:'labels',
  label:'课堂标签',
  metrics:sourceLabels.map(toMetric)
};
