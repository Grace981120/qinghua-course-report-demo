// Shared attendance timeline for the teaching attitude section and course recording.
// 总时长取当前课程 attitudeData.duration（4.21 为 6001 秒），不再硬编码。
import {attitudeData} from './attitude-data.js';
export function teacherAttendanceTimeline() {
  const duration=attitudeData.duration;
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴"><div class="attitude-attendance-top"><span>计划上课</span><span>计划下课</span></div><div class="attitude-attendance-track"><span class="attitude-attendance-block first"></span><button type="button" class="attitude-attendance-event arrive" data-attendance-time="0" aria-label="教师到课"><span class="attendance-tip">教师到课</span></button><button type="button" class="attitude-attendance-event leave" data-attendance-time="${duration}" aria-label="教师离开"><span class="attendance-tip">教师离开</span></button><span class="recording-attendance-playhead" aria-hidden="true"></span></div><div class="attitude-attendance-axis">${Array.from({length:7},(_,i)=>{const t=duration*i/6;return `<span>${String(Math.floor(t/60)).padStart(2,'0')}:${String(Math.floor(t%60)).padStart(2,'0')}</span>`}).join('')}</div><div class="attitude-attendance-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>`;
}
