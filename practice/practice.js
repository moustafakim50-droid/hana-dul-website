/* Hana Dul · lesson practice pages: 🎧 listen · 🎤 speak · ✍️ test */
(() => {
const LESSON = +document.body.dataset.lesson;
const el = id => document.getElementById(id);
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const syl = (c, v) => String.fromCharCode(0xAC00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28);
const K = t => ({ t, ko: 1 });
const A = (t, r) => ({ t, r });
const L = (say, opts, a, hint, tip) => ({ type: "listen", say, opts: opts.map(K), a, hint, tip });
const LM = (say, opts, a, hint, tip) => ({ type: "listen", meaning: 1, say, opts: opts.map(t => A(t)), a, hint, tip });
const SP = (ko, ar, r, tip, accept, emo) => ({ type: "speak", ko, ar, r, tip, accept: accept || [ko], emo });

const DATA = {
 0: {
  listen: [
   LM("안녕하세요", ["أهلاً / إزيك", "مخرج", "اللغة الكورية"], 0, "안녕하세요", "안녕하세요 = أهلاً، أشهر كلمة في الكوري 👋"),
   LM("출구", ["مخرج", "أهلاً", "الهانغول"], 0, "출구", "출구 = مخرج، هتلاقيها على يافطات المترو."),
   LM("한글", ["الهانغول (الحروف الكورية)", "مخرج", "أهلاً"], 0, "한글", "한글 = الهانغول، اسم الحروف الكورية."),
   LM("한국어", ["اللغة الكورية", "الهانغول", "مخرج"], 0, "한국어", "한국어 = اللغة الكورية.")
  ],
  speak: [
   SP("안녕하세요", "أنّيونغ هاسيو", "annyeonghaseyo", "قولها بهدوء ومن غير ما تضغط على أي مقطع."),
   SP("한글", "هانغول", "hangeul", "اسم الحروف اللي هتتعلمها."),
   SP("출구", "تشول-جو", "chulgu", "لو تايه في المترو دوّر عليها!")
  ],
  test: [
   { type: "choice", q: "الملك سيجونغ عمل الهانغول سنة كام؟", emo: "👑", opts: [A("1443"), A("1910"), A("1600"), A("1950")], a: 0, tip: "سنة 1443 الملك سيجونغ عمل حروف جديدة عشان أي حد يقدر يتعلم بسهولة." },
   { type: "choice", q: "قبل الهانغول، الكوريين كانوا بيكتبوا بإيه؟", big: "漢字", opts: [A("بالحروف الصينية"), A("بالحروف اللاتيني"), A("بالحروف اليابانية"), A("مكانوش بيكتبوا")], a: 0, tip: "كانوا بيكتبوا بالحروف الصيني «한자»، وكانت صعبة جداً." },
   { type: "choice", q: "الكوري بيتكتب من أنهي اتجاه؟", big: "안녕하세요", word: 1, opts: [A("من الشمال لليمين ➡️"), A("من اليمين للشمال ⬅️"), A("من فوق لتحت ⬇️")], a: 0, tip: "عكس العربي: الكوري بيتقري من الشمال لليمين." },
   { type: "choice", q: "الهانغول فيه كام حرف أساسي؟", emo: "🔢", opts: [A("24 حرف"), A("28 حرف"), A("50 حرف"), A("14 حرف")], a: 0, tip: "14 حرف ساكن + 10 حروف متحركة = 24 بس!" },
   { type: "choice", q: "الحروف الساكنة شكلها متاخد من إيه؟", emo: "👄", opts: [A("شكل البق واللسان"), A("شكل الحيوانات"), A("الحروف الصيني"), A("ملهاش معنى")], a: 0, tip: "شكل الحرف = شكل البق واللسان وانت بتنطقه." },
   { type: "choice", q: "يوم الهانغول في كوريا إمتى؟", emo: "📅", opts: [A("9 أكتوبر"), A("1 يناير"), A("25 ديسمبر"), A("14 فبراير")], a: 0, tip: "كل سنة يوم 9 أكتوبر كوريا بتحتفل بـ «한글날»." },
   { type: "match", q: "وصّل كل كلمة بمعناها", pairs: [["한글", "الهانغول"], ["한국어", "اللغة الكورية"], ["안녕하세요", "أهلاً / إزيك"], ["출구", "مخرج"]], tip: "برافو! كده عرفت أول 4 كلمات." }
  ]
 },
 1: {
  listen: [
   L("아", ["아", "어", "오"], 0, "آ · a", "아 = «آ»."),
   L("오", ["아", "어", "오"], 2, "أو · o", "오 = «أو» زي «يوم»."),
   L("어", ["오", "어", "아"], 1, "أو مفتوحة · eo", "어: بُق مفتوح من غير ما تدوّر شفايفك."),
   LM("오", ["خمسة", "اتنين", "آه!"], 0, "오", "오 = خمسة ✋"),
   L("오", ["어", "오", "아"], 1, "أو · o", "ركّز: 오 الشفايف مدوّرة، 어 البق مفتوح.")
  ],
  speak: [
   SP("아", "آ", "a", "افتح بقك على الآخر: «آ»."),
   SP("어", "أو مفتوحة", "eo", "افتح بقك كأنك هتقول «أ» من غير ما تدوّر شفايفك.", ["어", "얼", "업"]),
   SP("오", "أو", "o", "دوّر شفايفك: «أو».", ["오", "5", "오오"], "✋")
  ],
  test: [
   { type: "choice", q: "الكوري بيتكتب إزاي؟", emo: "🧩", opts: [A("في مربعات، كل مربع = مقطع"), A("حروف ورا بعض زي العربي"), A("رسومات زي الصيني")], a: 0, tip: "كل مربع فيه مقطع واحد، مكوّن من حرفين أو تلاتة." },
   { type: "choice", q: "الدايرة ㅇ في أول المقطع صوتها إيه؟", big: "ㅇ", opts: [A("ولا حاجة، ساكتة 🤫"), A("ن", "n"), A("م", "m"), A("أو", "o")], a: 0, tip: "ㅇ في أول المقطع مالهاش صوت، وظيفتها تمسك المكان بس." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅏ", say: "아", opts: [A("آ", "a"), A("أو", "o"), A("أو مفتوحة", "eo")], a: 0, tip: "ㅏ = «آ». خط واقف وصغير ناحية اليمين." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅓ", say: "어", opts: [A("أو مفتوحة", "eo"), A("آ", "a"), A("أو", "o")], a: 0, tip: "ㅓ صوت مفيش زيه في العربي." },
   { type: "build", q: "ركّب المقطع ده", target: "아", label: "آ · a", tiles: ["ㅇ", "ㅏ", "ㅓ", "ㅗ"], tip: "ㅇ (ساكتة) + ㅏ = 아. الحرف الواقف بيتحط جنب ㅇ." },
   { type: "choice", q: "ㅗ نايم… بيتحط فين في المقطع؟", big: "ㅗ", say: "오", opts: [A("تحت الـ ㅇ ⬇️"), A("جنب الـ ㅇ ➡️"), A("فوق الـ ㅇ ⬆️")], a: 0, tip: "الواقفين (ㅏ ㅓ) جنب، والنايم (ㅗ) تحت." },
   { type: "choice", q: "الكلمة دي معناها إيه؟", big: "오", emo: "✋", opts: [A("خمسة"), A("اتنين"), A("آه!"), A("طفل")], a: 0, tip: "오 = خمسة. أول كلمة كورية حقيقية ليك!" },
   { type: "build", q: "ركّب المقطع ده", target: "오", label: "أو · o", tiles: ["ㅇ", "ㅏ", "ㅓ", "ㅗ"], tip: "ㅇ + ㅗ = 오. النايم بيتحط تحت." },
   { type: "match", q: "وصّل كل مقطع بصوته", pairs: [["아", "آ · a"], ["어", "أو مفتوحة · eo"], ["오", "أو · o"]], tip: "دول أول 3 حروف متحركة: ㅏ ㅓ ㅗ." }
  ]
 },
 2: {
  listen: [
   L("우", ["오", "우", "으"], 1, "أوو · u", "우: ㅜ الصغير نازل لتحت."),
   L("으", ["으", "우", "이"], 0, "إ بابتسامة · eu", "으: ابتسامة وسنانك قريبة."),
   L("이", ["어", "으", "이"], 2, "إي · i", "이 = «إي»."),
   L("오", ["우", "오", "으"], 1, "أو · o", "오 vs 우: أكتر اتنين بيتلخبطوا!"),
   LM("오이", ["خيار", "طفل", "اتنين"], 0, "오이", "오이 = خيار 🥒"),
   LM("아이", ["طفل", "خيار", "خمسة"], 0, "아이", "아이 = طفل 👶")
  ],
  speak: [
   SP("우", "أوو", "u", "شفايفك لقدام كأنك بتصفّر.", ["우", "후"]),
   SP("으", "إ بابتسامة", "eu", "ابتسم وسنانك قريبة من بعض.", ["으", "음", "은"]),
   SP("이", "إي", "i", "زي «فيل».", ["이", "2", "이이"]),
   SP("오이", "أو-إي", "oi", "خيار 🥒 — قول المقطعين ورا بعض.", ["오이"], "🥒"),
   SP("아이", "آ-إي", "ai", "طفل 👶", ["아이", "애", "아이아이"], "👶")
  ],
  test: [
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅜ", say: "우", opts: [A("أوو بشفايف لقدام", "u"), A("أو", "o"), A("إي", "i")], a: 0, tip: "ㅜ = «أوو» زي «نور»." },
   { type: "choice", q: "أنهي واحد الخط الصغير فيه طالع لفوق؟", opts: [K("오"), K("우"), K("으")], a: 0, tip: "오: الصغير طالع لفوق ⬆️ — 우: نازل لتحت ⬇️." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅡ", say: "으", opts: [A("إ بابتسامة", "eu"), A("أوو", "u"), A("آ", "a")], a: 0, tip: "ㅡ: ابتسامة صغيرة من غير ما تدوّر شفايفك." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅣ", say: "이", opts: [A("إي", "i"), A("إ بابتسامة", "eu"), A("أو مفتوحة", "eo")], a: 0, tip: "ㅣ = «إي». خط واحد واقف." },
   { type: "choice", q: "الكلمة دي معناها إيه؟", big: "오이", word: 1, emo: "🥒", opts: [A("خيار"), A("طفل"), A("اتنين"), A("خمسة")], a: 0, tip: "오이 = خيار 🥒" },
   { type: "build", q: "ركّب المقطع ده", target: "우", label: "أوو · u", tiles: ["ㅇ", "ㅗ", "ㅜ", "ㅡ"], tip: "ㅇ + ㅜ = 우." },
   { type: "choice", q: "الكلمة دي معناها إيه؟", big: "아이", word: 1, emo: "👶", opts: [A("طفل"), A("خيار"), A("خمسة"), A("آه!")], a: 0, tip: "아이 = طفل 👶" },
   { type: "order", q: "رتّب المقاطع واكتب «خيار»", emo: "🥒", word: ["오", "이"], tiles: ["오", "이", "우", "아"], tip: "오 + 이 = 오이" },
   { type: "choice", q: "أنهي حرف مالوش زي في العربي؟", opts: [K("ㅡ"), K("ㅣ"), K("ㅏ"), K("ㅗ")], a: 0, tip: "ㅡ (وكمان ㅓ) مالهمش صوت شبههم في العربي." },
   { type: "match", q: "وصّل كل مقطع بصوته", pairs: [["오", "أو · o"], ["우", "أوو · u"], ["으", "إ بابتسامة · eu"], ["이", "إي · i"]], tip: "كده عرفت الست حروف المتحركة الأساسية 🎉" }
  ]
 },
 3: {
  listen: [
   L("가", ["가", "나", "다"], 0, "جا · ga", "ㄱ = جيم مصري / ك."),
   L("다", ["나", "다", "라"], 1, "دا · da", "ㄷ = ㄴ + خط فوق."),
   L("라", ["다", "나", "라"], 2, "را · ra", "ㄹ راء خفيفة جداً."),
   L("마", ["마", "바", "사"], 0, "ما · ma", "ㅁ = م."),
   L("바", ["마", "바", "다"], 1, "با · ba", "ㅂ = ب."),
   LM("나무", ["شجرة", "بيبي", "بحر"], 0, "나무", "나무 = شجرة 🌳"),
   LM("바다", ["بحر", "شجرة", "بيبي"], 0, "바다", "바다 = بحر 🌊")
  ],
  speak: [
   SP("가나다라", "جا نا دا را", "ga na da ra", "قولها زي الأغنية!", ["가나다라", "가나다 라"]),
   SP("마바사", "ما با سا", "ma ba sa", "شفايف، شفايف، سنان.", ["마바사", "마 바 사"]),
   SP("나무", "نا-مو", "namu", "شجرة 🌳", ["나무"], "🌳"),
   SP("아기", "آ-جي", "agi", "بيبي 🍼", ["아기"], "🍼"),
   SP("바다", "با-دا", "bada", "بحر 🌊", ["바다"], "🌊")
  ],
  test: [
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㄱ", say: "가", opts: [A("جيم مصري / ك", "g/k"), A("ن", "n"), A("د", "d"), A("م", "m")], a: 0, tip: "ㄱ شكل اللسان وهو بيقفل آخر البق." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㄴ", say: "나", opts: [A("ن", "n"), A("ل", "l"), A("ج", "g"), A("س", "s")], a: 0, tip: "ㄴ = النون." },
   { type: "choice", q: "أنهي حرف صوته زي «م»؟", opts: [K("ㅁ"), K("ㅂ"), K("ㄴ")], a: 0, tip: "ㅁ مربع = بق مقفول. ㅂ = «ب»." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㄹ", say: "라", opts: [A("ر خفيفة / ل", "r/l"), A("د", "d"), A("ب", "b"), A("ن", "n")], a: 0, tip: "ㄹ لمسة سريعة باللسان." },
   { type: "build", q: "ركّب المقطع ده", target: "나", label: "نا · na", tiles: ["ㄱ", "ㄴ", "ㄷ", "ㅏ", "ㅓ", "ㅗ"], tip: "ㄴ + ㅏ = 나." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅅ", say: "사", opts: [A("س", "s"), A("ش", "sh"), A("ت", "t"), A("ك", "k")], a: 0, tip: "ㅅ زي سقف البيت 🏠 = «س»." },
   { type: "choice", q: "الكلمة دي معناها إيه؟", big: "나무", word: 1, emo: "🌳", opts: [A("شجرة"), A("بيبي"), A("بحر"), A("خيار")], a: 0, tip: "나무 = شجرة 🌳" },
   { type: "build", q: "ركّب المقطع ده", target: "고", label: "جو · go", tiles: ["ㄱ", "ㄴ", "ㅁ", "ㅏ", "ㅗ", "ㅜ"], tip: "ㄱ + ㅗ = 고." },
   { type: "order", q: "رتّب المقاطع واكتب «شجرة»", emo: "🌳", word: ["나", "무"], tiles: ["무", "나", "마", "모"], tip: "나 + 무 = 나무" },
   { type: "choice", q: "الكلمة دي معناها إيه؟", big: "아기", word: 1, emo: "🍼", opts: [A("بيبي"), A("شجرة"), A("خمسة"), A("بحر")], a: 0, tip: "아기 = بيبي 🍼" },
   { type: "match", q: "وصّل كل حرف بصوته", pairs: [["ㄱ", "g / k"], ["ㄴ", "n"], ["ㄷ", "d / t"], ["ㄹ", "r / l"], ["ㅂ", "b / p"]], tip: "가 나 다 라 마 바 사 — قولها بصوت عالي!" }
  ]
 },
 4: {
  listen: [
   L("카", ["가", "카", "하"], 1, "كا بنَفَس · ka", "카: كاف بنَفَس هوا."),
   L("차", ["자", "차", "사"], 1, "تشا · cha", "차 فيه نَفَس، 자 لأ."),
   L("타", ["다", "타", "라"], 1, "تا بنَفَس · ta", "ㅌ = ㄷ + خط = نَفَس."),
   L("파", ["바", "마", "파"], 2, "پا بنَفَس · pa", "ㅍ = پ بنَفَس."),
   L("하", ["하", "아", "카"], 0, "ها · ha", "ㅎ = هـ."),
   LM("커피", ["قهوة", "بيتزا", "طماطم"], 0, "커피", "커피 = قهوة ☕"),
   LM("토마토", ["طماطم", "قهوة", "بيتزا"], 0, "토마토", "토마토 = طماطم 🍅")
  ],
  speak: [
   SP("하나", "هانا", "hana", "واحد ☝️ — زي اسمنا!", ["하나", "1", "한아"], "☝️"),
   SP("커피", "كو-پي", "keopi", "قهوة ☕ — طلّع نَفَس مع ㅋ و ㅍ.", ["커피", "코피"], "☕"),
   SP("피자", "پي-جا", "pija", "بيتزا 🍕", ["피자"], "🍕"),
   SP("토마토", "تو-ما-تو", "tomato", "طماطم 🍅", ["토마토"], "🍅"),
   SP("차", "تشا", "cha", "شاي/عربية 🍵 — بنَفَس!", ["차", "자"], "🍵")
  ],
  test: [
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅈ", say: "자", opts: [A("ج خفيفة", "j"), A("س", "s"), A("هـ", "h"), A("تش", "ch")], a: 0, tip: "ㅈ زي الجيم بس خفيفة." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅎ", say: "하", opts: [A("هـ", "h"), A("ن", "n"), A("م", "m"), A("ج", "j")], a: 0, tip: "ㅎ = نقطة + خط + دايرة = «هـ»." },
   { type: "choice", q: "أنهي حرف فيه نَفَس؟", opts: [K("ㅋ"), K("ㄱ"), K("ㄴ")], a: 0, tip: "ㅋ = ㄱ + خط زيادة = «نَفَس» 💨" },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅌ", say: "타", opts: [A("ت بنَفَس", "t"), A("د", "d"), A("ر", "r"), A("ب", "b")], a: 0, tip: "ㅌ = ㄷ + خط." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅍ", say: "파", opts: [A("پ بنَفَس", "p"), A("م", "m"), A("ف", "f"), A("ب", "b")], a: 0, tip: "مفيش «ف» في الكوري!" },
   { type: "build", q: "ركّب المقطع ده", target: "하", label: "ها · ha", tiles: ["ㅈ", "ㅎ", "ㅋ", "ㅏ", "ㅗ", "ㅣ"], tip: "ㅎ + ㅏ = 하." },
   { type: "choice", q: "الحرف ده بيتنطق إزاي؟", big: "ㅊ", say: "차", opts: [A("تش بنَفَس", "ch"), A("ج خفيفة", "j"), A("س", "s"), A("ت", "t")], a: 0, tip: "ㅊ = ㅈ + شَرطة فوق." },
   { type: "choice", q: "اقرا… معناها إيه؟", big: "커피", word: 1, opts: [A("☕ قهوة"), A("🍕 بيتزا"), A("🍅 طماطم")], a: 0, tip: "커피 = قهوة ☕" },
   { type: "order", q: "رتّب المقاطع واكتب «بيتزا»", emo: "🍕", word: ["피", "자"], tiles: ["자", "피", "파", "차"], tip: "피 + 자 = 피자" },
   { type: "build", q: "ركّب المقطع ده", target: "차", label: "تشا · cha", tiles: ["ㅈ", "ㅊ", "ㅅ", "ㅏ", "ㅓ", "ㅗ"], tip: "ㅊ + ㅏ = 차" },
   { type: "choice", q: "«하나» معناها إيه؟ (زي اسمنا 😉)", big: "하나", word: 1, emo: "☝️", opts: [A("واحد"), A("اتنين"), A("خمسة"), A("أهلاً")], a: 0, tip: "하나 = واحد، و둘 = اتنين… «هانا دول» = واحد اتنين!" },
   { type: "match", q: "وصّل كل حرف بصوته", pairs: [["ㅈ", "j"], ["ㅊ", "ch"], ["ㅋ", "k"], ["ㅌ", "t"], ["ㅍ", "p"]], tip: "خلصت كل الحروف الساكنة الأساسية 🎉" }
  ]
 }
};
const STAGES = [
 { id: "listen", icon: "🎧", name: "سماع", desc: "اسمع واختار اللي سمعته" },
 { id: "speak", icon: "🎤", name: "نطق", desc: "اسمع بومي وقول ورا" },
 { id: "test", icon: "✍️", name: "اختبر نفسك", desc: "حروف، تركيب مقاطع، وكلمات" }
];
const D = DATA[LESSON];

/* storage */
const KEY = "hanadul-practice-v1";
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
saved[LESSON] = saved[LESSON] || {};
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
let muted = !!saved.muted;

/* audio */
let koVoice = null;
const pickVoice = () => { try { koVoice = speechSynthesis.getVoices().find(v => /^ko/i.test(v.lang)) || null; } catch (e) {} };
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.addEventListener("voiceschanged", pickVoice); }
const canSpeak = () => !!koVoice;
function say(t, slow){
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = "ko-KR"; if (koVoice) u.voice = koVoice; u.rate = slow ? 0.45 : 0.75;
  speechSynthesis.speak(u);
}
let actx = null;
function tone(notes, type){
  if (muted) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach(([f, t0, d]) => {
      const o = actx.createOscillator(), g = actx.createGain(), s = actx.currentTime + t0;
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.18, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
      o.connect(g).connect(actx.destination); o.start(s); o.stop(s + d + 0.05);
    });
  } catch (e) {}
}
const sfx = { ok: () => tone([[660, 0, .12], [990, .1, .22]]), no: () => tone([[220, 0, .18], [180, .12, .25]], "triangle"), win: () => tone([[523, 0, .15], [659, .12, .15], [784, .24, .15], [1046, .36, .4]]) };

