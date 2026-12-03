import type { CharterPrinciple, SkinMeta, StreamMeta, EmotionStream, SkinId } from "@/types/observation";

export const CHARTER_PRINCIPLES: CharterPrinciple[] = [
  {
    id: "no-scoring",
    number: "01",
    title: "点数化・善悪採点をしない",
    description:
      "「今日は良い日／悪い日」「ポジティブ／ネガティブ」と単純に分類しません。感情記録すら最上志向で頑張り始めたら本末転倒だからです。",
  },
  {
    id: "coexistence",
    number: "02",
    title: "感情の並存をそのまま残す",
    description:
      "仕事で違和感やプレッシャーを感じた同じ日・同じ時期に、知的好奇心や遊び心（「面白い！！」「🤣🤣」）が同時に動いている事実を分けずに残します。",
  },
  {
    id: "three-layers",
    number: "03",
    title: "本人の声・観測・AI考察を分離する",
    description:
      "①本人の生の言葉、②本人報告に基づく状況と留保、③AI（ちゃい／シャノン）の別視点の3層を混ぜず、感情の強さや心理状態を勝手に断定しません。",
  },
  {
    id: "no-forced-lesson",
    number: "04",
    title: "結論・改善策・学びを強制しない",
    description:
      "すべての違和感や遊びを成果や教訓に変換しなくてよい。未解決の問いは未解決のまま、将来の自分が「あ、なるほどな」と見返せる余白として置いておきます。",
  },
  {
    id: "sustainable-childlike",
    number: "05",
    title: "Sustainable Childlike のための観測室",
    description:
      "毎日書く義務も、矯正する目的もありません。必要なときに振り返り、自分の反応の癖や探究の火種に静かに気づくための私的アーカイブです。",
  },
];

export const SKIN_META: Record<SkinId, SkinMeta> = {
  gallery: {
    id: "gallery",
    name: "Museum Gallery",
    japaneseName: "白の標本室",
    tagline: "ISHIKEN LEXICON 姉妹デザイン",
    description: "白基調とドット方眼で思考と感情を端正に並べる展示ギャラリー",
    previewSwatches: ["#fbfbfa", "#0284c7", "#f59e0b"],
  },
  journal: {
    id: "journal",
    name: "Field Notebook",
    japaneseName: "万年筆と紙の手帳",
    tagline: "余白を味わう観測ノート",
    description: "生成り色の紙面と明朝体で、日記や手記のように落ち着いて読み返す",
    previewSwatches: ["#f6f1e7", "#9a3412", "#1e3a5f"],
  },
  observatory: {
    id: "observatory",
    name: "Midnight Observatory",
    japaneseName: "真夜中の観測所",
    tagline: "静かな夜の内省モード",
    description: "深い夜空に感情の波形が浮かび上がる、静謐なナイトモード",
    previewSwatches: ["#070b14", "#38bdf8", "#a78bfa"],
  },
  playful: {
    id: "playful",
    name: "Playful RPG Log",
    japaneseName: "冒険と遊びのログ",
    tagline: "勇者はカエル＆思考実験モード",
    description: "クロノや漫画の話題のような遊び心で自分のログを眺める冒険ウィンドウ風",
    previewSwatches: ["#13182e", "#facc15", "#34d399"],
  },
};

export const STREAM_META: Record<EmotionStream, StreamMeta> = {
  boundary: {
    id: "boundary",
    label: "責任と境界線",
    englishLabel: "Boundary & Responsibility",
    description: "自責、役割の広さ、期待との距離感、「しーーーらない！！」を含む心の境界線",
    dotColor: "#0EA5E9",
    badgeClass:
      "border-sky-300/70 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  friction: {
    id: "friction",
    label: "違和感と誠実さ",
    englishLabel: "Friction & Integrity",
    description: "善意による現実の浄化への違和感、怒り、発言するか控えるかの選択",
    dotColor: "#F43F5E",
    badgeClass:
      "border-rose-300/70 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  },
  curiosity: {
    id: "curiosity",
    label: "知的好奇心",
    englishLabel: "Curiosity & Inquiry",
    description: "「すげえな」「なんでだ？？」と動き出す戦略・言語・構造への探究心",
    dotColor: "#F59E0B",
    badgeClass:
      "border-amber-300/70 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  playfulness: {
    id: "playfulness",
    label: "遊び心と物語",
    englishLabel: "Playfulness & Story",
    description: "RPG・漫画・言葉遊び・「🤣🤣」が映す軽やかな視点転換",
    dotColor: "#10B981",
    badgeClass:
      "border-emerald-300/70 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  decision: {
    id: "decision",
    label: "意思決定と自律",
    englishLabel: "Decision & Autonomy",
    description: "重大なのに軽い意思決定、信頼の重さ、自分で選び直す姿勢",
    dotColor: "#8B5CF6",
    badgeClass:
      "border-violet-300/70 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  margin: {
    id: "margin",
    label: "余白と再発見",
    englishLabel: "Margin & Reframing",
    description: "AIで生む余白、家族との散歩、負担を未来への検証資産として見直す視点",
    dotColor: "#14B8A6",
    badgeClass:
      "border-teal-300/70 bg-teal-500/10 text-teal-700 dark:text-teal-300",
  },
};

export const TIMELINE_PERIODS: Array<{
  key: string;
  label: string;
  sublabel: string;
}> = [
  { key: "2026-09", label: "2026.09", sublabel: "選考の喜びと覚悟の重さ" },
  { key: "2026-10", label: "2026.10", sublabel: "重大なのに軽い決断と、怒り・共感" },
  { key: "2026-11-mid", label: "2026.11中旬", sublabel: "発言しない選択と次の生活" },
  { key: "2026-11-late", label: "2026.11末", sublabel: "自責と観察者視点、負荷の変化" },
  { key: "2026-12-01", label: "2026.12.01–02", sublabel: "後任棚卸しと「しーーーらない！！」" },
  {
    key: "2026-12-02-03",
    label: "2026.12.02–03",
    sublabel: "誠実さへの違和感 × 戦略 × 勇気 × 遊び心（並存ピーク）",
  },
  {
    key: "2026-12-03",
    label: "2026.12.03",
    sublabel: "期待値プレッシャー・AIで生む余白・午後の再発見",
  },
];
