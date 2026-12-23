import type { Agent, summary } from './model';
type Ticket = {
  ref: string; visit?: string; created: number; agent: Agent; slot: string; emailKey: string; phoneKey: string;
  source: 'web' | 'sms'; mode:'priority'|'calendar'|'callback'; data: ReturnType<typeof summary>;
};
export type Register = Map<string,Ticket>;

// A TEST ticket can be cancelled by its browser only. Never return another visitor's record.
export function prune(desk:Register, now:number) {
  for(const [key, row] of desk) if(now-row.created>4*3600_000)desk.delete(key);
}
export function freeSlots(desk:Register, agent:Agent, slots:string[]) {
  const taken = new Set([...desk.values()].filter(r=>r.agent===agent && r.slot).map(r=>r.slot));
  return slots.filter(s=>!taken.has(s));
}
export function addTicket(desk:Register, row:Ticket) {
  for (const other of desk.values()) {
    if (other.emailKey===row.emailKey || other.phoneKey===row.phoneKey) return 'duplicate';
    if (row.slot && row.agent===other.agent && row.slot===other.slot) return 'busy';
  }
  if(desk.size>=1000)return 'full';
  desk.set(row.ref,row);
  return 'created';
}
export function publicReceipt(row:Ticket) {
  return {ref:row.ref, source:row.source, mode:row.mode, data:row.data,slot:row.slot,agent:row.agent};
}
export type Receipt = ReturnType<typeof publicReceipt>;