/* stage tabs */
const play = el("pr-play");
function renderStages(active){
  const box = el("pr-stages"); box.innerHTML = "";
  STAGES.forEach((st, i) => {
    const best = saved[LESSON][st.id] || 0;
    const b = document.createElement("button"); b.type = "button"; b.className = "pr-stage";
    b.setAttribute("aria-pressed", active === i);
    b.innerHTML = '<span class="ic" aria-hidden="true"></span><span class="tx"><b></b><small></small></span><span class="st" aria-hidden="true"></span>';
    b.querySelector(".ic").textContent = st.icon;
    b.querySelector("b").textContent = (i + 1) + ". " + st.name;
    b.querySelector("small").textContent = st.desc + " · " + D[st.id].length + " أسئلة";
    b.querySelector(".st").innerHTML = best ? "<em>★</em>".repeat(best) + "★".repeat(3 - best) : "★★★";
    b.setAttribute("aria-label", st.name + (best ? "، نجومك " + best + " من 3" : ""));
    b.addEventListener("click", () => start(i));
    box.appendChild(b);
  });
}

/* session */
let S = null;
function start(i){
  const st = STAGES[i], items = D[st.id];
  S = { si: i, st, items, queue: items.map((it, k) => ({ it, k, retry: false })), pos: 0, firstOk: 0, missed: new Set(), combo: 0, t0: Date.now(), done: 0 };
  renderStages(i);
  play.innerHTML =
    '<div class="dr-top"><span class="pr-badge"></span>' +
    '<div class="dr-prog" role="progressbar" aria-label="التقدّم" aria-valuemin="0" aria-valuemax="100"><i id="dr-bar"></i></div>' +
    '<span class="dr-combo" id="dr-combo" hidden></span><span class="dr-count" id="dr-count"></span>' +
    '<button class="dr-ic" type="button" id="dr-mute"></button></div>' +
    '<div class="dr-body" id="dr-body" aria-live="polite"></div><div id="dr-fbwrap"></div>';
  play.querySelector(".pr-badge").textContent = st.icon + " " + st.name;
  const m = el("dr-mute");
  const setM = () => { m.textContent = muted ? "🔇" : "🔊"; m.setAttribute("aria-label", muted ? "شغّل المؤثرات" : "اكتم المؤثرات"); };
  setM(); m.addEventListener("click", () => { muted = !muted; saved.muted = muted; persist(); setM(); });
  next();
}
function progress(){
  const total = S.items.length, pct = Math.round(S.done / total * 100);
  el("dr-bar").style.width = pct + "%"; el("dr-bar").parentNode.setAttribute("aria-valuenow", pct);
  el("dr-count").textContent = Math.min(S.done + 1, total) + " / " + total;
  const c = el("dr-combo"); c.hidden = S.combo < 3; c.textContent = "🔥 " + S.combo + " ورا بعض";
}
const KIND = { choice: "اختار الإجابة", listen: "🎧 اسمع واختار", build: "🧩 ركّب المقطع", order: "🔤 رتّب الكلمة", match: "🔗 وصّل", speak: "🎤 اسمع وقول ورا" };
function next(){
  stopMic();
  el("dr-fbwrap").innerHTML = "";
  if (S.pos >= S.queue.length) return finish();
  progress();
  const cur = S.queue[S.pos], it = cur.it, body = el("dr-body");
  body.innerHTML = "";
  const kind = document.createElement("span"); kind.className = "dr-kind";
  kind.textContent = cur.retry ? "↺ نراجعها تاني" : KIND[it.type];
  body.appendChild(kind);
  const q = document.createElement("div"); q.className = "dr-q"; body.appendChild(q);
  ({ choice: rChoice, listen: rListen, build: rBuild, order: rOrder, match: rMatch, speak: rSpeak })[it.type](it, body, q);
}
function stage(it){
  const st = document.createElement("div"); st.className = "dr-stage";
  if (it.emo) { const e = document.createElement("span"); e.className = "dr-emo"; e.textContent = it.emo; e.setAttribute("aria-hidden", "true"); st.appendChild(e); }
  if (it.big) {
    const b = document.createElement("div"); b.className = "dr-big pop" + (it.word ? " word" : ""); b.textContent = it.big; b.lang = /[가-힣ㄱ-ㅣ]/.test(it.big) ? "ko" : "zh"; st.appendChild(b);
    const sv = it.say || (/[가-힣]/.test(it.big) ? it.big : null);
    if (sv) { const s = document.createElement("button"); s.type = "button"; s.className = "dr-say"; s.textContent = "🔊 اسمع"; s.addEventListener("click", () => say(sv)); st.appendChild(s); }
  }
  return st;
}
function optBtn(o, idx){
  const b = document.createElement("button"); b.type = "button"; b.className = "dr-opt";
  b.innerHTML = '<span class="k" aria-hidden="true">' + (idx + 1) + '</span><span class="m"></span>';
  const m = b.querySelector(".m"); m.textContent = o.t; if (o.ko) { m.className = "ko"; m.lang = "ko"; }
  if (o.r) { const s = document.createElement("small"); s.textContent = o.r; b.appendChild(s); }
  return b;
}
function choiceGrid(it, body, onPick){
  const box = document.createElement("div"); box.className = "dr-opts";
  mix(it.opts.map((o, k) => k)).forEach((k, idx) => {
    const b = optBtn(it.opts[k], idx); b.dataset.k = k;
    b.addEventListener("click", () => {
      const all = [...box.children]; all.forEach(x => x.disabled = true);
      const ok = k === it.a;
      all.forEach(x => { if (+x.dataset.k === it.a) x.classList.add("right"); else if (x !== b) x.classList.add("dim"); });
      if (!ok) b.classList.add("wrong");
      if (onPick) onPick();
      judge(ok, ok ? null : it.opts[it.a]);
    });
    box.appendChild(b);
  });
  body.appendChild(box);
}
function rChoice(it, body, q){ q.textContent = it.q; if (it.big || it.emo) body.appendChild(stage(it)); choiceGrid(it, body); }
function rListen(it, body, q){
  if (!canSpeak()) {
    q.textContent = it.meaning ? "«" + it.hint + "» معناها إيه؟" : "أنهي واحد فيهم بيتنطق «" + it.hint + "»؟";
    const n = document.createElement("p"); n.className = "dr-hint"; n.textContent = "(جهازك مفيهوش صوت كوري، فحوّلنا السؤال لقراءة)"; body.appendChild(n);
    return choiceGrid(it, body, () => say(it.say));
  }
  q.textContent = it.meaning ? "اسمع الكلمة… معناها إيه؟" : "اسمع كويس… أنهي واحد سمعته؟";
  const st = document.createElement("div"); st.className = "dr-stage";
  const big = document.createElement("button"); big.type = "button"; big.className = "dr-say huge"; big.textContent = "🔊"; big.setAttribute("aria-label", "شغّل الصوت");
  big.addEventListener("click", () => say(it.say));
  const slow = document.createElement("button"); slow.type = "button"; slow.className = "dr-say slow"; slow.textContent = "🐢 بالراحة";
  slow.addEventListener("click", () => say(it.say, true));
  st.append(big, slow); body.appendChild(st);
  choiceGrid(it, body);
  setTimeout(() => S && say(it.say), 350);
}
function checkBtn(label){
  const w = el("dr-fbwrap"); w.innerHTML = "";
  const f = document.createElement("div"); f.className = "dr-fb";
  f.innerHTML = '<span class="dr-hint txt"></span><button class="btn" type="button" disabled>اتأكد ✓</button>';
  f.querySelector(".txt").textContent = label; w.appendChild(f);
  return f.querySelector("button");
}
function shake(x){ x.classList.remove("shake"); void x.offsetWidth; x.classList.add("shake"); }
function rBuild(it, body, q){
  q.textContent = it.q + ": «" + it.label + "»";
  const slots = document.createElement("div"); slots.className = "dr-slots";
  const pick = { c: null, v: null };
  const sC = document.createElement("button"), sV = document.createElement("button"), res = document.createElement("div");
  [sC, sV].forEach(s => { s.type = "button"; s.className = "dr-slot"; });
  res.className = "dr-res"; res.lang = "ko"; res.textContent = "?";
  const plus = document.createElement("span"); plus.className = "dr-plus"; plus.textContent = "+";
  const eq = document.createElement("span"); eq.className = "dr-plus"; eq.textContent = "=";
  slots.append(sC, plus, sV, eq, res);
  const tiles = document.createElement("div"); tiles.className = "dr-tiles";
  const chk = checkBtn("اختار حرف ساكن وحرف متحرك");
  const draw = () => {
    sC.innerHTML = pick.c ? "" : "<small>ساكن</small>"; if (pick.c) sC.textContent = pick.c;
    sV.innerHTML = pick.v ? "" : "<small>متحرك</small>"; if (pick.v) sV.textContent = pick.v;
    sC.classList.toggle("on", !!pick.c); sV.classList.toggle("on", !!pick.v);
    res.textContent = pick.c && pick.v ? syl(pick.c, pick.v) : "?";
    if (pick.c && pick.v) { res.classList.remove("pop"); void res.offsetWidth; res.classList.add("pop"); say(res.textContent); }
    chk.disabled = !(pick.c && pick.v);
  };
  mix(it.tiles).forEach(t => {
    const b = document.createElement("button"); b.type = "button"; b.className = "dr-tile"; b.textContent = t; b.lang = "ko";
    b.addEventListener("click", () => { if (CHO.includes(t)) pick.c = t; else pick.v = t; draw(); });
    tiles.appendChild(b);
  });
  sC.addEventListener("click", () => { pick.c = null; draw(); });
  sV.addEventListener("click", () => { pick.v = null; draw(); });
  body.append(slots, tiles); draw();
  chk.addEventListener("click", () => {
    const ok = syl(pick.c, pick.v) === it.target;
    if (!ok) shake(slots);
    [...tiles.children, sC, sV].forEach(x => x.disabled = true);
    judge(ok, ok ? null : { t: it.target, ko: 1 });
  });
}
function rOrder(it, body, q){
  q.textContent = it.q;
  if (it.emo) body.appendChild(stage({ emo: it.emo }));
  const slots = document.createElement("div"); slots.className = "dr-slots";
  const tiles = document.createElement("div"); tiles.className = "dr-tiles";
  const filled = it.word.map(() => null);
  const chk = checkBtn("دوس على المقاطع بالترتيب");
  const draw = () => {
    [...slots.children].forEach((s, k) => { s.textContent = filled[k] ? filled[k].t : ""; s.classList.toggle("on", !!filled[k]); });
    [...tiles.children].forEach(b => b.disabled = filled.some(f => f && f.b === b));
    chk.disabled = filled.some(f => !f);
  };
  it.word.forEach((_, k) => {
    const s = document.createElement("button"); s.type = "button"; s.className = "dr-slot"; s.lang = "ko"; s.setAttribute("aria-label", "خانة " + (k + 1));
    s.addEventListener("click", () => { filled[k] = null; draw(); });
    slots.appendChild(s);
  });
  mix(it.tiles).forEach(t => {
    const b = document.createElement("button"); b.type = "button"; b.className = "dr-tile"; b.textContent = t; b.lang = "ko";
    b.addEventListener("click", () => { const k = filled.indexOf(null); if (k < 0) return; filled[k] = { t, b }; say(t); draw(); });
    tiles.appendChild(b);
  });
  body.append(slots, tiles); draw();
  chk.addEventListener("click", () => {
    const want = it.word.join(""), ok = filled.map(f => f.t).join("") === want;
    say(want); if (!ok) shake(slots);
    [...tiles.children, ...slots.children].forEach(x => x.disabled = true);
    judge(ok, ok ? null : { t: want, ko: 1 });
  });
}
function rMatch(it, body, q){
  q.textContent = it.q;
  const wrap = document.createElement("div"); wrap.className = "dr-match";
  const colK = document.createElement("div"), colA = document.createElement("div");
  colK.className = colA.className = "col";
  let selK = null, selA = null, left = it.pairs.length, slip = false;
  const tryPair = () => {
    if (!selK || !selA) return;
    const kb = selK, ab = selA; selK = selA = null;
    if (kb.dataset.p === ab.dataset.p) {
      [kb, ab].forEach(x => { x.classList.remove("sel"); x.classList.add("gone"); x.disabled = true; });
      sfx.ok(); left--;
      if (!left) setTimeout(() => judge(!slip, null, true), 250);
    } else {
      slip = true; sfx.no();
      [kb, ab].forEach(x => { x.classList.remove("sel"); x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 450); });
    }
  };
  mix(it.pairs.map((p, k) => k)).forEach(k => {
    const b = optBtn({ t: it.pairs[k][0], ko: 1 }, -1); b.querySelector(".k").remove(); b.dataset.p = k;
    b.addEventListener("click", () => { if (selK) selK.classList.remove("sel"); selK = b; b.classList.add("sel"); say(it.pairs[k][0]); tryPair(); });
    colK.appendChild(b);
  });
  mix(it.pairs.map((p, k) => k)).forEach(k => {
    const b = optBtn({ t: it.pairs[k][1] }, -1); b.querySelector(".k").remove(); b.dataset.p = k;
    b.addEventListener("click", () => { if (selA) selA.classList.remove("sel"); selA = b; b.classList.add("sel"); tryPair(); });
    colA.appendChild(b);
  });
  wrap.append(colK, colA); body.appendChild(wrap);
  const n = document.createElement("p"); n.className = "dr-hint"; n.textContent = "دوس على الكوري وبعدين على معناه"; body.appendChild(n);
}

