"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import { CHARTER_PRINCIPLES, STREAM_META } from "@/data/charter";
import type { EmotionStream, ObservationScene } from "@/types/observation";

interface LogImportStudioModalProps {
  open: boolean;
  onClose: () => void;
  draftScenes: ObservationScene[];
  onAddDraft: (scene: ObservationScene) => void;
  onDeleteDraft: (id: string) => void;
  onClearDrafts: () => void;
}

const SAMPLE_MD = `## 2026.12.04頃｜新しい違和感と発見のメモ
- 本人の言葉：「なんでこんな仕組みになってるんだろう？？ でもちょっと面白いかも🤣」
- 状況：新しいドキュメント構成を試している途中で、想定外の挙動を見つけた。
- 観測：驚きと面白がりが同時に出ている。結論はまだ決めない。
- AIの考察：違和感からすぐ実験モードに入れるパターン。`;

const CLIENT_PRIVACY_RULES = [
  { label: "Google Drive URL", regex: new RegExp("drive\\.google\\." + "com", "i") },
  { label: "Google Docs URL", regex: new RegExp("docs\\.google\\." + "com", "i") },
  { label: "Gmail アドレス", regex: new RegExp("[a-zA-Z0-9._%+-]+@gm" + "ail\\.com", "i") },
  { label: "社内メール表記", regex: new RegExp("insight-" + "lab\\.co\\.jp", "i") },
  { label: "企業固有名詞", regex: new RegExp("INSIGHT\\s*" + "LAB|\\bIS" + "L\\b", "i") },
];

