---
title: "11 月 23 日那場反彈，主力是被迫平倉的人"
sidebar_label: "外篇　被迫平倉的反彈"
slug: /crash-series/nov-23-rebound-forced-buying
date: 2026-11-25
lang: zh-Hant
section: sober-record
topic: crash-series
category: 資本與退出機制
article_tags:
  zh:
    - 股災
    - 國安基金
    - 強積金
    - 退休金
    - ETF
    - 循環融資
    - 道德風險
    - 系統性風險
    - 機械式買賣盤
    - 沽空回補
    - 期權 gamma
    - CTA
  en:
    - market-crash
    - national-stabilization-fund
    - mpf
    - pension-funds
    - etf
    - circular-financing
    - moral-hazard
    - systemic-risk
    - mechanical-flows
    - short-covering
    - options-gamma
    - cta
keywords:
  - "機械式買賣盤"
  - "沽空回補"
  - "期權 gamma"
  - "CTA"
  - "黃仁勳復職"
  - "輝達"
  - "機械式反彈"
summary: "看懂機械式買賣盤，避免在反彈中接貨"
description: "看懂機械式買賣盤，避免在反彈中接貨"
status: published
reading_time: 9
series:
  order: 4
updates:
  - date: "2026-12-28"
    text: "〈網路泡沫六階段，這次沒有按次序來〉：一個月後回頭對數，並更正了之三的一處錯誤。"
    link: /docs/crash-series/dotcom-six-stages-out-of-order
---
# 11 月 23 日那場反彈，主力是被迫平倉的人

@Mythogen Engine · 2026年11月25日

## 前言：三天，三種說法

2026 年 11 月 20 日（週五），市場在恐慌。S&P 500 單日跌 3.7%，跌入技術性調整。輝達收在約 125 美元的 52 週低位，黃仁勳辭職後一週跌了約兩成三。

11 月 23 日（週一），輝達董事會宣布黃仁勳復任 CEO。輝達一天升 31.48%，S&P 500 升 4.73%，Nasdaq 升 6.51%，是 2025 年 4 月以來最好的一天。很多人說「AI 回來了」。

11 月 24 日（週二），輝達跌 5.86%，盤中一度跌 9%，Nasdaq-100 跌 1.99%。11 月 23 日追進去的人，第二天就被套住。

《股災去了哪裡》之一講過：同一組數字，換一個人說，標籤就不一樣；急跌之所以被叫作「調整」，原因之一是很快有反彈。11 月 20 日至 24 日這幾天看到的是同一件事的另一面：反彈本身也會被貼錯標籤。11 月 23 日升得最急，但當天的買家大多沒有看好，只是規則逼他們買。

系列之三也寫過：大跌很少一次跌完，反彈會把新買家拉進來，在下一波受傷。本篇不提出新論點，只補上系列沒有寫的一塊：反彈本身是怎樣被製造出來的。這些機制並非事後才被發現，野村在反彈前一週已經公開點名。

這篇用簡單的方式說明三件事：這些「機械式」買賣盤怎樣運作，怎樣認出來，以及下次怎樣避免中伏。

資料截至 2026 年 11 月 24 日美股收市。本文不構成投資建議。

## 「機械式」是甚麼：是規則，與 AI 無關

機械式買賣盤，指按預設規則自動觸發的交易。條件一到就買或賣，與公司前景、與看不看好都沒有關係。這些規則多數是十幾二十年前已經存在的程式交易，與近年的大型語言模型無關；暫時沒有證據顯示這一次有 AI 模型主導。

常見的有四類：

1. **沽空回補。** 沽空即是借股票來賣，日後要買回來還。股價急升，虧損擴大，觸發止蝕或被券商追保證金，就要立即買回。好比借了鄰居的雨傘賣掉，打算等便宜時買回來還；突然下大雨，傘價飆升，你還是要買。
2. **期權莊家對沖。** 莊家賣出認沽期權，等於賣「下跌保險」。為免賠錢，他們同時沽空期貨作對沖。恐慌一退、波動率（VIX）急跌，保險貶值，莊家就要拆掉對沖，即是買回期貨。莊家處於「短 gamma」時更麻煩：價格越升越要買，越跌越要賣，他們變成升跌的放大器。
3. **CTA 趨勢跟蹤基金。** 電腦模型只看價格趨勢，不看新聞、不看盈利。跌穿某條線就賣，升穿就買。跌市持續一個月，它們就一直賣，甚至賣到反手做淡。
4. **波動率控制基金。** 按市場波幅調整持倉：波幅高就減股票，波幅回落就加回。VIX 一跌，它們也會自動加倉。

