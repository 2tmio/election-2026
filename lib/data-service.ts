import "server-only";

import type { Candidate, Pledge, Source, Region, NewsArticle } from "./types";
import { regions } from "./data/regions";
import { fetchCandidates, fetchPledges, fetchSources, fetchNews } from "./r2";

// 후보자 조회
export async function getCandidate(
  candidateId: string
): Promise<Candidate | null> {
  const candidates = await fetchCandidates();
  return candidates.find((c) => c.id === candidateId) ?? null;
}

// 지역별 후보자 목록
export async function getCandidatesByRegion(
  regionId: string
): Promise<Candidate[]> {
  const candidates = await fetchCandidates();
  return candidates
    .filter((c) => c.regionId === regionId)
    .sort((a, b) => (a.candidateNumber ?? 999) - (b.candidateNumber ?? 999));
}

// 모든 후보자
export async function getAllCandidates(): Promise<Candidate[]> {
  return fetchCandidates();
}

// 후보자별 공약 목록
export async function getPledgesByCandidate(
  candidateId: string
): Promise<Pledge[]> {
  const pledges = await fetchPledges();
  return pledges.filter((p) => p.candidateId === candidateId);
}

// 출처 조회
export async function getSource(
  sourceId: string | null
): Promise<Source | null> {
  if (!sourceId) return null;
  const sources = await fetchSources();
  return sources.find((s) => s.id === sourceId) ?? null;
}

// 모든 출처
export async function getAllSources(): Promise<Source[]> {
  return fetchSources();
}

// 후보가 있는 지역 목록
export async function getRegionsWithCandidates(): Promise<Region[]> {
  const candidates = await fetchCandidates();
  const regionIds = new Set(candidates.map((c) => c.regionId));
  return regions.filter((r) => regionIds.has(r.id));
}

// 후보 수 포함 지역 목록
export async function getRegionsWithCandidateCounts(): Promise<
  Array<Region & { candidateCount: number }>
> {
  const candidates = await fetchCandidates();
  const countMap = new Map<string, number>();
  for (const c of candidates) {
    countMap.set(c.regionId, (countMap.get(c.regionId) ?? 0) + 1);
  }
  return regions
    .filter((r) => countMap.has(r.id))
    .map((r) => ({ ...r, candidateCount: countMap.get(r.id)! }));
}

// 모든 뉴스
export async function getAllNews(): Promise<NewsArticle[]> {
  const news = await fetchNews();
  return news.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

// 후보별 뉴스
export async function getNewsByCandidate(
  candidateId: string
): Promise<NewsArticle[]> {
  const news = await fetchNews();
  return news
    .filter((n) => n.candidateIds.includes(candidateId))
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

// 지역별 뉴스
export async function getNewsByRegion(
  regionId: string
): Promise<NewsArticle[]> {
  const news = await fetchNews();
  return news
    .filter((n) => n.regionIds.includes(regionId))
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}
