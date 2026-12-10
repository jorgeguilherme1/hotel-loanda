"use client";

import { useEffect, useState } from "react";
import type { Lang } from "./types";

/**
 * Official USD → AOA rate published by Banco Nacional de Angola (BNA),
 * read through Frankfurter's public mirror of BNA's daily table.
 * Fetched once per day per visitor; if it can't be fetched, USD prices are
 * hidden rather than shown with an old rate.
 */
const ENDPOINT =
  "https://api.frankfurter.dev/v2/providers/bna/rates?base=USD&quotes=AOA";
const STORAGE_KEY = "bna-usd-aoa";

export type BnaRate = {
  /** Kwanzas per 1 US dollar. */
  rate: number;
  /** Date of the BNA table the rate comes from (YYYY-MM-DD). */
  date: string;
};

type Stored = BnaRate & { fetchedOn: string };

function todayInLuanda(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Luanda" }).format(
    new Date(),
  );
}

function readStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Stored;
    return typeof parsed.rate === "number" && parsed.rate > 0 ? parsed : null;
  } catch {
    return null;
  }
}

let inflight: Promise<BnaRate | null> | null = null;

async function fetchRate(): Promise<BnaRate | null> {
  const today = todayInLuanda();
  const stored = readStored();
  if (stored && stored.fetchedOn === today) return stored;

  inflight ??= fetch(ENDPOINT)
    .then((response) => (response.ok ? response.json() : null))
    .then((data: Array<{ date: string; quote: string; rate: number }> | null) => {
      const row = data?.find((item) => item.quote === "AOA");
      if (!row || !(row.rate > 0)) return null;
      const value: Stored = { rate: row.rate, date: row.date, fetchedOn: today };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      } catch {
        // Storage full or blocked: the rate still works for this visit.
      }
      return value;
    })
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

/** Today's BNA USD rate, or null while loading or if it is unavailable. */
export function useBnaUsdRate(): BnaRate | null {
  const [rate, setRate] = useState<BnaRate | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchRate().then((value) => {
      if (!cancelled) setRate(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return rate;
}

export function formatUsd(kwanzas: number, rate: number, lang: Lang): string {
  const [integer, decimals] = (kwanzas / rate).toFixed(2).split(".");
  const grouped = integer.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    lang === "pt" ? "." : ",",
  );
  return `$${grouped}${lang === "pt" ? "," : "."}${decimals}`;
}

export function formatRateDate(date: string, lang: Lang): string {
  const [y, m, d] = date.split("-");
  return lang === "pt" ? `${d}/${m}/${y}` : `${m}/${d}/${y}`;
}
