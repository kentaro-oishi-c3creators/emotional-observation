"use client";

import React from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpenText,
  Columns3,
  Gamepad2,
  Lightbulb,
  MoonStar,
  Sparkles,
} from "lucide-react";
import { CHARTER_PRINCIPLES, SKIN_META } from "@/data/charter";
import type { SkinId } from "@/types/observation";

interface HeroSectionProps {
  skin: SkinId;
  onChangeSkin: (skin: SkinId) => void;
  sceneCount: number;
  chapterCount: number;
  onRandomPick: () => void;
}

const SKIN_ORDER: SkinId[] = ["gallery", "journal", "observatory", "playful"];

const SKIN_ICONS: Record<SkinId, React.ReactNode> = {
  gallery: <Columns3 className="h-4 w-4" />,
  journal: <BookOpenText className="h-4 w-4" />,
  observatory: <MoonStar className="h-4 w-4" />,
  playful: <Gamepad2 className="h-4 w-4" />,
};

export function HeroSection({
  skin,
  onChangeSkin,
  sceneCount,
  chapterCount,
  onRandomPick,
}: HeroSectionProps) {
  const skinHeadlineHint: Record<SkinId, string> = {
    gallery: "EMOTIONAL SPECIMEN ARCHIVE",
    journal: "FIELD OBSERVATION NOTEBOOK",
    observatory: "MIDNIGHT REFLECTION OBSERVATORY",
    playful: "QUEST LOG · CHILDLIKE MODE",
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b"
      style={{
        backgroundColor: "var(--eo-surface)",
        borderColor: "var(--eo-border)",
      }}
    >
      <div className="eo-pattern-bg pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-bg-subtle)",
                color: "var(--eo-text-secondary)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--eo-accent)" }}
              />
              <span className="font-mono-code tracking-wider">
                {skinHeadlineHint[skin]}
              </span>
            </div>

            <h1
              className={`mt-5 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.18] ${
                skin === "playful" ? "font-pixel" : ""
              }`}
              style={{ color: "var(--eo-text)" }}
            >
              「良い日」「悪い日」に分けず、
              <br />
              <span
                className="font-display-skin italic font-medium"
                style={{ color: "var(--eo-accent-text)" }}
              >
                揺れも遊び心も
              </span>{" "}
              そのまま観る。
            </h1>

            <p
              className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--eo-text-secondary)" }}
            >
              仕事への違和感や自責があった同じ日に、経営戦略に驚き、MUM効果で笑い、クロノやDIOやフリーザで思考実験もしている。
              <span className="mt-1.5 block text-xs sm:text-sm" style={{ color: "var(--eo-text-muted)" }}>
                感情を採点・矯正せず、「本人の言葉」「状況と留保」「AIの考察」を分けて残す、未来の自分のための観測室です。
              </span>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#insights"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-xs transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--eo-accent)",
                  color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                }}
              >
                <Lightbulb className="h-4 w-4" />
                「あ、なるほどな」を見る
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onRandomPick}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-85"
                style={{
                  borderColor: "var(--eo-border-strong)",
                  backgroundColor: "var(--eo-surface)",
                  color: "var(--eo-text)",
                }}
              >
                <Sparkles className="h-4 w-4" style={{ color: "var(--eo-accent)" }} />
                過去のひと声を引く
              </button>
            </div>
          </div>

          {/* Right Column: Sister Site Relation & Charter Metrics */}
          <div className="lg:col-span-5">
            <div
              className="eo-card border p-5 sm:p-6"
              style={{ backgroundColor: "var(--eo-bg-subtle)" }}
            >
              <div
                className="flex items-center justify-between border-b pb-3"
                style={{ borderColor: "var(--eo-border)" }}
              >
                <span
                  className="font-mono-code text-[11px] font-semibold tracking-widest uppercase"
                  style={{ color: "var(--eo-text-muted)" }}
                >
                  C³ Creators Archive Pair
                </span>
                <a
                  href="https://kentaro-oishi-c3creators.github.io/ishiken-lexicon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold hover:underline"
                  style={{ color: "var(--eo-accent-text)" }}
                >
                  ISHIKEN LEXICON
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 space-y-2.5">
                <div
                  className="rounded-xl border p-3.5"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-surface)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold" style={{ color: "var(--eo-text-muted)" }}>
                      ISHIKEN LEXICON
                    </span>
                    <span
                      className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        backgroundColor: "var(--eo-bg-subtle)",
                        color: "var(--eo-text-muted)",
                      }}
                    >
                      思考・概念の標本室
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--eo-text-muted)" }}>
                    探究の末に結晶化した「言葉・モデル」を並べる辞典。
                  </p>
                </div>

                <div
                  className="rounded-xl border-2 p-3.5"
                  style={{
                    borderColor: "var(--eo-accent)",
                    backgroundColor: "var(--eo-surface)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold" style={{ color: "var(--eo-text)" }}>
                      EMOTIONAL OBSERVATION
                    </span>
                    <span
                      className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: "var(--eo-accent-soft)",
                        color: "var(--eo-accent-text)",
                      }}
                    >
                      本サイト · 感情の観測室
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--eo-text-secondary)" }}>
                    言葉になる手前の「違和感」「笑い」「揺れ」「並存」を採点せずに残す場。
                  </p>
                </div>
              </div>

              {/* Compact Metrics */}
              <div
                className="mt-4 grid grid-cols-3 divide-x rounded-xl border py-3 text-center"
                style={{
                  borderColor: "var(--eo-border)",
                  backgroundColor: "var(--eo-surface)",
                }}
              >
                <div style={{ borderColor: "var(--eo-border)" }}>
                  <div className="font-mono-code text-xl font-bold" style={{ color: "var(--eo-text)" }}>
                    {chapterCount}
                  </div>
                  <div className="text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                    収録チャプター
                  </div>
                </div>
                <div style={{ borderColor: "var(--eo-border)" }}>
                  <div className="font-mono-code text-xl font-bold" style={{ color: "var(--eo-text)" }}>
                    {sceneCount}
                  </div>
                  <div className="text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                    観測シーン
                  </div>
                </div>
                <div style={{ borderColor: "var(--eo-border)" }}>
                  <div className="font-mono-code text-xl font-bold" style={{ color: "var(--eo-accent-text)" }}>
                    点数なし
                  </div>
                  <div className="text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                    非評価ルール
                  </div>
                </div>
              </div>

              {/* Mini Charter Pills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CHARTER_PRINCIPLES.slice(0, 3).map((p) => (
                  <span
                    key={p.id}
                    className="rounded-full border px-2.5 py-0.5 text-[10px] font-medium"
                    style={{
                      borderColor: "var(--eo-border)",
                      backgroundColor: "var(--eo-surface)",
                      color: "var(--eo-text-muted)",
                    }}
                  >
                    {p.number}. {p.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Skin Showcase Bar (Visible on all screen sizes) */}
        <div className="mt-8 border-t pt-6" style={{ borderColor: "var(--eo-border)" }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-mono-code text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: "var(--eo-text-muted)" }}
            >
              Atmosphere Switcher — 気分に合わせて4つのデザインを切り替え
            </span>
            <span className="text-xs" style={{ color: "var(--eo-text-muted)" }}>
              現在：<strong style={{ color: "var(--eo-text)" }}>{SKIN_META[skin].japaneseName}</strong>
            </span>
          </div>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {SKIN_ORDER.map((id) => {
              const meta = SKIN_META[id];
              const active = skin === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeSkin(id)}
                  className="flex items-start gap-3 rounded-xl border p-3 text-left transition"
                  style={{
                    borderColor: active ? "var(--eo-accent)" : "var(--eo-border)",
                    backgroundColor: active ? "var(--eo-accent-soft)" : "var(--eo-bg-subtle)",
                  }}
                >
                  <div
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: "var(--eo-border)",
                      backgroundColor: meta.previewSwatches[0],
                      color: id === "observatory" || id === "playful" ? meta.previewSwatches[1] : meta.previewSwatches[2],
                    }}
                  >
                    {SKIN_ICONS[id]}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold" style={{ color: "var(--eo-text)" }}>
                        {meta.japaneseName}
                      </span>
                      <span className="flex gap-0.5">
                        {meta.previewSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-2 w-2 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                      {meta.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
