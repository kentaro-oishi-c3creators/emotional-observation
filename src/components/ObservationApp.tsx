"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  BookOpen,
  LayoutGrid,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { OBSERVATION_CHAPTERS } from "@/data/chapters";
import { OBSERVATION_SCENES } from "@/data/observations";
import { STREAM_META } from "@/data/charter";
import type { EmotionStream, ObservationScene, SkinId } from "@/types/observation";
import { C3ObservationMark, Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { AhaInsightsSection } from "./AhaInsightsSection";
import { CoexistenceTimeline } from "./CoexistenceTimeline";
import { ObservationCard } from "./ObservationCard";
import { ObservationDetailModal } from "./ObservationDetailModal";
import { SerendipityMirror } from "./SerendipityMirror";
import { LogImportStudioModal } from "./LogImportStudioModal";

const SKIN_STORAGE_KEY = "emotional-observation-skin";
const DRAFTS_STORAGE_KEY = "emotional-observation-drafts";

function subscribeSkin(callback: () => void) {
  window.addEventListener("eo-skin-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("eo-skin-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSkinSnapshot(): SkinId {
  const attr = document.documentElement.dataset.skin;
  if (
    attr === "gallery" ||
    attr === "journal" ||
    attr === "observatory" ||
    attr === "playful"
  ) {
    return attr;
  }
  return "gallery";
}

function getServerSkinSnapshot(): SkinId {
  return "gallery";
}

export function ObservationApp() {
  const skin = useSyncExternalStore(
    subscribeSkin,
    getSkinSnapshot,
    getServerSkinSnapshot
  );

  const [draftScenes, setDraftScenes] = useState<ObservationScene[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(DRAFTS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ObservationScene[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedStream, setSelectedStream] = useState<EmotionStream | "all">("all");
  const [selectedChapter, setSelectedChapter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"timeline" | "cards" | "chapters">("cards");
  const [selectedScene, setSelectedScene] = useState<ObservationScene | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const allScenes = useMemo(
    () =>
      [...OBSERVATION_SCENES, ...draftScenes].sort(
        (a, b) => a.sortOrder - b.sortOrder
      ),
    [draftScenes]
  );

  const persistDrafts = (next: ObservationScene[]) => {
    setDraftScenes(next);
    try {
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  // Support #obs-<id> deep linking
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#obs-")) {
        const id = hash.replace("#obs-", "");
        const match = allScenes.find((s) => s.id === id);
        if (match) setSelectedScene(match);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [allScenes]);

  // Global `/` or Cmd/Ctrl + K search focus
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (
        (e.key === "/" && !isInput) ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => searchInputRef.current?.focus(), 180);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleChangeSkin = (nextSkin: SkinId) => {
    document.documentElement.dataset.skin = nextSkin;
    try {
      localStorage.setItem(SKIN_STORAGE_KEY, nextSkin);
    } catch {
      // Ignore storage failure
    }
    window.dispatchEvent(new Event("eo-skin-change"));
  };

  const handleOpenScene = (scene: ObservationScene) => {
    setSelectedScene(scene);
    try {
      window.history.replaceState(null, "", `#obs-${scene.id}`);
    } catch {
      // Ignore
    }
  };

  const handleCloseScene = () => {
    setSelectedScene(null);
    if (window.location.hash.startsWith("#obs-")) {
      try {
        window.history.replaceState(null, "", "#archive");
      } catch {
        // Ignore
      }
    }
  };

  const handleRandomPick = () => {
    if (allScenes.length === 0) return;
    const pool = allScenes.filter((s) => s.id !== selectedScene?.id);
    const source = pool.length > 0 ? pool : allScenes;
    const pick = source[Math.floor(Math.random() * source.length)];
    if (pick) handleOpenScene(pick);
  };

  const handleFocusSearch = () => {
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInputRef.current?.focus(), 200);
  };

  const filteredScenes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allScenes.filter((scene) => {
      if (selectedStream !== "all" && !scene.streams.includes(selectedStream)) {
        return false;
      }
      if (selectedChapter !== "all" && scene.chapterId !== selectedChapter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        scene.code,
        scene.dateLabel,
        scene.title,
        ...scene.rawQuotes,
        scene.contextSummary,
        scene.observationNote,
        scene.aiCompanionLens,
        scene.unresolvedQuestion ?? "",
        ...scene.reactionBadges,
        ...scene.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allScenes, selectedStream, selectedChapter, searchQuery]);

  const hasFilters =
    selectedStream !== "all" ||
    selectedChapter !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        skin={skin}
        onChangeSkin={handleChangeSkin}
        onOpenSearch={handleFocusSearch}
        onRandomPick={handleRandomPick}
        onOpenStudio={() => setStudioOpen(true)}
        draftCount={draftScenes.length}
      />

      <main className="flex-1">
        <HeroSection
          skin={skin}
          onChangeSkin={handleChangeSkin}
          sceneCount={allScenes.length}
          chapterCount={OBSERVATION_CHAPTERS.length}
          onRandomPick={handleRandomPick}
        />

        {/* 1. Structural "Aha!" Reflection Lenses */}
        <AhaInsightsSection
          skin={skin}
          scenes={allScenes}
          onSelectScene={handleOpenScene}
        />

        {/* 2. Coexistence Timeline */}
        <CoexistenceTimeline
          skin={skin}
          scenes={allScenes}
          activeStream={selectedStream}
          onSelectStream={setSelectedStream}
          onSelectScene={handleOpenScene}
        />

        {/* 3. Main Observation Archive Section */}
        <section
          id="archive"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div
                className="font-mono-code text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--eo-accent-text)" }}
              >
                Observation Archive
              </div>
              <h2
                className={`mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl ${
                  skin === "playful" ? "font-pixel" : ""
                }`}
                style={{ color: "var(--eo-text)" }}
              >
                感情の観測記録（{filteredScenes.length}件）
              </h2>
              <p className="mt-1 text-sm" style={{ color: "var(--eo-text-muted)" }}>
                カードを開くと「本人の生の声」「状況と留保」「AI側の別視点」の3層で振り返れます。
              </p>
            </div>

            {/* View Toggle */}
            <div
              className="inline-flex self-start rounded-xl border p-1 md:self-auto"
              style={{
                borderColor: "var(--eo-border)",
                backgroundColor: "var(--eo-surface)",
              }}
            >
              {[
                { id: "cards", label: "カード", icon: <LayoutGrid className="h-3.5 w-3.5" /> },
                { id: "chapters", label: "チャプター別", icon: <BookOpen className="h-3.5 w-3.5" /> },
                { id: "timeline", label: "タイムラインへ", icon: <Layers className="h-3.5 w-3.5" /> },
              ].map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === "timeline") {
                        document
                          .getElementById("timeline")
                          ?.scrollIntoView({ behavior: "smooth" });
                        return;
                      }
                      setViewMode(tab.id as "cards" | "chapters");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition"
                    style={
                      active
                        ? {
                            backgroundColor: "var(--eo-accent)",
                            color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                          }
                        : { color: "var(--eo-text-muted)" }
                    }
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="eo-card mt-6 space-y-3 border p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                  style={{ color: "var(--eo-text-muted)" }}
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="言葉、反応、テーマで検索… (例: 🤣, しーーーらない, クロノ, PURE, 余白)"
                  className="w-full rounded-xl border py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-bg-subtle)",
                    color: "var(--eo-text)",
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="検索をクリア"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1"
                    style={{ color: "var(--eo-text-muted)" }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="chapter-filter"
                  className="shrink-0 font-mono-code text-[11px] font-semibold"
                  style={{ color: "var(--eo-text-muted)" }}
                >
                  記録群:
                </label>
                <select
                  id="chapter-filter"
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  className="w-full rounded-xl border px-3 py-2 text-xs font-medium focus:outline-none lg:w-64"
                  style={{
                    borderColor: "var(--eo-border)",
                    backgroundColor: "var(--eo-bg-subtle)",
                    color: "var(--eo-text)",
                  }}
                >
                  <option value="all">すべてのチャプター ({OBSERVATION_CHAPTERS.length})</option>
                  {OBSERVATION_CHAPTERS.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.code}: {ch.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stream Pills & Quick Reactions */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
              style={{ borderColor: "var(--eo-border)" }}
            >
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setSelectedStream("all")}
                  className="shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition"
                  style={
                    selectedStream === "all"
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
                  All ({allScenes.length})
                </button>

                {(Object.keys(STREAM_META) as EmotionStream[]).map((st) => {
                  const count = allScenes.filter((s) => s.streams.includes(st)).length;
                  const active = selectedStream === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStream(st)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition"
                      style={
                        active
                          ? {
                              borderColor: STREAM_META[st].dotColor,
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
                        style={{ backgroundColor: STREAM_META[st].dotColor }}
                      />
                      {STREAM_META[st].label} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono-code text-xs" style={{ color: "var(--eo-text-muted)" }}>
                {["🤣🤣", "面白い", "しーーーらない"].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => setSearchQuery(quick)}
                    className="rounded-lg border px-2 py-0.5 text-[11px] transition hover:opacity-80"
                    style={{
                      borderColor: "var(--eo-border)",
                      backgroundColor: "var(--eo-bg-subtle)",
                    }}
                  >
                    {quick}
                  </button>
                ))}
                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStream("all");
                      setSelectedChapter("all");
                      setSearchQuery("");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: "var(--eo-border-strong)",
                      color: "var(--eo-text)",
                    }}
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Archive Content */}
          <div className="mt-8">
            {filteredScenes.length === 0 ? (
              <div
                className="rounded-3xl border border-dashed p-12 text-center"
                style={{
                  borderColor: "var(--eo-border-strong)",
                  backgroundColor: "var(--eo-surface)",
                }}
              >
                <Sparkles className="mx-auto h-7 w-7" style={{ color: "var(--eo-text-muted)" }} />
                <p className="mt-3 text-sm font-medium" style={{ color: "var(--eo-text-secondary)" }}>
                  条件に一致する観測記録が見つかりませんでした。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStream("all");
                    setSelectedChapter("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--eo-accent)",
                    color: skin === "playful" || skin === "observatory" ? "#0f172a" : "#ffffff",
                  }}
                >
                  フィルタをリセットする
                </button>
              </div>
            ) : viewMode === "cards" ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredScenes.map((scene) => (
                  <ObservationCard
                    key={scene.id}
                    scene={scene}
                    onSelect={handleOpenScene}
                    onTagClick={(tag) => setSearchQuery(tag)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                {OBSERVATION_CHAPTERS.map((chapter) => {
                  const chapterScenes = filteredScenes.filter(
                    (s) => s.chapterId === chapter.id
                  );
                  if (chapterScenes.length === 0) return null;
                  return (
                    <div
                      key={chapter.id}
                      className="eo-card border p-6"
                    >
                      <div className="border-b pb-4" style={{ borderColor: "var(--eo-border)" }}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-code text-xs font-bold" style={{ color: "var(--eo-accent-text)" }}>
                            {chapter.code} · {chapter.periodLabel}
                          </span>
                          <span className="text-xs" style={{ color: "var(--eo-text-muted)" }}>
                            {chapterScenes.length} scenes
                          </span>
                        </div>
                        <h3 className="mt-1 text-xl font-bold" style={{ color: "var(--eo-text)" }}>
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--eo-text-secondary)" }}>
                          {chapter.coexistenceSummary}
                        </p>
                        <p className="mt-1 text-[11px]" style={{ color: "var(--eo-text-muted)" }}>
                          記録注記：{chapter.sourceNote}
                        </p>
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {chapterScenes.map((scene) => (
                          <ObservationCard
                            key={scene.id}
                            scene={scene}
                            onSelect={handleOpenScene}
                            onTagClick={(tag) => setSearchQuery(tag)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. Serendipity Mirror */}
        <SerendipityMirror
          skin={skin}
          scenes={allScenes}
          onSelectScene={handleOpenScene}
        />
      </main>

      {/* Footer */}
      <footer
        className="border-t"
        style={{
          borderColor: "var(--eo-border)",
          backgroundColor: "var(--eo-surface)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <C3ObservationMark className="mt-0.5 h-8 w-8 shrink-0" />
            <div>
              <div className="font-mono-code text-sm font-bold" style={{ color: "var(--eo-text)" }}>
                ISHIKEN EMOTIONAL OBSERVATION — by C³ Creators
              </div>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed" style={{ color: "var(--eo-text-muted)" }}>
                感情記録すら最上志向で頑張り始めたら本末転倒だからね！！🤣🤣 — 評価や矯正をせず、仕事と遊びと好奇心の並存をそのまま残す観測室。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition hover:opacity-85"
              style={{
                borderColor: "var(--eo-border-strong)",
                backgroundColor: "var(--eo-bg-subtle)",
                color: "var(--eo-text)",
              }}
            >
              記録の追加・公開ポリシー
            </button>
            <a
              href="https://kentaro-oishi-c3creators.github.io/ishiken-lexicon/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-xs font-semibold hover:underline"
              style={{ color: "var(--eo-accent-text)" }}
            >
              ISHIKEN LEXICON ↗
            </a>
          </div>
        </div>
      </footer>

      <ObservationDetailModal
        scene={selectedScene}
        allVisibleScenes={filteredScenes.length > 0 ? filteredScenes : allScenes}
        onClose={handleCloseScene}
        onSelectScene={handleOpenScene}
      />

      <LogImportStudioModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        draftScenes={draftScenes}
        onAddDraft={(scene) => persistDrafts([...draftScenes, scene])}
        onDeleteDraft={(id) =>
          persistDrafts(draftScenes.filter((d) => d.id !== id))
        }
        onClearDrafts={() => persistDrafts([])}
      />
    </div>
  );
}