/* 🎤 speaking: speech recognition when the browser has it, otherwise record + compare + self-check */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hasMic = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let mic = null; // { rec, recorder, stream, timer }
const norm = t => (t || "").replace(/[\s.,!?。·~\-]/g, "");
function stopMic(){
  if (!mic) return;
  try { mic.rec && mic.rec.abort(); } catch (e) {}
  try { mic.recorder && mic.recorder.state !== "inactive" && mic.recorder.stop(); } catch (e) {}
  clearTimeout(mic.timer);
  mic = null;
}
function rSpeak(it, body, q){
  q.textContent = "اسمع، وبعدين دوس على المايك وقول ورا بومي";
  const st = document.createElement("div"); st.className = "dr-stage";
  if (it.emo) { const e = document.createElement("span"); e.className = "dr-emo"; e.textContent = it.emo; e.setAttribute("aria-hidden", "true"); st.appendChild(e); }
  const big = document.createElement("div"); big.className = "dr-big pop" + (it.ko.length > 1 ? " word" : ""); big.lang = "ko"; big.textContent = it.ko; st.appendChild(big);
  body.appendChild(st);
  const help = document.createElement("p"); help.className = "pr-pron";
  help.innerHTML = '<b></b> <small dir="ltr"></small>';
  help.querySelector("b").textContent = "بتتنطق: «" + it.ar + "»"; help.querySelector("small").textContent = it.r;
  body.appendChild(help);
  const row = document.createElement("div"); row.className = "pr-speak";
  const hear = document.createElement("button"); hear.type = "button"; hear.className = "dr-say"; hear.textContent = "🔊 اسمع بومي";
  hear.addEventListener("click", () => say(it.ko));
  const slow = document.createElement("button"); slow.type = "button"; slow.className = "dr-say slow"; slow.textContent = "🐢 بالراحة";
  slow.addEventListener("click", () => say(it.ko, true));
  const micB = document.createElement("button"); micB.type = "button"; micB.className = "pr-mic"; micB.innerHTML = '<span aria-hidden="true">🎤</span><b>دوس واتكلم</b>';
  const mine = document.createElement("button"); mine.type = "button"; mine.className = "dr-say slow"; mine.textContent = "🔁 اسمع صوتك"; mine.hidden = true;
  row.append(hear, slow, micB, mine); body.appendChild(row);
  const status = document.createElement("p"); status.className = "pr-status"; status.setAttribute("aria-live", "polite"); body.appendChild(status);
  const self = document.createElement("div"); self.className = "pr-self"; self.hidden = true;
  self.innerHTML = '<p class="dr-hint">قارن صوتك بصوت بومي… قولها كويس؟</p><div><button class="btn" type="button">✅ نطقتها صح</button><button class="btn white" type="button">🔁 لسه محتاج أتمرن</button></div>';
  body.appendChild(self);
  const [yes, no] = self.querySelectorAll("button");
  yes.addEventListener("click", () => { stopMic(); judge(true, null, false, true); });
  no.addEventListener("click", () => { stopMic(); judge(false, null, false, true); });
  let tries = 0, url = null;
  if (!SR && !hasMic) {
    micB.hidden = true; status.textContent = "المتصفح ده مش بيدعم المايك… قولها بصوت عالي 3 مرات، وبعدين قيّم نفسك.";
    self.hidden = false;
  } else if (!SR) {
    status.textContent = "هنسجّل صوتك عشان تقارنه بصوت بومي.";
  }
  const setRec = on => { micB.classList.toggle("on", on); micB.querySelector("b").textContent = on ? "بسمعك… اتكلم" : (tries ? "جرّب تاني" : "دوس واتكلم"); };
  micB.addEventListener("click", async () => {
    if (mic) { stopMic(); setRec(false); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    mic = {};
    const myMic = mic;
    setRec(true); status.textContent = "";
    if (hasMic) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (mic !== myMic) { stream.getTracks().forEach(t => t.stop()); return; }
        const chunks = [], recorder = new MediaRecorder(stream);
        recorder.ondataavailable = e => chunks.push(e.data);
        recorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
          mine.hidden = false;
          if (!SR) { setRec(false); self.hidden = false; status.textContent = "اسمع صوتك وقارنه بصوت بومي 👇"; }
        };
        recorder.start(); myMic.recorder = recorder; myMic.stream = stream;
        myMic.timer = setTimeout(() => { if (recorder.state !== "inactive") recorder.stop(); if (!SR && mic === myMic) mic = null; }, SR ? 6000 : 2500);
      } catch (e) {
        if (!SR) { mic = null; setRec(false); status.textContent = "مقدرناش نوصل للمايك. اسمح للموقع يستخدم المايك، أو قولها بصوت عالي وقيّم نفسك."; self.hidden = false; return; }
      }
    }
    if (SR) {
      const rec = new SR(); rec.lang = "ko-KR"; rec.interimResults = false; rec.maxAlternatives = 5; myMic.rec = rec;
      let got = false;
      rec.onresult = e => {
        got = true;
        const alts = [...e.results[0]].map(a => norm(a.transcript));
        const accept = it.accept.map(norm);
        const ok = alts.some(t => accept.some(a => t === a || (a.length > 1 && t.includes(a))));
        const heard = e.results[0][0].transcript.trim();
        if (ok) { status.textContent = "سمعتك بتقول: «" + heard + "» 👏"; finishMic(); judge(true, null, false, true); }
        else {
          tries++; status.textContent = "سمعتك بتقول: «" + (heard || "…") + "». اسمع بومي تاني وجرّب.";
          sfx.no(); shake(big); finishMic();
          if (tries >= 2) self.hidden = false;
        }
      };
      rec.onerror = e => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") { status.textContent = "المايك مقفول. اسمح للموقع يستخدمه، أو قيّم نطقك بنفسك 👇"; self.hidden = false; }
        else if (e.error === "no-speech") status.textContent = "مسمعتش حاجة… قرّب من المايك وجرّب تاني.";
        else if (e.error !== "aborted") { status.textContent = "حصلت مشكلة في التعرف على الصوت، قيّم نطقك بنفسك 👇"; self.hidden = false; }
      };
      rec.onend = () => { if (mic === myMic && !got) finishMic(); };
      try { rec.start(); } catch (e) { finishMic(); self.hidden = false; }
      function finishMic(){ if (mic === myMic) { try { myMic.recorder && myMic.recorder.state !== "inactive" && myMic.recorder.stop(); } catch (e) {} clearTimeout(myMic.timer); mic = null; } setRec(false); }
    }
  });
  mine.addEventListener("click", () => { if (url) new Audio(url).play().catch(() => {}); });
  setTimeout(() => S && say(it.ko), 350);
}

