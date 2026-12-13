"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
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
  const [userId, setUserId] = useState<string | null>(null);
  const [quests, setQuests] = useState<Quest[]>([]);
  const [coins, setCoins] = useState<number>(0);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [weedingCount, setWeedingCount] = useState<number>(0);
  const [subjugationCount, setSubjugationCount] = useState<number>(0);

  useEffect(() => {
    let active = true;

    async function initSessionAndLoad() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      let uid = session?.user?.id ?? null;
      if (!uid) {
        const { data: anonData, error: anonError } =
          await supabase.auth.signInAnonymously();
        if (anonError) {
          console.error("Anonymous sign-in failed:", anonError.message);
          return;
        }
        uid = anonData.user?.id ?? null;
      }

      if (!uid || !active) return;
      setUserId(uid);

      const [questsRes, profileRes, rewardsRes] = await Promise.all([
        supabase
          .from("quests")
          .select("id, title, category, reward, completed, created_at")
          .eq("user_id", uid)
          .order("inserted_at", { ascending: false }),
        supabase
          .from("labor_profiles")
          .select("coins, weeding_count, subjugation_count")
          .eq("user_id", uid)
          .maybeSingle(),
        supabase
          .from("user_rewards")
          .select("reward_id, owned_count")
          .eq("user_id", uid),
      ]);

      if (!active) return;

      if (questsRes.data) {
        setQuests(
          questsRes.data.map((row) => ({
            id: row.id,
            title: row.title,
            category: row.category as QuestCategory,
            reward: row.reward,
            completed: row.completed,
            createdAt: row.created_at,
          }))
        );
      }

      if (profileRes.data) {
        setCoins(profileRes.data.coins);
        setWeedingCount(profileRes.data.weeding_count);
        setSubjugationCount(profileRes.data.subjugation_count);
      } else {
        await supabase.from("labor_profiles").upsert({
          user_id: uid,
          coins: 0,
          weeding_count: 0,
          subjugation_count: 0,
        });
      }

      if (rewardsRes.data) {
        const ownedMap = new Map(
          rewardsRes.data.map((r) => [r.reward_id, r.owned_count])
        );
        setRewards(
          INITIAL_REWARDS.map((item) => ({
            ...item,
            ownedCount: ownedMap.get(item.id) ?? 0,
          }))
        );
      }
    }

    initSessionAndLoad();

    return () => {
      active = false;
    };
  }, []);

  const syncProfile = async (
    nextCoins: number,
    nextWeeding: number,
    nextSubjugation: number
  ) => {
    if (!userId) return;
    await supabase.from("labor_profiles").upsert({
      user_id: userId,
      coins: nextCoins,
      weeding_count: nextWeeding,
      subjugation_count: nextSubjugation,
      updated_at: new Date().toISOString(),
    });
  };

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
    const nextCoins = Math.max(0, coins + delta);
    const nextWeeding =
      target.category === "weeding"
        ? Math.max(0, weedingCount + (nextCompleted ? 1 : -1))
        : weedingCount;
    const nextSubjugation =
      target.category === "subjugation"
        ? Math.max(0, subjugationCount + (nextCompleted ? 1 : -1))
        : subjugationCount;

    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, completed: nextCompleted } : q))
    );
    setCoins(nextCoins);
    setWeedingCount(nextWeeding);
    setSubjugationCount(nextSubjugation);

    if (userId) {
      await Promise.all([
        supabase
          .from("quests")
          .update({ completed: nextCompleted })
          .eq("id", id)
          .eq("user_id", userId),
        syncProfile(nextCoins, nextWeeding, nextSubjugation),
      ]);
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

    if (userId) {
      await supabase.from("quests").insert({
        id: newQuest.id,
        user_id: userId,
        title: newQuest.title,
        category: newQuest.category,
        reward: newQuest.reward,
        completed: newQuest.completed,
        created_at: newQuest.createdAt,
      });
    }
  };

  const deleteQuest = async (id: string) => {
    const target = quests.find((q) => q.id === id);
    let nextCoins = coins;
    let nextWeeding = weedingCount;
    let nextSubjugation = subjugationCount;

    if (target?.completed) {
      nextCoins = Math.max(0, coins - target.reward);
      if (target.category === "weeding") {
        nextWeeding = Math.max(0, weedingCount - 1);
      } else {
        nextSubjugation = Math.max(0, subjugationCount - 1);
      }
      setCoins(nextCoins);
      setWeedingCount(nextWeeding);
      setSubjugationCount(nextSubjugation);
    }

    setQuests((prev) => prev.filter((q) => q.id !== id));

    if (userId) {
      await Promise.all([
        supabase.from("quests").delete().eq("id", id).eq("user_id", userId),
        ...(target?.completed
          ? [syncProfile(nextCoins, nextWeeding, nextSubjugation)]
          : []),
      ]);
    }
  };

  const purchaseReward = async (id: string) => {
    const target = rewards.find((r) => r.id === id);
    if (!target || coins < target.cost) return false;

    const nextCoins = coins - target.cost;
    const nextOwned = target.ownedCount + 1;

    setCoins(nextCoins);
    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ownedCount: nextOwned } : r))
    );

    if (userId) {
      await Promise.all([
        syncProfile(nextCoins, weedingCount, subjugationCount),
        supabase.from("user_rewards").upsert({
          user_id: userId,
          reward_id: id,
          owned_count: nextOwned,
        }),
      ]);
    }
    return true;
  };

  const consumeReward = async (id: string) => {
    const target = rewards.find((r) => r.id === id);
    if (!target || target.ownedCount <= 0) return false;

    const nextOwned = Math.max(0, target.ownedCount - 1);
    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ownedCount: nextOwned } : r))
    );

    if (userId) {
      await supabase.from("user_rewards").upsert({
        user_id: userId,
        reward_id: id,
        owned_count: nextOwned,
      });
    }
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
