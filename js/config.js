// All sections are defined here as data. Each collection becomes a full add/edit/delete/search screen.
const f=(k,l,t='text',o={})=>({k,l,t,...o});
const P=['Low','Medium','High'],S=['Pending','Ongoing','Completed'];
const task=[f('title','Title','text',{req:1}),f('description','Description','textarea'),f('date','Date','date'),f('start','Start time','time'),f('end','End time','time'),f('priority','Priority','select',{o:P}),f('reminder','Reminder','datetime-local'),f('done','Completed','checkbox')];
const today=()=>new Date().toLocaleDateString('en-CA');
export const COLS={
 personal_tasks:{name:'Daily Plan',fields:task,meta:['date','start','priority']},
 personal_study:{name:'Study Plan',meta:['programme','status','examDate'],fields:[f('programme','Programme','select',{o:['US CMA (Miles Education)','CAIRA – Certified in Accounting AI (Miles Education)','IGNOU B.Sc Mathematics']}),f('title','Subject / topic / module','text',{req:1}),f('status','Status','select',{o:S}),f('hours','Hours studied','number'),f('examDate','Exam / assignment date','date'),f('result','Result / marks'),f('notes','Notes','textarea')]},
 personal_money:{name:'Transactions',meta:['type','amount','category','date'],fields:[f('title','Description','text',{req:1}),f('type','Type','select',{o:['Income','Expense','Savings']}),f('amount','Amount (₹)','number',{req:1}),f('category','Category'),f('date','Date','date',{req:1})],
  summary:i=>{const m=today().slice(0,7),s=t=>i.filter(x=>x.type===t&&(x.date||'').startsWith(m)).reduce((a,x)=>a+Number(x.amount||0),0);return `This month: Income ₹${s('Income')} · Expenses ₹${s('Expense')} · Savings ₹${s('Savings')} · Left ₹${s('Income')-s('Expense')-s('Savings')}`}},
 personal_duty:{name:'Duties',meta:['date','start','location','status'],fields:[f('title','Duty name','text',{req:1}),f('date','Date','date'),f('start','Reporting / start time','time'),f('end','End time','time'),f('location','Location'),f('dutyType','Duty type / department'),f('officer','Reporting officer'),f('contact','Contact details'),f('status','Status','select',{o:['Upcoming','Completed','Cancelled']}),f('hours','Hours served','number'),f('work','Work performed','textarea'),f('notes','Instructions / remarks','textarea')],
  summary:i=>{const d=i.filter(x=>x.status==='Completed');return `Completed: ${d.length} duties · ${d.reduce((a,x)=>a+Number(x.hours||0),0)} hours · Upcoming: ${i.filter(x=>x.status==='Upcoming').length}`}},
 personal_training:{name:'Training',meta:['institution','start','status'],fields:[f('title','Training name','text',{req:1}),f('institution','Institution'),f('location','Location'),f('start','Start date','date'),f('end','End date','date'),f('trainer','Trainer details'),f('status','Status','select',{o:S}),f('notes','Description / notes','textarea')]},
 office_tasks:{name:'Daily Plan',fields:task,meta:['date','start','priority']},
 office_work:{name:'Tasks & To-dos',fields:[...task.slice(0,3),f('priority','Priority','select',{o:P}),f('status','Status','select',{o:S}),f('done','Completed','checkbox')],meta:['date','priority','status']},
 office_projects:{name:'Projects',meta:['deadline','status','priority'],fields:[f('title','Project','text',{req:1}),f('deadline','Deadline','date'),f('status','Status','select',{o:S}),f('priority','Priority','select',{o:P}),f('description','Details / work records','textarea')]},
 office_notes:{name:'Notes',auto:true,meta:['category'],hide:x=>x.archived,sort:(a,b)=>(b.pinned?1:0)-(a.pinned?1:0)||(b.updatedAt||0)-(a.updatedAt||0),
  fields:[f('title','Title','text',{req:1}),f('description','Description','textarea'),f('category','Category','select',{o:['Meeting','Work','Quick','Important']}),f('pinned','Pinned','checkbox'),f('archived','Archived','checkbox')]}
};
// [id, label, icon, collections]
export const TABS={
 personal:[['home','Home','🏠',[]],['plan','Plan','🗓️',['personal_tasks','personal_study']],['money','Money','💰',['personal_money']],['civil','Civil Defence','🛡️',['personal_duty','personal_training']],['more','More','⚙️',[]]],
 office:[['home','Home','🏠',[]],['plan','Plan','🗓️',['office_tasks']],['work','Work','💼',['office_work','office_projects']],['notes','Notes','📝',['office_notes']],['more','More','⚙️',[]]]};
