export const analysisResults = {
  "course": "Lecture 5 概率分布函数、随机变量函数的分布、随机向量的分布",
  "source": {
    "asr": [
      {"part":"第一部分","file":"课程ASR-第一部分.txt","time":"00:12–100:00","records":149},
      {"part":"第二部分","file":"课程ASR-第二部分.txt","time":"10:12–58:26","records":80}
    ],
    "cv": {"part1":{"indicatorCount":23,"status":"SUCCESS"},"part2":{"indicatorCount":23,"status":"SUCCESS"}},
    "prompt": "BgF7wnCYzi87rkkmKjRcejnbnIK / tblyEHk2FvsgQuHq / vewgEueD1X"
  },
  "mergedCv": {
    "teachingAttitude": {"score":91.4,"evidence":["两段报告均显示课堂语言健康、着装规范","第二部分报告显示教师关注学生学习状态"],"unavailable":["课表考勤原始信息"]},
    "teachingContent": {"score":73.0,"evidence":["CDF、PDF、随机变量函数分布、随机向量联合与边缘分布、多项分布均在报告中出现"],"unavailable":["课件原始文件未提供，知识性错误不作认定"]},
    "teachingMethod": {"score":82.5,"evidence":["第二部分教师提问7分51秒、教师评价2分27秒、学生回答0秒","板书16次、8分31秒"],"unavailable":["学生回答语音细分以后台报告为准"]},
    "teachingLiteracy": {"score":53.2,"evidence":["报告识别到CDF/PDF路径比较和混合型随机变量等审辩线索"],"unavailable":["表达、合作、课程思政无充分CV/ASR证据"]},
    "teachingEffect": {"score":64.4,"evidence":["第二部分报告学习行为为听讲100%，学生动作均为0次"],"unavailable":["真实班级应到人数未在后台报告提供"]}
  },
  "llmResults": [
    {"metric":"教学目标与重难点","result":"ASR未检出明确的三维教学目标陈述。课程核心内容可从ASR归纳为随机变量函数分布的PDF直接变换、CDF方法、随机向量联合/边缘分布和多项分布。","evidence":["课程ASR-第一部分.txt","课程ASR-第二部分.txt"],"status":"ASR支持"},
    {"metric":"知识结构","result":"课程由CDF统一刻画工具过渡到随机变量函数分布，再进入随机向量、边缘分布、独立性和多项分布，前后衔接清晰。","evidence":["第一部分 00:12–59:58","第二部分 10:12–58:26"],"status":"ASR支持"},
    {"metric":"教学提问与互动","result":"ASR和CV均显示教师持续提问，但后台报告记录学生回答时长为0秒，课堂互动以教师讲授和自问自答为主。","evidence":["第二部分 CV teachingQuestioning","第二部分 ASR 10:12–58:26"],"status":"CV+ASR支持"},
    {"metric":"理论联系实际","result":"ASR可确认抽奖游戏、打靶/指数分布、电子信号映射、选课学分与毕业去向、电影投资和词频抽样等例子。例子主要用于数学建模说明，未据此推断岗位适配度。","evidence":["两段ASR及第二部分CV relatedTheoryAndPractice"],"status":"CV+ASR支持"},
    {"metric":"知识性错误","result":"未提供课件原始文件或可核验公式截图，ASR中的口语转写存在同音和数学符号误识别风险，因此不认定知识性错误。","evidence":[],"status":"无法评估"},
    {"metric":"敏感词","result":"两段CV报告均显示课堂语言健康，未发现敏感词。","evidence":["两段CV sensitiveWords"],"status":"CV支持"},
    {"metric":"课程思政、合作与表达","result":"ASR和CV未提供足够证据支持正向判断，标记为无法评估，并保留为后续补充项。","evidence":[],"status":"无法评估"}
  ]
}
;
