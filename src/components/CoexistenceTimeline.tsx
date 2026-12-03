"use client";

import React from "react";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { STREAM_META, TIMELINE_PERIODS } from "@/data/charter";
import type { EmotionStream, ObservationScene, SkinId } from "@/types/observation";

interface CoexistenceTimelineProps {
  skin: SkinId;
  scenes: ObservationScene[];
  activeStream: EmotionStream | "all";
  onSelectStream: (stream: EmotionStream | "all") => void;
  onSelectScene: (scene: ObservationScene) => void;
}

export function CoexistenceTimeline({
  skin,
  scenes,
  activeStream,
  onSelectStream,
  onSelectScene,
}: CoexistenceTimelineProps) {
  const streams = Object.keys(STREAM_META) as EmotionStream[];

  return (
    <section
      id="timeline"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="eo-card border p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b pb-5 md:flex-row md:items-end" style={{ borderColor: "var(--eo-border)" }}>
          <div>
            <div
              className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase"
              style={{ color: "var(--eo-accent-text)" }}
            >
              <Layers className="h-3.5 w-3.5" />
              Coexistence Timeline
            </div>
            <h2
              className={`mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl ${
                skin === "playful" ? "font-pixel" : ""
              }`}
              style={{ color: "var(--eo-text)" }}
            >
              感情の並存タイムライン
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--eo-text-muted)" }}>
              同じ時期・同じ日に、どんな反応が同時多発していたかを時系列で眺めます。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onSelectStream("all")}
              className="rounded-full border px-3 py-1 text-xs font-semibold transition"
              style={
                activeStream === "all"
                  ? {
                      borderColor: "var(--eo-accent)",
                      backgroundColor: "var(--eo-accent)",
                      color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                    }
                  : {
                      borderColor: "var(--eo-border)",
                      backgroundColor: "var(--eo-bg-subtle)",
                      color: "var(--eo-text-secondary)",
                    }
              }
            >
              すべて表示
            </button>
            {streams.map((streamId) => {
              const meta = STREAM_META[streamId];
              const active = activeStream === streamId;
              return (
                <button
                  key={streamId}
                  type="button"
                  onClick={() => onSelectStream(streamId)}
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition"
                  style={
                    active
                      ? {
                          borderColor: meta.dotColor,
                          backgroundColor: "var(--eo-accent-soft)",
                          color: "var(--eo-text)",
                        }
                      : {
                          borderColor: "var(--eo-border)",
                          backgroundColor: "var(--eo-bg-subtle)",
                          color: "var(--eo-text-muted)",
                        }
                  }
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: meta.dotColor }}
                  />
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Period Rows */}
        <div className="mt-6 space-y-6">
          {TIMELINE_PERIODS.map((period) => {
            const periodScenes = scenes.filter((s) => s.sortPeriod === period.key);
            const visibleScenes =
              activeStream === "all"
                ? periodScenes
                : periodScenes.filter((s) => s.streams.includes(activeStream));

            if (periodScenes.length === 0) return null;

            const isCoexistencePeak = period.key === "2026-12-02-03";

            return (
              <div
                key={period.key}
                className="relative rounded-2xl border p-4 sm:p-5"
                style={{
                  borderColor: isCoexistencePeak ? "var(--eo-accent)" : "var(--eo-border)",
                  backgroundColor: isCoexistencePeak ? "var(--eo-accent-soft)" : "var(--eo-bg-subtle)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-lg border px-2.5 py-0.5 font-mono-code text-xs font-bold"
                      style={{
                        borderColor: "var(--eo-border-strong)",
                        backgroundColor: "var(--eo-surface)",
                        color: "var(--eo-text)",
                      }}
                    >
                      {period.label}
                    </span>
                    <span className="text-xs font-semibold sm:text-sm" style={{ color: "var(--eo-text)" }}>
                      {period.sublabel}
                    </span>
                  </div>
                  {isCoexistencePeak && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold"
                      style={{
                        backgroundColor: "var(--eo-accent)",
                        color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      COEXISTENCE PEAK
                    </span>
                  )}
                </div>

                {visibleScenes.length === 0 ? (
                  <p className="mt-3 text-xs" style={{ color: "var(--eo-text-muted)" }}>
                    選択中のフィルタに一致する場面はありません（この期間には計 {periodScenes.length} 場面あります）。
                  </p>
                ) : (
                  <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleScenes.map((scene) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => onSelectScene(scene)}
                        className="group flex flex-col justify-between rounded-xl border p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
                        style={{
                          borderColor: "var(--eo-border)",
                          backgroundColor: "var(--eo-surface)",
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-code text-[10px] font-semibold" style={{ color: "var(--eo-text-muted)" }}>
                              {scene.code} · {scene.dateLabel}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" style={{ color: "var(--eo-accent)" }} />
                          </div>
                          <div className="mt-1.5 text-sm font-bold leading-snug" style={{ color: "var(--eo-text)" }}>
                            {scene.title}
                          </div>
                          {scene.rawQuotes[0] && (
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                              {scene.rawQuotes[0]}
                            </p>
                          )}
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {scene.streams.map((st) => (
                            <span
                              key={st}
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                              style={{
                                backgroundColor: "var(--eo-bg-subtle)",
                                color: "var(--eo-text-muted)",
                              }}
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: STREAM_META[st].dotColor }}
                              />
                              {STREAM_META[st].label}
                            </span>
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
