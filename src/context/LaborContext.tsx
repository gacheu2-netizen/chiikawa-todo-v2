"use client";

import React, { createContext, useContext, useState } from "react";
import type {
  CharacterStatus,
  LaborRepository,
  Quest,
  QuestCategory,
  RewardItem,
} from "@/types/labor";

interface LaborContextValue extends LaborRepository {
  quests: Quest[];
  coins: number;
  character: CharacterStatus;
  rewards: RewardItem[];
}

const INITIAL_REWARDS: RewardItem[] = [
  {
    id: "r-1",
    name: "따끈한 차루메라 라면",
    description: "밤샘 노동 뒤 하치와레와 나눠 먹는 특제 라면",
    cost: 200,
    ownedCount: 0,
    tag: "간식",
  },
  {
    id: "r-2",
    name: "사스마타 무기 손질 키트",
    description: "토벌 성공률을 높여주는 반짝반짝 손질 세트",
    cost: 450,
    ownedCount: 0,
    tag: "장비",
  },
  {
    id: "r-3",
    name: "제초 검정 5급 참고서",
    description: "승급 시험 합격을 위한 알짜배기 요약집",
    cost: 300,
    ownedCount: 0,
    tag: "학습",
  },
  {
    id: "r-4",
    name: "커다란 푸딩",
    description: "오늘 하루 수고한 나에게 주는 달콤한 보수",
    cost: 150,
    ownedCount: 0,
    tag: "간식",
  },
];

interface RankTier {
  minLevel: number;
  rankCode: string;
  rankTitle: string;
  speech: string;
}

const RANK_TIERS: RankTier[] = [
  {
    minLevel: 5,
    rankCode: "RANK-1",
    rankTitle: "제초 검정 1급 마스터",
    speech: "어엿한 프로 노동자! 어떤 의뢰든 자신 있게 해낼 수 있어!",
  },
  {
    minLevel: 4,
    rankCode: "RANK-2",
    rankTitle: "제초 검정 2급 정예",
    speech: "사스마타 다루는 솜씨가 제법 늘었어! 조금만 더 힘내자!",
  },
  {
    minLevel: 3,
    rankCode: "RANK-3",
    rankTitle: "제초 검정 3급 숙련자",
    speech: "이제 제초도 토벌도 거뜬해! 보수로 맛있는 거 사 먹어야지!",
  },
  {
    minLevel: 2,
    rankCode: "RANK-4",
    rankTitle: "제초 검정 4급 합격자",
    speech: "드디어 첫 승급을 해냈어! 다음 급수도 꼭 따낼 거야!",
  },
  {
    minLevel: 1,
    rankCode: "RANK-5",
    rankTitle: "제초 검정 5급 견습생",
    speech: "오늘도 제초랑 토벌 열심히 해서 꼭 합격할 거야! (으… 무섭지만 힘내자!)",
  },
];

function getRankTier(level: number): RankTier {
  return (
    RANK_TIERS.find((tier) => level >= tier.minLevel) ??
    RANK_TIERS[RANK_TIERS.length - 1]
  );
}

const LaborContext = createContext<LaborContextValue | null>(null);

export function LaborProvider({ children }: { children: React.ReactNode }) {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [coins, setCoins] = useState<number>(0);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [weedingCount, setWeedingCount] = useState<number>(0);
  const [subjugationCount, setSubjugationCount] = useState<number>(0);

  const exp = weedingCount * 20 + subjugationCount * 50;
  const level = Math.floor(exp / 150) + 1;
  const tier = getRankTier(level);

  const character: CharacterStatus = {
    name: "치이카와",
    rankCode: tier.rankCode,
    rankTitle: tier.rankTitle,
    level,
    exp,
    nextRankExp: level * 150,
    weedingCount,
    subjugationCount,
    speech: tier.speech,
  };

  const toggleQuest = async (id: string) => {
    const target = quests.find((q) => q.id === id);
    if (!target) return;

    const nextCompleted = !target.completed;
    const delta = nextCompleted ? target.reward : -target.reward;

    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, completed: nextCompleted } : q))
    );
    setCoins((c) => Math.max(0, c + delta));
    if (target.category === "weeding") {
      setWeedingCount((n) => Math.max(0, n + (nextCompleted ? 1 : -1)));
    } else {
      setSubjugationCount((n) => Math.max(0, n + (nextCompleted ? 1 : -1)));
    }
  };

  const addQuest = async (
    title: string,
    category: QuestCategory,
    reward: number
  ) => {
    const newQuest: Quest = {
      id: `q-${Date.now()}`,
      title,
      category,
      reward,
      completed: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setQuests((prev) => [newQuest, ...prev]);
  };

  const deleteQuest = async (id: string) => {
    const target = quests.find((q) => q.id === id);
    if (target?.completed) {
      setCoins((c) => Math.max(0, c - target.reward));
      if (target.category === "weeding") {
        setWeedingCount((n) => Math.max(0, n - 1));
      } else {
        setSubjugationCount((n) => Math.max(0, n - 1));
      }
    }
    setQuests((prev) => prev.filter((q) => q.id !== id));
  };

  const purchaseReward = async (id: string) => {
    const target = rewards.find((r) => r.id === id);
    if (!target || coins < target.cost) return false;
    setCoins((c) => c - target.cost);
    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ownedCount: r.ownedCount + 1 } : r))
    );
    return true;
  };

  const consumeReward = async (id: string) => {
    const target = rewards.find((r) => r.id === id);
    if (!target || target.ownedCount <= 0) return false;
    setRewards((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, ownedCount: Math.max(0, r.ownedCount - 1) } : r
      )
    );
    return true;
  };

  return (
    <LaborContext.Provider
      value={{
        quests,
        coins,
        character,
        rewards,
        toggleQuest,
        addQuest,
        deleteQuest,
        purchaseReward,
        consumeReward,
      }}
    >
      {children}
    </LaborContext.Provider>
  );
}

export function useLabor() {
  const ctx = useContext(LaborContext);
  if (!ctx) {
    throw new Error("useLabor must be used within LaborProvider");
  }
  return ctx;
}
