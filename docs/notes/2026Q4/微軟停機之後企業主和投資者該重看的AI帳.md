---
title: "微軟停機之後，企業主和投資者該重看的 AI 帳：越來越多人心知肚明，卻要等危機才拆穿"
description: "AI 讓越來越多員工看穿公司裡的包裝，看得穿的人卻不出聲。微軟停機是外面的一次拆穿；企業主和投資者在報告上看到的 AI 數字，只是明帳。"
date: 2026-12-09
author: "@Mythogen Engine"
lang: zh-Hant
section: sober-record
topic: platform-monopoly
category: 產業與資本競爭
article_tags:
  zh:
    - 微軟
    - 企業 AI
    - AI 產業
    - 系統風險
  en:
    - microsoft
    - enterprise-ai
    - ai-industry
    - systemic-risk
keywords:
  - 影子 AI
  - AI-washing
  - 知識隱藏
  - Microsoft 365 停機
  - 企業 AI 轉型
summary: "AI 讓更多人看穿企業的包裝，拆穿卻要等危機；企業主和投資者看到的 AI 數字只是明帳。"
status: published
reading_time: 12
sidebar_label: "微軟停機之後，企業主和投資者該重看的 AI 帳：越來越多人心知肚明，卻要等危機才拆穿"
sidebar_position: 20261209
slug: "/notes/ai-ledger-after-microsoft-outage"
---

# 微軟停機之後，企業主和投資者該重看的 AI 帳：越來越多人心知肚明，卻要等危機才拆穿

@Mythogen Engine · Dec 9, 2026

微軟 365 在 11 月 12 日停了近一日。事後的事故報告列出了幾個問題：壓力測試主要在舊硬件上做；Exchange 郵件「基於規模原因」沒有後備；出事的改動在 7 月推出，rollback 已經退不到那一版。這些問題都不是停機那天才出現的。負責這套系統的工程師，很可能早就知道測試環境和實際機隊不一樣，這是我的推論。但要等一次全球停機，它們才被擺上檯面。

同一個結構，正在很多公司內部重演，主角換成了 AI。AI 讓越來越多員工看得穿公司裡的包裝：誰的「專業」其實是收起來的資料，哪個「AI 方案」其實是換了名字的舊系統。看得穿的人卻不出聲。包裝很少由內部拆穿，要等危機，或者等外人；在那一刻之前，大家繼續裝作不知道。

這篇寫給企業主和投資者。你們在報告上看到的 AI 數字，是公司的明帳。真正的效率和知識，有一大部分記在暗帳上，而暗帳不在公司手裡。推論的部分，文中會標明。

## 摘要

- **微軟停機是外面的一次拆穿。** 報告揭開的問題，內部大概早已知道；最關鍵的四項修補，至今沒有日期。
- **公司裡的 AI 有兩本帳。** 公司正式推行的 AI 是明帳，量得到，成效有限；員工私人帳戶裡的 AI 是暗帳，有效，卻量不到。
- **看得穿的人不出聲。** 公開自己用 AI 做快了，等於告訴公司這份工作可以少一個人。
- **懂得做的人多數留在外面。** 不少懂 AI 轉型的人寧可做顧問；拍板的人離實作太遠，難以分辨真假，容易只看門面。
- **給企業主：** 你量到的 AI 回報只是明帳；「省下的時間會還給員工」這類說法，員工早已不信。
- **給投資者：** AI 採用率、歸咎於 AI 的裁員、建在舊依賴上的 AI 收入，都要打個折看。

## 一、微軟停機：危機拆穿了什麼，又留下了什麼

