"use client";

import React, { useState } from "react";
import { Award, MessageCircleHeart, Sprout, Swords } from "lucide-react";
import { useLabor } from "@/context/LaborContext";

const CHARACTER_OPTIONS = [
  { id: "chiikawa", name: "치이카와", image: "/images/chiikawa.png" },
  { id: "hachiware", name: "하치와레", image: "/images/hachiware.png" },
  { id: "usagi", name: "우사기", image: "/images/usagi.png" },
] as const;

export default function CharacterStatusPage() {
  const { character } = useLabor();
  const [selectedId, setSelectedId] =
    useState<(typeof CHARACTER_OPTIONS)[number]["id"]>("chiikawa");
  const selectedCharacter =
    CHARACTER_OPTIONS.find((c) => c.id === selectedId) ?? CHARACTER_OPTIONS[0];
  const progressPct = Math.min(
    100,
    Math.round((character.exp / character.nextRankExp) * 100)
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant text-xs font-semibold border border-cocoa-ink">
          CHARACTER &amp; PROMOTION
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-2">
          캐릭터 상태 &amp; 승급
        </h2>
        <p className="text-sm text-on-surface-variant mt-1">
          제초와 토벌 경험치를 쌓아 다음 급수로 승급하세요.
        </p>
      </header>

      {/* Character Selector */}
      <section className="flex items-center gap-2.5">
        {CHARACTER_OPTIONS.map((option) => {
          const isSelected = option.id === selectedId;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedId(option.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 border-cocoa-ink text-xs font-bold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-primary text-on-primary"
                  : "bg-surface-bright text-on-surface hover:bg-surface-variant"
              }`}
            >
              <img
                src={option.image}
                alt={option.name}
                className="w-6 h-6 object-contain"
              />
              <span>{option.name}</span>
            </button>
          );
        })}
      </section>

      {/* Profile & Speech Bubble */}
      <section className="p-6 rounded-2xl bg-surface-bright ink-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-surface-variant border-2 border-cocoa-ink flex items-center justify-center overflow-hidden p-1.5 shrink-0">
              <img
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-bold">{selectedCharacter.name}</h3>
                <span className="px-2 py-0.5 rounded-md bg-primary/15 text-primary font-mono text-xs font-bold border border-cocoa-ink">
                  LV.{character.level}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-secondary-container text-on-secondary-container font-mono text-xs font-bold border border-cocoa-ink">
                  {character.rankCode}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {character.rankTitle}
              </p>
            </div>
          </div>

          {progressPct >= 80 && (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-tertiary-container text-on-tertiary-container border-2 border-cocoa-ink text-xs font-bold self-start sm:self-auto">
              <Award className="w-4 h-4" />
              <span>승급 시험 응시 가능</span>
            </div>
          )}
        </div>

        {/* Speech Bubble */}
        <div className="p-4 rounded-xl bg-surface-variant border-2 border-cocoa-ink flex items-start gap-3">
          <MessageCircleHeart className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-sm font-medium leading-relaxed">
            {character.speech}
          </p>
        </div>

        {/* EXP Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>승급 경험치</span>
            <span className="font-mono">
              {character.exp} / {character.nextRankExp} EXP ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-4 rounded-full bg-surface-container border-2 border-cocoa-ink overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Labor Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-weeding-container text-on-weeding-container ink-card flex items-center justify-between">
          <div>
            <div className="text-xs font-bold opacity-80">누적 제초 횟수</div>
            <div className="font-mono text-3xl font-bold mt-1">
              {character.weedingCount}회
            </div>
          </div>
          <Sprout className="w-10 h-10 opacity-80" />
        </div>

        <div className="p-5 rounded-2xl bg-subjugation-container text-on-subjugation-container ink-card flex items-center justify-between">
          <div>
            <div className="text-xs font-bold opacity-80">누적 토벌 횟수</div>
            <div className="font-mono text-3xl font-bold mt-1">
              {character.subjugationCount}회
            </div>
          </div>
          <Swords className="w-10 h-10 opacity-80" />
        </div>
      </section>
    </div>
  );
}
