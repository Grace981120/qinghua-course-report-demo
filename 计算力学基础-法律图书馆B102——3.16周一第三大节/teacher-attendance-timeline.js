// Shared attendance timeline for the teaching attitude section and course recording.
// 2026-12-25 修正：刻度取整由 Math.round 改 Math.floor（物理时钟惯例，18:30:40 显示 18:30），
// 与 attendance-evidence.js 抽屉 clock() 刻度口径一致，消除两模块 1 分钟差异。
export function teacherAttendanceTimeline() {
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴"><div class="attitude-attendance-top"><span>计划上课</span><span>计划下课</span></div><div class="attitude-attendance-track"><span class="attitude-attendance-block first"></span><span class="attitude-attendance-event arrive" aria-hidden="true"><span class="attendance-tip">教师到课</span></span><span class="attitude-attendance-event leave" aria-hidden="true"><span class="attendance-tip">教师离开</span></span><span class="recording-attendance-playhead" aria-hidden="true"></span></div><div class="attitude-attendance-axis">${Array.from({length:7},(_,i)=>{const start=17*60+24,end=19*60+4,total=start+(end-start)*i/6;const hh=Math.floor(total/60),mm=Math.floor(total%60);return `<span>${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}</span>`}).join('')}</div><div class="attitude-attendance-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>`;
}
