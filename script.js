 'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=new Date(), iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const month=(n,day=1)=>iso(new Date(today.getFullYear(),today.getMonth()+n,day));
const shift=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const uid=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
const sum=(a,k)=>a.reduce((s,r)=>s+(Number(r[k])||0),0), ratio=(a,b)=>b?a/b:0;
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const num=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(n), pct=n=>num(n)+'%';
const channels=['Facebook','Instagram','Google Ads','LinkedIn','Organic','Referrals'];
const categories=['Consulting','Software','Training','Support'];
const schemas={
 sale:[['date','Date','date'],['customer','Customer name','text'],['product','Product / service','select',categories],['region','Region','select',['North','South','East','West']],['quantity','Quantity','number'],['revenue','Revenue','number'],['status','Order status','select',['Completed','Pending','Delayed']],['hours','Processing hours','number']],
 expense:[['date','Date','date'],['description','Description','text'],['category','Category','select',['Payroll','Marketing','Software','Rent','Other']],['amount','Amount','number'],['status','Payment status','select',['Paid','Outstanding']]],
 campaign:[['date','Date','date'],['name','Campaign name','text'],['channel','Channel','select',channels],['spend','Spend','number'],['leads','Leads','number'],['customers','New customers','number'],['revenue','Marketing revenue','number']],
 employee:[['date','Date','date'],['name','Employee name','text'],['department','Department','select',['Sales','Operations','Marketing','Finance','Support']],['assigned','Tasks assigned','number'],['completed','Tasks completed','number'],['attendance','Attendance (%)','percent'],['status','Status','select',['Active','On leave','Inactive']]],
 task:[['date','Due date','date'],['description','Activity','text'],['owner','Owner','text'],['status','Status','select',['Pending','Delayed','Completed']]]
};
const kinds={sale:'Sales order',expense:'Expense',campaign:'Marketing campaign',employee:'Employee',task:'Operational task'};
function sample(){
 const d={demo:true,sale:[],expense:[],campaign:[],employee:[],task:[]};
 const push=(k,r)=>d[k].push({id:uid(),...r});
 for(let m=-23;m<=0;m++){
  for(let i=0;i<8;i++){
   const date=month(m,Math.min(1+i*3,m===0?today.getDate():28));
   push('sale',{date,customer:['Harbor Studio','Acme Supply','Maple Works','Cedar Group','Atlas Co','Brightline','Oak Partners','Summit Labs'][i],product:categories[i%4],region:['North','South','East','West'][i%4],quantity:2+i,revenue:Math.round((1800+i*475)*(1+(m+23)*.025)),status:m===0&&i>5?['Completed','Pending','Delayed'][i-5]:'Completed',hours:5+i*.7});
  }
  for(let i=0;i<3;i++) push('expense',{date:month(m,Math.min(3+i*8,m===0?today.getDate():28)),description:['Team payroll','Workspace & tools','Campaign allocation'][i],category:['Payroll','Software','Marketing'][i],amount:Math.round([8500,1700,1200][i]*(1+(m+23)*.018)),status:m===0&&i===2?'Outstanding':'Paid'});
  for(let i=0;i<6;i++) push('campaign',{date:month(m,Math.min(i+1,m===0?today.getDate():28)),name:channels[i]+' outreach',channel:channels[i],spend:220+i*35,leads:35+i*7,customers:4+i,revenue:650+i*160});
 }
 ['Alex Morgan','Jordan Lee','Sam Rivera','Taylor Chen','Casey Patel','Jamie Brooks'].forEach((name,i)=>push('employee',{date:iso(today),name,department:['Sales','Operations','Marketing','Finance','Support','Operations'][i],assigned:28+i*3,completed:24+i*3,attendance:94+i,status:'Active'}));
 ['Review order queue','Approve supplier invoice','Prepare weekly summary'].forEach((description,i)=>push('task',{date:iso(today),description,owner:['Jordan Lee','Taylor Chen','Sam Rivera'][i],status:i===1?'Delayed':'Pending'}));
 return d;
}
const storageKey='northstar-business-v1';
let data;
try{data=JSON.parse(localStorage.getItem(storageKey));}catch(e){}
if(!data||!Object.keys(schemas).every(k=>Array.isArray(data[k]))) data=sample();
function message(t){$('notice').textContent=t;clearTimeout(message.timer);message.timer=setTimeout(()=>$('notice').textContent='',4500);}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(data));return true;}catch(e){message('Storage unavailable. Changes may not survive refresh.');return false;}}
save();
const pages=['Overview','Sales','Operations','Marketing','Finance','Employees','Performance & ROI','Reports','Settings'];
const descriptions=['A clear view of your business performance.','Monitor orders, revenue and sales growth.','Track fulfillment and operational activities.','Measure campaign performance and acquisition.','Review income, expenses and cash flow.','Track team activity and productivity.','Understand returns and business efficiency.','Generate and export business reports.','Manage your local workspace and data.'];
const paths=[
 '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
 '<path d="M3 19h18M6 16v-5m6 5V5m6 11V8"/>','<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 5 9-5m-9 5v9"/>',
 '<path d="M3 11v4h4l12 5V5L7 11zm4 4 2 6"/>','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18m-14 5h4"/>',
 '<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2m1-15a3 3 0 0 1 0 6m1 3a6 6 0 0 1 4 6"/>',
 '<path d="m3 17 6-6 4 4 8-10m-6 0h6v6"/>','<path d="M6 3h9l4 4v14H6zM9 11h7m-7 4h7"/>','<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'
];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[i%paths.length]+'</svg>';
let page=0,editing=null,tableSearch='',statusFilter='',reportType='Monthly Business Report',charts=[],chartSpecs=[];
let from=month(-11),to=iso(today);
$('start').value=from;$('end').value=to;
function nav(){$('nav').innerHTML=pages.map((p,i)=>'<button class="'+(i===page?'active':'')+'" data-page="'+i+'">'+icon(i)+esc(p)+'</button>').join('');}
$('nav').onclick=e=>{const b=e.target.closest('[data-page]');if(b){page=+b.dataset.page;tableSearch='';statusFilter='';document.body.classList.remove('navopen');render();}};
$('menu').onclick=()=>document.body.classList.toggle('navopen');
$('start').onchange=$('end').onchange=()=>{const a=$('start').value,b=$('end').value;if(a&&b&&a>b){message('Start date must precede end date.');return;}from=a;to=b;render();};
function within(k,a=from,b=to){return data[k].filter(r=>(!a||r.date>=a)&&(!b||r.date<=b));}
function previous(){const a=new Date((from||month(-11))+'T00:00:00'),b=new Date((to||iso(today))+'T00:00:00');const days=Math.round((b-a)/86400000)+1;return [iso(shift(a,-days)),iso(shift(a,-1))];}
function metrics(a=from,b=to){
 const s=within('sale',a,b),e=within('expense',a,b),c=within('campaign',a,b),staff=data.employee;
 const revenue=sum(s,'revenue'),expense=sum(e,'amount'),profit=revenue-expense,spend=sum(c,'spend'),leads=sum(c,'leads'),customers=sum(c,'customers'),mr=sum(c,'revenue');
 return {s,e,c,staff,revenue,expense,profit,orders:s.length,margin:ratio(profit,revenue)*100,spend,leads,customers,mr,cac:ratio(spend,customers),roi:spend?((mr-spend)/spend)*100:0,conversion:ratio(customers,leads)*100,productivity:ratio(sum(staff,'completed'),sum(staff,'assigned'))*100,aov:ratio(revenue,s.length),eff:ratio(s.filter(r=>r.status==='Completed').length,s.length)*100};
}
const M=(label,value,prev,format=num,lower=false)=>({label,value,prev,format,lower});
function cards(items){return '<div class="kpis">'+items.map((m,i)=>{
 const change=m.prev?((m.value-m.prev)/Math.abs(m.prev))*100:0,good=m.lower?change<0:change>0;
 const cls=!m.prev||change===0?'flat':good?'':'bad',delta=m.prev?(change>0?'↑ ':change<0?'↓ ':'')+pct(Math.abs(change)):'N/A';
 return '<article class="card"><div class="cardtop"><span class="metriclabel">'+esc(m.label)+'</span><span class="kicon '+(i%3===2?'green':'')+'">'+icon(i+1)+'</span></div><div class="value">'+esc(m.format(m.value))+'</div><div class="compare"><span class="delta '+cls+'">'+delta+'</span><span>Prior '+esc(m.format(m.prev))+'</span></div></article>';
 }).join('')+'</div>';}
