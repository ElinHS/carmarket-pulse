// ── 「本月決策」首頁 ──────────────────────────────────────────
// 由上往下三層：一句話結論 → 各車款輸贏 → 待決定事項。
// 數字全部由 data/ 推導；質化判讀來自 data/decisions.js。
// 本檔只宣告函式與狀態，實際執行時才讀取 index.html 主程式的共用常數。
const HOME_BRANDS=['NISSAN','TOYOTA','HONDA','FORD','HYUNDAI','MAZDA'];
const HOME_TIE=3;       // 與級距增減相差 3 個百分點內視為持平
const HOME_BIG=10;      // 相差 10 個百分點以上加註「明顯」
const HOME_MIN=50;      // 兩個月都低於此台數就不判讀
const HOME_OUTLIER=100; // 對手月增減達 ±100% 視為異常，不納入比較基準
let homeBrand='NISSAN';

const _hPct=v=>v==null?'—':(v>=0?'+':'−')+Math.abs(v).toFixed(1)+'%';
const _hSum=(ms,mo)=>ms.reduce((a,m)=>a+(m.data[mo]||0),0);
const _hMom=(a,b)=>b>0?(a/b-1)*100:null;

function homeStats(brand){
  const lat=COMP_MONTHS[COMP_MONTHS.length-1], prev=COMP_MONTHS[COMP_MONTHS.length-2];
  const live=[], idle=[];
  COMP_KEYS.forEach(k=>{
    const seg=COMP_DATA[k], ms=seg.models;
    ms.filter(m=>m.brand===brand).forEach(m=>{
      const a=m.data[lat]||0, b=m.data[prev]||0;
      if(Math.max(a,b)<HOME_MIN){idle.push(m.name);return}
      const own=_hMom(a,b), segMom=_hMom(_hSum(ms,lat),_hSum(ms,prev));
      const odd=ms.filter(x=>x!==m&&x.data[prev]>0&&Math.max(x.data[lat]||0,x.data[prev])>=HOME_MIN&&Math.abs(_hMom(x.data[lat]||0,x.data[prev]))>=HOME_OUTLIER);
      const base=ms.filter(x=>!odd.includes(x));
      const bench=odd.length?_hMom(_hSum(base,lat),_hSum(base,prev)):segMom;
      const share=COMP_MONTHS.map(mo=>{const t=_hSum(ms,mo);return m.data[mo]!=null&&t?m.data[mo]/t*100:null});
      const gap=own!=null&&bench!=null?own-bench:null;
      let v={k:'na',t:'不判讀',s:'—'};
      const selfOdd=own!=null&&Math.abs(own)>=HOME_OUTLIER;
      if(selfOdd) v={k:'odd',t:'波動異常，暫不判讀',s:'⚠'};
      else if(gap!=null){
        const big=Math.abs(gap)>=HOME_BIG?'明顯':'';
        v=Math.abs(gap)<HOME_TIE?{k:'tie',t:'與級距持平',s:'＝'}
          :gap>0?{k:'win',t:big+'領先',s:'▲'}:{k:'lose',t:big+'落後',s:'▼'};
      }
      const movers=ms.filter(x=>x!==m).map(x=>{
        const tl=_hSum(ms,lat),tp=_hSum(ms,prev);
        return {n:x.name,d:(x.data[lat]||0)/tl*100-(x.data[prev]||0)/tp*100};
      }).sort((x,y)=>y.d-x.d);
      live.push({m,k,label:seg.label.replace(/^戰場[①②③④]\s*/,''),a,b,own,segMom,bench,odd:odd.map(x=>x.name),share,gap,v,movers,lat,prev,selfOdd});
    });
  });
  return {lat,prev,live,idle};
}

function _homeSpark(vals){
  const pts=vals.map((v,i)=>[i,v]).filter(p=>p[1]!=null);
  if(pts.length<3) return '';
  const W=220,H=40,hi=Math.max(...pts.map(p=>p[1])),lo=Math.min(...pts.map(p=>p[1])),r=hi-lo||1;
  const xy=pts.map(([i,v])=>[(4+i*(W-8)/(vals.length-1)).toFixed(1),(H-5-(v-lo)/r*(H-10)).toFixed(1)]);
  const e=xy[xy.length-1];
  return `<svg viewBox="0 0 ${W} ${H}" class="hm-spark" role="img" aria-label="今年逐月級距市占走勢"><polyline points="${xy.map(p=>p.join(',')).join(' ')}"/><circle cx="${e[0]}" cy="${e[1]}" r="3.5"/></svg>`;
}

