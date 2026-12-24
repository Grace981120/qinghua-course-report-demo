// Shared attendance timeline for the teaching attitude section and course recording.
// §5.1/§5.2：教师考勤时间轴显示物理时间——以实际上课开始时间为起点（recordTime 12:12:03 与课表 12:12 一致），
// 叠加合并时长 6001 秒推算计划下课 13:52；刻度取自 courseData.schedule，hh:mm 无秒。
import {courseData} from './course-data.js';
export function teacherAttendanceTimeline() {
  const duration=courseData.duration;
  const m=String(courseData.schedule||'').match(/(\d{1,2}):(\d{2})\D+(\d{1,2}):(\d{2})/);
  const start=m?(+m[1])*60+(+m[2]):12*60+12;
  const end=m?(+m[3])*60+(+m[4]):start+Math.round(duration/60);
  return `<div class="attitude-attendance-timeline" aria-label="教师考勤时间轴，物理时间${String(Math.floor(start/60)).padStart(2,'0')}:${String(start%60).padStart(2,'0')}至${String(Math.floor(end/60)).padStart(2,'0')}:${String(end%60).padStart(2,'0')}"><div class="attitude-attendance-top"><span>计划上课</span><span>计划下课</span></div><div class="attitude-attendance-track"><span class="attitude-attendance-block first"></span><button type="button" class="attitude-attendance-event arrive" data-attendance-time="0" aria-label="教师到课"><span class="attendance-tip">教师到课</span></button><button type="button" class="attitude-attendance-event leave" data-attendance-time="${duration}" aria-label="教师离开"><span class="attendance-tip">教师离开</span></button><span class="recording-attendance-playhead" aria-hidden="true"></span></div><div class="attitude-attendance-axis">${Array.from({length:7},(_,i)=>{const t=Math.round(start+(end-start)*i/6),hh=Math.floor(t/60),mm=t%60;return `<span>${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}</span>`}).join('')}</div><div class="attitude-attendance-legend"><span><i></i>教师到课</span><span><i></i>教师离开</span></div></div>`;
}