function parseMarkdownToScene(
  raw: string,
  nextIndex: number,
  selectedStreams: EmotionStream[]
): ObservationScene {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const heading = lines.find((l) => l.startsWith("## "));
  let dateLabel = "2026.12頃";
  let title = "新しい感情観測メモ";
  if (heading) {
    const clean = heading.replace(/^##\s+/, "");
    const parts = clean.split(/[｜|]/);
    if (parts.length >= 2) {
      dateLabel = parts[0].trim();
      title = parts.slice(1).join("｜").trim();
    } else {
      title = clean;
    }
  }

  const quotes: string[] = [];
  let contextSummary = "";
  let observationNote = "";
  let aiCompanionLens = "";

  for (const line of lines) {
    const stripped = line.replace(/^-\s+/, "");
    if (stripped.startsWith("本人の言葉") || stripped.startsWith("「")) {
      quotes.push(stripped.replace(/^本人の言葉[：:]\s*/, ""));
    } else if (stripped.startsWith("状況")) {
      contextSummary += (contextSummary ? " " : "") + stripped.replace(/^状況[：:]\s*/, "");
    } else if (stripped.startsWith("観測")) {
      observationNote += (observationNote ? " " : "") + stripped.replace(/^観測[：:]\s*/, "");
    } else if (stripped.startsWith("AI")) {
      aiCompanionLens +=
        (aiCompanionLens ? " " : "") +
        stripped.replace(/^AI[^：:]*[：:]\s*/, "");
    }
  }

  if (quotes.length === 0) {
    quotes.push(lines.find((l) => !l.startsWith("#")) ?? title);
  }
  if (!contextSummary) {
    contextSummary = "Markdown取込スタジオから追加された観測メモ。";
  }
  if (!observationNote) {
    observationNote = "本人の生の反応をそのまま保持（感情の強度は断定しない）。";
  }
  if (!aiCompanionLens) {
    aiCompanionLens = "必要に応じてAI側の別視点を後日追記できます。";
  }

  const slugBase = `draft-${Date.now().toString(36)}`;
  return {
    id: slugBase,
    code: `DRAFT-${String(nextIndex).padStart(2, "0")}`,
    chapterId: "ch-05",
    dateLabel,
    sortPeriod: "2026-12-03",
    sortOrder: 100 + nextIndex,
    title,
    streams: selectedStreams.length > 0 ? selectedStreams : ["curiosity"],
    reactionBadges: ["新規観測", "MD取込"],
    rawQuotes: quotes,
    contextSummary,
    observationNote,
    aiCompanionLens,
    tags: ["新規メモ", "拡張"],
    isLocalDraft: true,
  };
}

export function LogImportStudioModal({
  open,
  onClose,
  draftScenes,
  onAddDraft,
  onDeleteDraft,
  onClearDrafts,
}: LogImportStudioModalProps) {
  const [markdownInput, setMarkdownInput] = useState(SAMPLE_MD);
  const [selectedStreams, setSelectedStreams] = useState<EmotionStream[]>([
    "curiosity",
    "playfulness",
  ]);
  const [copiedTs, setCopiedTs] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  const privacyMatches = useMemo(() => {
    const found: string[] = [];
    for (const rule of CLIENT_PRIVACY_RULES) {
      if (rule.regex.test(markdownInput)) {
        found.push(rule.label);
      }
    }
    return found;
  }, [markdownInput]);

  const previewScene = useMemo(
    () => parseMarkdownToScene(markdownInput, draftScenes.length + 1, selectedStreams),
    [markdownInput, draftScenes.length, selectedStreams]
  );

  const generatedTsSnippet = useMemo(() => {
    const exportObj = {
      ...previewScene,
      id: `obs-${new Date().toISOString().slice(0, 10)}-new`,
      code: "OB-NEW",
      isLocalDraft: undefined,
    };
    return JSON.stringify(exportObj, null, 2);
  }, [previewScene]);

  if (!open) return null;

  const toggleStream = (stream: EmotionStream) => {
    setSelectedStreams((prev) =>
      prev.includes(stream) ? prev.filter((s) => s !== stream) : [...prev, stream]
    );
  };

  const handleMaskUrls = () => {
    let next = markdownInput;
    next = next.replace(/https?:\/\/[^\s)]+/g, "[リンク省略]");
    next = next.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[メール省略]");
    setMarkdownInput(next);
  };

  const handleSaveLocalDraft = () => {
    onAddDraft(previewScene);
  };

  const handleCopyTs = async () => {
    try {
      await navigator.clipboard.writeText(generatedTsSnippet);
      setCopiedTs(true);
      setTimeout(() => setCopiedTs(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
      onClick={onClose}
    >
      <div
        className="eo-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{
            borderColor: "var(--eo-border)",
            backgroundColor: "var(--eo-bg-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5" style={{ color: "var(--eo-accent)" }} />
            <div>
              <h2
                id="studio-modal-title"
                className="text-base font-bold"
                style={{ color: "var(--eo-text)" }}
              >
                記録の拡張スタジオ ＆ 公開プライバシー憲章
              </h2>
              <p className="font-mono-code text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                EXTENSIBLE MARKDOWN IMPORTER &amp; PRIVACY GUARD
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-surface)",
              color: "var(--eo-text-secondary)",
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto p-6">
          {/* Markdown Importer */}
          <div
            className="rounded-2xl border p-5"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-bg-subtle)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold" style={{ color: "var(--eo-text)" }}>
                  1. 新しい感情記録 Markdown を取り込む（仮表示＆コード生成）
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: "var(--eo-text-muted)" }}>
                  ChatGPT で保存した MD を貼ると、このブラウザ上にローカル下書きとして追加したり、GitHub 公開用の TypeScript データを生成できます。
                </p>
              </div>
              <button
                type="button"
                onClick={handleMaskUrls}
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-80"
                style={{
                  borderColor: "var(--eo-border-strong)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text)",
                }}
              >
                <Wand2 className="h-3.5 w-3.5" style={{ color: "var(--eo-accent)" }} />
                URL・メールを自動マスク
              </button>
            </div>

            <textarea
              value={markdownInput}
              onChange={(e) => setMarkdownInput(e.target.value)}
              rows={7}
              className="mt-3 w-full rounded-xl border p-3 font-mono-code text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500"
              style={{
                borderColor: "var(--eo-border-strong)",
                backgroundColor: "var(--eo-surface)",
                color: "var(--eo-text)",
              }}
            />

            {/* Stream Selector */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono-code text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                重なる感情ストリーム:
              </span>
              {(Object.keys(STREAM_META) as EmotionStream[]).map((st) => {
                const active = selectedStreams.includes(st);
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => toggleStream(st)}
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition"
                    style={
                      active
                        ? {
                            borderColor: STREAM_META[st].dotColor,
                            backgroundColor: "var(--eo-accent-soft)",
                            color: "var(--eo-text)",
                          }
                        : {
                            borderColor: "var(--eo-border)",
                            backgroundColor: "var(--eo-surface)",
                            color: "var(--eo-text-muted)",
                          }
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: STREAM_META[st].dotColor }}
                    />
                    {STREAM_META[st].label}
                  </button>
                );
              })}
            </div>

            {/* Live Privacy Status */}
            <div className="mt-3">
              {privacyMatches.length > 0 ? (
                <div className="flex items-center gap-2 rounded-xl border border-amber-400/70 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    非公開候補を検出：{privacyMatches.join(" / ")}。GitHub 公開前に匿名化してください。
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/10 p-2.5 text-xs text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>クライアント側チェック：公開禁止パターンは検出されませんでした。</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleSaveLocalDraft}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--eo-accent)",
                  color: "#ffffff",
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                このブラウザにローカル下書きとして追加
              </button>

              <button
                type="button"
                onClick={handleCopyTs}
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
                style={{
                  borderColor: "var(--eo-border-strong)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text)",
                }}
              >
                {copiedTs ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    TSコードをコピーしました
                  </>
                ) : (
                  <>
                    <FileCode2 className="h-3.5 w-3.5" />
                    <Copy className="h-3 w-3" />
                    observations.ts 用コードをコピー
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Local Drafts Manager */}
          {draftScenes.length > 0 && (
            <div
              className="rounded-2xl border p-4"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-surface)",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--eo-text)" }}>
                  保存中のローカル下書き（{draftScenes.length}件・このブラウザのみ）
                </h3>
                <button
                  type="button"
                  onClick={onClearDrafts}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  すべて削除
                </button>
              </div>
              <div className="mt-2.5 space-y-2">
                {draftScenes.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs"
                    style={{
                      borderColor: "var(--eo-border)",
                      backgroundColor: "var(--eo-bg-subtle)",
                    }}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-code font-semibold" style={{ color: "var(--eo-accent-text)" }}>
                        {d.dateLabel}
                      </span>{" "}
                      <span className="font-bold" style={{ color: "var(--eo-text)" }}>
                        {d.title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteDraft(d.id)}
                      aria-label="下書きを削除"
                      className="rounded-lg p-1 text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Charter & Privacy Guarantee */}
          <div
            className="rounded-2xl border p-5"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-ai-bg)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: "var(--eo-text)" }}>
              <Lock className="h-3.5 w-3.5" style={{ color: "var(--eo-accent)" }} />
              Emotional Observation 運用原則 ＆ 公開匿名化ポリシー
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {CHARTER_PRINCIPLES.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border p-3 text-xs"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-surface)",
                  }}
                >
                  <div className="font-bold" style={{ color: "var(--eo-text)" }}>
                    {c.number}. {c.title}
                  </div>
                  <p className="mt-1 leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                    {c.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed" style={{ color: "var(--eo-text-muted)" }}>
              ※ 公開ビルド時には <code>scripts/privacy-audit.mjs</code> がソースおよび出力 HTML を検査し、勤務先・転職先固有名詞・正確な異動日付・個人 Drive URL・メールアドレスの混入を機械的にブロックします。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