// comp.js 與 promos.js 的車款名稱不完全相同，以此對照
function _homePromo(brand,name,mo){
  const alias={'MAZDA3':'Mazda 3 / CX-30','CX-30':'Mazda 3 / CX-30','ZR-V e:HEV':'ZR-V','FOCUS':'Focus','KUGA':'Kuga','Tucson L':'TUCSON L'};
  const r=PROMO.find(x=>x.brand===brand&&x.model===(alias[name]||name));
  return r&&r[mo]&&r[mo]!=='—'?r[mo].split('\n'):null;
}

function _homeCard(x,brand){
  const nm=ALL_MONTHS[ALL_MONTHS.indexOf(x.lat)+1];
  const i=x.share.length-1, sh=x.share[i], sp=x.share[i-1];
  const nk=COMP_DATA[x.k].nissanKey, yr=RAW[RAW.length-1].yr, mn=ALL_MONTHS.indexOf(x.lat)+1;
  const ly=brand==='NISSAN'?RAW.find(r=>r.yr===yr-1&&r.mo===mn):null;
  const yoy=ly&&ly[nk]>0?_hMom(x.a,ly[nk]):null;
  const promo=[x.lat,nm].filter(mo=>mo&&MONTHS_AVAIL.includes(mo)).map(mo=>{
    const p=_homePromo(brand,x.m.name,mo);
    return `<p><b>${MONTH_LABELS[mo]}促銷</b>${p?p.join('；'):'未收錄方案'}</p>`}).join('');
  const nd=NIELSEN_MONTHLY[x.lat], ad=nd?compToNielsenSp(x.m.name,nd):null;
  const up=x.movers[0];
  return `<article class="hm-card ${x.v.k}">
    <div class="hm-top"><div><h3>${x.m.name}</h3><span>${x.label}</span></div><strong class="hm-v">${x.v.s} ${x.v.t}</strong></div>
    <div class="hm-num"><b>${x.a.toLocaleString()}</b> 台${yoy!=null?`<span>比去年同月 ${_hPct(yoy)}</span>`:''}</div>
    <dl><div><dt>自己比上月</dt><dd>${x.own==null?'上月無掛牌':_hPct(x.own)}</dd></div>
      <div><dt>級距比上月</dt><dd>${_hPct(x.bench)}</dd></div>
      <div><dt>級距市占</dt><dd>${sp==null?'':sp.toFixed(1)+'% → '}${sh.toFixed(1)}%</dd></div></dl>
    ${x.odd.length?`<p class="hm-note">已排除波動異常的 ${x.odd.join('、')}；未排除時級距為 ${_hPct(x.segMom)}。</p>`:''}
    ${x.selfOdd?'<p class="hm-note">單月增減超過 100%，通常是交車或供貨節奏造成，不直接視為輸贏。原因見佐證。</p>':''}
    ${_homeSpark(x.share)?`<div class="hm-sl">今年市占走勢</div>${_homeSpark(x.share)}`:''}
    <details><summary>看佐證</summary>
      ${up&&up.d>0?`<p><b>市占增加最多的對手</b>${up.n}（+${up.d.toFixed(1)} 個百分點）</p>`:''}
      ${promo}
      <p><b>${MONTH_LABELS[x.lat]}監測投放</b>${!nd?'尚無資料':ad&&ad.sp>0?(ad.sp/10).toLocaleString(undefined,{maximumFractionDigits:1})+' 萬元'+(ad.names.some(n=>n.includes('/'))?'（含與其他車款合併的素材）':''):'未監測到'}。不含搜尋、LINE、KOL，不等於實際預算。</p>
      ${x.m.note?`<p><b>資料備註</b>${x.m.note}</p>`:''}
    </details></article>`;
}

