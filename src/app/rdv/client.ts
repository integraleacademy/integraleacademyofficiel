import type { Appointment } from '@/lib/rdv/qualification';
import type { Receipt } from '@/lib/rdv/desk';
import type { Field } from '@/lib/qualification/model';

const previous='ia-rdv-essai';
export function lastReceipt(){try{return sessionStorage.getItem(previous)||''}catch{return ''}}
export function remember(ref:string){
  try{if(ref)sessionStorage.setItem(previous,ref);else sessionStorage.removeItem(previous)}catch{/* optional */}
}
export async function post(data:object){
  const res=await fetch('/api/rdv/essai',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data),cache:'no-store',referrerPolicy:'no-referrer'});
  return await res.json() as {appointment?:Appointment;receipt?:Receipt;error?:string;field?:Field;cancelled?:boolean};
}