四類有一個共通點：條件觸發就做，做完就停。所以機械式買盤往往一次過用完，第二天沒有後續。

## 證據：11 月 23 日那一天，有多少人是被迫買的

從幾間機構的數據看，11 月 23 日的升幅之所以那麼大，是因為彈簧之前已經被壓到盡，消息一出就一次過彈開。

| 指標 | 數字 | 來源 | 代表甚麼 |
| --- | --- | --- | --- |
| 輝達沽空者單日帳面損失（11/23） | 約 122 億美元，至少 2019 年以來最大 | [ORTEX，經路透](https://www.globalbankingandfinance.com/nvidia-bears-face-12-2-billion-hit-huangs-surprise-return/) | 沽空盤被迫買回 |
| 同一天損失佔前七日沽空利潤 | 抹走近九成 | [S3 Partners](https://stocktwits.com/news-articles/markets/equity/nvda-shorts-lose-12-b-as-huang-s-return-erases-nearly-90-of-recent-gains-says-s3-partners/cNbp1PYR9jq) | 一天蝕光一星期 |
| 倫敦上市的 3 倍反向輝達產品 | 跌逾九成，一度停牌 | [綜合報道](https://bivashvlog.com/nvidias-952-billion-rebound) | 用槓桿押下跌的人被清場 |
| S&P 500 莊家整體 gamma（反彈前一週） | 約負 73 億美元，2019 年 1 月以來最深 | [野村](https://thedarksideoftheboom.substack.com/p/mcelligotts-warning-wall-street-is) | 莊家處於放大器狀態 |
| CTA 過去一個月賣出 | 約 570 億美元，淨淡倉約 190 億美元 | [高盛交易部](https://ceoeconomy.com/article/goldman-cta-selling-hedge-fund-leverage-nov-2026) | 有大量淡倉待補 |
| 對沖基金科技股淨權重 | 約 18%，指數權重約 29% | [高盛](https://www.techflowpost.com/en-US/article/35543) | 低配約 11 個百分點，一升就要追 |
| VIX（反彈前一週） | 一度高於 35，高盛恐慌指數 9.8/10 | [高盛](https://www.tickmill.com/blog/institutional-insights-goldman-sachs-flows-positioning-update-231126) | 恐慌到頂，保險最貴 |

野村策略師 McElligott 在 11 月 23 日的客戶報告裡，把這條鏈說得很清楚：黃仁勳復職令短期 VIX 急跌；深價外認沽期權迅速貶值；莊家拆回沽期貨的對沖，即是買入；沽空盤觸發止蝕；S&P 期貨被強行拉高，資金再追入（[財聯社轉述](https://longbridge.com/en/news/306566963)）。他稱之為「機械式反彈」，並說這不保證任何事（[Yahoo Finance](https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html)）。

反彈之前，野村已經估算過 CTA 的買入觸發位在升 2% 和升 4%，股市升 4% 可觸發全球約 211 億美元 CTA 買盤（[野村](https://thedarksideoftheboom.substack.com/p/mcelligott-when-the-machines-are)）。11 月 23 日 S&P 500 升 4.73%，成分股中有 417 隻上升（[Siebert](https://blog.siebert.com/who-was-really-buying-stocks-yesterday)）。不過高盛的情境推算較悲觀，認為即使市場上升，CTA 也可能再賣約 286 億美元。CTA 當天有沒有真正轉做買家，兩間大行的模型並不一致。

好消息只關一間公司，整個市場卻一齊升。買的是指數期貨、淡倉和對沖部位，不是對個別公司的新判斷。

## 怎樣認出機械式升幅：六個訊號

一天內同時出現以下幾個訊號，升幅就很可能主要來自被迫的買盤。

1. **消息前，倉位已經極端。** 沽空大增、CTA 淨淡、恐慌指數接近頂。彈簧壓得越緊，反彈越急，但這股力量與消息本身有多好無關。
2. **開市跳空，一天升幅異常。** 輝達開市即跳升三成以上。基本面的變化很少一天內反映完畢，平倉才會一窩蜂。
3. **全市齊升。** 只關一間公司的消息，帶動了 S&P 500 大部分成分股。買的是整個指數，不是個別公司。
4. **反向槓桿產品崩潰、沽空損失創紀錄。** 這是「被迫」最直接的證據。這類數字通常當晚或第二天就有報道。
5. **原本的問題沒有解決。** 黃仁勳復職解決了「誰做 CEO」。但出口管制審查、國家安全疑問、數據中心可能受限，當天一項都未解決（[CNBC](https://www.cnbc.com/2026/11/23/nvidia-stock-jensen-huang-ai-trade.html)）。Michael Burry 當天也說，輝達彈到 200 美元會考慮再沽空。不確定性減少了，問題仍然在。
6. **第二天沒有人接。** 這是最後、也最可靠的檢驗。被迫的買盤用完就沒有，剩下的要看有沒有人在不被迫的情況下仍然肯買。

11 月 24 日就是這個檢驗。輝達跌 5.86%，半導體板塊跌 7.26%。同一天，道指升 0.85% 至 50,018 點，零售股升 2.33%，醫療股升 2.95%（[Market Digest](https://stockmarketwatch.com/digest/2026-11-24)）；S&P 500 上升 346 隻、下跌 154 隻，等權重指數走勢反而跑贏市值加權指數（[Closing Look](https://cappnotes.substack.com/p/closing-look-tuesday-november-24)）。

錢沒有離開股市，只是離開了 11 月 23 日升得最急的那一籃股票。同日美國傳出準備對 16 個經濟體加關稅的報道，但受關稅影響最大的零售股反而上升，關稅看來並非當天的主因。

## 反方向：機械式賣盤會把每一波跌幅放大

同一套機器反過來運作，就是機械式賣盤。11 月 20 日向下打，11 月 23 日向上打，用的是同一部機器。

機械式賣盤有四個特徵：

- **跌穿某些價位突然加速。** CTA 的賣出位、止蝕位、保證金線往往集中在相近的價位。一旦跌穿，賣盤會一輪觸發一輪。
- **好股壞股一齊賣。** 去槓桿時，最先賣的是最容易賣的，即是最大、流動性最好的權重股。這些正是 ETF 和強積金最重的持倉。
- **期權到期前後緩衝變薄。** McElligott 指出，11 月期權到期後，莊家在現價上下約 5% 範圍內仍然短 gamma，對沖會放大兩邊的升跌（[高盛與野村數據整理](https://ceoeconomy.com/article/goldman-cta-selling-hedge-fund-leverage-nov-2026)）。
- **賣的力量通常比買的大。** 高盛估算，CTA 在跌市情境下還可以再賣最多約 806 億美元，橫行約 658 億，即使市場上升也約 286 億。高盛又指出，長線投資者仍未大規模賣出，其他投資者的股票持倉仍然偏高。意思是還有大量貨未出。

這與《股災去了哪裡》之三的計分表直接相關。那張表把十個條件分成兩組：累積的「燃料」，和決定火會不會蔓延的「傳導」。「強制平倉與保證金連鎖」屬於傳導，寫作當時未出現，所以之三的判斷是：結構已經危險，但傳導還沒有開始。

這幾天補充了一點：傳導的機器一直開著。機械式賣盤本身不製造問題，只負責把問題放大、傳開。假如它遇上真正的壞消息，例如計分表上還未出現的「盈利轉差」或「ETF 轉淨流出」，之三所講「分幾波跌」的每一波都會更急。

另外，之一說過一個急跌被叫作「調整」的原因：很快就反彈。如果反彈本身是機械式的，「很快就彈返」就不足以證明市場健康。

## 這次誰中伏：擠迫的一方，不論方向

機械式買賣盤懲罰的是最擠迫的一方，不論它押升還是押跌。11 月 20 日至 24 日之間，兩邊都有人中伏：

- **11 月 20 日恐慌中用槓桿押跌的人。** 3 倍反向產品一天跌逾九成。跌市越久，押跌的人越多，反彈時就越多人要同時逃。
- **11 月 23 日追高的人。** 開市見升三成就追入，第二天輝達跌近 6%，半導體板塊跌逾 7%。他們買入的價位，正是被迫買盤的最高點。
- **在 11 月 20 日低位斬倉的人。** 恐慌指數接近頂點時賣出，往往賣在機械式賣盤最後一波。

11 月 24 日是誰在賣，目前沒有直接數據。合理的推斷是：在高位被套的長線持有人，趁反彈減倉。野村在反彈前已經說過：當所有機械式買入條件都齊備，市場仍然升不起，問題就不再是倉位，而是有人想賣（[MoneySafe 整理](https://moneysafe.substack.com/p/sp500-index-daily-report-november-f7f)）。高盛每週公布的對沖基金倉位數據出來後，才能確認。

《股災去了哪裡》之一引用過 Barber、Lee、Liu 與 Odean（2009）的研究：台灣散戶每年因交易少賺約 3.8 個百分點，財富流向外資等機構。這幾天是同一個劇本的縮影：在急升急跌之間被迫交易的人，把錢交給了有準備的人。

## 避免下次中伏：七條守則

下次再遇到一天大升或大跌，先問一句：今天買（賣）的人，是想買，還是被迫買？以下七條幫助回答。

1. **消息日不追第一口。** 等兩三個交易日，看被迫買盤用完之後，還有沒有人肯買。
2. **分清「不確定性減少」與「問題解決」。** 把消息前的問題逐項列出來，看消息解決了哪幾項。這次只解決了一項。
3. **不用槓桿或反向槓桿產品押消息。** 這類產品一天可以跌逾九成。之三講過：不要用槓桿撈底，只要確保自己錯了也能活下去。押跌也一樣。
4. **所有人都在等同一個反彈時，要更小心。** 反彈前，野村已經說機械式反彈「太合理」，大家都接受這個看法，正是它最大的逆風（[Seeking Alpha](https://seekingalpha.com/news/4674851-mechanical-relief-rally-could-be-set-up-for-failure-because-it-makes-too-much-sense-nomura-s)）。共識越一致，倉位越擠迫。
5. **查清楚自己的 ETF、強積金、定期定額持有甚麼。** 之二提過，日本 GPIF 海外持股的前三名就是輝達、蘋果、微軟。你可能從不買個股，但已經坐在這部機器上。
6. **留現金，不讓自己被迫在錯的時間賣。** 這是之三的最後一條建議。沒有被迫賣的壓力，機械式賣盤就傷不到你。
7. **留意幾個公開指標。**
   - VIX 與恐慌程度：極高時，反彈往往又急又大，但未必持久。
   - 沽空數據（S3 Partners、ORTEX）：沽空越多，軋空時力量越大。
   - 大行每週的對沖基金倉位數據：看大戶是淨買還是淨賣。
   - 期權到期日：到期前後莊家的緩衝會變。
   - 市場寬度：上升與下跌家數，以及等權重指數與市值加權指數的分岐。指數升而大部分股票跌，就是少數權重股在撐。

## 結語：股災沒有定義，反彈也一樣

《股災去了哪裡》的核心是：股災沒有消失，只是被改名、被放到別人身上、被延後。11 月 20 日至 24 日的走勢證明反彈也可以被改名。一天升 4.7%，報道說「AI 回來了」，數據說是淡倉回補和莊家拆對沖。

標籤跟著敘事走，倉位跟著規則走。決定一天升跌幅度的，很多時候是倉位結構，而不是基本面。

本文和系列一樣，不預測日子。11 月 24 日誰在賣、CTA 有沒有轉向，都要等下一批數據。本文只說到資料能證明的地方。

## 資料來源

**系列原文**

- [之一〈台股一個月跌兩成四，卻只能叫「調整」〉](./01-crashes-renamed-as-corrections.md)
- [之二〈看不見股災的原因：風險搬進了你的強積金〉](./02-risk-moved-into-your-pension.md)
- [之三〈防線越撐越密，下一次股災會更大〉](./03-denser-backstops-bigger-crash.md)

**行情**

- [Investing.com：Why is NVIDIA stock surging today?](https://www.investing.com/news/stock-market-news/why-is-nvidia-stock-surging-today-93CH-5045184)
- [Yahoo Finance：Nvidia Shares Surge Over 30% as Board Reinstates Jensen Huang as CEO](https://finance.yahoo.com/markets/stocks/articles/nvidia-shares-surge-over-30-183222460.html)
- [Motley Fool：Stock Market Today, Nov. 23](https://www.fool.com/coverage/stock-market-today/2026/11/23/stock-market-today-nov-23-nvidia-surges-31-adding-nearly-usd1-trillion-in-market-value-as-jensen-huang-reclaims-ceo-role/)
- [Siebert：Who Was REALLY Buying Stocks Yesterday?](https://blog.siebert.com/who-was-really-buying-stocks-yesterday)
- [Motley Fool：Stock Market Today, Nov. 24](https://www.fool.com/coverage/stock-market-today/2026/11/24/stock-market-today-nov-24-tech-sell-off-drags-nasdaq-as-dow-gains-on-value-rotation/)
- [Closing Look — Tuesday, November 24, 2026](https://cappnotes.substack.com/p/closing-look-tuesday-november-24)
- [Market Digest — Tuesday, November 24, 2026](https://stockmarketwatch.com/digest/2026-11-24)
- [CNBC：Nvidia surge: What investors should do with the stock and the AI trade now](https://www.cnbc.com/2026/11/23/nvidia-stock-jensen-huang-ai-trade.html)

**倉位與資金流**

- [路透（ORTEX）：Nvidia bears face $12.2 billion hit on Huang's surprise return](https://www.globalbankingandfinance.com/nvidia-bears-face-12-2-billion-hit-huangs-surprise-return/)
- [S3 Partners：NVDA Shorts Lose $12B](https://stocktwits.com/news-articles/markets/equity/nvda-shorts-lose-12-b-as-huang-s-return-erases-nearly-90-of-recent-gains-says-s3-partners/cNbp1PYR9jq)
- [Nvidia's $952 Billion Rebound（3 倍反向產品）](https://bivashvlog.com/nvidias-952-billion-rebound)
- [Yahoo Finance：11 月 23 日直播（野村「機械式反彈」）](https://finance.yahoo.com/markets/live/stock-market-today-monday-november-23-dow-sp-500-nasdaq-surge-after-nvidia-reinstates-jensen-huang-182039397.html)
- [財聯社轉述野村報告](https://longbridge.com/en/news/306566963)
- [野村 McElligott：莊家 gamma 負 73 億美元](https://thedarksideoftheboom.substack.com/p/mcelligotts-warning-wall-street-is)
- [野村 McElligott：CTA 觸發位與 211 億美元買盤估算](https://thedarksideoftheboom.substack.com/p/mcelligott-when-the-machines-are)
- [Seeking Alpha：Mechanical relief rally could be set up for failure](https://seekingalpha.com/news/4674851-mechanical-relief-rally-could-be-set-up-for-failure-because-it-makes-too-much-sense-nomura-s)
- [MoneySafe：SP500 Daily Report, November 21](https://moneysafe.substack.com/p/sp500-index-daily-report-november-f7f)
- [高盛 CTA 估算（CEO Economy）](https://ceoeconomy.com/article/goldman-cta-selling-hedge-fund-leverage-nov-2026)
- [高盛倉位與波動率更新（Tickmill）](https://www.tickmill.com/blog/institutional-insights-goldman-sachs-flows-positioning-update-231126)
- [高盛：對沖基金低配科技股（TechFlow）](https://www.techflowpost.com/en-US/article/35543)

**關稅**

- [Quartz：U.S. preparing tariff hike on China, E.U. and 14 other nations](https://qz.com/us-prepares-tariffs-china-eu-industrial-subsidies-112426)
