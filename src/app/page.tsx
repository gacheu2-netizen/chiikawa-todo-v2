"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Coins,
  Plus,
  Sprout,
  Swords,
  Trash2,
} from "lucide-react";
import { useLabor } from "@/context/LaborContext";
import type { QuestCategory } from "@/types/labor";

const PAGE_SIZE = 3;

export default function MainDashboardPage() {
  const { quests, toggleQuest, addQuest, deleteQuest } = useLabor();
  const [filter, setFilter] = useState<"all" | QuestCategory>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<QuestCategory>("weeding");
  const [reward, setReward] = useState(100);

  const filteredQuests = quests.filter((q) =>
    filter === "all" ? true : q.category === filter
  );
  const visibleQuests = filteredQuests.slice(0, visibleCount);
  const remainingCount = filteredQuests.length - visibleQuests.length;

  const completedCount = quests.filter((q) => q.completed).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await addQuest(trimmed, category, reward);
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant text-xs font-semibold border border-cocoa-ink">
            DAILY LABOR LEDGER
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-2">
            오늘의 노동 일지
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">
            제초와 토벌을 완료하고 보수(코인)를 받아보세요.
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-xl bg-surface-bright ink-card flex items-center gap-3 self-start sm:self-auto">
          <div className="text-xs text-on-surface-variant font-semibold">
            완료율
          </div>
          <div className="font-mono text-lg font-bold">
            {completedCount} / {quests.length}
          </div>
        </div>
      </header>

      {/* Add Quest Form */}
      <form
        onSubmit={handleSubmit}
        className="p-4 rounded-2xl bg-surface-bright ink-card space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="새로운 제초/토벌 의뢰를 입력하세요..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-surface-low border-2 border-cocoa-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex items-center gap-2.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as QuestCategory)}
              className="flex-1 px-3 py-2.5 rounded-xl bg-surface-low border-2 border-cocoa-ink text-sm font-semibold"
            >
              <option value="weeding">제초 (일상)</option>
              <option value="subjugation">토벌 (집중)</option>
            </select>
            <input
              type="number"
              min={0}
              step={10}
              value={reward}
              onChange={(e) => setReward(Number(e.target.value) || 0)}
              className="w-24 px-3 py-2.5 rounded-xl bg-surface-low border-2 border-cocoa-ink font-mono text-sm font-semibold"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-sm ink-button cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>의뢰 등록</span>
          </button>
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(
          [
            { key: "all", label: "전체" },
            { key: "weeding", label: "제초" },
            { key: "subjugation", label: "토벌" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => {
              setFilter(tab.key);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border-2 border-cocoa-ink cursor-pointer transition-colors ${
              filter === tab.key
                ? "bg-primary text-on-primary"
                : "bg-surface-bright text-foreground hover:bg-surface-container"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quest List */}
      <div className="space-y-3">
        {filteredQuests.length === 0 ? (
          <div className="p-8 rounded-2xl bg-surface-low border-2 border-dashed border-outline text-center text-sm text-on-surface-variant">
            등록된 노동 의뢰가 없습니다. 위에서 새 의뢰를 추가해 보세요!
          </div>
        ) : (
          visibleQuests.map((quest) => {
            const isWeeding = quest.category === "weeding";
            return (
              <div
                key={quest.id}
                className={`p-4 rounded-2xl bg-surface-bright ink-card flex items-center justify-between gap-3 transition-opacity ${
                  quest.completed ? "opacity-65" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleQuest(quest.id)}
                  className="flex items-center gap-3.5 text-left flex-1 cursor-pointer"
                >
                  {quest.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-weeding shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-outline shrink-0" />
                  )}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold border border-cocoa-ink ${
                          isWeeding
                            ? "bg-weeding-container text-on-weeding-container"
                            : "bg-subjugation-container text-on-subjugation-container"
                        }`}
                      >
                        {isWeeding ? (
                          <Sprout className="w-3 h-3" />
                        ) : (
                          <Swords className="w-3 h-3" />
                        )}
                        {isWeeding ? "제초" : "토벌"}
                      </span>
                      <span
                        className={`text-sm md:text-base font-semibold ${
                          quest.completed ? "line-through" : ""
                        }`}
                      >
                        {quest.title}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary-container text-on-secondary-container border border-cocoa-ink font-mono text-xs font-bold">
                    <Coins className="w-3.5 h-3.5" />
                    <span>+{quest.reward}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteQuest(quest.id)}
                    aria-label="의뢰 삭제"
                    className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
        {remainingCount > 0 && (
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="w-full py-2.5 rounded-xl bg-surface-bright text-foreground text-sm font-semibold ink-button cursor-pointer"
          >
            더 보기 (+{remainingCount}개)
          </button>
        )}
      </div>
    </div>
  );
}
