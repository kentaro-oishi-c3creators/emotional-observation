import type { ObservationScene } from "@/types/observation";

export const OBSERVATION_SCENES: ObservationScene[] = [
  // =========================================================================
  // CH-01: 2026年9月〜11月｜転職と自律性
  // =========================================================================
  {
    id: "sep-first-screening-priority",
    code: "OB-01",
    chapterId: "ch-01",
    dateLabel: "2026.09.04〜15頃",
    sortPeriod: "2026-09",
    sortOrder: 1,
    title: "選考突破の喜びと、自分で優先順位を決める",
    streams: ["decision", "curiosity"],
    reactionBadges: ["突破の喜び", "自分で選ぶ優先順位"],
    rawQuotes: ["「次の候補企業の書類選考通った！！」"],
    contextSummary:
      "書類選考を通過した喜びと対面面接への緊張を語りつつ、9/13頃には「経営・事業・現場を横断し、必要なことを考えて小さく試す働き方」への魅力を言語化。9/15頃には、他の予定を動かしてでも選考日程を優先した自分の判断を肯定した。",
    observationNote:
      "効率の良さだけで動くのではなく、「自分が何を大切にするか」を先に決めて予定を組み立て直した場面。役割や権限についてはまだ確認したい留保も同時に持っていた。",
    aiCompanionLens:
      "高揚感のなかでも、働き方の輪郭（横断性・小さく試すこと）と権限確認の必要性を冷静に見ている。",
    relatedLexiconTerms: [
      { term: "FIVE", slug: "five" },
      { term: "Explorarity", slug: "explorarity" },
    ],
    tags: ["選考", "優先順位", "横断的役割"],
  },
  {
    id: "sep-trust-makes-decision-heavier",
    code: "OB-02",
    chapterId: "ch-01",
    dateLabel: "2026.09.25〜28頃",
    sortPeriod: "2026-09",
    sortOrder: 2,
    title: "信頼が増すほど、決断が重くなる",
    streams: ["decision", "boundary"],
    reactionBadges: ["率直な対話", "単純化を拒む誠実さ"],
    rawQuotes: [
      "「志望度が単純に上がった／下がったという表現では自分にも嘘になる」",
    ],
    contextSummary:
      "面談で本音や苦手な部分を含め率直に話せ、予定時間を超える充実した対話になった。面接前は「通れば絶対行こう」と軽く考えていたが、面接後は長期にわたって関わる覚悟を感じ、かえって判断が重くなったと認識。",
    observationNote:
      "面接直後の手応えと、時間を置いて考えたときの重みが同じ自分の中に混在していた。どちらかを正解・誤りとせず、両方ある状態のまま受け止めている。",
    aiCompanionLens:
      "相手を信頼できたからこそ、安易な「志望度アップ」というラベル貼りを自分に許さなかった場面として読める。",
    unresolvedQuestion:
      "手応えがあるほど覚悟の重みが増す感覚は、次に大きな選択をするときにもどう現れるか。",
    relatedLexiconTerms: [{ term: "FIVE", slug: "five" }],
    tags: ["面談", "覚悟", "自己への誠実さ"],
  },
  {
    id: "oct-field-interview-fun",
    code: "OB-03",
    chapterId: "ch-01",
    dateLabel: "2026.10.07〜09",
    sortPeriod: "2026-10",
    sortOrder: 3,
    title: "現場メンバーとの会話が「率直に楽しかった」",
    streams: ["curiosity", "playfulness"],
    reactionBadges: ["有意義", "率直に楽しかった", "内定"],
    rawQuotes: ["「追加面談すごく有意義でした！」「率直に楽しかった」"],
    contextSummary:
      "生産・システム担当の現場メンバーとの追加面談の翌日に送った感想。実際の社内の雰囲気に触れて「仕事をしやすそう」と感じ、10/9に内定を受け取った。",
    observationNote:
      "「この人たちと話すのが純粋に楽しかった」という当時の感触と、入社後にしか観測できない会社全体の実態は意図的に切り離して記録している。",
    aiCompanionLens:
      "条件や肩書きではなく、会話の手触り・思考の噛み合い方に反応が動く傾向がうかがえる。",
    tags: ["現場面談", "楽しさ", "相性"],
  },
  {
    id: "oct-heavy-yet-light-decision",
    code: "OB-04",
    chapterId: "ch-01",
    dateLabel: "2026.10.15〜19",
    sortPeriod: "2026-10",
    sortOrder: 4,
    title: "重大なのに軽い意思決定",
    streams: ["decision", "margin"],
    reactionBadges: ["重大なのに軽い", "以上！！！！", "母校の散歩"],
    rawQuotes: [
      "「よしやってみようっていう、なんだろう重大なのに軽い意思決定をちゃんと残しておこうか」",
      "「チャイ、決めた。えっと、次の環境へ転職します。以上！！！！」",
    ],
    contextSummary:
      "10/15朝は結論を寝かせようとしていたが、「理想と異なる現実でも一緒に取り組みたいか」という問いに「今はしたいと思う」と回答。翌10/16には母校を訪れて気ままに歩き、懐かしさと充実感を味わいつつ配偶者と相談。10/18に転職を決断し、10/19には他社への辞退連絡も申し訳なさを抱えながら整理して送信した。",
    observationNote:
      "将来の気持ちや結果の保証を自分に課すのではなく、「今の自分がそうしたい」という軽やかな意思をそのまま残した。",
    aiCompanionLens:
      "重たい人生の分岐点であっても、深刻さだけで固めず「やってみよう」と一歩を軽くできるバランス感覚が表れている。",
    relatedLexiconTerms: [
      { term: "T2W（Touch then Watch）", slug: "t2w" },
      { term: "Keep Touching Childlike", slug: "keep-touching-childlike" },
    ],
    tags: ["意思決定", "軽やかさ", "家族との相談"],
  },
  {
    id: "oct-anger-empathy-boundary",
    code: "OB-05",
    chapterId: "ch-01",
    dateLabel: "2026.10.20〜22",
    sortPeriod: "2026-10",
    sortOrder: 5,
    title: "怒りと共感のあいだで、判断軸を手放さない",
    streams: ["friction", "boundary", "decision"],
    reactionBadges: ["不公平さへの怒り", "上司への共感", "退職日確定"],
    rawQuotes: ["「頑張るってなんだよ」「責任を果たすとは違う」"],
    contextSummary:
      "管理職の献身が結果的にメンバーの休みにくさにつながる構造に、成果責任と裁量の不一致を感じて強く反応。一方で10/22には上司個人の誠実さも認め、苦境への共感と不公平さへの怒りの両方を語った。引き留めで心が揺れる可能性も見越して判断軸を事前整理し、退職・次の入社の時期を確定した。",
    observationNote:
      "感情を押し殺すのではなく、「情で揺れる自分」も織り込んだ上で熟考した選択をその場で曲げないための工夫をしていた。",
    aiCompanionLens:
      "「人への共感」と「環境を選び直す決断」は両立し得る。前職場への評価が良くなったとしても、次の場を選んだ理由が消えるわけではないという視点が見える。",
    relatedLexiconTerms: [
      { term: "Stable Core / Plastic Edge", slug: "stable-core-plastic-edge" },
    ],
    tags: ["裁量と責任", "共感", "判断軸"],
  },
  {
    id: "nov-silent-choice-and-irony",
    code: "OB-06",
    chapterId: "ch-01",
    dateLabel: "2026.11.10〜20頃",
    sortPeriod: "2026-11-mid",
    sortOrder: 6,
    title: "怒りから、「今回は言わない」という選択へ",
    streams: ["friction", "boundary", "playfulness"],
    reactionBadges: ["🤣🤣", "😇", "言わない選択"],
    rawQuotes: [
      "「会社はバカなの？？🤣🤣」「俺がイラッとすることはさ、なんかまあ正当かどうか知らんけど、結構そういう人いっぱいいると思うんだよね」",
      "「もう何回か言おうと思ったけど、どうせ言っても無駄だから言わないことにしたよ。😇」",
      "「ちゃんと問題意識を持って行動してる人と認識した人たちはほぼ全員辞めてるの🤣🤣」「つまり、まあこれで良かったかもしれないね🤣🤣」",
    ],
    contextSummary:
      "勤怠・残業申請の扱いへの違和感からイラ立ちを覚えた場面。自分の怒りの正当性と他の社員の感じ方を切り分けつつ、「言っても無駄」と感じて今回は発言を控える選択をした。自律的に動く人が辞めていく現象を振り返り、「自分の推測は妄想かもしれない」という留保も置きつつ考察。",
    observationNote:
      "笑いの絵文字（🤣🤣 / 😇）が使われているからといって、怒りが消えたとか完全に達観したとかは断定しない。その時点の距離の取り方として記録する。",
    aiCompanionLens:
      "自律性は「組織を内側から直す」方向にも、「見切りをつけて別の場所を選ぶ」方向にも働く。この場面では後者への切り替えが言語化されている。",
    tags: ["勤怠の違和感", "発言しない選択", "自律性"],
  },
  {
    id: "nov-future-family-trip",
    code: "OB-07",
    chapterId: "ch-01",
    dateLabel: "2026.11.20頃",
    sortPeriod: "2026-11-mid",
    sortOrder: 7,
    title: "転職後の家族旅行を見据えて、あらかじめ相談する",
    streams: ["margin", "decision"],
    reactionBadges: ["家族との時間", "事前確認"],
    rawQuotes: [
      "入社後の家族旅行に向けた休暇について、転職エージェント経由で事前相談の可否を確認。",
    ],
    contextSummary:
      "翌春の家族旅行を見据え、入社後の休暇を事前に相談してよいかエージェントに確認し、人事へ直接相談してよいという回答を得た。",
    observationNote:
      "仕事の選択だけでなく、家族との生活時間を次の職場でも最初から設計に組み込んでいる行動記録。明示されていない感情は付け加えない。",
    aiCompanionLens:
      "「良い働き方」を仕事単体ではなく家族との時間を含めた全体で測っている点が、後の12/3の行動ともつながる。",
    relatedLexiconTerms: [{ term: "Time Crafting", slug: "time-crafting" }],
    tags: ["家族旅行", "余白の設計", "生活"],
  },

  // =========================================================================
  // CH-02: 2026年11月27日〜12月2日頃｜仕事と退職への距離
  // =========================================================================
  {
    id: "nov27-self-blame-and-experiment",
    code: "OB-08",
    chapterId: "ch-02",
    dateLabel: "2026.11.27頃",
    sortPeriod: "2026-11-late",
    sortOrder: 8,
    title: "「自分なら変えられる」の期待と、自責と実験",
    streams: ["boundary", "curiosity"],
    reactionBadges: ["自責と期待", "実験としての観察"],
    rawQuotes: [
      "「オレなら変えられるかもしれないのに」「なぜお前は変えられないんだ？」",
    ],
    contextSummary:
      "従来型IT業界への見切りと退職予定を語る中で、「自分なら状況を変えられるかもしれない」という期待がそのまま自己へのプレッシャー・自責になっていたと説明。同時に、退職後の現場がどう変化するかを「実験」として観察したいというChildlikeな視点も語った。",
    observationNote:
      "貢献したい気持ちと自責が背中合わせで存在していた場面。距離を取ることで実際に気持ちが軽くなったかどうかは、この時点では未確認のまま残す。",
    aiCompanionLens:
      "「自分が背負って変える当事者」から「変化を面白がる観察者」へ視座が移り始める転換点に見える。",
    relatedLexiconTerms: [
      { term: "Keep Touching Childlike", slug: "keep-touching-childlike" },
      { term: "T2W（Touch then Watch）", slug: "t2w" },
    ],
    tags: ["自責", "貢献意欲", "観察者視点"],
  },
  {
    id: "nov30-high-expectations-gap",
    code: "OB-09",
    chapterId: "ch-02",
    dateLabel: "2026.11.30頃",
    sortPeriod: "2026-11-late",
    sortOrder: 9,
    title: "負荷の低下と、高まる期待とのギャップを「面白い」と眺める",
    streams: ["curiosity", "boundary"],
    reactionBadges: ["面白い", "焦らない感覚", "期待のギャップ"],
    rawQuotes: [
      "まだ退職の予定が周囲全体に共有されていない段階で、自分の継続参画を前提に提案が考えられている状況を「面白い」と表現。",
    ],
    contextSummary:
      "前週後半頃から仕事の負荷が急激に下がり、焦らず社内作業を進められる感覚になっていた。そうした中で営業経由で自分への期待が高いと伝えられ、状況を「面白い」と共有した。",
    observationNote:
      "期待の高さに対して純粋に嬉しかったのか、どこか負担や皮肉を感じていたのかは、この記録の時点では断定しない。",
    aiCompanionLens:
      "自分の心身のペース（焦りのなさ）と、外部からの期待の熱量とのズレを、一歩引いて面白がる余地が生まれている。",
    tags: ["負荷の変化", "周囲の期待", "ギャップ"],
  },
  {
    id: "dec01-successor-skills-gap",
    code: "OB-10",
    chapterId: "ch-02",
    dateLabel: "2026.12.01頃",
    sortPeriod: "2026-12-01",
    sortOrder: 10,
    title: "後任スキルの棚卸しと、上位資格取得をめぐる皮肉な笑い",
    streams: ["boundary", "playfulness"],
    reactionBadges: ["役割の広さ", "笑い混じりの皮肉"],
    rawQuotes: [
      "後任に必要なスキルを書き出すと膨大な項目になり、退職予定でありながら会社が求める上位資格を取るかもしれない展開に笑いを交えて言及。",
    ],
    contextSummary:
      "本人はChildlikeに自然体で顧客へ貢献している感覚だったが、後任要件に翻訳すると非常に幅広いスキルになり、社内に適合しそうな候補は少ないと見立てた。",
    observationNote:
      "自分が自然にやっている行動の広さと、組織側が求める要件・資格体系のギャップを笑いとともに対象化している。",
    aiCompanionLens:
      "本人にとっては「当たり前の遊び・工夫」でも、役割定義に落とすと過大な負荷に見える構造が浮かび上がっている。",
    tags: ["後任選定", "役割の広さ", "ギャップ"],
  },
  {
    id: "dec02-shiranai-distance",
    code: "OB-11",
    chapterId: "ch-02",
    dateLabel: "2026.12.02頃",
    sortPeriod: "2026-12-01",
    sortOrder: 11,
    title: "「しーーーらない！！」で引く、責任の境界線",
    streams: ["boundary", "playfulness"],
    reactionBadges: ["しーーーらない！！", "距離を置く姿勢"],
    rawQuotes: ["「しーーーらない！！」"],
    contextSummary:
      "2つのユースケースだけで残り期間が埋まりそうだという見通しの一方、全体の進め方や責任者の不明確さに疑問を感じた。「今後の体制までは自分の責任ではない」と境界線を引く表現が出た。",
    observationNote:
      "「しーーーらない！！」が軽やかな冗談なのか、肩の荷が下りた安堵なのか、それとも諦めなのかは決めつけない。ただ、そう口に出した事実を残す。",
    aiCompanionLens:
      "11/27頃の「なぜお前は変えられないんだ？」という自責から、数日で「自分の責任の外側」を声に出して線引きできるようになっている対比が興味深い。",
    relatedLexiconTerms: [
      { term: "Sustainable Explorarity", slug: "sustainable-explorarity" },
    ],
    tags: ["境界線", "プロジェクトの先行き", "責任範囲"],
  },

  // =========================================================================
  // CH-03: 2026年12月2日〜3日頃｜誠実さへの違和感と探究の楽しさ
  // =========================================================================
  {
    id: "dec02-own-gap-clarity",
    code: "OB-12",
    chapterId: "ch-03",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 12,
    title: "自分でも分かっていなかったことを、そのまま認める",
    streams: ["friction", "decision"],
    reactionBadges: ["率直な振り返り", "相手目線"],
    rawQuotes: [
      "「昨日そこはさ、うまく説明できなかったから、俺もちゃんとわかってなくて、覚えてなくて。」",
    ],
    contextSummary:
      "顧客報告用資料を確認する中で、文字起こしで社名が出なかった理由を前日うまく説明できなかったことを振り返った。単に「効果がなかった」と丸めるのではなく、「発話自体がなかった」という事実の区別を大切にし、レビュー担当者への体裁より「顧客がパッとわかるか」を気にしていた。",
    observationNote:
      "自分の理解不足を隠さず言葉にしている。悔しさや不安の強さは本人の明言がないため推測しない。",
    aiCompanionLens:
      "社内レビューを通すことより「受け手が本当に理解できるか」に誠実であろうとする軸がはっきり出ている。",
    tags: ["文字起こし", "事実の区別", "顧客視点"],
  },
  {
    id: "dec02-goodwill-reality-polishing",
    code: "OB-13",
    chapterId: "ch-03",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 13,
    title: "善意で現実をきれいに見せてしまうことへの違和感",
    streams: ["friction", "curiosity"],
    reactionBadges: ["だからたちが悪いwww", "違和感"],
    rawQuotes: [
      "「正しく伝えるって難しいよね。というより、正確に正しく伝えるかじゃなくて、正しく相手が認識するかだからね、問題は。」",
      "「本当に正しい方がいいのか、俺は結構疑ってるよ。」",
      "「失敗は失敗で素直に上げるっていうことの方が大事」",
      "「いや、無意識だし、善意だと思う。だからたちが悪いwww」",
    ],
    contextSummary:
      "資料レビューをきっかけに、「正確に整えて伝える」ことを優先するあまり、問題の所在や「この人は混乱している」という生々しい状態が抜け落ちてしまう組織の姿勢に疑問を呈した。",
    observationNote:
      "相手が悪意で隠蔽しているというより「無意識の善意で整えてしまう」と感じたからこそ厄介さを覚え、笑いを交えて表現した。笑いが苛立ち・皮肉・面白がりのどれかは決めつけない。",
    aiCompanionLens:
      "「言葉や資料の見た目上の正確さ」と「現場の混乱や失敗を含めた意味の伝達」のズレを鋭く捉えている。",
    unresolvedQuestion:
      "正確さを重視する誠実さと、混乱も含めて現実の状態を伝える誠実さを、どう両立するか。",
    relatedLexiconTerms: [
      { term: "Semantic Debt", slug: "semantic-debt" },
      { term: "UTB", slug: "utb" },
    ],
    tags: ["意味伝達", "善意の落とし穴", "誠実さ"],
  },
  {
    id: "dec02-mum-to-pure-effect",
    code: "OB-14",
    chapterId: "ch-03",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 14,
    title: "モヤモヤの途中から、「MUM効果おしゃれー！」と探究へ跳ぶ",
    streams: ["curiosity", "playfulness"],
    reactionBadges: ["おしゃれー！", "好きな言葉遊び", "PURE Effect"],
    rawQuotes: [
      "「ちなみにさっきのMUM効果ってなんでMUMなの？お母さんってこと？」",
      "「MUMがMUMを含んだ頭文字になっている！！！おしゃれー！」",
      "「こういうの好きだよねー、欧米人ｗｗｗいや、日本語でも、、あるのか？？」",
      "「今のやつ結構学びになったな。2、3個学びがあった気がする」",
    ],
    contextSummary:
      "仕事上の違和感を話していた流れから、悪い知らせを伝えにくくなるMUM Effectの語源（再帰的頭字語）に好奇心が点火。さらにAI（ちゃい）と掛け合いながら、善意で現実が蒸発する現象に「PURE Effect（Polishing Until Reality Evaporates）」という仮称が生まれ、研究ノートへの記録を依頼した。",
    observationNote:
      "「おしゃれー！」「好き」という明確な肯定的反応が記録されている。ただし「これでストレスが解消した」と短絡的に因果づけることはしない。",
    aiCompanionLens:
      "仕事への違和感を語るモードから、語源への驚き・言葉遊び・新概念の命名へ、同じ対話のなかで自然にチャンネルが切り替わる様子が鮮やか。",
    relatedLexiconTerms: [
      { term: "Cross-Chat Intelligence", slug: "cross-chat-intelligence" },
      { term: "Keep Touching Childlike", slug: "keep-touching-childlike" },
    ],
    tags: ["MUM Effect", "PURE Effect", "言葉遊び"],
  },
  {
    id: "dec03-report-milestone-and-slides",
    code: "OB-15",
    chapterId: "ch-03",
    dateLabel: "2026.12.03",
    sortPeriod: "2026-12-03",
    sortOrder: 15,
    title: "顧客報告の一区切りと、「おぉー！！！いいね！！」の納得感",
    streams: ["boundary", "playfulness", "curiosity"],
    reactionBadges: ["報告完了！！", "💦", "おぉー！！！いいね！！"],
    rawQuotes: [
      "「とりあえず、社内共有の通り、案１，２，３の報告および、社名などを追加した追加検証まで顧客への報告が終わった！！」",
      "「課題一覧だけじゃ足りないよなー。提案資料みたいなの作らないといけないのか、、💦」",
      "「おぉー！！！いいね！！」",
    ],
    contextSummary:
      "一区切りの報告を終えた勢いのある共有の直後、今後の課題整理に向けて追加資料の必要性を感じ、「💦」混じりに疑問をつぶやく。しかし「軽い図解を入れたい」と自分の望みを言語化し、AIと4枚の資料案が形になると「おぉー！！！いいね！！」と手応えを示した。",
    observationNote:
      "やり切った勢い、追加タスクへの小さな億劫さ、納得できる形ができたときの喜びが短い時間の中で連続している。",
    aiCompanionLens:
      "義務感だけの「課題一覧」にとどまらず、自分がしっくりくる「軽い図解」を取り入れた瞬間に反応が上向いている。",
    tags: ["顧客報告", "図解", "手応え"],
  },

  // =========================================================================
  // CH-04: 2026年12月2日〜3日頃｜勇気と遊びの探究
  // =========================================================================
  {
    id: "dec02-self-cannibalization-surprise",
    code: "OB-16",
    chapterId: "ch-04",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 16,
    title: "企業戦略への驚きと、自己カニバリゼーションの面白さ",
    streams: ["curiosity"],
    reactionBadges: ["すげえな", "大変だねー", "知的好奇心"],
    rawQuotes: [
      "「結構すげえなと思った」「なかなかすごいなと思って」",
      "「逆に言うと選ばれ続けなければならないってこと? 大変だねー」",
    ],
    contextSummary:
      "GoogleのAIサミットで「顧客のコストを下げる」と訴えていたことに驚き、従量課金の売上と顧客コスト削減の緊張関係・競合市場を崩す自己カニバリゼーション戦略に知的好奇心が動いた。",
    observationNote:
      "単なるニュースの消費ではなく、ビジネスモデルのジレンマ（「選ばれ続けなければならない」）まで自分ごととして面白がっている。",
    aiCompanionLens:
      "構造の矛盾や緊張関係を見つけると、批判ではなく「すげえな」「大変だねー」と目が輝くパターンが見える。",
    tags: ["自己カニバリゼーション", "企業戦略", "驚き"],
  },
  {
    id: "dec02-courage-and-trust-dilemma",
    code: "OB-17",
    chapterId: "ch-04",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 17,
    title: "「責任だけ俺が取る」と言える勇気と、成果責任の葛藤",
    streams: ["curiosity", "decision", "boundary"],
    reactionBadges: ["信頼の定義", "うん、難しいな", "未解決の問い"],
    rawQuotes: [
      "「失敗しても大丈夫だ。責任だけ俺が取る」ことを言える勇気が必要ではないか。",
      "「それがさ、社長がさ、上の人間が下を信頼するってことなんじゃないのかな。」",
      "「うん、難しいな」",
    ],
    contextSummary:
      "自己カニバリゼーションの議論から、「何を選ぶか」「失敗してはいけないのか」という問いへ発展。他者に自由を与えること・信頼することの本質に触れつつ、一方で「成果を求めないことと成果責任をどう両立するか」という難しさの前で立ち止まった。",
    observationNote:
      "無理に美しい結論へ着地させず、「うん、難しいな」と葛藤をそのまま手元に残している。",
    aiCompanionLens:
      "前職場で自分が感じていた「裁量と責任のねじれ」とも響き合うテーマを、抽象度の高い経営の問いとして探究している。",
    unresolvedQuestion:
      "メンバーに自由と失敗の余地を渡しつつ、同時に組織としての成果責任をどう引き受けるか。",
    relatedLexiconTerms: [
      { term: "Connectivity Autonomy", slug: "connectivity-autonomy" },
      { term: "Cognitive WHITE", slug: "cognitive-white" },
    ],
    tags: ["Courage", "信頼", "成果責任"],
  },
  {
    id: "dec02-chrono-frog-play",
    code: "OB-18",
    chapterId: "ch-04",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 18,
    title: "「ちょっと遊びに振ってみようか」——クロノと勇者カエル",
    streams: ["playfulness", "curiosity"],
    reactionBadges: ["🤣🤣", "遊びへの転換", "勇者はカエル"],
    rawQuotes: [
      "「ちょっとじゃあ遊びに振ってみようか」",
      "「微妙なやつ知らない🤣🤣」「勇者はカエルだから！！🤣🤣」",
    ],
    contextSummary:
      "硬派な経営論の途中から自ら話題をRPGの物語へシフト。名作と評価の割れた作品の比較を楽しみつつ、主人公クロノについて「勇気というより、目の前の人を助けたい優しさが行動の起点ではないか」と考えた。",
    observationNote:
      "真面目な探究の直後に「🤣🤣」と大笑いしながら遊べること、そしてその遊びの中からも「勇気と優しさの違い」という新しい問いを拾っていることが記録されている。",
    aiCompanionLens:
      "研究を仕事のように詰め込みすぎず、遊びに振ることでかえって思考の鮮度が保たれている。",
    relatedLexiconTerms: [
      { term: "Keep Touching Childlike", slug: "keep-touching-childlike" },
      { term: "4C", slug: "4c" },
    ],
    tags: ["RPG", "クロノ・トリガー", "勇気と優しさ"],
  },
  {
    id: "dec02-jojo-dio-beauty",
    code: "OB-19",
    chapterId: "ch-04",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 19,
    title: "ジョジョ｜善悪の二元論を超えた「人間の美しさ」",
    streams: ["playfulness", "curiosity"],
    reactionBadges: ["俺結構好きでさ", "二元論を超える"],
    rawQuotes: [
      "ブラフォードが剣を託す場面について「俺結構好きでさ」",
      "「ディオはディオなりのあの人間のさ、あの美しさの象徴なんだよ」「どっちがいいとかどっちが悪いとかじゃ多分ないんだよ」",
    ],
    contextSummary:
      "第1部の名場面への愛着から、DIOを単なる悪として排除せず、ジョルノの存在も含めて異なる性質を併せ持つ人間の魅力を語った。",
    observationNote:
      "作品への純粋な「好き」と、善悪で割り切らない視点への関心がそのまま表れている（作者の意図についての解釈は本人の見立てとして記録）。",
    aiCompanionLens:
      "感情記録を「良い日／悪い日」の二元論にしたくないという本人の哲学と、DIOを善悪で切り捨てない視点が静かに通底している。",
    tags: ["ジョジョ", "善悪を超えた視点", "愛着"],
  },
  {
    id: "dec02-frieza-management-paradox",
    code: "OB-20",
    chapterId: "ch-04",
    dateLabel: "2026.12.02〜03頃",
    sortPeriod: "2026-12-02-03",
    sortOrder: 20,
    title: "「dioはさ、勇気のある経営者なんだろうか？🤣🤣」→ フリーザ経営者論",
    streams: ["playfulness", "curiosity", "boundary"],
    reactionBadges: ["🤣🤣", "思考実験", "強さと勇気の逆説"],
    rawQuotes: ["「dioはさ、勇気のある経営者なんだろうか？🤣🤣」"],
    contextSummary:
      "笑いを交えた問いからフリーザ型の組織論へ展開。圧倒的に強いトップに依存する組織を疑問視し、「自分で何でも処理できてしまうなら、他者に任せるための勇気は育ちにくいのではないか」という逆説にたどり着いた。",
    observationNote:
      "既存の仮説（信頼と勇気）に対する反例を、漫画の悪役という遊びのフレームで試している。",
    aiCompanionLens:
      "遊びを仕事の成果に無理やり結びつける義務はないが、結果として「強い個人への依存と委任の難しさ」という本質的な思考実験になっている。",
    relatedLexiconTerms: [
      { term: "赤の女王の微笑み", slug: "red-queen-smile" },
    ],
    tags: ["フリーザ", "DIO", "思考実験", "経営者論"],
  },

  // =========================================================================
  // CH-05: 2026年12月3日｜AIと仕事の期待値
  // =========================================================================
  {
    id: "dec03-wbs-pressure-and-margin",
    code: "OB-21",
    chapterId: "ch-05",
    dateLabel: "2026.12.03 午前",
    sortPeriod: "2026-12-03",
    sortOrder: 21,
    title: "AIで速くなるほど期待値が上がる？——慰めと家族への時間配分",
    streams: ["boundary", "friction", "margin"],
    reactionBadges: ["？？ｗｗｗ", "シャノンの慰め", "家族と散歩"],
    rawQuotes: [
      "「結構頑張ったのになー、と思う反面、早く直さないといけない。」",
      "「俺の成果物作成スピードが上がれば向こうの期待値が勝手に上がり、さらにプレッシャーが、、？？ｗｗｗ」",
      "「メンタル整えて期待通りにタイミングでアウトプットしている」",
    ],
    contextSummary:
      "前日に作った2業務のWBSに翌朝複数の修正指摘が入り、指示変更や短納期による期待値のズレを感じた。シャノン（Claude）にv3までの修正とフラットな評価を頼みつつ、「慰め」も求めた。「AIに慰めてもらう使い方でよいのか」と笑いながら、AIで浮いた時間を社外の仲間との雑談、散歩、子ども・配偶者との会話に充てて心を整えている。",
    observationNote:
      "プロとしての誠実なアウトプットと、相手の際限ない期待への疑問が同時に存在。散歩や家族との時間は、仕事の成果を上げるための手段ではなく、それ自体に価値がある時間として残す。",
    aiCompanionLens:
      "AIによる効率化が周囲の期待値インフレを招くリスクを笑い飛ばしつつ、生み出した余白を自分の回復と家族へ意識的に再配分している。",
    unresolvedQuestion:
      "AIが生む余裕をどう配分するか。プロとしての責任と、自分の時間・感情の自由をどう両立するか。",
    relatedLexiconTerms: [
      { term: "Time Crafting", slug: "time-crafting" },
      { term: "AI Square（AI²）", slug: "ai-square" },
      { term: "Digital Hermit", slug: "digital-hermit" },
    ],
    tags: ["WBS", "期待値インフレ", "AIの慰め", "家族との時間"],
  },
  {
    id: "dec03-afternoon-positive-reframing",
    code: "OB-22",
    chapterId: "ch-05",
    dateLabel: "2026.12.03 午後追記",
    sortPeriod: "2026-12-03",
    sortOrder: 22,
    title: "「ポジティブなことを思い出した。」——今の検証は次の環境への助走",
    streams: ["margin", "curiosity", "decision"],
    reactionBadges: ["午後の再発見", "ポジティブな気づき", "未来への持ち越し"],
    rawQuotes: [
      "「ポジティブなことを思い出した。」",
      "「なんかすごい、よく考えたらいいことじゃないかなっていう」",
    ],
    contextSummary:
      "感情記録の可視化について対話した後、午後にふと思い出した気づき。現職で感情と距離を取りながらAIで業務を進めていることは、単なる負荷軽減ではなく、「AIでどこまで高精度の成果物を作れるか」の実務検証になっており、次の環境でも持ち越せる武器が磨かれていると感じた。",
    observationNote:
      "このポジティブな意味づけに気づいたからといって、午前中に感じたプレッシャーや負担が「なかったこと・解決済み」になったとは判断しない。また次の職場の人間関係や権限が本当に良くなるかも未確定の仮説として併記する。",
    aiCompanionLens:
      "「いまの負担への対処」と「将来に向けた能力の蓄積」という2つのレンズが、打ち消し合うことなく同時に成立した瞬間。",
    unresolvedQuestion:
      "もし次の環境で人間関係や裁量が良ければ、今は感情の防衛に使っているAI余力を、自分の探究にどれだけ振り向けられるだろうか。",
    relatedLexiconTerms: [
      { term: "Self ≈ Update Rule", slug: "self-update-rule" },
      { term: "Sustainable Explorarity", slug: "sustainable-explorarity" },
    ],
    tags: ["再フレーミング", "AI実務検証", "探究への余力"],
  },
];
