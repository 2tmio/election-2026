import type { Candidate, Pledge, Source, PipelineMeta, NewsArticle } from "./types";
import { candidates as fallbackCandidates } from "./data/candidates";
import { pledges as fallbackPledges } from "./data/pledges";
import { sources as fallbackSources } from "./data/sources";

const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL;

async function fetchFromR2<T>(key: string, fallback: T): Promise<T> {
  if (!R2_PUBLIC_URL) return fallback;

  try {
    const res = await fetch(`${R2_PUBLIC_URL}/${key}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function fetchCandidates(): Promise<Candidate[]> {
  return fetchFromR2("candidates.json", fallbackCandidates);
}

export async function fetchPledges(): Promise<Pledge[]> {
  return fetchFromR2("pledges.json", fallbackPledges);
}

export async function fetchSources(): Promise<Source[]> {
  return fetchFromR2("sources.json", fallbackSources);
}

export async function fetchNews(): Promise<NewsArticle[]> {
  return fetchFromR2("news.json", []);
}

export async function fetchMeta(): Promise<PipelineMeta | null> {
  return fetchFromR2<PipelineMeta | null>("meta.json", null);
}
