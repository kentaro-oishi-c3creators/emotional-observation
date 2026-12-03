"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  HelpCircle,
  MessageSquareQuote,
  X,
} from "lucide-react";
import { STREAM_META } from "@/data/charter";
import { OBSERVATION_CHAPTERS } from "@/data/chapters";
import type { ObservationScene } from "@/types/observation";

interface ObservationDetailModalProps {
  scene: ObservationScene | null;
  allVisibleScenes: ObservationScene[];
  onClose: () => void;
  onSelectScene: (scene: ObservationScene) => void;
}

export function ObservationDetailModal({
  scene,
  allVisibleScenes,
  onClose,
  onSelectScene,
}: ObservationDetailModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copied = scene !== null && copiedId === scene.id;

  useEffect(() => {
    if (!scene) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        const idx = allVisibleScenes.findIndex((s) => s.id === scene.id);
        if (idx >= 0) {
          const next = allVisibleScenes[(idx + 1) % allVisibleScenes.length];
          if (next) onSelectScene(next);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = allVisibleScenes.findIndex((s) => s.id === scene.id);
        if (idx >= 0) {
          const prev =
            allVisibleScenes[
              (idx - 1 + allVisibleScenes.length) % allVisibleScenes.length
            ];
          if (prev) onSelectScene(prev);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scene, allVisibleScenes, onClose, onSelectScene]);

  if (!scene) return null;

  const chapter = OBSERVATION_CHAPTERS.find((c) => c.id === scene.chapterId);
  const currentIndex = allVisibleScenes.findIndex((s) => s.id === scene.id);
  const prevScene =
    currentIndex >= 0
      ? allVisibleScenes[
          (currentIndex - 1 + allVisibleScenes.length) % allVisibleScenes.length
        ]
      : null;
  const nextScene =
    currentIndex >= 0
      ? allVisibleScenes[(currentIndex + 1) % allVisibleScenes.length]
      : null;

  const handleCopy = async () => {
    const id = scene.id;
    const text = [
      `[${scene.code} | ${scene.dateLabel}] ${scene.title}`,
      ...scene.rawQuotes,
      `観測: ${scene.observationNote}`,
      `AI考察（参考）: ${scene.aiCompanionLens}`,
      "— ISHIKEN EMOTIONAL OBSERVATION",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="obs-modal-title"
      onClick={onClose}
    >
      <div
        className="eo-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="flex items-center justify-between border-b px-5 py-3.5 sm:px-7"
          style={{
            borderColor: "var(--eo-border)",
            backgroundColor: "var(--eo-bg-subtle)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-xs font-bold" style={{ color: "var(--eo-text-muted)" }}>
              {scene.code}
            </span>
            <span className="font-mono-code text-xs font-semibold" style={{ color: "var(--eo-accent-text)" }}>
              {scene.dateLabel}
            </span>
            {chapter && (
              <span
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  borderColor: "var(--eo-border)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text-secondary)",
                }}
              >
                {chapter.code} · {chapter.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {prevScene && (
              <button
                type="button"
                onClick={() => onSelectScene(prevScene)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition hover:opacity-80"
                style={{
                  borderColor: "var(--eo-border)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text-secondary)",
                }}
                title={`前の場面: ${prevScene.title}`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {nextScene && (
              <button
                type="button"
                onClick={() => onSelectScene(nextScene)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition hover:opacity-80"
                style={{
                  borderColor: "var(--eo-border)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text-secondary)",
                }}
                title={`次の場面: ${nextScene.title}`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="閉じる"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border transition hover:opacity-80"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-surface)",
                color: "var(--eo-text-secondary)",
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="space-y-5 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {/* Stream Badges */}
          <div className="flex flex-wrap items-center gap-2">
            {scene.streams.map((st) => {
              const meta = STREAM_META[st];
              return (
                <span
                  key={st}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: meta.dotColor }} />
                  {meta.label}
                </span>
              );
            })}
            {scene.reactionBadges.map((b) => (
              <span
                key={b}
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: "var(--eo-accent-soft)",
                  color: "var(--eo-accent-text)",
                }}
              >
                {b}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2
            id="obs-modal-title"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--eo-text)" }}
          >
            {scene.title}
          </h2>

          {/* LAYER 1: Verbatim Voice */}
          <div
            className="rounded-2xl border-l-4 p-4 sm:p-5"
            style={{
              borderLeftColor: "var(--eo-accent)",
              backgroundColor: "var(--eo-quote-bg)",
            }}
          >
            <div
              className="flex items-center gap-2 font-mono-code text-xs font-bold uppercase"
              style={{ color: "var(--eo-accent-text)" }}
            >
              <MessageSquareQuote className="h-4 w-4" />
              Layer 1 · 本人の言葉・生の反応（Verbatim Voice）
            </div>
            <div className="mt-3 space-y-2.5">
              {scene.rawQuotes.map((quote, idx) => (
                <p
                  key={idx}
                  className="text-sm font-medium leading-relaxed sm:text-base"
                  style={{ color: "var(--eo-text)" }}
                >
                  {quote}
                </p>
              ))}
            </div>
          </div>

          {/* LAYER 2: Context & Non-Judgmental Observation */}
          <div
            className="rounded-2xl border p-4 sm:p-5"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-surface)",
            }}
          >
            <div
              className="flex items-center gap-2 font-mono-code text-xs font-bold uppercase"
              style={{ color: "var(--eo-text-muted)" }}
            >
              <Eye className="h-4 w-4" />
              Layer 2 · 状況の本人報告と、感情の観測（留保つき）
            </div>
            <p className="mt-2.5 text-sm leading-7" style={{ color: "var(--eo-text-secondary)" }}>
              {scene.contextSummary}
            </p>
            <div
              className="mt-3 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-bg-subtle)",
                color: "var(--eo-text)",
              }}
            >
              <span className="font-semibold">観測と留保：</span>
              {scene.observationNote}
            </div>
          </div>

          {/* LAYER 3: AI Companion Lens */}
          <div
            className="rounded-2xl border p-4 sm:p-5"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-ai-bg)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex items-center gap-2 font-mono-code text-xs font-bold uppercase"
                style={{ color: "var(--eo-accent-text)" }}
              >
                <Bot className="h-4 w-4" />
                Layer 3 · AI（ちゃい／シャノン）の別視点メモ
              </div>
              <span className="text-[10px] font-medium" style={{ color: "var(--eo-text-muted)" }}>
                ※本人の感情そのものとは切り離した解釈
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
              {scene.aiCompanionLens}
            </p>
          </div>

          {/* Unresolved Question */}
          {scene.unresolvedQuestion && (
            <div
              className="rounded-2xl border border-dashed p-4"
              style={{
                borderColor: "var(--eo-border-strong)",
                backgroundColor: "var(--eo-bg-subtle)",
              }}
            >
              <div className="flex items-center gap-2 font-mono-code text-xs font-semibold" style={{ color: "var(--eo-text)" }}>
                <HelpCircle className="h-4 w-4" style={{ color: "var(--eo-accent)" }} />
                未解決のまま残す問い（結論を急がない）
              </div>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                {scene.unresolvedQuestion}
              </p>
            </div>
          )}

          {/* Related Lexicon Concepts & Tags */}
          <div className="border-t pt-4" style={{ borderColor: "var(--eo-border)" }}>
            <div className="flex flex-wrap gap-1.5">
              {scene.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border px-2.5 py-1 text-xs"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-bg-subtle)",
                    color: "var(--eo-text-muted)",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {scene.relatedLexiconTerms && scene.relatedLexiconTerms.length > 0 && (
              <div className="mt-4">
                <div className="font-mono-code text-[11px] font-semibold uppercase" style={{ color: "var(--eo-text-muted)" }}>
                  つながる ISHIKEN LEXICON の概念
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {scene.relatedLexiconTerms.map((ref) => (
                    <a
                      key={ref.slug}
                      href={`https://kentaro-oishi-c3creators.github.io/ishiken-lexicon/#concept-${ref.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-80"
                      style={{
                        borderColor: "var(--eo-border-strong)",
                        backgroundColor: "var(--eo-surface)",
                        color: "var(--eo-accent-text)",
                      }}
                    >
                      <span>{ref.term}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between border-t px-5 py-3 sm:px-7"
          style={{
            borderColor: "var(--eo-border)",
            backgroundColor: "var(--eo-bg-subtle)",
          }}
        >
          <span className="font-mono-code text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
            ← → キーで前後のシーンへ移動
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85"
            style={{
              borderColor: "var(--eo-border-strong)",
              backgroundColor: "var(--eo-surface)",
              color: "var(--eo-text)",
            }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                コピーしました
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                記録をコピー
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
