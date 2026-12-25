# qinghua_project 长期约定（教评报告 Demo）

## 项目结构与运行
- 每门课一个独立文件夹，入口 `report.html`，自包含；server.py 在课程文件夹内（课程目录=站点根）；端口先 `lsof -ti` 探测，复用前必重探。原始数据在 `课程原始数据/`，只被生成脚本消费。
- **跨课父级 import**：部分课 app.js 第 1 行 `import ... from '../verified-asr.js'`（仓库根文件）——本地冒烟服务器必须以**仓库根**为站点根（`--directory` 指仓库根），课程目录为根会 404 致模块图加载失败、页面只剩静态壳（假故障）。公网=仓库根即站点根，无此问题。

## 数据铁律
- 只用本课程真实数据，他课零混入；ASR 引文逐字；缺证据→「无法评估」不编造。
- 「课堂效果」维度：分计入平台五维平均（总分）但明细页不展示（§24），initEffect 不调用。
- 实录移除 PPT 摘要/课件时间轴（Grace 2026-12）。
- 元数据希沃缺失可按 Grace 授权推测但须明示；文件夹名「X.X周X」是平台课表标签，录制日期以 recordTime 为准，不一致须说明。
- knowledgeErrors 平台有检出必须收录（「有结果却写未发现」禁止）：observation「本节课核验 N 处原理表述错误」/status「关注」/rubric「知识性错误N次」/§15.1 标签 ≥3 次触发但结果须展示/scored=false 分数零影响；original/correction 逐字取平台（含 ASR 误字）。
- **语气词内容过滤口径**（Grace 2026-12-25 裁定）：平台 toneWord 不作语气词口径；改 ASR 逐字稿真语气词（呢/哈/嘛/吗/吧/呀/哦/啦/呗/诶）小句尾用法计数+逐处上下文审核。**禁字符直数**——逐段最长匹配+全量过滤：剔叹词/疑问词成分（哎呀/干嘛）、杂糅语句、音译（阿=Alpha 不计）；对吧/那么/是不是/是吧=口头衔接词不计（严格口径，与 L5 宽口径差异须披露；对吧/对吗不得反向计入语气词卡）；啊字面 0 须如实登记。高频词（平台原始）/口头禅（平台过滤）口径不动；§15.1 阈值用过滤后口径（<500 移除）；wordEvidence 证据过滤与计数口径一致。已执行 11 门课（核辐射八/博弈论5.20/5.11/数电3.18/132830/计力3.16/133000/计力4.27/写作4.7/4.21/核辐射三）。
- 词频审核方法：逐字上下文复核（grep 组合词+全上下文打印），不能只剔明显项（4.21 教训：嘛 9 内藏干嘛 2）；边缘项保留披露不单方剔除。待裁：吧口径分歧（排除法 vs 含是吧/对吧并注明）；写作4.7 六项词频不确定披露待 Grace。
- ch3：高频词平台 439 剔弗利 41（α 音译误识）→398/9 词；口头禅平台 944 减 5 功能词 711→233（Grace 拍板）；平台分词权威。

## 计分模型与得分一致性
- 档位与分数定义来自飞书《课堂得分》工作表；performance/matchedGrade/score 由实测值匹配档位推导；无档位数据课 Grace 授权「你直接给分」，交付列判档依据。scored=true 点聚合维度分（sum(score)/sum(max)×100）。
- **双体系口径（Grace 2026-12-25）**：显示分（概览卡/雷达/rubric 面板顶部/弹窗）全部来自平台镜像 merged-report-data.js；rubric 判档聚合为独立参考体系。**禁两类断言**：①聚合公式宣称（与平台显示分矛盾）；②弹窗「总分=五维平均/加权计算」宣称（平台 totalScore 按未舍入原始值计算，舍入分不可复算）。整改文案=「维度分为本课节的综合评价得分，各观测点分数为判档结果参考」；弹窗删平均分断言与权重列；**dimensions 移除 weight 死字段**（随 exportReport 导出误导）。
- **两条范式线并存待 Grace 裁决收敛**：A 线「综合评价得分文案消矛盾」（4.29/写作4.21/博弈论5.11/数电3.18/132830/核辐射八/第三章/5.20）；B 线「维度分切 rubric 聚合值上屏+总分重算」（133000/计力3.16/计力4.27，Grace 单独拍板「现在真正指标是多少分就多少分」）。
- 核查法：模块 score↔平台镜像↔平台原始 report-data.json 三方对账+rubric 聚合复算+弹窗数值复算；rubric↔平台观测点用名称归一匹配（平台字段 observationPointName/levelName）。
- **动手整改前必先查 git log/近期并行提交与 MEMORY.md 既有范式**（两次重演教训：初稿与既有裁定冲突被回退）。

