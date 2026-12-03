import type { ReflectionPattern } from "@/types/observation";

export const REFLECTION_PATTERNS: ReflectionPattern[] = [
  {
    id: "pattern-responsibility-boundary",
    code: "INSIGHT 01",
    title: "「自分が変えなければ」の自責から、境界線のデザインへ",
    subtitle: "責任感の強さと、心の距離の取り方の変化",
    ahaStatement:
      "「オレなら変えられるのに」と背負っていた場所から、「ここまではプロとして出す・ここから先は『しーーーらない！！』」と線を引けるようになってきている。",
    description:
      "11月末の「なぜお前は変えられないんだ？」という自責は、貢献意欲の裏返しでもあった。そこから後任棚卸しや体制の不明確さを経て、12/2には境界線を言葉にし、12/3には「期待に応えるライン」と「自分の時間」を分け直している。",
    evidenceSceneIds: [
      "oct-anger-empathy-boundary",
      "nov27-self-blame-and-experiment",
      "dec02-shiranai-distance",
      "dec03-wbs-pressure-and-margin",
    ],
    openPrompt:
      "次に誰かや組織の不備を見つけたとき、「自分が背負うべきこと」と「実験として観察すること」の境界はどこに引きたい？",
  },
  {
    id: "pattern-friction-to-play",
    code: "INSIGHT 02",
    title: "仕事へのモヤモヤが、そのまま「言葉遊びと探究」に化ける回路",
    subtitle: "違和感 → 構造化 → 遊び心への自然転換",
    ahaStatement:
      "嫌なことや違和感があった日の同じ対話のなかで、MUM効果の語源を喜び、PURE Effectを名づけ、クロノやDIOやフリーザで思考実験して大笑いしている。",
    description:
      "ネガティブな感情が消えたから遊べるのではなく、「善意の現実浄化への違和感」と「言葉の発見・RPGへの好奇心」が同時並行で動いている。感情を「良い日／悪い日」に丸めると、この面白さがすべて消えてしまう。",
    evidenceSceneIds: [
      "dec02-goodwill-reality-polishing",
      "dec02-mum-to-pure-effect",
      "dec02-courage-and-trust-dilemma",
      "dec02-chrono-frog-play",
      "dec02-frieza-management-paradox",
    ],
    openPrompt:
      "最近「なんでだ？？」と引っかかった違和感を、あえてゲームや漫画のキャラクターに例えてみたら何が見えるだろう？",
  },
  {
    id: "pattern-heavy-light-coexistence",
    code: "INSIGHT 03",
    title: "「単純化を拒む誠実さ」と「重大なのに軽い意思決定」",
    subtitle: "相反する感覚をどちらか片方に潰させない",
    ahaStatement:
      "「志望度が上がった／下がったでは嘘になる」と重みを噛みしめた同じ自分が、決める瞬間には「重大なのに軽い意思決定」として軽やかに一歩を踏み出している。",
    description:
      "率直な面談で覚悟の重さを感じても、上司への共感と制度への怒りが同居しても、どちらか一方を正解にして感情を平らにしない。両方を抱えたまま「今はやってみよう」と決められるしなやかさが記録に残っている。",
    evidenceSceneIds: [
      "sep-trust-makes-decision-heavier",
      "oct-heavy-yet-light-decision",
      "nov-silent-choice-and-irony",
      "dec02-jojo-dio-beauty",
    ],
    openPrompt:
      "いま迷っているテーマについて、「両方の気持ちが同時に本当」だとしたら、今日の自分が一番軽く試せる一歩は何だろう？",
  },
  {
    id: "pattern-ai-margin-carryover",
    code: "INSIGHT 04",
    title: "AIで生まれた余白の使い道と、思わぬ未来への持ち越し",
    subtitle: "防衛のためのAI活用が、次の環境への実務検証になっていた",
    ahaStatement:
      "期待値インフレへの防衛としてAIを使い、浮いた時間を散歩や家族に配分していたつもりが、気づけば次の職場でも使えるアウトプット精度の検証場になっていた。",
    description:
      "12/3の午前にWBS修正のプレッシャーとシャノンへの慰め依頼を語った数時間後、午後には「よく考えたらこれ、めちゃくちゃ良い実務検証になってるな」という再発見が起きている。過去の負担が消えたわけではなく、別の意味の層が重なった。",
    evidenceSceneIds: [
      "nov-future-family-trip",
      "dec03-wbs-pressure-and-margin",
      "dec03-afternoon-positive-reframing",
    ],
    openPrompt:
      "AIで生み出した1時間の余白を、誰かの期待に応えるためではなく、自分の「Childlikeな探究」や大切な人との時間にどれだけ使えている？",
  },
];
