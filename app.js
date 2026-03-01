// ════════════════════════════════════════════════════
// UTILITIES
// ════════════════════════════════════════════════════
function fmt(n){return n==null?'—':'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function fmtK(n){return n>=1000?'$'+(n/1000).toFixed(0)+'K':'$'+n.toFixed(0)}
function pct(n){return n+'%'}

function statusBadge(s){
  const map={autopay:['badge-green','✅ Autopay'],paid:['badge-green','✅ Paid'],confirm:['badge-amber','⚠ Confirm'],manual:['badge-blue','Manual'],recurring:['badge-gray','🔁 Recurring']};
  const [cls,lbl]=map[s]||['badge-gray',s];
  return `<span class="badge ${cls}">${lbl}</span>`;
}

function decisionBadge(d){
  const map={roll:['badge-green','✅ ROLL'],keep:['badge-gray','🚫 KEEP'],promo:['badge-amber','⏳ 0% PROMO']};
  const [cls,lbl]=map[d]||['badge-gray',d];
  return `<span class="badge ${cls}">${lbl}</span>`;
}

// ════════════════════════════════════════════════════
// RENDER FUNCTIONS
// ════════════════════════════════════════════════════

function renderBills(){
  const tbody=document.getElementById('bills-tbody');
  tbody.innerHTML=BILLS.map(b=>`
    <tr>
      <td style="white-space:nowrap;font-weight:600">${b.date}</td>
      <td>${b.payee}</td>
      <td class="mono">${fmt(b.amount)}</td>
      <td><span class="badge badge-gray">${b.type}</span></td>
      <td>${statusBadge(b.status)}</td>
      <td style="font-size:12px;color:var(--muted)">${b.note}</td>
    </tr>`).join('');
}

function renderDebt(){
  const tbody=document.getElementById('debt-tbody');
  const sorted=[...DEBTS].filter(d=>d.category!=='Mortgage').sort((a,b)=>b.balance-a.balance);
  tbody.innerHTML=sorted.map(d=>`
    <tr>
      <td style="font-size:12px">${d.name}</td>
      <td class="mono">${fmt(d.balance)}</td>
      <td class="mono">${d.rate===0?'<span style="color:var(--green)">0% promo</span>':d.rate+'%'}</td>
      <td class="mono">${d.min?fmt(d.min):'—'}</td>
      <td>${decisionBadge(d.decision)}</td>
    </tr>`).join('');

  const total=DEBTS.filter(d=>d.category!=='Mortgage').reduce((s,d)=>s+d.balance,0);
  const high=DEBTS.filter(d=>d.rate>8.88&&d.category!=='Mortgage').reduce((s,d)=>s+d.balance,0);
  const promo=DEBTS.filter(d=>d.rate===0&&d.category!=='Mortgage').reduce((s,d)=>s+d.balance,0);
  const keep=DEBTS.filter(d=>d.rate>0&&d.rate<=8.88&&d.category!=='Mortgage').reduce((s,d)=>s+d.balance,0);
  document.getElementById('kpi-total-debt').textContent=fmtK(total);
  document.getElementById('kpi-debt2').textContent=fmtK(total);
  document.getElementById('kpi-high').textContent=fmtK(high);
  document.getElementById('kpi-promo').textContent=fmtK(promo);
  document.getElementById('kpi-keep').textContent=fmtK(keep);
}

function renderHELOC(){
  const tbody=document.getElementById('heloc-tbody');
  const RATE=0.0888;
  tbody.innerHTML=HELOC_ACCOUNTS.map(a=>{
    const moHeloc=a.balance*RATE/12;
    const save=a.moNow-moHeloc;
    return `<tr>
      <td style="font-size:12px">${a.name}</td>
      <td class="mono">${fmt(a.balance)}</td>
      <td class="mono">${a.rate===0?'<span style="color:var(--green)">0%</span>':a.rate+'%'}</td>
      <td class="mono" style="color:${save>0?'var(--green)':save<0?'var(--red)':'var(--muted)'}">${save>0?'+':''} ${a.decision==='promo'?'—':fmt(save)}</td>
      <td>${decisionBadge(a.decision)}</td>
    </tr>`;
  }).join('');
}

function renderPromos(){
  const container=document.getElementById('promo-grid');
  const sorted=[...PROMOS].sort((a,b)=>new Date(a.expires)-new Date(b.expires));
  container.innerHTML=sorted.map(p=>{
    const days=daysUntil(p.expires);
    const urg=days<0?'ok':days<90?'urgent':days<180?'warning':'ok';
    const daysCls=urg;
    const label=days<0?'✅ EXPIRED/PAID':days===0?'DUE TODAY':`${days} days`;
    return `<div class="promo-card ${urg}">
      <div style="font-size:12px;color:var(--muted);font-weight:600">${p.acct}</div>
      <div style="font-weight:700;margin-top:2px">${p.name}</div>
      <div class="promo-days ${daysCls}">${label}</div>
      <div style="font-size:13px;margin-bottom:6px">${fmt(p.balance)} at 0% → expires <strong>${new Date(p.expires).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</strong></div>
      ${p.risk?`<div style="font-size:12px;color:var(--red);margin-bottom:6px">⚠ Deferred interest at risk: ${fmt(p.risk)}</div>`:''}
      <div style="font-size:12px;color:var(--muted)">${p.note}</div>
    </div>`;
  }).join('');
}

function renderDeadlines(){
  const tbody=document.getElementById('deadline-tbody');
  tbody.innerHTML=DEADLINES.map(d=>`
    <tr>
      <td style="white-space:nowrap;font-size:12px;font-weight:600">${d.date}</td>
      <td style="font-size:12px">${d.event}</td>
      <td class="mono" style="font-size:12px">${d.amount?fmt(d.amount):'—'}</td>
      <td style="font-size:12px">${d.risk}</td>
    </tr>`).join('');
}

function renderOverviewModules(){
  const container=document.getElementById('overview-module-grid');
  container.innerHTML=MODULES.map(m=>{
    const cls=m.status;
    const badge={done:'badge-green',progress:'badge-blue',pending:'badge-gray',urgent:'badge-red'}[cls]||'badge-gray';
    const label={done:'✅ Complete',progress:'🔵 In Progress',pending:'⬜ Pending',urgent:'🔴 Urgent'}[cls]||cls;
    return `<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="width:28px;height:28px;border-radius:50%;background:${cls==='progress'?'var(--blue-light)':cls==='done'?'var(--green-bg)':'#f1f5f9'};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;color:${cls==='progress'?'var(--blue)':cls==='done'?'var(--green)':'var(--muted)'};flex-shrink:0">M${m.id}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name}</div>
        <div class="progress-bar" style="margin-top:4px"><div class="progress-fill ${cls}" style="width:${m.pct}%"></div></div>
      </div>
      <span class="badge ${badge}" style="flex-shrink:0">${m.pct}%</span>
    </div>`;
  }).join('');
}

function renderWaterfall(){
  const container=document.getElementById('heloc-waterfall');
  const LIMIT=190000;
  const rows=[
    {label:'HELOC Limit (Loan Depot)',amount:LIMIT,cumul:0,type:'limit'},
    {label:'SoFi Personal Loan',amount:56958.92,cumul:56958.92,type:'roll'},
    {label:'Wells Fargo / Dad',amount:21420,cumul:78378.92,type:'roll'},
    {label:'Virginia FCU / Dad',amount:18600,cumul:96978.92,type:'roll'},
    {label:'AmEx Plans + Revolving',amount:5601.1+513.11,cumul:103093.13,type:'roll'},
    {label:'Nordstrom',amount:653.43,cumul:103746.56,type:'roll'},
    {label:'→ Balance at Close',amount:105010.33,cumul:105010.33,type:'sub'},
    {label:'→ Available (promo payoffs)',amount:84989.67,cumul:84989.67,type:'available'},
    {label:'Best Buy + PayPal promos (2026)',amount:2459.31,cumul:82530.36,type:'draw'},
    {label:'Chase Freedom promos (Jul–Dec 26)',amount:28632.51,cumul:53897.85,type:'draw'},
    {label:'Citi Diamond (Jun 2027)',amount:12366,cumul:41531.85,type:'draw'},
    {label:'→ Final HELOC buffer',amount:41531.85,cumul:41531.85,type:'buffer'},
  ];
  container.innerHTML=rows.map(r=>{
    const pctW=Math.min((r.amount/LIMIT)*100,100);
    const color={limit:'#2563eb',roll:'#dc2626',sub:'#1e293b',available:'#16a34a',draw:'#d97706',buffer:'#16a34a'}[r.type];
    const isTotal=['sub','available','buffer'].includes(r.type);
    return `<div class="waterfall-row" style="${isTotal?'font-weight:700;background:#f8fafc;margin:0 -22px;padding:8px 22px;':''}">
      <div class="wf-label" style="${isTotal?'font-weight:700':''}">${r.label}</div>
      <div class="wf-bar-wrap"><div class="wf-bar" style="width:${pctW}%;background:${color}20;border-left:3px solid ${color}"></div></div>
      <div class="wf-amount" style="color:${color}">${fmt(r.amount)}</div>
    </div>`;
  }).join('');
}

function renderPlaybook(){
  const container=document.getElementById('playbook-container');
  const statusMap={done:{cls:'done',label:'✅ Complete'},progress:{cls:'progress',label:'🔵 In Progress'},pending:{cls:'pending',label:'⬜ Pending'},urgent:{cls:'urgent',label:'🔴 Urgent'}};
  container.innerHTML=MODULES.map(m=>{
    const s=statusMap[m.status]||statusMap.pending;
    return `<div class="playbook-module">
      <button class="playbook-header" onclick="togglePB(${m.id})">
        <div class="pb-num ${s.cls}">M${m.id}</div>
        <div class="pb-title">Module ${m.id} — ${m.name}</div>
        <span class="badge ${m.status==='done'?'badge-green':m.status==='progress'?'badge-blue':m.status==='urgent'?'badge-red':'badge-gray'}">${s.label}</span>
        <div style="margin-left:8px;font-size:18px;color:var(--muted)" id="pb-chevron-${m.id}">›</div>
      </button>
      <div class="pb-body" id="pb-body-${m.id}">
        <p style="font-size:13px;color:var(--muted);margin-bottom:12px">${m.desc}</p>
        <div class="progress-bar" style="margin-bottom:12px"><div class="progress-fill ${m.status}" style="width:${m.pct}%"></div></div>

        <div class="pb-section">✅ Documents in hand (${m.docsHave.length})</div>
        <ul class="doc-list">${m.docsHave.length?m.docsHave.map(d=>`<li><span class="icon">✅</span>${d}</li>`).join(''):'<li style="color:var(--muted)">None yet</li>'}</ul>

        <div class="pb-section">📄 Documents still needed (${m.docsMissing.length})</div>
        <ul class="doc-list">${m.docsMissing.length?m.docsMissing.map(d=>`<li><span class="icon">☐</span>${d}</li>`).join(''):'<li style="color:var(--green)">All documents collected!</li>'}</ul>

        <div class="pb-section">→ Next Actions</div>
        <ul class="doc-list">${m.actions.map((a,i)=>`<li><span class="icon" style="background:var(--blue-light);color:var(--blue);border-radius:50%;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0">${i+1}</span>${a}</li>`).join('')}</ul>
      </div>
    </div>`;
  }).join('');
}

function togglePB(id){
  const body=document.getElementById(`pb-body-${id}`);
  const chev=document.getElementById(`pb-chevron-${id}`);
  const open=body.classList.toggle('open');
  chev.style.transform=open?'rotate(90deg)':'';
  chev.style.transition='.2s';
}

// ════════════════════════════════════════════════════
// CHARTS
// ════════════════════════════════════════════════════
const COLORS=['#2563eb','#dc2626','#16a34a','#d97706','#7c3aed','#0891b2','#be185d'];

function initCharts(){
  // Debt donut (overview)
  const debtByType={
    'Personal Loans':0,'Credit Cards (high-rate)':0,'Credit Cards (0% promo)':0,'Keep (<8.88%)':0
  };
  DEBTS.filter(d=>d.category!=='Mortgage').forEach(d=>{
    if(d.decision==='promo') debtByType['Credit Cards (0% promo)']+=d.balance;
    else if(d.decision==='roll' && d.category==='Credit Card') debtByType['Credit Cards (high-rate)']+=d.balance;
    else if(d.decision==='roll' && d.category==='Personal Loan') debtByType['Personal Loans']+=d.balance;
    else debtByType['Keep (<8.88%)']+=d.balance;
  });

  new Chart(document.getElementById('debtDonut'),{
    type:'doughnut',
    data:{labels:Object.keys(debtByType),datasets:[{data:Object.values(debtByType),backgroundColor:['#dc2626cc','#d97706cc','#2563ebcc','#16a34acc'],borderColor:'#fff',borderWidth:3}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'60%',plugins:{legend:{position:'right',labels:{usePointStyle:true,padding:12,font:{size:11}}},tooltip:{callbacks:{label:c=>`${c.label}: ${fmt(c.parsed)}`}}}}
  });

  // HELOC before/after bar
  const beforeLabels=['SoFi','Wells Fargo/Dad','VA FCU/Dad','AmEx Plans','Nordstrom','HELOC Interest'];
  const beforeVals=[1464.07,1100,350,501.09+182.18,40,0];
  const afterVals=[0,0,0,0,0,777.08];
  new Chart(document.getElementById('helocBar'),{
    type:'bar',
    data:{
      labels:beforeLabels,
      datasets:[
        {label:'Current Monthly',data:beforeVals,backgroundColor:'#dc262680',borderColor:'#dc2626',borderWidth:1,borderRadius:4},
        {label:'After HELOC',data:afterVals,backgroundColor:'#16a34a80',borderColor:'#16a34a',borderWidth:1,borderRadius:4}
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{usePointStyle:true,font:{size:11}}}},scales:{y:{beginAtZero:true,ticks:{callback:v=>'$'+v.toLocaleString()}}}}
  });

  // Runway timeline
  const runwayLabels=['Mar 1','Mar 2','Mar 5','Mar 8–10','Mar 15\n(paycheck)','Mar 20–21','Mar 31\n(partial)'];
  const balances=[8000,7230.22,5797.29,4769.92,9421.92,8494.45,10092.45];
  new Chart(document.getElementById('runwayChart'),{
    type:'line',
    data:{labels:runwayLabels,datasets:[{label:'Est. Checking Balance',data:balances,borderColor:'#2563eb',backgroundColor:'#2563eb15',borderWidth:2.5,fill:true,tension:.3,pointRadius:5,pointHoverRadius:8}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>`Balance: ${fmt(c.parsed.y)}`}}},scales:{y:{beginAtZero:false,ticks:{callback:v=>'$'+v.toLocaleString()},grid:{color:'#f1f5f9'}},x:{grid:{display:false}}}}
  });

  // Debt by category (debt tab)
  const catData={};
  DEBTS.filter(d=>d.category!=='Mortgage').forEach(d=>{catData[d.category]=(catData[d.category]||0)+d.balance});
  new Chart(document.getElementById('debtCat'),{
    type:'doughnut',
    data:{labels:Object.keys(catData),datasets:[{data:Object.values(catData),backgroundColor:COLORS.map(c=>c+'cc'),borderColor:'#fff',borderWidth:3}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:'55%',plugins:{legend:{position:'right',labels:{usePointStyle:true,font:{size:11}}},tooltip:{callbacks:{label:c=>`${c.label}: ${fmt(c.parsed)}`}}}}
  });

  // Rate distribution bar
  const rateBuckets=[{label:'0% promo',min:0,max:0},{label:'0–5.87%',min:.01,max:5.87},{label:'5.88–8.88%',min:5.88,max:8.88},{label:'8.89–15%',min:8.89,max:15},{label:'15–30%+',min:15,max:100}];
  const rateVals=rateBuckets.map(b=>DEBTS.filter(d=>d.category!=='Mortgage'&&d.rate>=b.min&&d.rate<=b.max).reduce((s,d)=>s+d.balance,0));
  new Chart(document.getElementById('rateBar'),{
    type:'bar',
    data:{labels:rateBuckets.map(b=>b.label),datasets:[{label:'Balance',data:rateVals,backgroundColor:['#16a34acc','#16a34a88','#d97706cc','#dc262688','#dc2626cc'],borderRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,indexAxis:'y',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>`${fmt(c.parsed.x)}`}}},scales:{x:{beginAtZero:true,ticks:{callback:v=>'$'+(v/1000).toFixed(0)+'K'}},y:{grid:{display:false}}}}
  });
}

// ════════════════════════════════════════════════════
// SORTING
// ════════════════════════════════════════════════════
let debtSortCol=1,debtSortDir=-1;
function sortDebt(col){
  if(debtSortCol===col) debtSortDir*=-1; else {debtSortCol=col;debtSortDir=-1;}
  const keys=['name','balance','rate','min'];
  const key=keys[col];
  DEBTS.filter(d=>d.category!=='Mortgage').sort((a,b)=>{
    const av=a[key]??-1,bv=b[key]??-1;
    return (av>bv?1:av<bv?-1:0)*debtSortDir;
  });
  renderDebt();
}

// ════════════════════════════════════════════════════
// TAB SWITCHING
// ════════════════════════════════════════════════════
function showTab(id,btn){
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('tab-'+id).classList.add('active');
  btn.classList.add('active');
}

// ════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════
renderBills();
renderDebt();
renderHELOC();
renderPromos();
renderDeadlines();
renderOverviewModules();
renderWaterfall();
renderPlaybook();
initCharts();
</script>
