"use client";

import React from "react";
import { BookOpenText, Gamepad2, MoonStar, PlusCircle, Search, Sparkles, Columns3 } from "lucide-react";
import { SKIN_META } from "@/data/charter";
import type { SkinId } from "@/types/observation";

interface HeaderProps {
  skin: SkinId;
  onChangeSkin: (skin: SkinId) => void;
  onOpenSearch: () => void;
  onRandomPick: () => void;
  onOpenStudio: () => void;
  draftCount: number;
}

export function C3ObservationMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 4L34 12V28L20 36L6 28V12L20 4Z"
        className="fill-slate-900 dark:fill-slate-100"
      />
      <path
        d="M20 4L34 12L20 20L6 12L20 4Z"
        className="fill-sky-400/90"
      />
      <path
        d="M20 20L34 12V28L20 36V20Z"
        className="fill-slate-700 dark:fill-slate-300"
      />
      <path
        d="M6 12L20 20V36L6 28V12Z"
        className="fill-slate-800 dark:fill-slate-400"
      />
      <circle cx="20" cy="20" r="3.4" className="fill-amber-300" />
    </svg>
  );
}

const SKIN_ICONS: Record<SkinId, React.ReactNode> = {
  gallery: <Columns3 className="h-3.5 w-3.5" />,
  journal: <BookOpenText className="h-3.5 w-3.5" />,
  observatory: <MoonStar className="h-3.5 w-3.5" />,
  playful: <Gamepad2 className="h-3.5 w-3.5" />,
};

export function Header({
  skin,
  onChangeSkin,
  onOpenSearch,
  onRandomPick,
  onOpenStudio,
  draftCount,
}: HeaderProps) {
  const skinOrder: SkinId[] = ["gallery", "journal", "observatory", "playful"];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "color-mix(in srgb, var(--eo-surface) 88%, transparent)",
        borderColor: "var(--eo-border)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex min-w-0 flex-1 items-center gap-2.5 focus:outline-none sm:flex-initial sm:gap-3"
        >
          <div className="shrink-0 transition-transform duration-300 group-hover:rotate-12">
            <C3ObservationMark className="h-8 w-8 sm:h-9 sm:w-9" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`truncate font-mono-code text-xs font-semibold tracking-tight sm:text-sm ${
                  skin === "playful" ? "font-pixel" : ""
                }`}
                style={{ color: "var(--eo-text)" }}
              >
                EMOTIONAL OBSERVATION
              </span>
              <span
                className="hidden rounded-full border px-2 py-0.5 font-mono-code text-[10px] font-medium sm:inline-block"
                style={{
                  borderColor: "var(--eo-border)",
                  backgroundColor: "var(--eo-bg-subtle)",
                  color: "var(--eo-text-muted)",
                }}
              >
                v0.1
              </span>
            </div>
            <p
              className="truncate font-mono-code text-[10px] tracking-wide sm:text-[11px]"
              style={{ color: "var(--eo-text-muted)" }}
            >
              by C³ Creators · Sustainable Childlike
            </p>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav
          aria-label="メインナビゲーション"
          className="hidden items-center gap-1 xl:flex"
        >
          {[
            { href: "#insights", label: "なるほどの発見" },
            { href: "#timeline", label: "並存タイムライン" },
            { href: "#archive", label: "観測ログ" },
            { href: "#mirror", label: "偶然の鏡" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium transition hover:opacity-80"
              style={{ color: "var(--eo-text-secondary)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* 4-Skin Switcher Pill Group */}
          <div
            className="hidden items-center rounded-xl border p-0.5 md:inline-flex"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-bg-subtle)",
            }}
            role="group"
            aria-label="デザインテーマ切替"
          >
            {skinOrder.map((id) => {
              const active = skin === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeSkin(id)}
                  title={`${SKIN_META[id].japaneseName} (${SKIN_META[id].name})`}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--eo-accent)",
                          color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                        }
                      : { color: "var(--eo-text-muted)" }
                  }
                >
                  {SKIN_ICONS[id]}
                  <span className="hidden lg:inline">{SKIN_META[id].japaneseName}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition hover:opacity-85 sm:px-3"
            style={{
              borderColor: "var(--eo-border)",
              backgroundColor: "var(--eo-bg-subtle)",
              color: "var(--eo-text-secondary)",
            }}
            title="感情ログを検索 (/)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">検索</span>
          </button>

          <button
            type="button"
            onClick={onRandomPick}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-xs transition hover:opacity-90"
            style={{
              backgroundColor: "var(--eo-accent)",
              color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
            }}
            title="過去の声にランダムに出会う"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>T2W</span>
          </button>

          <button
            type="button"
            onClick={onOpenStudio}
            className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--eo-border-strong)",
              backgroundColor: "var(--eo-surface)",
              color: "var(--eo-text)",
            }}
            title="新しい記録の追加・Markdown取込・公開ポリシー"
          >
            <PlusCircle className="h-3.5 w-3.5" style={{ color: "var(--eo-accent)" }} />
            <span className="hidden sm:inline">
              {draftCount > 0 ? `追加 / 下書き(${draftCount})` : "記録を追加"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
