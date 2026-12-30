import { sessionKickoff, type KickoffSession } from '@/lib/session-kickoff';
import { PlanningIcon } from './PlanningIcon';

export function SessionKickoffNotice({ session }: { session: KickoffSession }) {
  const meeting = sessionKickoff(session);
  if (!meeting) return null;
  return <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E6D6AF] bg-[#FFF8E8] px-3 py-2 text-[#172D4C]">
    <PlanningIcon name={meeting.icon} className="mt-0.5 h-4 w-4 shrink-0" />
    <div className="min-w-0 text-[13px] leading-5">
      <strong className="block font-bold">{meeting.label}</strong>
      <span>{meeting.title}</span>
    </div>
  </div>;
}
