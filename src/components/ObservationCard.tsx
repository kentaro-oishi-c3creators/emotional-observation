"use client";

import React from "react";
import { ArrowUpRight, HelpCircle, MessageSquareQuote } from "lucide-react";
import { STREAM_META } from "@/data/charter";
import type { ObservationScene } from "@/types/observation";

interface ObservationCardProps {
  scene: ObservationScene;
  onSelect: (scene: ObservationScene) => void;
  onTagClick?: (tag: string) => void;
}

export function ObservationCard({
  scene,
  onSelect,
  onTagClick,
}: ObservationCardProps) {
  const leadQuote = scene.rawQuotes[0] ?? "";

  return (
    <article
      onClick={() => onSelect(scene)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(scene);
        }
      }}
      className="eo-card group flex h-full cursor-pointer flex-col justify-between border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="font-mono-code text-[11px] font-semibold tracking-wider"
              style={{ color: "var(--eo-text-muted)" }}
            >
              {scene.code}
            </span>
            <span
              className="font-mono-code text-[11px]"
              style={{ color: "var(--eo-accent-text)" }}
            >
              {scene.dateLabel}
            </span>
          </div>
          {scene.isLocalDraft && (
            <span className="rounded-full border border-amber-400/70 bg-amber-500/15 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-amber-600 dark:text-amber-300">
              LOCAL DRAFT
            </span>
          )}
        </div>

        {/* Coexisting Emotion Streams */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {scene.streams.map((streamId) => {
            const meta = STREAM_META[streamId];
            return (
              <span
                key={streamId}
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${meta.badgeClass}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: meta.dotColor }}
                />
                {meta.label}
              </span>
            );
          })}
        </div>

        {/* Title */}
        <div className="mt-3 flex items-start justify-between gap-2">
          <h3
            className="text-base font-bold leading-snug transition-colors sm:text-lg"
            style={{ color: "var(--eo-text)" }}
          >
            {scene.title}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 opacity-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            style={{ color: "var(--eo-accent)" }}
          />
        </div>

        {/* Verbatim Quote Box */}
        {leadQuote && (
          <div
            className="mt-3 rounded-xl border p-3 text-xs leading-relaxed"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-quote-bg)",
              color: "var(--eo-text)",
            }}
          >
            <div className="mb-1 flex items-center gap-1 font-mono-code text-[10px] font-semibold" style={{ color: "var(--eo-accent-text)" }}>
              <MessageSquareQuote className="h-3 w-3" />
              本人の言葉
            </div>
            <p className="line-clamp-3 font-medium">{leadQuote}</p>
          </div>
        )}

        {/* Observation Summary */}
        <p
          className="mt-3 line-clamp-3 text-xs leading-relaxed"
          style={{ color: "var(--eo-text-secondary)" }}
        >
          {scene.observationNote}
        </p>
      </div>

      {/* Footer Tags & Question Indicator */}
      <div
        className="mt-4 border-t pt-3"
        style={{ borderColor: "var(--eo-border)" }}
      >
        <div className="flex flex-wrap gap-1.5">
          {scene.reactionBadges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
              style={{
                backgroundColor: "var(--eo-accent-soft)",
                color: "var(--eo-accent-text)",
              }}
            >
              {badge}
            </span>
          ))}
          {scene.tags.slice(0, 2).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTagClick?.(tag);
              }}
              className="rounded-md border px-2 py-0.5 text-[10px] transition hover:opacity-80"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-bg-subtle)",
                color: "var(--eo-text-muted)",
              }}
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
          <span className="inline-flex items-center gap-1">
            {scene.unresolvedQuestion ? (
              <>
                <HelpCircle className="h-3 w-3" style={{ color: "var(--eo-accent)" }} />
                未解決の問いあり
              </>
            ) : (
              <span>観測・AI視点を読む</span>
            )}
          </span>
          <span className="font-medium opacity-0 transition-opacity group-hover:opacity-100" style={{ color: "var(--eo-accent-text)" }}>
            開く →
          </span>
        </div>
      </div>
    </article>
  );
}