function common(m,p){return [M('Total Revenue',m.revenue,p.revenue,money),M('Total Expenses',m.expense,p.expense,money,true),M('Net Profit',m.profit,p.profit,money),M('Total Orders',m.orders,p.orders),M('Profit Margin',m.margin,p.margin,pct),M('Customer Acquisition Cost',m.cac,p.cac,money,true),M('Marketing ROI',m.roi,p.roi,pct),M('Employee Productivity',m.productivity,p.productivity,pct)];}
function aggregate(rows,key,value){const out={};rows.forEach(r=>out[r[key]]=(out[r[key]]||0)+(Number(r[value])||0));return out;}
function monthly(m){
 const keys=[...new Set([...m.s,...m.e,...m.c].map(r=>r.date.slice(0,7)))].sort();
 const labels=keys.map(k=>new Date(k+'-02T12:00:00').toLocaleDateString('en-US',{month:'short',year:'2-digit'}));
 const series=(rows,k)=>keys.map(key=>sum(rows.filter(r=>r.date.startsWith(key)),k));
 const revenue=series(m.s,'revenue'),expense=series(m.e,'amount');
 return {labels,revenue,expense,profit:revenue.map((v,i)=>v-expense[i]),spend:series(m.c,'spend'),mr:series(m.c,'revenue')};
}
const palette=['#3269df','#24a47c','#80a6f5','#78c8b2','#a28be0','#e8b65e'];
function chart(title,sub,type,labels,series){
 const id='chart'+chartSpecs.length;chartSpecs.push({id,type,labels,series});
 return '<section class="panel"><h2>'+esc(title)+'</h2><p class="sub">'+esc(sub)+'</p><div class="chartwrap"><canvas id="'+id+'" role="img" aria-label="'+esc(title)+'"></canvas></div></section>';
}
const pair=(...p)=>'<div class="grid2">'+p.join('')+'</div>';
const series=(label,values,color)=>({label,data:values,color});
function dough(title,sub,obj){return chart(title,sub,'doughnut',Object.keys(obj),[series('Share',Object.values(obj))]);}
function health(items){return '<section class="panel"><h2>Business Health</h2><p class="sub">Performance indicators for the selected period</p><div class="health">'+items.map(([label,v])=>'<div class="healthrow"><span>'+esc(label)+'</span><span>'+pct(v)+'</span><div class="track"><div class="fill '+(v>=75?'green':'')+'" style="width:'+Math.max(0,Math.min(100,v))+'%"></div></div></div>').join('')+'</div></section>';}
function overview(m,p){
 const t=monthly(m);
 return cards(common(m,p))+pair(chart('Revenue vs Expenses','Monthly financial comparison · USD','bar',t.labels,[series('Revenue',t.revenue),series('Expenses',t.expense)]),chart('Profit Trend','Monthly net profit · USD','line',t.labels,[series('Net profit',t.profit,'#24a47c')]))+
 pair(dough('Sales by Category','Revenue distribution',aggregate(m.s,'product','revenue')),chart('Revenue by Month','Revenue over the selected period · USD','line',t.labels,[series('Revenue',t.revenue)]))+
 health([['Sales Performance',Math.min(100,ratio(m.revenue,p.revenue)*75)],['Operational Efficiency',m.eff],['Marketing Performance',m.conversion],['Financial Health',Math.max(0,m.margin)],['Employee Productivity',m.productivity]]);
}
const columns={
 sale:[['date','Date'],['id','Order ID'],['customer','Customer'],['product','Product'],['quantity','Qty'],['revenue','Revenue',money],['status','Status']],
 expense:[['date','Date'],['description','Description'],['category','Category'],['amount','Expense',money],['status','Payment status']],
 campaign:[['date','Date'],['name','Campaign'],['channel','Channel'],['spend','Spend',money],['leads','Leads'],['customers','Customers'],['revenue','Revenue',money]],
 employee:[['name','Employee'],['department','Department'],['assigned','Tasks assigned'],['completed','Completed'],['attendance','Attendance',pct],['productivity','Productivity',pct],['status','Status']],
 task:[['date','Due date'],['description','Activity'],['owner','Owner'],['status','Status']]
};
function table(kind,rows,title,filter=false){
 const cols=columns[kind];
 return '<section class="panel" data-table="'+kind+'"><h2>'+esc(title)+'</h2><div class="toolbar"><input class="search" placeholder="Search records" aria-label="Search records" value="'+esc(tableSearch)+'">'+
 (filter?'<select id="statusFilter" aria-label="Filter status"><option value="">All statuses</option>'+['Completed','Pending','Delayed'].map(s=>'<option '+(statusFilter===s?'selected':'')+'>'+s+'</option>').join('')+'</select>':'')+
 '<button data-export="'+kind+'">Export CSV</button><button data-add="'+kind+'">＋ Add</button></div><div class="tablewrap"><table><thead><tr>'+cols.map(c=>'<th>'+esc(c[1])+'</th>').join('')+'<th>Actions</th></tr></thead><tbody>'+tableRows(kind,rows)+'</tbody></table></div></section>';
}
function tableRows(kind,rows){
 const q=tableSearch.toLowerCase();
 const filtered=rows.filter(r=>(!q||Object.values(r).join(' ').toLowerCase().includes(q))&&(!statusFilter||kind!=='sale'||r.status===statusFilter));
 return filtered.length?filtered.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(r=>'<tr>'+columns[kind].map(([k,l,fmt])=>{
 const v=k==='productivity'?ratio(r.completed,r.assigned)*100:r[k];
 return '<td>'+(k==='status'?'<span class="status">'+esc(v)+'</span>':esc(fmt?fmt(Number(v)||0):v))+'</td>';
 }).join('')+'<td><button data-edit="'+kind+'" data-id="'+esc(r.id)+'">Edit</button><button class="danger" data-delete="'+kind+'" data-id="'+esc(r.id)+'">Delete</button></td></tr>').join(''):'<tr><td colspan="'+(columns[kind].length+1)+'" class="empty">No matching records.</td></tr>';
}
let currentTable=null;
function section(m,p){
 const t=monthly(m);
 switch(page){
 case 0:return overview(m,p);
 case 1:return cards([M('Total Sales',m.revenue,p.revenue,money),M('Total Orders',m.orders,p.orders),M('Average Order Value',m.aov,p.aov,money),M('Sales Growth',p.revenue?(m.revenue-p.revenue)/p.revenue*100:0,0,pct)])+
 pair(chart('Monthly Revenue','USD by month','line',t.labels,[series('Revenue',t.revenue)]),dough('Sales by Category','Revenue distribution',aggregate(m.s,'product','revenue')))+
 pair(dough('Sales by Region','Revenue distribution',aggregate(m.s,'region','revenue')),chart('Best-Selling Products','Quantity sold','bar',Object.keys(aggregate(m.s,'product','quantity')),[series('Units',Object.values(aggregate(m.s,'product','quantity')))]))+table('sale',m.s,'Sales Orders',true);
 case 2:{
 const count=s=>m.s.filter(r=>r.status===s).length, tasks=within('task');
 return cards([M('Orders Processed',m.orders,p.orders),...['Completed','Pending','Delayed'].map(s=>M(s+' Orders',count(s),p.s.filter(r=>r.status===s).length)),M('Avg Processing Hours',ratio(sum(m.s,'hours'),m.orders),ratio(sum(p.s,'hours'),p.orders),num,true),M('Operational Efficiency',m.eff,p.eff,pct)])+
 pair(dough('Order Status','Orders by current status',Object.fromEntries(['Completed','Pending','Delayed'].map(s=>[s,count(s)]))),chart('Daily Operations','Orders by date','bar',[...new Set(m.s.map(r=>r.date))].sort(),[series('Orders',[...new Set(m.s.map(r=>r.date))].sort().map(d=>m.s.filter(r=>r.date===d).length))]))+
 table('task',tasks.filter(r=>r.status!=='Completed'),'Pending Tasks and Delayed Activities')+table('task',tasks,'All Operational Activities')+table('sale',m.s,'Daily Operations');}
 case 3:return cards([M('Marketing Spend',m.spend,p.spend,money,true),M('Leads Generated',m.leads,p.leads),M('New Customers',m.customers,p.customers),M('Conversion Rate',m.conversion,p.conversion,pct),M('CAC',m.cac,p.cac,money,true),M('Marketing ROI',m.roi,p.roi,pct)])+
 pair(chart('Spend vs Revenue','Monthly campaign results','bar',t.labels,[series('Spend',t.spend),series('Marketing revenue',t.mr)]),dough('Leads by Channel','Lead distribution',aggregate(m.c,'channel','leads')))+table('campaign',m.c,'Campaign Performance');
 case 4:{
 const outstanding=sum(m.e.filter(r=>r.status==='Outstanding'),'amount'), receivable=sum(m.s.filter(r=>r.status!=='Completed'),'revenue');
 const paid=sum(m.e.filter(r=>r.status==='Paid'),'amount'), cash=m.revenue-receivable-paid;
 return cards([M('Total Income',m.revenue,p.revenue,money),M('Total Expenses',m.expense,p.expense,money,true),M('Net Profit',m.profit,p.profit,money),M('Outstanding Payments',outstanding,sum(p.e.filter(r=>r.status==='Outstanding'),'amount'),money,true),M('Accounts Receivable',receivable,sum(p.s.filter(r=>r.status!=='Completed'),'revenue'),money),M('Accounts Payable',outstanding,sum(p.e.filter(r=>r.status==='Outstanding'),'amount'),money,true),M('Cash Flow',cash, p.revenue-sum(p.s.filter(r=>r.status!=='Completed'),'revenue')-sum(p.e.filter(r=>r.status==='Paid'),'amount'),money)])+
 pair(chart('Income vs Expenses','Monthly totals','bar',t.labels,[series('Income',t.revenue),series('Expenses',t.expense)]),chart('Monthly Profit Trend','USD','line',t.labels,[series('Profit',t.profit,'#24a47c')]))+
 pair(dough('Expense Breakdown','Spending by category',aggregate(m.e,'category','amount')))+
 '<section class="panel"><h2>Financial Transactions</h2><div class="tablewrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Income</th><th>Expense</th><th>Payment status</th><th>Actions</th></tr></thead><tbody>'+[
 ...m.s.map(r=>({r,k:'sale',description:r.customer,category:r.product,income:r.revenue,expense:0,status:r.status==='Completed'?'Received':'Receivable'})),
 ...m.e.map(r=>({r,k:'expense',description:r.description,category:r.category,income:0,expense:r.amount,status:r.status}))
 ].sort((a,b)=>b.r.date.localeCompare(a.r.date)).map(t=>'<tr><td>'+esc(t.r.date)+'</td><td>'+esc(t.description)+'</td><td>'+esc(t.category)+'</td><td>'+money(t.income)+'</td><td>'+money(t.expense)+'</td><td>'+esc(t.status)+'</td><td><button data-edit="'+t.k+'" data-id="'+esc(t.r.id)+'">Edit</button><button class="danger" data-delete="'+t.k+'" data-id="'+esc(t.r.id)+'">Delete</button></td></tr>').join('')+'</tbody></table></div></section>'+table('expense',m.e,'Expense Records');}
 case 5:return cards([M('Total Employees',m.staff.length,0),M('Active Employees',m.staff.filter(r=>r.status==='Active').length,0),M('Attendance Rate',ratio(sum(m.staff,'attendance'),m.staff.length),0,pct),M('Tasks Completed',sum(m.staff,'completed'),0),M('Tasks Pending',sum(m.staff,'assigned')-sum(m.staff,'completed'),0),M('Average Productivity',m.productivity,0,pct)])+table('employee',m.staff,'Employee Performance')+'<p>Employee metrics use the current team snapshot.</p>';
 case 6:return cards([M('Overall Business ROI',ratio(m.profit,m.expense)*100,ratio(p.profit,p.expense)*100,pct),M('Marketing ROI',m.roi,p.roi,pct),M('Operational Efficiency',m.eff,p.eff,pct),M('Revenue Growth',p.revenue?100*(m.revenue-p.revenue)/p.revenue:0,0,pct),M('Profit Growth',p.profit?100*(m.profit-p.profit)/Math.abs(p.profit):0,0,pct),M('Cost Efficiency',ratio(m.revenue,m.expense)*100,ratio(p.revenue,p.expense)*100,pct),M('Employee Productivity',m.productivity,p.productivity,pct)])+
 pair(chart('Profit Trend','Monthly net profit','line',t.labels,[series('Profit',t.profit,'#24a47c')]),chart('Marketing Returns','Monthly spend and revenue','bar',t.labels,[series('Spend',t.spend),series('Revenue',t.mr)]))+health([['Operational Efficiency',m.eff],['Employee Productivity',m.productivity],['Profit Margin',m.margin]]);
 case 7:return '<section class="panel"><h2>Business Reports</h2><p class="sub">Choose a report, then use the date range above to export its records.</p><div class="reportgrid">'+reportNames.map(n=>'<button data-report="'+esc(n)+'">'+esc(n)+'</button>').join('')+'</div></section><section class="panel"><h2>'+esc(reportType)+'</h2><p class="sub">Selected period: '+esc(from)+' to '+esc(to)+'</p><button class="primary" data-export="report">Download CSV</button></section>';
 case 8:return '<section class="panel settings"><h2>Local Data</h2><p>Data is stored in this browser. '+(data.demo?'This workspace contains DEMO DATA.':'This workspace is in business data mode.')+'</p><button id="realData" class="primary">Start with empty business data</button> <button id="resetDemo">Restore demo data</button><p>Both actions replace all saved records after confirmation.</p><button id="backup">Download JSON backup</button> <label>Restore backup <input type="file" id="restore" accept=".json,application/json"></label></section>';
 }
}
const reportNames=['Monthly Business Report','Sales Report','Expense Report','Marketing Report','Employee Performance Report'];
function render(){
 charts.forEach(c=>c.destroy());charts=[];chartSpecs=[];
 nav();$('title').textContent=pages[page];$('crumb').textContent=pages[page];$('subtitle').textContent=descriptions[page];
 $('demo').textContent=data.demo?'DEMO DATA':'BUSINESS DATA';$('demo').classList.toggle('live',!data.demo);
 const m=metrics(),pr=previous(),p=metrics(...pr);
 $('view').innerHTML=section(m,p);
 currentTable=page===1?['sale',m.s]:page===2?['task',within('task').filter(r=>r.status!=='Completed')]:page===3?['campaign',m.c]:page===4?['expense',m.e]:page===5?['employee',m.staff]:null;
 drawCharts();bindView();
}
function drawCharts(){
 chartSpecs.forEach(s=>{
 const canvas=$(s.id);if(!canvas)return;
 if(typeof Chart!=='undefined'){
 const isD=s.type==='doughnut';
 const datasets=s.series.map((r,i)=>({label:r.label,data:r.data,backgroundColor:isD?palette:r.color||palette[i],borderColor:r.color||palette[i],borderWidth:s.type==='line'?2:0,borderRadius:s.type==='bar'?4:0,tension:.25,pointRadius:2,fill:false}));
 charts.push(new Chart(canvas,{type:s.type,data:{labels:s.labels,datasets},options:{responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:isD||s.series.length>1,position:'bottom',labels:{boxWidth:10,font:{size:11}}}},scales:isD?{}:{x:{grid:{display:false},ticks:{maxTicksLimit:8}},y:{beginAtZero:true,grid:{color:'#e9edf4'},ticks:{maxTicksLimit:5}}}}}));
 }else fallbackChart(canvas,s);
 });
}
// Offline canvas rendering keeps the dashboard usable when the CDN is unavailable.
function fallbackChart(canvas,s){
 const box=canvas.parentElement.getBoundingClientRect(),w=Math.max(220,box.width),h=box.height,scale=window.devicePixelRatio||1;
 canvas.width=w*scale;canvas.height=h*scale;const c=canvas.getContext('2d');c.scale(scale,scale);
 c.font='11px Segoe UI, sans-serif';c.fillStyle='#68788d';
 if(s.type==='doughnut'){
 const vals=s.series[0].data,total=vals.reduce((a,b)=>a+Math.max(0,b),0);let angle=-Math.PI/2;
 const x=w*.32,y=h/2,r=Math.min(w*.27,h*.41);
 vals.forEach((v,i)=>{const end=angle+(total?Math.max(0,v)/total:0)*Math.PI*2;c.beginPath();c.arc(x,y,r,angle,end);c.arc(x,y,r*.58,end,angle,true);c.closePath();c.fillStyle=palette[i%palette.length];c.fill();angle=end;});
 s.labels.forEach((l,i)=>{const yy=20+i*20;c.fillStyle=palette[i%palette.length];c.fillRect(w*.62,yy-8,9,9);c.fillStyle='#52627a';c.fillText(l,w*.62+14,yy);});return;
 }
 const vals=s.series.flatMap(r=>r.data),min=Math.min(0,...vals),max=Math.max(1,...vals),left=45,right=w-12,top=12,bottom=h-32;
 const y=v=>bottom-(v-min)/(max-min)*(bottom-top),step=(right-left)/Math.max(1,s.labels.length);
 for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,yy=y(v);c.strokeStyle='#e4e9f0';c.beginPath();c.moveTo(left,yy);c.lineTo(right,yy);c.stroke();c.fillStyle='#68788d';c.fillText(Math.abs(v)>=1000?(v/1000).toFixed(0)+'k':num(v),2,yy+3);}
 s.series.forEach((r,j)=>{c.fillStyle=r.color||palette[j];c.strokeStyle=r.color||palette[j];c.lineWidth=2;c.beginPath();r.data.forEach((v,i)=>{const x=left+step*(i+.5);if(s.type==='bar'){const bw=step*.75/s.series.length;c.fillRect(x-step*.375+j*bw,Math.min(y(0),y(v)),Math.max(1,bw-1),Math.abs(y(v)-y(0)));}else if(i===0)c.moveTo(x,y(v));else c.lineTo(x,y(v));});if(s.type==='line')c.stroke();});
 s.labels.forEach((l,i)=>{if(i%Math.ceil(s.labels.length/Math.max(1,(right-left)/65))===0){c.fillStyle='#68788d';c.fillText(l.length>10?l.slice(0,9):l,left+step*(i+.5)-15,h-10);}});
}
window.addEventListener('resize',()=>{if(typeof Chart==='undefined'){clearTimeout(window.resizeTimer);window.resizeTimer=setTimeout(drawCharts,150);}});
function bindView(){
 document.querySelectorAll('[data-table]').forEach(panel=>{
 const kind=panel.dataset.table,rows=kind==='employee'?data.employee:within(kind);
 const pendingOnly=kind==='task'&&panel.querySelector('h2').textContent==='Pending Tasks and Delayed Activities';
 const refresh=()=>panel.querySelector('tbody').innerHTML=tableRows(kind,pendingOnly?rows.filter(r=>r.status!=='Completed'):rows);
 const search=panel.querySelector('.search'),filter=panel.querySelector('select');
 search.oninput=()=>{tableSearch=search.value;refresh();};
 if(filter)filter.onchange=()=>{statusFilter=filter.value;refresh();};
 });
 if($('realData'))$('realData').onclick=()=>{if(confirm('Replace all records with an empty business workspace?')){data={demo:false,sale:[],expense:[],campaign:[],employee:[],task:[]};save();render();message('Empty business workspace created.');}};
 if($('resetDemo'))$('resetDemo').onclick=()=>{if(confirm('Replace all records with demo data?')){data=sample();save();render();message('Demo data restored.');}};
 if($('backup'))$('backup').onclick=()=>download('northstar-backup.json',JSON.stringify(data,null,2),'application/json');
 if($('restore'))$('restore').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const d=JSON.parse(await file.text());if(!Object.keys(schemas).every(k=>Array.isArray(d[k])&&d[k].every(r=>r&&typeof r.id==='string'&&typeof r.date==='string'&&schemas[k].every(([key,,type,opts])=>type==='number'||type==='percent'?Number.isFinite(r[key])&&r[key]>=0:type==='select'?opts.includes(r[key]):typeof r[key]==='string'))))throw Error();
 if(confirm('Replace current records with this backup?')){data={...d,demo:!!d.demo};save();render();message('Backup restored.');}
 }catch(err){message('Invalid backup file.');}finally{e.target.value='';}
 };
}
function download(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportCSV(kind){
 let rows,keys;
 if(kind==='report'){
 const map={'Monthly Business Report':null,'Sales Report':'sale','Expense Report':'expense','Marketing Report':'campaign','Employee Performance Report':'employee'};
 kind=map[reportType];
 if(!kind){const t=monthly(metrics());rows=t.labels.map((month,i)=>({month,revenue:t.revenue[i],expenses:t.expense[i],profit:t.profit[i]}));keys=['month','revenue','expenses','profit'];}
 }
 if(!rows){rows=kind==='employee'?data.employee:within(kind);keys=schemas[kind].map(s=>s[0]);}
 const cell=v=>{let s=String(v??'');if(/^[=+@\-\t\r]/.test(s)&&typeof v!=='number')s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 download((kind||'monthly-business')+'.csv',[keys.map(cell).join(','),...rows.map(r=>keys.map(k=>cell(r[k])).join(','))].join('\r\n'),'text/csv;charset=utf-8');
 message('CSV export prepared.');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.add)openEditor(b.dataset.add);
 if(b.dataset.edit)openEditor(b.dataset.edit,b.dataset.id);
 if(b.dataset.delete&&confirm('Delete this record? This cannot be undone.')){const k=b.dataset.delete;data[k]=data[k].filter(r=>r.id!==b.dataset.id);save();render();message('Record deleted.');}
 if(b.dataset.export)exportCSV(b.dataset.export);
 if(b.dataset.report){reportType=b.dataset.report;render();}
});
function openEditor(kind='sale',id=null){
 editing=id?{kind,id}:null;
 $('editorTitle').textContent=id?'Edit '+kinds[kind]:'Add record';
 $('kind').innerHTML=Object.entries(kinds).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('');
 $('kind').value=kind;$('kind').disabled=!!id;
 $('kind').onchange=()=>formFields($('kind').value);
 formFields(kind,id);$('editor').showModal();
}
function formFields(kind,id=null){
 const r=id?data[kind].find(x=>x.id===id):null;
 $('fields').innerHTML=schemas[kind].map(([key,label,type,opts])=>{
 const value=r?r[key]:type==='date'?iso(today):type==='number'||type==='percent'?0:'';
 let input;
 if(type==='select')input='<select name="'+key+'" required>'+opts.map(v=>'<option '+(v===value?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>';
 else input='<input name="'+key+'" type="'+(type==='percent'?'number':type)+'" value="'+esc(value)+'" required '+(type==='number'||type==='percent'?'min="0" step="any" '+(type==='percent'?'max="100"':''):'')+'>';
 return '<label>'+esc(label)+input+'</label>';
 }).join('');
}
$('close').onclick=$('cancel').onclick=()=>$('editor').close();
$('add').onclick=()=>openEditor(['sale','sale','task','campaign','expense','employee','sale','sale','sale'][page]);
$('recordForm').onsubmit=e=>{
 e.preventDefault();const kind=$('kind').value,fd=new FormData(e.target),r={id:editing?editing.id:uid()};
 schemas[kind].forEach(([k,,type])=>{r[k]=type==='number'||type==='percent'?Number(fd.get(k)):String(fd.get(k)).trim();});
 if(schemas[kind].some(([k,,type])=>type==='text'&&!r[k])){message('Text fields cannot be blank.');return;}
 if(kind==='employee'&&r.completed>r.assigned){message('Completed tasks cannot exceed assigned tasks.');return;}
 if(kind==='campaign'&&r.customers>r.leads){message('New customers cannot exceed leads.');return;}
 if(editing){const i=data[kind].findIndex(x=>x.id===editing.id);if(i<0)return;data[kind][i]=r;}
 else data[kind].push(r);
 save();$('editor').close();render();message('Record saved.');
};
render();