## 工程惯例
- ES module 缓存：内容变更必 bump 引用方标签；**bump 排除 .md**；**不动点迭代**（文件自身 import 行变更=内容变更→其入边也须 bump）；宽口径审计正则覆盖单双引号/无标签引用；无标签引用内容变更必补标签。
- 验证套路：node --check → 动态 import 冒烟 → 残留关键词全目录扫描（grep -F 固定字符串；SVG 坐标/"type": "Lecture" 系合法误报）→ import 图存在性 → 无头 Chrome（--no-sandbox --headless=new）。**渲染面分层**：正文渲染 s.summary 上屏；observation/description 不进 DOM、经 exportReport() 导出才可见——DOM 断言查 observation 属误测；过程性文案清理先分清「DOM 可见/导出可见/内部字段」。
- **DOM 断言教训**：复杂正则断言链出假阴性（title 属性随标签剥离被丢、多层归一不一致）——基准=`grep -F` 直接证据+DOM 字节数比对；title 文案搜原始 DOM 文件。iframe 点击须等 **JS 渲染产物**就绪（维度卡数量）而非静态元素；`[data-dimension="0"]` 先命中雷达 SVG 轴标签，选择器限定 `button.dimension-card`。抽屉 eager 渲染留 hidden DOM——断言须按 id 区段 slice 或结构提取，禁整页 includes。
- **合并冲突清理范式（2026-12-25 危机）**：并行 merge 把 `<<<<<<< HEAD/=======/>>>>>>>` 标记直接提交进源文件→JS/HTML 语法损坏报告打不开；**清理标记时禁止保留冲突两侧**（并行会话 7221792 教训：标记删了但重复 import/script 留下，ES module 同名绑定重复 import=SyntaxError、模块图全灭）；report.html 重复 script 标签保留最新标签行；标签冲突按「文件最后修改轮+兄弟文件一致标签」裁定。处理流程：`git worktree add --detach /tmp/... origin/main` 隔离操作（主工作区有并行会话脏文件不可动）→清理/去重→node --check+冒烟→commit+push（先 fetch 判快进，被并行抢先则核验其清理质量再补漏）。
- 克隆模板后必查三件套：①method-overlap/media-evidence 抽屉引用（slides=[] 崩溃整页空白，无课件课删 import/init/触发分支/CSS）；②methodData.language[2..4] 须有 words 数组；③recording-data.js 尾部三函数导出+effect-data.js 辅助导出尾部（生成脚本重跑覆盖）。渲染层函数也须逐行比对——「数据在、样式在、事件在」≠「渲染在」。
- recordingScore 两口径：「每项25分/总分100」→sum(答案)×5；「/5+平均分」→sum/len×10。标签与函数必须一致。
- **审核清单须从当前规则文件逐行重新推导**（规则更新后上一轮「通过」不保证下一轮）；L5 gold-standard 逐条对照是最高效发现手段。
- **并行会话竞态**（共享仓库）：并行提交可携带你的提交进远端（`git merge-base --is-ancestor`/`ls-remote` 核验，勿重复推送；push 返回 up-to-date 同理）；**git add 后暂存区非私有**——并行整库 commit 会吞暂存文件（暂存后立即 commit+push；被吞按「经并行会话携带」登记，不重写已推送历史）；推送前必 fetch 判快进；SSL 抖动 `git -c http.version=HTTP/1.1 push` 重试；`git -c core.quotepath=false` 防中文路径八进制转义；shell 循环处理中文+空格路径必用 `xargs -0`/`while IFS= read -r`，勿裸 `$(...)` 分词。**push 循环陷阱**：`git push | tail && break` 中 tail 退出码恒 0 致首轮即 break——用 ls-remote+merge-base 核验。两段式发布：整改提交→`gh run watch`+公网 cmp/DOM 复验→文档回填提交。并行推送取消在途 Pages run 属常态——取消≠未部署，以公网内容实证为准。**公网=GitHub Pages**（grace981120.github.io/qinghua-course-report-demo，push 触发；netlify 系误记）。
- 词频 DOM 断言：method-language-panel-N 出现两次（tab+tabpanel）；chip=`<span>词</span><strong>次数<small>次</small></strong>`；aria 内中文弯引号（grep 直引号 0 命中误报）。
- 裁剪脚本：json.dumps 自带外层 `[]`，替换数组区间勿保留原括号（防 [[...]] 双层）。

