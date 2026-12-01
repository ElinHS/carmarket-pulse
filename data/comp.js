// ⚠ 本檔為 index.html 抽出的純資料檔，需在 index.html 主程式之前載入。
// 每月更新資料時只需修改本檔，不必動 index.html 的程式邏輯。
//
// 資料源：「2026掛牌數_RAW+競品對戰分析.xlsx」四戰場定義，兩邊須保持一致。
//   ext  ：延伸參考標記（進口延伸／掀背延伸），列入市占計算但視覺淡化
//   note ：質化備註（停產、大改款交替、促銷異常等），表格備註欄與異常標記用
// null = 待填入，數字填入後自動更新圖表

const COMP_DATA = {
  kicks: {
    label: '戰場① 小型SUV/CUV',
    nissanKey: 'kicks',
    color: '#c8f55a',
    segment: '小型SUV/CUV（國產＋進口延伸）',
    models: [
      { brand:'NISSAN',     name:'Kicks',       color:'#c8f55a', data:{jan:458,feb:180,mar:511,apr:515,may:467,jun:481,jul:478,aug:338,sep:434,oct:521,nov:474} },
      { brand:'TOYOTA',     name:'Yaris Cross', color:'#f97316', data:{jan:1229,feb:616,mar:1109,apr:1129,may:1090,jun:1555,jul:1787,aug:1039,sep:1365,oct:1263,nov:1111} },
      { brand:'HONDA',      name:'HR-V',        color:'#fb7185', data:{jan:1112,feb:637,mar:1091,apr:791,may:908,jun:889,jul:1003,aug:728,sep:752,oct:679,nov:743} },
      { brand:'MITSUBISHI', name:'XFORCE',      color:'#f43f5e', data:{jan:634,feb:395,mar:473,apr:468,may:489,jun:499,jul:535,aug:327,sep:388,oct:329,nov:339} },
      { brand:'MAZDA',      name:'CX-30',       color:'#34d399', ext:'進口延伸', note:'9月34台為異常低點（前8個月區間129–474），10月回補至408台（+1,100%）。同屬進口的MAZDA3亦為9月49台→10月352台的同型態，兩款同步出現，疑為船期或配額因素，原因待確認；判讀MoM時勿視為需求暴衝', data:{jan:187,feb:129,mar:474,apr:173,may:339,jun:215,jul:273,aug:266,sep:34,oct:408,nov:417} },
      { brand:'HYUNDAI',    name:'VENUE',       color:'#a78bfa', data:{jan:310,feb:195,mar:250,apr:267,may:282,jun:207,jul:304,aug:186,sep:240,oct:255,nov:307} },
      { brand:'MG',         name:'ZS',          color:'#64748b', note:'7月273台為2026年式出清高點；8月推ZS 2027年式（69.9–74.9萬），交接空窗使掛牌落至116台（-57.5%，全戰場最深）。屬年式交替造成的斷檔，非需求崩跌，與CX-5 576→61同類。⚠9/30 TNCAP 2026Q3公布ZS總評0星（國產第五順位受測、第二版新制）：安全輔助0星、成人保護2星，側撞與側柱撞時側氣簾未正常作動；台灣MG同步宣布主動召回2025/3–2026/9生產車輛免費檢修。對照KIA Sportage二星案例（6–7月負面聲量爆發當月反為全年銷售高點、8月才回落），ZS衝擊預期落在10–11月，且因8月已處年式交接低基期，判讀時須與交接效應分離。✅10月結果驗證此預判：63台（-43.2%）創2026年單月最低，而同期戰場①整體為+15.7%——在級距成長的月份逆向重跌，且2027年式已上市滿兩個月、交接空窗理應回補卻續探新低，可確認為TNCAP 0星的實質衝擊，非年式交接效應', data:{jan:175,feb:122,mar:140,apr:169,may:142,jun:167,jul:273,aug:116,sep:111,oct:63,nov:67} },
      { brand:'MAZDA',      name:'CX-3',        color:'#6ee7b7', ext:'進口延伸', note:'9月起量能快速收斂（11→4→0），11月掛牌掛零，研判為車型退出或庫存出清完畢，非單月買氣問題', data:{jan:6,feb:21,mar:63,apr:30,may:38,jun:38,jul:52,aug:32,sep:11,oct:4,nov:0} },
      { brand:'HONDA',      name:'ZR-V e:HEV',  color:'#f9a8d4', note:'9/15 上市（119.9萬，較預售122.9萬調降3萬），10月首度交車即掛出336台，單月直接吃下戰場①的8.7%、排名第五。價格帶（119.9萬）明顯高於本戰場其他車款（Kicks 74.9萬、ZS 69.9萬起），來源檔「2026掛牌數_每月更新.xlsx」級距欄位標示為「國產小型SUV/CUV」，故依既定規則歸入本戰場；若要改以價格帶分群需另行調整', data:{oct:336,nov:292} },
    ]
  },
  sentra: {
    label: '戰場② 中型房車',
    nissanKey: 'sentra',
    color: '#c8f55a',
    segment: '中型房車 SEDAN（含掀背／進口延伸參考）',
    models: [
      { brand:'NISSAN', name:'Sentra',        color:'#c8f55a', data:{jan:294,feb:170,mar:299,apr:227,may:286,jun:304,jul:265,aug:191,sep:207,oct:269,nov:287} },
      { brand:'TOYOTA', name:'Corolla Altis', color:'#f97316', data:{jan:852,feb:411,mar:625,apr:641,may:646,jun:704,jul:772,aug:491,sep:612,oct:574,nov:581} },
      { brand:'HONDA',  name:'Fit e:HEV',     color:'#fb7185', ext:'掀背延伸', data:{jan:520,feb:238,mar:405,apr:199,may:217,jun:246,jul:286,aug:221,sep:268,oct:211,nov:313} },
      { brand:'MAZDA',  name:'MAZDA3',        color:'#34d399', ext:'進口延伸', note:'8月335台為2026年單月最高，於民俗月逆勢成長，與大盤走勢相反，原因待確認。9月49台再度異常墜落、10月回補至352台（+618%），與同廠CX-30（9月34→10月408）同步同型態，疑為船期或配額因素；判讀MoM時勿視為需求變化', data:{jan:140,feb:58,mar:297,apr:257,may:134,jun:284,jul:132,aug:335,sep:49,oct:352,nov:248} },
      { brand:'FORD',   name:'FOCUS',         color:'#60a5fa', note:'已近停產尾量', data:{jan:1,feb:106,mar:65,apr:3,may:0,jun:0,jul:0,aug:0,sep:0,oct:0,nov:0} },
    ]
  },
  xtrail: {
    label: '戰場③ 國產中大型SUV',
    nissanKey: 'xtrail',
    color: '#c8f55a',
    segment: '國產中大型SUV',
    models: [
      { brand:'NISSAN', name:'X-Trail 汽油版', color:'#c8f55a', data:{jan:248,feb:123,mar:163,apr:227,may:192,jun:260,jul:305,aug:222,sep:199,oct:174,nov:196} },
      { brand:'TOYOTA', name:'Corolla Cross',  color:'#f97316', data:{jan:4604,feb:2441,mar:3565,apr:3573,may:3917,jun:4551,jul:4710,aug:2823,sep:3615,oct:3333,nov:3877} },
      { brand:'FORD',   name:'Territory',      color:'#60a5fa', data:{jan:1333,feb:838,mar:1257,apr:1294,may:857,jun:1276,jul:963,aug:785,sep:879,oct:779,nov:743} },
      { brand:'HONDA',  name:'CR-V',           color:'#fb7185', note:'4月0台／5月57台為大改款交替期，6月起回升', data:{jan:840,feb:589,mar:1114,apr:0,may:57,jun:1089,jul:894,aug:493,sep:594,oct:782,nov:754} },
      { brand:'HYUNDAI',name:'Tucson L',       color:'#a78bfa', note:'10月182台與9月完全相同，為來源檔補登值。全年落在121–235台的窄帶內，是戰場③中波動最小的車款', data:{jan:222,feb:124,mar:235,apr:215,may:151,jun:218,jul:221,aug:225,sep:182,oct:182,nov:225} },
      { brand:'HYUNDAI',name:'MUFASA',         color:'#c084fc', data:{jan:235,feb:134,mar:190,apr:173,may:169,jun:138,jul:121,aug:95,sep:142,oct:114,nov:74} },
      { brand:'FORD',   name:'KUGA',           color:'#93c5fd', note:'5月起近0，全面停產', data:{jan:132,feb:59,mar:161,apr:99,may:0,jun:7,jul:0,aug:0,sep:0,oct:0,nov:0} },
    ]
  },
  xtraile: {
    label: '戰場④ 進口中大型SUV',
    nissanKey: 'xtraile',
    color: '#c8f55a',
    segment: '進口中大型SUV',
    models: [
      { brand:'NISSAN', name:'X-Trail e-POWER', color:'#c8f55a', data:{jan:129,feb:57,mar:58,apr:76,may:70,jun:93,jul:72,aug:56,sep:169,oct:86,nov:55} },
      { brand:'TOYOTA', name:'RAV4',            color:'#f97316', data:{jan:1822,feb:1796,mar:2063,apr:2028,may:1830,jun:2943,jul:2683,aug:1732,sep:2108,oct:2013,nov:2112} },
      { brand:'MAZDA',  name:'CX-5',            color:'#34d399', note:'8月61台為世代交替谷底：二代出清完畢、第三代8/18發表但9/1起才陸續交車，非需求消失。11月1,279台（+210.4%）為本資料區間單月最高（前高為6月808台），是第三代產能與交車排程補上的集中認列，不宜直接解讀為單月需求暴增', data:{jan:281,feb:358,mar:753,apr:320,may:773,jun:808,jul:576,aug:61,sep:508,oct:412,nov:1279} },
      { brand:'KIA',    name:'Sportage',        color:'#94a3b8', note:'6月952台暴增：電池八年延保＋優惠；7月935台維持高檔——TNCAP二星負面聲量於6–7月爆發，該期間反為全年銷售最高的兩個月，促銷力道短期蓋過負面輿情；8月573台（-39%），惟同期戰場④整體-40.1%，Sportage並未跌得比級距合計深，須排除CX-5世代交替（-89.4%）後的-33.1%比較，才落後約5.6個百分點。TNCAP影響屬減速而非崩盤', data:{jan:208,feb:164,mar:217,apr:158,may:338,jun:952,jul:935,aug:573,sep:530,oct:332,nov:340} },
      { brand:'VW',     name:'Tiguan',          color:'#7dd3fc', data:{jan:123,feb:99,mar:116,apr:137,may:165,jun:126,jul:148,aug:127,sep:86,oct:124,nov:147} },
      { brand:'MAZDA',  name:'CX-60',           color:'#6ee7b7', note:'10月41台（-78.0%）為2026年單月最低。10月促銷明載「2027年式預接單於11月底前入主」，屬買氣遞延至新年式的世代交接空窗，非需求消失；11月回升至136台（+231.7%）已驗證此判讀', data:{jan:131,feb:64,mar:80,apr:227,may:107,jun:110,jul:175,aug:198,sep:186,oct:41,nov:136} },
    ]
  }
};
