"use client";

import React, { useState } from "react";
import { Coins, PackageCheck, ShoppingBag } from "lucide-react";
import { useLabor } from "@/context/LaborContext";

export default function RewardShopPage() {
  const { rewards, coins, purchaseReward, consumeReward } = useLabor();
  const [notice, setNotice] = useState<string | null>(null);

  const handleBuy = async (id: string, name: string) => {
    const ok = await purchaseReward(id);
    setNotice(
      ok
        ? `"${name}" 보상을 획득했습니다!`
        : "보수(코인)가 부족합니다. 노동 일지에서 퀘스트를 완료해 보세요."
    );
  };

  const handleUse = async (id: string, name: string) => {
    const ok = await consumeReward(id);
    setNotice(
      ok
        ? `"${name}" 보상을 사용했습니다!`
        : "보유한 보상이 없습니다."
    );
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant text-xs font-semibold border border-cocoa-ink">
            REWARD SHOP
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-2">
            보수 상점
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">
            열심히 모은 보수(코인)로 간식과 장비를 교환하세요.
          </p>
        </div>

        <div className="px-4 py-2.5 rounded-xl bg-secondary-container text-on-secondary-container ink-card flex items-center gap-2 self-start sm:self-auto font-mono font-bold">
          <Coins className="w-5 h-5" />
          <span>{coins.toLocaleString()} 원</span>
        </div>
      </header>

      {notice && (
        <div className="p-3.5 rounded-xl bg-surface-variant border-2 border-cocoa-ink text-sm font-semibold">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rewards.map((item) => {
          const affordable = coins >= item.cost;
          return (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-surface-bright ink-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-surface-container text-xs font-semibold border border-cocoa-ink">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-on-surface-variant">
                    <PackageCheck className="w-3.5 h-3.5" />
                    보유 {item.ownedCount}개
                  </span>
                </div>
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                <div className="flex items-center gap-1 font-mono font-bold text-base">
                  <Coins className="w-4 h-4 text-secondary" />
                  <span>{item.cost}원</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={item.ownedCount <= 0}
                    onClick={() => handleUse(item.id, item.name)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ink-button ${
                      item.ownedCount > 0
                        ? "bg-surface-variant text-on-surface-variant cursor-pointer"
                        : "bg-surface-container text-on-surface-variant opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <span>사용하기</span>
                  </button>
                  <button
                    type="button"
                    disabled={!affordable}
                    onClick={() => handleBuy(item.id, item.name)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold ink-button ${
                      affordable
                        ? "bg-primary text-on-primary cursor-pointer"
                        : "bg-surface-container text-on-surface-variant opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>교환하기</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
