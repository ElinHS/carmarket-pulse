// ── DECISIONS：「本月決策」首頁的待決定事項（質化判讀，人工撰寫）──
// 每月更新時新增一個月份鍵（'YYYY-MM'，須等於 comp.js 的最新月份），每品牌最多三則。
// 沒有填寫的月份或品牌，首頁會依掛牌落差自動列出訊號，並標示「原因尚未填寫」。
//
//   model ：須與 comp.js 的車款 name 完全一致；訊號數字由掛牌資料自動計算，不要手寫
//   signal：選填。訊號不是單一車款掛牌時才自行撰寫
//   cause ：可能原因　　decide：待決定事項
//   conf  ：把握程度 高／中／低　　why：為什麼是這個把握程度
//   status：'draft' 會在首頁標示「草稿判讀」，定稿後改成 'final'
const DECISIONS={
  '2026-11':{status:'draft',brands:{
    NISSAN:[
      {model:'X-Trail e-POWER',cause:'9 月小改款衝到 169 台後，連兩月回落。',decide:'12 月方案價已到 134.9 萬。年後要續推，還是把資源移給其他車款？',conf:'中',why:'下滑趨勢明確，原因仍待查證。'},
      {model:'Kicks',cause:'10 月 MOMIJI 特仕車上市衝到 521 台，11 月熱度回落。',decide:'12 月 MOMIJI 方案仍在。要加強溝通，還是接受回到常態量？',conf:'中',why:'時間吻合，但沒有證據證明因果。'},
      {model:'Sentra',cause:'同級 MAZDA3 同月下滑 29.5%，可能有部分轉單。',decide:'是否趁連兩月成長增加資源？',conf:'低',why:'沒有轉單的直接證據，MAZDA3 也可能是船期問題。'},
    ],
    TOYOTA:[
      {model:'Yaris Cross',cause:'同級 HR-V、VENUE 同月成長，可能分走部分買氣。',decide:'12 月五重豪禮是否要把溝通重點放在這款車？',conf:'低',why:'只看到此消彼長，沒有轉單的直接證據。'},
      {model:'RAV4',cause:'CX-5 集中交車，級距總量被拉高，市占因此下降。',decide:'先看 12 月 CX-5 交車是否延續，還是現在就調整方案？',conf:'中',why:'RAV4 自身仍成長，市占下降主要來自單一對手。'},
      {model:'Corolla Cross',cause:'Nielsen 全月未監測到投放，成長可能來自產品與通路。',decide:'主力車維持低投放，還是防守對手在 Mobile01 的版面？',conf:'中',why:'監測不含搜尋、LINE 與 KOL，未監測到不等於沒有投放。'},
    ],
    HONDA:[
      {model:'CR-V',cause:'同級 Corolla Cross、Tucson L 成長較快。',decide:'S 電勁特仕版限量結束後，是否接續下一檔？',conf:'低',why:'只有同期對照，尚未查證消費者流向。'},
      {model:'ZR-V e:HEV',cause:'10 月首批交車後，第二個月回落。',decide:'是否安排上市後的第二波溝通？',conf:'中',why:'新車常見走勢，但目前只有兩個月資料。'},
      {model:'Fit e:HEV',cause:'10 月基期偏低，11 月主打舊換新 62.9 萬元起。',decide:'年後是否延續舊換新方案？',conf:'低',why:'基期與促銷的影響無法分開。'},
    ],
    FORD:[
      {model:'Territory',cause:'監測投放 3,316 萬、約 96% 在 Mobile01，同月掛牌沒有跟上。',decide:'是否續押單一版位，或把部分資源移到試駕與通路？',conf:'中',why:'投放效果可能延後出現，單月不足以判定。'},
      {model:'Territory',signal:'戰場內只剩 Territory 一款在賣',cause:'FOCUS、KUGA 已停產，掛牌歸零。',decide:'新車補上前，要全力守住這款，還是分散到其他車系？',conf:'高',why:'停產與掛牌歸零都有資料佐證。'},
    ],
    HYUNDAI:[
      {model:'MUFASA',cause:'月報觀察：買家偏好油電，MUFASA 沒有油電選項。',decide:'繼續推，還是把資源集中到 Tucson L？',conf:'中',why:'連兩月下滑明確，原因來自質化觀察。'},
      {model:'VENUE',cause:'入主贈 LG 空氣清淨機。監測投放約 99% 集中在 KONA。',decide:'是否撥部分資源，延續成長？',conf:'低',why:'贈品適用多款車，無法單獨解釋 VENUE 的成長。'},
      {model:'Tucson L',cause:'10 月數字與 9 月相同，是來源檔的補登值，增幅可能失真。',decide:'先核對 10 月數字，再決定是否加碼？',conf:'低',why:'比較基準本身有疑問。'},
    ],
    MAZDA:[
      {model:'CX-5',cause:'第三代車型集中交車。',decide:'先確認 12 月之後的配額，再決定是否加碼溝通？',conf:'中',why:'屬交車認列，不等於單月需求暴增。'},
      {model:'MAZDA3',cause:'9 月 49 台、10 月 352 台，波動大，疑與船期或配額有關。',decide:'先查清是供貨還是需求問題，再決定是否促銷？',conf:'低',why:'船期與配額尚未向原廠確認。'},
      {model:'CX-60',cause:'10 月買家等待 2027 年式，11 月遞延交車。',decide:'先看 12 月能否守住百台，再安排溝通？',conf:'中',why:'10 月基期只有 41 台，增幅會被放大。'},
    ],
  }},
};