## 规则返工范式（783 行版通用）
- 用户-facing：实录页移除（§6.1）、教师姓+老师、考勤固定句式（§6.3/§17）、去均分基线雷达单序列（§16）、代课无命中不显示卡片（§15.1）、禁分段词（§19）、禁绝对化（§21；原话事实转写可保留）。
- §16 全链路 7 项：雷达图例三系列按钮删/维度卡对比行删/aria 基线描述删/renderRadar 单序列 title「N维得分」/处理器与键盘导航删/reference-card 死代码清/雷达 aria 按展示维度数。scoringDialog 纯权重表合规。
- **§20 来源隐藏**：可见文案禁「原始报告/希沃报告/平台数据/课堂语音转写」等一切来源词，主语须为「本节课/本课堂」；aria-label 同属可见文案；来源只留内部注释/merged meta/审核记录。
- §21 亮点通俗化：须直接说明课堂发生了什么+教师怎样改进，禁抽象表达。
- **§11 ASR 直显禁令+批注六严口径（Grace 2026-12-25）**：正文/概览/亮点/评分禁直显 ASR 原文，只允许证据列表/弹窗；**「弹窗才显示具体的asr」严于页面豁免**——标注「课堂原话」区域也不允许。整改范式：数据层加总结字段（summary/digest），渲染层 `e.总结||e.text`，逐字 text 留抽屉。审计四通道：可见文本/aria-label/title/alt 全扫+排除抽屉容器子树+12 字滑窗匹配。
- **时间口径总规则（Grace 2026-12-25 最终裁定，覆盖此前 hh:mm 误读）**：①视频时间轴/证据时间戳=**mm:ss 分:秒**零填充两段式（`Math.floor(s/60):Math.floor(s%60)`，分钟可超 59；规则文件「hh:mm」系旧称谓）；②**教师考勤=特例，物理时间 hh:mm 具体钟点**（考勤时间轴刻度物理锚定，抽屉 clock() 同口径）；③N分N秒=时长统计非时间标签，保留。数据层秒数/字符串字段与解析器不动。曾按误读 converted 成时:分的课已全部回退 mm:ss（写作4.7/4.21、博弈论5.11/5.20、核辐射三/八、计力3.16/4.27）；待决：写作4.7 内联轴经过 mm:ss 是否改物理时间待 Grace。审计逐一上下文区分时间轴标签 vs 时长 vs 考勤，勿一刀切。
- 引语扫描：正则覆盖弯引号「""」；正文断言=剔除 <aside> 抽屉区后零逐字引语；统计词名/政策术语（金课）裁决保留并披露；平台 explanation 概念标签去引号归纳化。
- S-T/Rt-Ch 首现注释（§19）：弹窗正文全称注释，网格标题保持简写。提问分类空图表（§7.3）：保留 .method-bars 空容器+「本课堂未识别到提问分类数据。」注记。
- 着装证据弹窗（§18）：原始 report-data.json teachingDress fileUrl 下载真实截图入 assets/course/；无信号占位图不合规（原始数据空对象课时按无图范式）。
- **教师异常行为范式**：observation「看手机 N 次，接打电话 0 次，吸烟 0 次。」；平台 teacherAbnormalBehaviorCount 仅聚合值——「用途未识别/约 x 秒」系虚构维度禁写。
- **着装文案范式**：不规范课标签「上装/下装不规范」；detail=「着装规范度 N，教师下装不规范。」；rubric performance 直述结论。禁「X 级/判定/已留存/及膝以上」暴露；判档推导只留内部注释。合规课模板句「着装规范度 10，教师穿着得体且规范。」
- **敏感词范式**：零次=「课堂语言健康，无敏感词。」+status 正常+sensitiveTerms []；§15.1 ≥5 次才触发异常标签；detail 禁自由改写判断句。**平台检出可能误检**——语境甄别（如博弈论「筹码」系沙盘合法术语，Grace 裁定不算）；剔除循零次范式+语境证据入审核记录+平台档案零改动+显示分不变。
- **过程性/说明性文案禁令（Grace 核心检查指令）**：用户-facing 禁数据加工过程描述（「剔除/过滤后/合并/口径/已排除」类）与展示规则说明（「分项不展示/板块已按规则移除」类）；只留数值结果与事实陈述。豁免：内部注释、ASR 逐字引文、死代码、孤儿页面、「30 秒间隔采样」采集方式描述、「由教学提问/板书指标识别」指标名、「整理这个问题」模板、hover title 须扫。
- 交付物含审核记录文件（逐指标登记+十五条准出+已知限制）；评分核对=准出最后一步；证据抽屉 video 无 src 用 recording-no-signal.png 作 poster 为模板既定模式。

