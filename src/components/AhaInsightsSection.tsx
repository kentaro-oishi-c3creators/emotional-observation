"use client";

import React from "react";
import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import { REFLECTION_PATTERNS } from "@/data/patterns";
import type { ObservationScene, SkinId } from "@/types/observation";

interface AhaInsightsSectionProps {
  skin: SkinId;
  scenes: ObservationScene[];
  onSelectScene: (scene: ObservationScene) => void;
}

export function AhaInsightsSection({
  skin,
  scenes,
  onSelectScene,
}: AhaInsightsSectionProps) {
  const sceneMap = new Map(scenes.map((s) => [s.id, s]));

  return (
    <section
      id="insights"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <div
            className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase"
            style={{ color: "var(--eo-accent-text)" }}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Reflection Lenses · あ、なるほどな
          </div>
          <h2
            className={`mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl ${
              skin === "playful" ? "font-pixel" : ""
            }`}
            style={{ color: "var(--eo-text)" }}
          >
            あとから見返すと浮かび上がる構造
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--eo-text-muted)" }}>
            個別の出来事を並べてみると、仕事への反応と探究・遊び心のあいだに通う自分のクセが見えてきます。
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {REFLECTION_PATTERNS.map((pattern) => (
          <article
            key={pattern.id}
            className="eo-card flex flex-col justify-between border p-6 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-code text-[11px] font-semibold tracking-wider"
                  style={{ color: "var(--eo-accent-text)" }}
                >
                  {pattern.code}
                </span>
                <span
                  className="rounded-full border px-2.5 py-0.5 text-[10px] font-medium"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-bg-subtle)",
                    color: "var(--eo-text-muted)",
                  }}
                >
                  {pattern.evidenceSceneIds.length} つの場面から抽出
                </span>
              </div>

              <h3
                className="mt-2.5 text-lg font-bold leading-snug"
                style={{ color: "var(--eo-text)" }}
              >
                {pattern.title}
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: "var(--eo-text-muted)" }}>
                {pattern.subtitle}
              </p>

              <blockquote
                className="mt-4 rounded-xl border-l-4 p-3.5 text-sm font-medium leading-relaxed"
                style={{
                  borderLeftColor: "var(--eo-accent)",
                  backgroundColor: "var(--eo-quote-bg)",
                  color: "var(--eo-text)",
                }}
              >
                {pattern.ahaStatement}
              </blockquote>

              <p
                className="mt-3 text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--eo-text-secondary)" }}
              >
                {pattern.description}
              </p>
            </div>

            <div
              className="mt-5 border-t pt-4"
              style={{ borderColor: "var(--eo-border)" }}
            >
              <div className="flex flex-wrap gap-1.5">
                {pattern.evidenceSceneIds.map((id) => {
                  const target = sceneMap.get(id);
                  if (!target) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectScene(target)}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition hover:opacity-80"
                      style={{
                        borderColor: "var(--eo-border)",
                        backgroundColor: "var(--eo-bg-subtle)",
                        color: "var(--eo-text-secondary)",
                      }}
                    >
                      <span className="font-mono-code" style={{ color: "var(--eo-accent-text)" }}>
                        {target.code}
                      </span>
                      <span className="max-w-[150px] truncate">{target.title}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-3 flex items-start gap-2 rounded-xl p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: "var(--eo-ai-bg)",
                  color: "var(--eo-text-secondary)",
                }}
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--eo-accent)" }} />
                <span>{pattern.openPrompt}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
