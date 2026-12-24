// Shared attendance timeline for the teaching attitude section and course recording.
// 时间轴双轨规则（§5.1/§5.2）：教师考勤时间轴显示物理时间——以实际上课开始时间 19:12 为起点，
// 合并时长 100 分钟叠加后推算计划下课时间 20:52；刻度按 [start, end] 平均七等分，最后一个刻度等于计划下课时间。
// 循 Lecture 5 参考实现（61ee847/dcc4d04）；到课/离开事件定位仍用视频时长坐标（data-attendance-time）。
export function teacherAttendanceTimeline() {
  const start=19*60+12,end=start+100;
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴"><div class="attitude-attendance-top"><span>计划上课</span><span>计划下课</span></div><div class="attitude-attendance-track"><span class="attitude-attendance-block first"></span><button type="button" class="attitude-attendance-event arrive" data-attendance-time="0" aria-label="教师到课"><span class="attendance-tip">教师到课</span></button><button type="button" class="attitude-attendance-event leave" data-attendance-time="6000" aria-label="教师离开"><span class="attendance-tip">教师离开</span></button><span class="recording-attendance-playhead" aria-hidden="true"></span></div><div class="attitude-attendance-axis">${Array.from({length:7},(_,i)=>{const total=start+(end-start)*i/6;const hh=Math.floor(total/60),mm=Math.round(total%60);return `<span>${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}</span>`}).join('')}</div><div class="attitude-attendance-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>`;
}