## 图表与渲染专项
- 巡堂轨迹：真实数据=seewo-detail patrolTrackDetail；**4.21 终态（用户拍板）**=恢复原始 demo figma 教室平面图叠加（attitude.js patrolChart()），删自绘轨迹与 patrol-track-data.js；「不对这个图」类 terse 批注优先对齐 4.21 裁定态。4.27/4.29/5.20 自绘隐患待用户定。
- Rt-Ch 象限：rect=「混合型」固定填充（x=95,y=163,93x92,#1D70F2 30%）与课型无关勿移动；四类型标签+单点位 imgEllipse24（demo 公式 x=26+Rt*230-6、y=260-Ch*230-6）。
- §8.3 跨课轴值：同系列已发布先例压倒规则示例单课解读（4.7=静态时长轴 0-105+弹窗；L5=静态 0-160 无弹窗血统遗留；4.21 采静态+105+弹窗）。「L5 没有 X」≠「要求删除 X」。
- 理论联系实际卡计数=examples 之和（reduce）非条目数；§9 同一份结果铁律——概览卡计数=评分提及实例次数。
- practice knowledge 须真实知识陈述（案例名：知识描述）禁分类名；标签只允许「生产」「生活」；depthBreadth ≤20（§7.4），超限按首次展开时间+主线裁剪并同步全部数量引用。
- 模板隐患（克隆通病）：刻度硬编码（management/posture 末刻度溢出；goal-evidence 硬编码旧课时长——4.29/4.21 已修计算化，4.27 待查）；考勤抽屉 start 物理时间为克隆高危点（须逐一核对与 recordTime 一致；轴刻度 floor 与抽屉 clock 统一口径）。跨课取整分裂（5.20/4.29/3.18 轴 round 而抽屉 floor）待裁；考勤轴冒烟必含轴↔抽屉逐点一致性断言。
- **ASR 归纳化范式**（多课同轮）：页面禁直显 ASR→数据例增 summary 归纳字段+text 保留逐字（仅抽屉），渲染 summary??text 回退。落地变体：4.7=text/asr 双字段契约+数据层 time 两段式；Ch3=数据层 hh:mm 语义串转三段式修复解析+纯按钮化范式（计数+「查看课堂证据」按钮）+死抽屉豁免登记。content-evidence depth 引文 bug（字符串 time）与 findLast 5 秒偏差修复为跨课通用项。验证用 iframe 可见性遍历。
- 一致性检查范式（四层）：①rubric 内部自洽（score≤max、matchedGrade∈grades）②rubric 聚合 vs merged 维度分（差异=平台公式固有，文案消表面矛盾）③总分公式实证④判档 vs 平台 seewo-overview 逐项交叉。修复二分：max=null 有平台真实判档→补 max；无判档→改不计分。Playwright「Failed to load resource」404 消息不含 URL，favicon 过滤用 m.location().url。
- 全 DOM 时间串扫描方法论：提取全部 hh:mm 白名单甄别（考勤物理轴+死代码），其余按课时长域校验；三段式扫描正则 `(?<![\d.])\d{1,2}:\d{2}:\d{2}(?![\d:])`。