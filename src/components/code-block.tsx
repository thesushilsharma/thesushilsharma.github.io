"use client";

import { Check, Copy, Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import TypingText from "./animations/typing-text";

const TABS = [
  {
    id: "cpp",
    label: "solver.cpp",
    code: `#include <iostream>
#include <vector>
#include <algorithm>

template <typename T>
class MatrixSolver {
public:
    void optimize(std::vector<T>& data) {
        // SIMD-optimized parallel processing
        #pragma omp parallel for
        for (size_t i = 0; i < data.size(); ++i) {
            data[i] = compute_gradient(data[i]);
        }
    }

private:
    T compute_gradient(T value) {
        return value * 0.99f + 0.01f; // Momentum
    }
};`,
  },
  {
    id: "blockchain",
    label: "contract.ts",
    code: `import { useContractRead, useContractWrite } from 'wagmi'
import { parseEther } from 'viem'
import { abi } from './abi'

export function useSwap() {
  const { writeAsync } = useContractWrite({
    address: '0x...',
    abi,
    functionName: 'swapExactTokensForETH'
  })

  const handleSwap = async (amount: string) => {
    try {
      await writeAsync({
        args: [parseEther(amount), 0n, [], Date.now()],
        value: 0n,
      })
    } catch (err) {
      console.error("Transaction failed", err)
    }
  }

  return { handleSwap }
}`,
  },
  {
    id: "jupyter",
    label: "analysis.ipynb",
    code: `import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load blockchain transaction data
df = pd.read_csv('transactions.csv')

# Analyze gas fee trends
plt.figure(figsize=(12, 6))
sns.lineplot(data=df, x='block_number', y='gas_price')
plt.title('Gas Price Volatility (7D)')
plt.show()

# Calculate moving average
df['ma_50'] = df['gas_price'].rolling(window=50).mean()
print(df.head())`,
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function CodeBlock() {
  const [activeTab, setActiveTab] = useState(0);
  const [key, setKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  // Autoplay tab switching with user-controlled pause (WCAG 2.2.2)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TABS.length);
      setKey((k) => k + 1);
    }, 15000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleSelectTab = (index: number) => {
    setActiveTab(index);
    setKey((k) => k + 1);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TABS[activeTab].code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const active = TABS[activeTab];

  return (
    <div className="relative mx-auto mt-6 w-full max-w-3xl select-none">
      <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-[#0B0B0D] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#FF5F56]" />
            <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="size-2.5 rounded-full bg-[#27C93F]" />
          </div>

          {/* File Tabs */}
          <div
            role="tablist"
            aria-label="Code samples"
            className="flex items-center gap-1"
          >
            {TABS.map((tab, i) => {
              const isSelected = activeTab === i;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`code-panel-${tab.id}`}
                  onClick={() => handleSelectTab(i)}
                  className={cn(
                    "relative rounded-md px-2.5 py-1 font-mono text-xs transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 active:scale-[0.97]",
                    isSelected
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="code-tab-indicator"
                      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                      className="absolute inset-0 rounded-md bg-white/12"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Playback & Copy Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused ? "Resume tab rotation" : "Pause tab rotation"
              }
              className="flex size-7 items-center justify-center rounded-md text-zinc-400 transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white/70 active:scale-[0.94]"
            >
              {isPaused ? (
                <Play className="size-3.5" aria-hidden="true" />
              ) : (
                <Pause className="size-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Code copied" : "Copy code snippet"}
              className="flex size-7 items-center justify-center rounded-md text-zinc-400 transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white/70 active:scale-[0.94]"
            >
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                >
                  <Check
                    className="size-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                </motion.span>
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Code Window */}
        <div
          id={`code-panel-${active.id}`}
          role="tabpanel"
          className="relative min-h-[290px] overflow-hidden p-5"
        >
          <pre className="overflow-hidden font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-zinc-100 select-text">
            <TypingText
              key={key}
              text={active.code}
              as="span"
              typingSpeed={22}
              loop={false}
              showCursor={true}
              cursorClassName="h-4 bg-zinc-200"
              variableSpeed={{ min: 8, max: 22 }}
              className="inline-block"
            />
          </pre>

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
