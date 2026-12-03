"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Dices, GitCompareArrows, Shuffle, Sparkles } from "lucide-react";
import { STREAM_META } from "@/data/charter";
import type { ObservationScene, SkinId } from "@/types/observation";

interface SerendipityMirrorProps {
  skin: SkinId;
  scenes: ObservationScene[];
  onSelectScene: (scene: ObservationScene) => void;
}

function pickRandomIndex(length: number, exclude?: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (exclude !== undefined && next === exclude) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

export function SerendipityMirror({
  skin,
  scenes,
  onSelectScene,
}: SerendipityMirrorProps) {
  const [singleIndex, setSingleIndex] = useState(0);

  const workScenes = useMemo(
    () =>
      scenes.filter(
        (s) => s.streams.includes("boundary") || s.streams.includes("friction")
      ),
    [scenes]
  );
  const playScenes = useMemo(
    () =>
      scenes.filter(
        (s) =>
          s.streams.includes("playfulness") ||
          s.streams.includes("curiosity") ||
          s.streams.includes("margin")
      ),
    [scenes]
  );

  const [pairIndices, setPairIndices] = useState<[number, number]>([0, 0]);

  if (scenes.length === 0) return null;

  const singleScene = scenes[singleIndex % scenes.length];
  const leftPool = workScenes.length > 0 ? workScenes : scenes;
  const rightPool = playScenes.length > 0 ? playScenes : scenes;
  const leftScene = leftPool[pairIndices[0] % leftPool.length];
  const rightScene = rightPool[pairIndices[1] % rightPool.length];

  const handleDrawSingle = () => {
    setSingleIndex((prev) => pickRandomIndex(scenes.length, prev));
  };

  const handleShuffleMirror = () => {
    setPairIndices(([prevL, prevR]) => [
      pickRandomIndex(leftPool.length, prevL),
      pickRandomIndex(rightPool.length, prevR),
    ]);
  };

  return (
    <section
      id="mirror"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Touch then Watch Random Voice */}
        <div className="eo-card flex flex-col justify-between border p-6 sm:p-7 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--eo-accent-text)" }}
              >
                <Dices className="h-3.5 w-3.5" />
                Touch then Watch
              </span>
              <span className="font-mono-code text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                PAST VOICE
              </span>
            </div>

            <h3
              className={`mt-2 text-xl font-bold ${skin === "playful" ? "font-pixel" : ""}`}
              style={{ color: "var(--eo-text)" }}
            >
              過去の自分のひと声と再会する
            </h3>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--eo-text-muted)" }}>
              評価や正解を探さずに、当時の言葉を1つ引いて「今の自分はどう感じるか」を眺めます。
            </p>

            <div
              className="mt-5 rounded-2xl border p-5"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-quote-bg)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-semibold" style={{ color: "var(--eo-accent-text)" }}>
                  {singleScene.code} · {singleScene.dateLabel}
                </span>
                <span className="text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                  {singleScene.streams.map((s) => STREAM_META[s].label).join(" / ")}
                </span>
              </div>

              <h4 className="mt-2.5 text-lg font-bold" style={{ color: "var(--eo-text)" }}>
                {singleScene.title}
              </h4>

              {singleScene.rawQuotes[0] && (
                <p className="mt-3 text-sm font-medium leading-relaxed" style={{ color: "var(--eo-text)" }}>
                  {singleScene.rawQuotes[0]}
                </p>
              )}

              <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                {singleScene.observationNote}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDrawSingle}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-85"
              style={{
                borderColor: "var(--eo-border-strong)",
                backgroundColor: "var(--eo-surface)",
                color: "var(--eo-text)",
              }}
            >
              <Shuffle className="h-4 w-4" style={{ color: "var(--eo-accent)" }} />
              別の声をひく
            </button>
            <button
              type="button"
              onClick={() => onSelectScene(singleScene)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--eo-accent)",
                color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
              }}
            >
              観測を開く
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right: Coexistence Mirror */}
        <div className="eo-card flex flex-col justify-between border p-6 sm:p-7 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--eo-accent-text)" }}
              >
                <GitCompareArrows className="h-3.5 w-3.5" />
                Coexistence Mirror
              </span>
              <span className="font-mono-code text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                FRICTION × PLAY
              </span>
            </div>

            <h3
              className={`mt-2 text-xl font-bold ${skin === "playful" ? "font-pixel" : ""}`}
              style={{ color: "var(--eo-text)" }}
            >
              「葛藤・境界線」と「好奇心・遊び」を並べてみる
            </h3>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--eo-text-muted)" }}>
              2つの場面を隣に置くと、「同じ自分の中でこの両方が動いていたんだな」と立体的に見えてきます。
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { label: "SIDE A · 境界線・違和感", item: leftScene },
                { label: "SIDE B · 探究・遊び・余白", item: rightScene },
              ].map(({ label, item }) => (
                <button
                  key={`${label}-${item.id}`}
                  type="button"
                  onClick={() => onSelectScene(item)}
                  className="group rounded-2xl border p-4 text-left transition hover:opacity-90"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-bg-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] font-semibold" style={{ color: "var(--eo-accent-text)" }}>
                      {label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
                  </div>
                  <div className="mt-1 font-mono-code text-[10px]" style={{ color: "var(--eo-text-muted)" }}>
                    {item.code} · {item.dateLabel}
                  </div>
                  <div className="mt-1.5 text-sm font-bold leading-snug" style={{ color: "var(--eo-text)" }}>
                    {item.title}
                  </div>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                    {item.rawQuotes[0] ?? item.observationNote}
                  </p>
                </button>
              ))}
            </div>

            <div
              className="mt-4 rounded-2xl border p-4"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-ai-bg)",
              }}
            >
              <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold" style={{ color: "var(--eo-accent-text)" }}>
                <Sparkles className="h-3.5 w-3.5" />
                MIRROR OBSERVATION
              </div>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--eo-text-secondary)" }}>
                「{leftScene.title}」を感じていた自分と、「{rightScene.title}」に反応していた自分は、どちらも同じ連続した好奇心の持ち主。どちらを否定する必要もありません。
              </p>
            </div>
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleShuffleMirror}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-85"
              style={{
                borderColor: "var(--eo-border-strong)",
                backgroundColor: "var(--eo-accent-soft)",
                color: "var(--eo-accent-text)",
              }}
            >
              <Shuffle className="h-4 w-4" />
              別のペアを並べてみる
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