function _homeDecisions(s,brand){
  const ym=`${RAW[RAW.length-1].yr}-${MONTH_NUM(s.lat)}`;
  const set=typeof DECISIONS!=='undefined'?DECISIONS[ym]:null;
  let rows=set&&set.brands[brand], auto=false;
  if(!rows||!rows.length){
    auto=true;
    rows=s.live.filter(x=>x.v.k==='win'||x.v.k==='lose').sort((a,b)=>Math.abs(b.gap)-Math.abs(a.gap)).slice(0,3)
      .map(x=>({model:x.m.name,cause:'尚未填寫',decide:'尚未填寫',conf:'—',why:''}));
  }
  const body=rows.slice(0,3).map((r,i)=>{
    const x=s.live.find(y=>y.m.name===r.model);
    const sig=r.signal||(x?`${r.model} 比上月 ${_hPct(x.own)}，級距 ${_hPct(x.bench)}`:r.model);
    return `<li><div class="hm-n">${i+1}</div><div class="hm-d"><h3>${r.model}：${r.decide}</h3>
      <p><b>訊號</b>${sig}</p><p><b>可能原因</b>${r.cause}</p>
      <p><b>把握程度</b><em class="c${{'高':3,'中':2,'低':1}[r.conf]||0}">${r.conf}</em>${r.why}</p></div></li>`;
  }).join('');
  const tag=auto?'自動列出，原因待補':set.status==='draft'?'草稿判讀，待定稿':'';
  return `<section><div class="hm-h"><h2>這個月要決定的事</h2>${tag?`<span class="hm-tag">${tag}</span>`:''}</div>
    ${body?`<ol class="hm-list">${body}</ol>`:'<p class="hm-note">本月沒有明顯領先或落後的車款。</p>'}</section>`;
}

function setHomeBrand(b){ if(HOME_BRANDS.includes(b)){homeBrand=b;buildHomePage()} }

function buildHomePage(){
  const el=document.getElementById('homeBody'); if(!el) return;
  const s=homeStats(homeBrand), by=k=>s.live.filter(x=>x.v.k===k).map(x=>x.m.name);
  const win=by('win'),lose=by('lose'),tie=by('tie'),odd=by('odd');
  const a=s.live.reduce((t,x)=>t+x.a,0), b=s.live.reduce((t,x)=>t+x.b,0);
  const parts=[win.length&&`${win.join('、')} 跑贏級距`,lose.length&&`${lose.join('、')} 落後`,tie.length&&`${tie.join('、')} 與級距持平`,odd.length&&`${odd.join('、')} 波動異常，暫不判讀`].filter(Boolean);
  const mo=MONTH_LABELS[s.lat];
  el.innerHTML=`<div class="hm-brands" role="group" aria-label="切換品牌">${HOME_BRANDS.map(x=>
      `<button type="button" aria-pressed="${x===homeBrand}" onclick="setHomeBrand('${x}')">${x}</button>`).join('')}</div>
    <header class="hm-head"><p>${RAW[RAW.length-1].yr} 年 ${mo}・${homeBrand}</p>
      <h1>${parts.join('；')||'本月沒有可判讀的車款'}。</h1>
      <p>四大戰場內追蹤的 ${s.live.length} 款車合計 ${a.toLocaleString()} 台，比上月 ${_hPct(_hMom(a,b))}。這不是品牌總掛牌。</p></header>
    <section><div class="hm-h"><h2>贏還是輸</h2><span>拿自己的增減，和同級距相比</span></div>
      <div class="hm-cards">${s.live.map(x=>_homeCard(x,homeBrand)).join('')}</div>
      ${s.idle.length?`<p class="hm-note">${s.idle.join('、')} 近兩個月都不到 ${HOME_MIN} 台，未列入判讀。</p>`:''}</section>
    ${_homeDecisions(s,homeBrand)}
    <details class="hm-how"><summary>判讀方式與資料限制</summary>
      <p>相差 ${HOME_TIE} 個百分點內算持平，${HOME_BIG} 個百分點以上標示「明顯」。兩個月都不到 ${HOME_MIN} 台的車款不判讀。</p>
      <p>級距市占以表列競品合計為分母，不是全市場市占。同級對手單月增減超過 ${HOME_OUTLIER}% 時，會先排除再比較，避免集中交車影響判讀。</p>
      <p>${homeBrand==='NISSAN'?'Kicks 為汽油版數字。e-POWER 於 2025/10 停售後需求移到汽油版，與去年相比時請看車系合計。':'目前沒有競品 2025 年的逐月掛牌，因此不顯示與去年同月的比較。'}</p></details>`;
}
