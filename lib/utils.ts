import { regions } from "./data/regions";
import type { Region, SourcedField } from "./types";
import { SERVICE_END_DATE } from "./constants";

// 지역 조회 (정적 — regions는 변경되지 않음)
export function getRegion(regionId: string): Region | null {
  return regions.find((r) => r.id === regionId) ?? null;
}

// 모든 지역 (정적)
export function getAllRegions(): Region[] {
  return regions;
}

// SourcedField 표시 헬퍼
export function displaySourcedValue<T>(
  field: SourcedField<T>,
  formatter?: (value: T) => string
): string {
  if (field.value === null) return "정보 없음";
  if (formatter) return formatter(field.value);
  if (Array.isArray(field.value)) return field.value.join(", ");
  return String(field.value);
}

// 서비스 종료 여부 확인
export function isServiceEnded(): boolean {
  const now = new Date();
  const endDate = new Date(SERVICE_END_DATE + "T23:59:59+09:00");
  return now > endDate;
}