上一篇〈[微軟 365 停了近一日，修補要到 2027 年：事故報告沒有說的風險](https://mythogenengine.com/docs/notes/microsoft-365-outage-risks)〉整理了事故報告。這裡只取一點：報告揭開的，大多是早已存在、平時沒有人處理的問題。

- 壓力測試主要在核心數較少的舊硬件上做，流量組合也和實際運作不同；缺陷偏偏在核心數多的新硬件上最嚴重。
- Exchange 郵件不能切離出問題的閘道，報告只寫「基於規模原因」。
- 出事的改動在 7 月推出，三個多月後才發作，rollback 已經退不到那一版。

測試環境和實際機隊不一樣，負責測試的人很難完全不知道；郵件沒有後備，做架構的人也很難不知道。這是推論，報告沒有說誰知道、知道了多久。可以確定的是，要等一次全球停機，這些問題才寫進一份報告。

拆穿也有範圍。最終報告只發在企業管理員後台，不對公眾公開；事故期間狀態頁的說法，和事後報告講的也不是同一個故事。

拆穿之後，結構也可能原封不動。決定下一次停多久的四項修補，即更小的故障域、尖峰下的切換測試、回歸時逐步升載、重試與退避，都沒有目標日期。11 月 24 日，Reuters 取得微軟內部備忘錄，報道微軟為 Microsoft 365 的可靠性宣布「Code Red」，目標是日後的全球事故在一小時內復原；負責人在備忘錄裡形容，這是 Exchange Online 史上對客戶影響最大的事故，又承認近期一次緊急修補要五、六天才推到所有地區（[Reuters，BNN Bloomberg 轉載](https://www.bnnbloomberg.ca/business/company-news/2026/11/24/microsoft-declares-code-red-after-historic-outage-internal-memos-show-reuters-exclusive/)）。這番話寫在內部文件裡，要記者拿到才公開；Code Red 是內部的優先次序，不是對客戶的承諾。上一篇的第一條預測是：微軟不會公開確認第四季的修補是否如期完成。2027 年 1 月對數。如果預測成立，代表危機拆穿之後，沉默又回來了。

上一篇第三節提到，網上有人把事故歸咎於資深工程師被趕走。報告沒有支持，也沒有否定，我當時寫「另文再寫」。這篇就是那篇另文。資深的人走了，知道問題的人就少了；留下來、知道問題的人，也未必會說出來。這篇談的是後一種情況。

這裡必然有人問：微軟的大規模離職方案，是不是這次停機的原因？時間線要先釐清。微軟在 10 月 26 日向約 6 萬名員工提出自願離職方案，約佔全球員工四分之一，據 Reuters 引述知情人士，Copilot、AI 體驗等部門都在範圍內；接受的人要到 12 月 31 日才離開（[Fast Company](https://www.fastcompany.com/91630049/c_fit)、[HRD](https://www.hcamag.com/ca/news/general/microsoft-offers-buyouts-to-60000-staff-as-ai-costs-mount/594987)）。停機發生在 11 月 12 日，這批人當時都還在職，這個方案不可能是這次停機的原因。今年較早時，微軟另有一個自願退休計劃，對象是年齡加年資超過 70 的資深員工（[The Register](https://theregister.com/cxo/2026/10/26/microsoft-offers-parachutes-to-60k-employees-if-they-jump-by-the-end-of-the-year/5305538)）；但事故報告沒有說負責閘道的團隊有沒有人因此離開，這一點外人無從判斷。

這個方案牽涉的，是下一次。自願離開的，多半是在外面找得到出路的人，這是推論。據 CNBC 報道，微軟預計接受方案的人少於 5%（[Stock Analysis 整理](https://stockanalysis.com/news/microsoft-buyout-offer-deadline-60000-employees/)）。走的人不多，大部分人留下；留下來、知道問題的人會不會說，才是這篇要談的。

## 二、公司裡的 AI 有兩本帳

**明帳是公司正式推行的 AI。** MIT NANDA 在 2025 年發表的報告〈The GenAI Divide〉指出，企業的生成式 AI 試點有 95% 沒有可量度的損益回報（[Fortune 報道](https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html)）。

**暗帳在員工的私人帳戶裡。** 同一份報告發現，只有約 40% 的公司買了正式的大型語言模型訂閱，但超過 90% 公司的員工在用私人帳戶的 AI 做日常工作，很多沒有經過 IT 批准（[Fortune 報道](https://finance.yahoo.com/news/shadow-ai-economy-booming-workers-120000551.html)）。報告還指出一個循環：員工越熟悉合用的私人工具，就越受不了僵化的企業工具（[同一報道](https://www.aol.com/finance/shadow-ai-economy-booming-workers-120000329.html)）。

微軟自己也碰上。據 [Bloomberg 報道](https://news.bloomberglaw.com/legal-ops-and-tech/openai-is-nabbing-microsoft-customers-fueling-partners-rivalry)，藥廠 Amgen 在 2024 年宣布為 2 萬名員工購買 Copilot；一年多後，員工做研究、整理文件摘要時偏好用 ChatGPT，Copilot 主要在 Outlook、Teams 這類微軟應用裡才用。

我在大公司工作時也用過企業版 AI。公司付了不少錢，用起來卻遠不如自己在家用的私人帳戶。只在公司用公司 AI 的人，會不知道 AI 現在能做到什麼程度。

**暗帳不一定是故意收起來的。** 以我自己為例：開發軟件時，九成的執行交給便宜的模型大量跑，核心的結構判斷放在另一個較貴的模型。理由很簡單，貴的模型付不起大量執行。結果高階的結構文件自然留在貴的那邊的對話裡，外人只看得到便宜那邊的產出。我在討論區也見到不少人這樣用。

放到公司裡，情況相同（推論）：公司發給全員的，通常是便宜、綑綁的 AI；員工覺得值得的，會自己付錢用較強的模型做判斷。公司擁有執行層，判斷層留在員工的私人帳戶。沒有人做錯事，核心知識就這樣流出了公司。

連供應商也是這樣計數。微軟 AI 部門執行長蘇萊曼多次公開表示，微軟自家的模型刻意比最前沿慢幾個月，換取更低的成本（[CNBC](https://nbcsandiego.com/news/business/money-report/microsoft-ai-chief-suleyman-sees-advantage-in-building-models-3-or-6-months-behind/3795878)）；企業要最前沿的模型，可以另外透過微軟選用 OpenAI 或 Anthropic。〈[真話是付費功能](https://mythogenengine.com/docs/TechNotes/%E7%9C%9F%E8%A9%B1%E6%98%AF%E4%BB%98%E8%B2%BB%E5%8A%9F%E8%83%BD%EF%BC%9AAI%20%E5%AE%9A%E5%83%B9%E7%B5%90%E6%A7%8B%E5%A6%82%E4%BD%95%E6%B1%BA%E5%AE%9A%E7%9C%9F%E7%9B%B8%E7%9A%84%E5%88%86%E9%85%8D)〉寫過個人用戶的版本：用哪一層，就決定拿到哪一種答案。放到公司裡，公司買的是哪一層，員工就從哪一層開始；判斷力強的人，會自己付錢往上一層。

**遲來的強 AI 追不回。** 公司現在才給員工更強的 AI，追不回已經在私人帳戶累積了一兩年的對話、筆記和試錯紀錄。模型可以換，脈絡（context）的擁有權換不了。員工把私人筆記搬進公司系統，等於把自己的價值公開。較可能的結果是：公司的 AI 用來處理見得光的工作，判斷繼續留在暗帳。這也是推論。

**量不到，也回不去。** 計算 AI 的回報，需要一個沒有 AI 的基準。如果員工兩三年前已經在私下使用，公司今天看到的「正常效率」本身已經包含了暗帳。乾淨的「以前」已經不存在。

## 三、看得穿的人為什麼不出聲

**系統是為人的速度設計的。** 一個 agent 即使只幫你處理自己的工作，也會以機器速度查詢、出錯就重試、半夜照跑。在公司系統看來，它和爬蟲或攻擊沒有分別：舊系統負荷不了，保安監控會響，按用量收費的軟件帳單會變。微軟停機時，大量自動化工具和 AI agent 不斷重試，令排隊流量越積越多；微軟自己的修補清單裡，「重試與退避」沒有日期。連微軟也未處理好機器速度的流量，一般公司的內部系統更未準備好。所以公司一邊鼓勵員工用 AI，一邊用層層審批擋住真正能省時間的自動化。

**說出來對自己沒有好處。** 你做了一個 bot，就證明這份工作可以少一個人。管理層可以拿去做裁員的依據，同事會把你當成威脅，在背後指指點點，或者暗中拖你下水。最理性的做法是做了不說。在擴張中的公司，做出 bot 可能是升職的理由；在收縮、內鬥的公司，它只會成為裁員名單的參考。

**研究支持這個機制。** 南韓一項在三個時間點追蹤員工的研究發現，AI 引起的職位不安感與「知識隱藏」行為正相關（[Journal of Innovation & Knowledge](https://www.elsevier.es/en-revista-journal-innovation-knowledge-376-articulo-how-artificial-intelligence-induced-job-insecurity-S2444569X2400129X)）。另一項追蹤中國知識密集型企業 348 名員工的研究，結果相近：與 AI 協作會提高職位不安感，職位不安感又助長知識隱藏（[Behavioral Sciences](https://www.mdpi.com/2076-328X/16/1/13)）。研究證明了「怕就會收起來」；收起來的效率有多少，沒有人量得到。

**最難察覺的，是寫了但和實際不同的文件。** 不寫，一眼就看到缺口；寫了但不同，格式齊全、審批通過，要等有人照著做出錯才會發現。以前新人照文件做不成，會回頭問資深同事，資深同事的位置因此保住。AI 不能問資深同事，只讀得到寫下來的東西。照著錯的文件做，AI 必然出錯，而結論通常是「AI 不行」。〈[怪物變成座位](https://mythogenengine.com/docs/chaos-series/the-monster-becomes-a-seat)〉寫過同一種手法：要求新方案跟舊系統的時序，令它必然失敗，再用失敗證明新方案錯。現在被證明「錯」的，換成了 AI。

## 四、懂得做的人多數留在外面，拍板的人離實作太遠

我認識的、懂得帶企業做 AI 轉型的朋友，十個有十個想做顧問。這是我身邊的觀察，樣本不大；大企業花大錢建立內部 AI 團隊的例子也確實存在。但在高層不撐、靠一兩個人推動轉型的公司，這個選擇算得出來。進公司做，知識一次交出去，交完可以被取代；轉型失敗要負責；還要面對表面支持、暗中拖延的人。做顧問，同一套知識可以賣給十間公司，做完就走。顧問也有代價，收入不穩，客要自己找；但兩邊放在一起比，留在外面的誘因明顯較大。

外部合作的成功率看起來也比較高。MIT 的報告提到，向外部供應商購買或與外部夥伴合作的項目，成功率約 67%（[BankInfoSecurity](https://www.bankinfosecurity.com/most-ai-pilots-never-take-flight-a-29361)）。我認為這個數字有一部分來自選擇偏差，這是推論。談不攏、做不到的案子，供應商和顧問多半不會接；老闆肯花錢外判，代表已經算過數、願意撐。內部試點沒有這兩重篩選，老闆一句「大家試試 AI」就開了，沒有預算、沒有人負責，失敗在預期之內。兩者比較的，可能是兩批一開始就不同的項目。如果這個解釋成立，成敗很大程度取決於老闆有沒有真心撐，由誰來做反而是其次。

當「進企業做 AI 轉型吃力不討好」成為圈內的共識，肯進去的人會更少。這會形成一個循環：肯進去的人越少，內部越做不成；內部越做不成，肯進去的人更少。長遠的後果是推論：企業裡學會怎樣做 AI 轉型的人會越來越少。顧問做完就走，下一代主管沒有親手做過的經驗。〈[產品還在，學徒沒了](https://mythogenengine.com/docs/notes/apprentice-gone)〉寫過餐廳的版本：菜照樣出，學徒沒了。在企業裡，是由養師傅變成請師傅。請得起就有，請不起就沒有。

拍板的人是另一個問題。技術線的上限其實可以很高，但要磨很長時間；轉做 PM、DM、學管理，或者把自己包裝成專家，則是快得多的捷徑。像我這樣在技術線磨了十幾年才爬上去的人，回頭計數，性價比完全不值得。所以肯認真學的人越來越少；當包裝成專家成為市場的主流，願意包裝的人只會更多。我見過的情況是，坐上拍板位置的，不少是走了捷徑的人，離實作越來越遠；就算當中有人曾經是很好的工程師，這兩三年 AI 的變化，他們也未必親手做過。第二節說過，只用公司 AI 的人，不知道 AI 現在能做到什麼程度；拍板的人如果也只用公司的 AI，就更難判斷。判斷不了 AI 做出來的東西對不對，也判斷不了顧問說的有多真，最容易依靠的就是看得見的東西：簡報漂不漂亮、名頭響不響、有沒有「AI」兩個字。

捷徑划算，不只因為快，還因為有兩樣本事撐著：甚麼任務都敢接，出了事懂得推。敢接不可能的任務，是因為知道出問題時可以推回給做的人；交出來的東西只要達到原型的標準就算完成，剩下的問題之後再想辦法遮掩。AI 令這種做法更快：一個晚上就能拼出可以演示的東西，先承諾、先交付、先食頭啖湯，賺到的錢足夠之後再請人收拾。理論上，這樣累積下去遲早出事；實際上很多時候並沒有出事，因為只要視線轉移了，隱藏的問題就不再是問題。我見過的情況是，坐火車上了位的人很少再落回去，也很少見到報應。這是我的觀察，不是每間公司都一樣；但在這樣的文化裡，肯慢慢磨底層技術的人自然越來越少。

隱藏的問題可以被接受多久，微軟這次也是一例。據 Reuters 看到的內部備忘錄，出事的元件累積了「大約十年份可接受的故障」，到這次才一次過爆發（[PBX Science 整理](https://pbxscience.com/?p=26150)）。這不代表當中有人推卸責任，但說明了一個系統可以帶著已知的毛病運作多年，沒有人需要為此負責，直到出事為止。

門面有需求，就有人供應。Gartner 把這種現象稱為「agent washing」：把現有的 AI 助手、RPA、聊天機器人重新包裝成 agentic AI。它估計在數以千計的 agentic AI 供應商之中，名副其實的只有約 130 家（[Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)）。

內部專家的包裝也會升級。在我見過的公司裡，舊系統的持有者很少公開反對 AI。他們公開支持、暗中拖延、爭著帶頭，最後成為「AI 轉型負責人」，用 AI 的名義鞏固自己的位置。這是我見過的情況，未必每間公司都一樣。

## 五、給企業主：答不出的問題，就是風險所在

這一節不給建議。前面幾節說的是結構，結構不會因為老闆問對幾條問題就改變。

**先說最難的一條：員工用 AI 省下的時間，會不會還給員工？** AI 推出以來，很多公司的說法都是：自動化省下時間，讓員工專注探索和研發，工作和生活也更平衡。我見過的情況卻是，做探索、做研發的人，往往是第一批被裁的。公開的例子也有：Meta 在 2025 年 10 月裁減 AI 部門約 600 人，據《紐約時報》報道，裁員主要集中在做基礎研究的 FAIR 團隊，負責新一代模型的 TBD Lab 則不受影響（[SlashGear 整理](https://www.slashgear.com/2012781/meta-october-2025-ai-layoffs/)）。論壇和社交平台上類似的說法很多，只是統計量不到。原因之一是，做探索的人不一定叫「研發」：〈[會開發 AI 的人被裁，會推廣 AI 的人留下](https://mythogenengine.com/docs/notes/ai-title-game)〉寫過，裁員數據按職稱分類，掛 IT 職稱、在內部做 AI 工具的人被裁，只會算成一般的節省成本；研發部門的人數照樣可以在增加。員工判斷的依據，是公司過去裁走了誰，口號沒有份量。看過這些之後，我接觸過的人私下的結論多半是：只能繼續內捲，繼續保住自己的位置。所以問員工用什麼 AI、省了多少時間，得到的只會是見得光的答案。這筆信任已經用掉了，開一次會、作一次承諾，補不回來。

下面幾條，多數企業主答不出來。答不出來的地方，就是明帳照不到的風險。

1. **公司的判斷層在哪裡？** 關鍵的架構判斷、排錯經驗、繞過舊問題的方法，在公司的系統裡，還是在某個人的私人 AI 對話裡？那個人離職的那天，你會失去什麼？
2. **公司裡有誰判斷得了 AI 和顧問的產出？** 如果沒有，你付的錢買到多少實質、多少門面，你也分不出來。
3. **你的文件和實際一致嗎？** AI 只讀得到寫下來的東西。文件和實際不一致，AI 轉型失敗時，你會以為是 AI 的問題。能告訴你文件哪裡不對的人，正是第三節說的、沒有理由出聲的那些人。
4. **你的系統頂得住機器速度嗎？** 微軟停機時，自動化工具不斷重試，令復原拖長。內部系統有沒有限流、重試和退避的設計，是技術問題，問得到答案；前面三條，問了也未必有人如實回答。

## 六、給投資者：三個要打折看的數字

以下是分析，不構成投資建議。

1. **公司公布的 AI 採用率和成效。** 量得到的是明帳。採用率高而成效低，可能是暗帳在運作；成效高，也可能只是把員工私下的效率算進了官方工具。外人分不出來。微軟自己就給了一個例子：10 月底公布季度業績時，它說 Copilot 的每日活躍用戶比去年同期多五倍，卻沒有說有多少人付費（[The Next Web 引述 CNBC](https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365)）。但自 2025 年 9 月起，Copilot Chat 已內建在 Word、Excel、PowerPoint、Outlook 等應用裡（[@IT](https://atmarkit.itmedia.co.jp/ait/spv/2512/24/news064.html)），活躍數字說明有人打開過，說明不了做了什麼工作。綑綁會推高活躍數字，這是推論。監管機構也已經開始追究誇大的 AI 說法：美國證券交易委員會（SEC）在 2024 年 3 月，以對使用 AI 作出虛假及誤導陳述為由，與兩家投資顧問公司達成和解，罰款合共 40 萬美元（[SEC](https://www.sec.gov/newsroom/press-releases/2024-36)）。這兩宗的對象是投資顧問，與一般上市公司的披露不完全相同，但方向很清楚。
2. **歸咎於 AI 的裁員。** 人力顧問公司 Challenger, Gray & Christmas 統計，2025 年美國有超過 5.4 萬宗裁員提到 AI（[HRD](https://www.hcamag.com/ca/specialization/transformation/us-firms-accused-of-aiwashing-job-cuts/564890)）。有專家認為其中不少是「AI-washing」，真正原因可能是疫情期間過度招聘、達不到財務目標等（[Entrepreneur](https://www.entrepreneur.com/business-news/companies-may-be-lying-about-why-theyre-laying-you-off/502360)）。以 AI 為名裁員，不代表 AI 已經接手那些工作；如果撐住工作的是員工的暗帳，人一走，能力也跟著走。最後這一點是推論。
3. **建在舊依賴上的 AI 收入。** 上一篇寫過，Copilot 跟 Exchange、Teams 一起停；它是在既有席位上加購的一層，沒有自己的地基。停機的損失幾乎全落在客戶身上，微軟付的是合約上的服務費抵扣。12 月 1 日，微軟商業業務 CEO Judson Althoff 表示，這筆抵扣會令本季 Microsoft 365 商業雲的收入增長少 1 至 2 個百分點，CNBC 估算約 2 億至 5 億美元（[Techzine](https://www.techzine.eu/news/security/146218/microsoft-recoups-costs-of-major-365-outage-in-13-hours/)）。這是算得出的明帳；客戶損失的工時、沒送到的郵件，不在任何人的帳上，客戶短期也走不了，所以收入的底盤沒有動。但賣出的席位，不代表真的有人在用：Amgen 買了 Copilot，員工做研究和摘要時卻偏好用別的工具。席位數是明帳，實際用了多少，外人看不到。

## 七、沉默也有兩種

上一篇第八節，我刻意不寫利用微軟那些缺口的攻擊細節。那也是知道但不說。分別在於沉默保護的是誰：那裡不寫，是為了不降低攻擊的門檻，保護的是其他人；公司裡裝作不知道，保護的是自己的位置。這篇談的是後一種。

## 結語：等危機，或者等外人

包裝很少由內部拆穿。拆穿它的，通常是外力：一次事故，像這次微軟停機；一次收購前的盡職審查，外人逐項核對；或者一個只看數字的財務型老闆，一刀切下去，不管誰是真專家。最後一種最諷刺，它本意沒有要拆穿誰，門面和真實力卻一起被切掉。

對企業主，等危機的代價是：危機來的時候，看得懂問題的人可能已經不在公司。對投資者，等危機的代價是：危機之前，所有 AI 數字看起來都很好。

2027 年 1 月，我會核對微軟有沒有公開確認第四季的修補。那會說明一件事：危機拆穿之後，結構被修好了，還是大家再一次裝作不知道。

## 更新紀錄

- 2026 年 12 月 9 日：首次發佈。

## 資料來源

**微軟停機**

- [〈微軟 365 停了近一日，修補要到 2027 年：事故報告沒有說的風險〉](https://mythogenengine.com/docs/notes/microsoft-365-outage-risks)
- [365Fanatic：最終報告整理](https://www.365fanatic.com/m365-outage-12-november-2026/)
- [Reuters（BNN Bloomberg 轉載）：微軟內部備忘錄與 Code Red](https://www.bnnbloomberg.ca/business/company-news/2026/11/24/microsoft-declares-code-red-after-historic-outage-internal-memos-show-reuters-exclusive/)
- [Techzine：Althoff 談停機對收入增長的影響（引述 CNBC）](https://www.techzine.eu/news/security/146218/microsoft-recoups-costs-of-major-365-outage-in-13-hours/)
- [Stock Analysis：6 萬人自願離職方案的截止日與預計接受比例（引述 CNBC）](https://stockanalysis.com/news/microsoft-buyout-offer-deadline-60000-employees/)
- [The Register：自願離職方案與較早的自願退休計劃](https://theregister.com/cxo/2026/10/26/microsoft-offers-parachutes-to-60k-employees-if-they-jump-by-the-end-of-the-year/5305538)

**企業 AI 的明帳與暗帳**

- [Fortune：MIT 報告，95% 生成式 AI 試點沒有回報](https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html)
- [Fortune：「影子 AI 經濟」，40% 公司有正式訂閱、超過 90% 公司的員工用私人工具](https://finance.yahoo.com/news/shadow-ai-economy-booming-workers-120000551.html)
- [Fortune：私人工具與企業工具的循環](https://www.aol.com/finance/shadow-ai-economy-booming-workers-120000329.html)
- [BankInfoSecurity：外部合作成功率約 67%](https://www.bankinfosecurity.com/most-ai-pilots-never-take-flight-a-29361)
- [Bloomberg Law：Amgen 與 Copilot](https://news.bloomberglaw.com/legal-ops-and-tech/openai-is-nabbing-microsoft-customers-fueling-partners-rivalry)
- [The Next Web：Copilot 每日活躍用戶增長五倍（引述 CNBC）](https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365)
- [CNBC：蘇萊曼談刻意落後最前沿的模型策略](https://nbcsandiego.com/news/business/money-report/microsoft-ai-chief-suleyman-sees-advantage-in-building-models-3-or-6-months-behind/3795878)

**知識隱藏**

- [Kim & Kim：How artificial intelligence-induced job insecurity shapes knowledge dynamics](https://www.elsevier.es/en-revista-journal-innovation-knowledge-376-articulo-how-artificial-intelligence-induced-job-insecurity-S2444569X2400129X)
- [From Synergy to Strain: Exploring the Psychological Mechanisms Linking Employee–AI Collaboration and Knowledge Hiding](https://www.mdpi.com/2076-328X/16/1/13)

**AI-washing**

- [Gartner：agent washing 與 agentic AI 項目取消預測](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [SEC：處罰兩家誤導 AI 使用的投資顧問公司](https://www.sec.gov/newsroom/press-releases/2024-36)
- [HRD：Challenger 統計，2025 年提到 AI 的裁員](https://www.hcamag.com/ca/specialization/transformation/us-firms-accused-of-aiwashing-job-cuts/564890)
- [Entrepreneur：AI-washing 裁員](https://www.entrepreneur.com/business-news/companies-may-be-lying-about-why-theyre-laying-you-off/502360)
