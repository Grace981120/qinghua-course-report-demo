export function teacherAttendanceTimeline(){
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴，准备到课和离开时间未提供">
    <div class="attitude-attendance-top"><span>课程开始 10:24</span><span>课程结束 13:04</span></div>
    <div class="attitude-attendance-track">
      <span class="attitude-attendance-block first"></span>
      <span class="attitude-attendance-event arrive is-unavailable" aria-label="准备到课时间未提供"><span class="attendance-tip">准备到课 · 时间未提供</span></span>
      <span class="attitude-attendance-event leave is-unavailable" aria-label="离开时间未提供"><span class="attendance-tip">离开 · 时间未提供</span></span>
    </div>
    <div class="attitude-attendance-axis"><span>10:24</span><span>10:54</span><span>11:24</span><span>11:54</span><span>12:24</span><span>12:54</span><span>13:04</span></div>
    <p class="attitude-attendance-note">未提供课表或出入场时间，无法判断是否按时到课或按时离开。</p>
  </div>`;
}