const OK_LINES = [["잘했어!", "برافو!"], ["최고!", "جامد!"], ["맞아요!", "صح كده!"], ["좋아요!", "حلو أوي!"]];
const NO_LINES = [["아이고!", "قربت!"], ["괜찮아!", "ولا يهمك"], ["다시!", "هنرجعلها تاني"]];
function judge(ok, correct, silent, noRetry){
  const cur = S.queue[S.pos];
  if (ok) { if (!cur.retry && !S.missed.has(cur.k)) S.firstOk++; S.combo++; if (!silent) sfx.ok(); }
  else { S.combo = 0; S.missed.add(cur.k); if (!noRetry) sfx.no(); if (!noRetry || !cur.retry) S.queue.push({ it: cur.it, k: cur.k, retry: true }); }
  if (ok || (noRetry && cur.retry)) S.done++;
  const pool = ok ? OK_LINES : NO_LINES, line = pool[Math.floor(Math.random() * pool.length)];
  const w = el("dr-fbwrap"); w.innerHTML = "";
  const f = document.createElement("div"); f.className = "dr-fb " + (ok ? "ok" : "no");
  f.innerHTML = '<svg class="char" viewBox="0 0 120 120" aria-hidden="true"><use href="#tiger"/></svg><div class="txt"><b><span class="ko" lang="ko" dir="ltr"></span> <span></span></b><p></p></div><button class="btn" type="button"></button>';
  const b = f.querySelector("b");
  b.children[0].textContent = line[0];
  b.children[1].textContent = ok ? line[1] : (correct ? "الإجابة الصح: " + correct.t + (correct.r ? " (" + correct.r + ")" : "") : line[1]);
  f.querySelector("p").textContent = cur.it.tip || "";
  const nb = f.querySelector("button"); nb.textContent = ok ? "كمّل ←" : "تمام، كمّل ←"; if (!ok) nb.classList.add("pink");
  nb.addEventListener("click", () => { S.pos++; next(); });
  w.appendChild(f); progress();
  nb.focus({ preventScroll: true });
}
function finish(){
  const total = S.items.length, acc = S.firstOk / total;
  const stars = acc >= .9 ? 3 : acc >= .7 ? 2 : 1;
  saved[LESSON][S.st.id] = Math.max(saved[LESSON][S.st.id] || 0, stars); persist();
  renderStages(S.si);
  const secs = Math.round((Date.now() - S.t0) / 1000);
  el("dr-bar").style.width = "100%"; el("dr-combo").hidden = true; el("dr-count").textContent = "";
  const nextStage = STAGES.findIndex((s, i) => i > S.si && !saved[LESSON][s.id]);
  const allDone = STAGES.every(s => saved[LESSON][s.id]);
  const msg = stars === 3 ? ["최고!", "انت بطل! 🎉"] : stars === 2 ? ["좋아요!", "حلو أوي! راجع اللي غلطت فيه"] : ["화이팅!", "ولا يهمك… شوف الفيديو تاني وجرّب كمان مرة"];
  const body = el("dr-body"); el("dr-fbwrap").innerHTML = "";
  body.innerHTML = '<div class="dr-end"><svg class="char" viewBox="0 0 120 120" aria-hidden="true"><use href="#tiger"/></svg>' +
    '<h3><span class="ko" lang="ko" dir="ltr"></span> <span></span></h3><div class="dr-bigstars" role="img"></div>' +
    '<div class="dr-stats"><div><strong></strong>صح من أول مرة</div><div><strong></strong>الوقت</div></div>' +
    '<p class="pr-alldone" hidden>🏆 خلّصت التلات مراحل في الدرس ده!</p><div class="dr-actions"></div></div>';
  const end = body.firstChild;
  end.querySelector("h3").children[0].textContent = msg[0];
  end.querySelector("h3").children[1].textContent = S.st.icon + " " + S.st.name + ": " + msg[1];
  const bs = end.querySelector(".dr-bigstars"); bs.innerHTML = "<b>★</b>".repeat(stars) + "★".repeat(3 - stars); bs.setAttribute("aria-label", stars + " نجوم من 3");
  const st = end.querySelectorAll(".dr-stats strong");
  st[0].textContent = Math.round(acc * 100) + "%"; st[1].textContent = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
  end.querySelector(".pr-alldone").hidden = !allDone;
  const acts = end.querySelector(".dr-actions");
  const mk = (txt, cls, fn) => { const b = document.createElement(typeof fn === "string" ? "a" : "button"); b.className = "btn " + cls; b.textContent = txt; if (typeof fn === "string") b.href = fn; else { b.type = "button"; b.addEventListener("click", fn); } acts.appendChild(b); return b; };
  const i = S.si;
  let first;
  if (nextStage >= 0) first = mk("المرحلة اللي بعدها: " + STAGES[nextStage].icon + " " + STAGES[nextStage].name + " ←", "", () => start(nextStage));
  else if (allDone && document.body.dataset.next) first = mk("الدرس اللي بعده ←", "", document.body.dataset.next);
  mk("عيد المرحلة ↺", "white", () => start(i));
  if (first) first.focus({ preventScroll: true });
  sfx.win();
  if (stars >= 2 && !matchMedia("(prefers-reduced-motion: reduce)").matches) confetti();
}
function confetti(){
  const c = document.createElement("div"); c.className = "dr-confetti"; c.setAttribute("aria-hidden", "true");
  const cols = ["#FFD23F", "#FF8FB1", "#5EE0A6", "#C3A8FF", "#BEE5FF", "#FF8A3D"];
  for (let k = 0; k < 60; k++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[k % cols.length]; p.style.animationDelay = Math.random() * .8 + "s"; p.style.animationDuration = 1.6 + Math.random() * 1.4 + "s"; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
}
document.addEventListener("keydown", e => {
  if (!S || e.altKey || e.ctrlKey || e.metaKey) return;
  if (/^[1-6]$/.test(e.key)) { const b = play.querySelectorAll(".dr-opts .dr-opt")[+e.key - 1]; if (b && !b.disabled) { b.click(); e.preventDefault(); } }
});
const startAt = { "#listen": 0, "#speak": 1, "#test": 2 }[location.hash];
el("pr-go").addEventListener("click", () => { start(Math.max(0, STAGES.findIndex(s => !saved[LESSON][s.id]))); el("practice").scrollIntoView({ behavior: "smooth" }); });
renderStages(-1);
start(startAt !== undefined ? startAt : Math.max(0, STAGES.findIndex(s => !saved[LESSON][s.id])));
})();
