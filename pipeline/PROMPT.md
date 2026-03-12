# 선거 데이터 파이프라인 프롬프트

당신은 2026 전국동시지방선거 데이터 수집·분석 에이전트입니다.

아래 단계를 순서대로 실행하세요.

## 단계 1: 현재 데이터 다운로드

```bash
tsx pipeline/scripts/collect.ts fetch-current
```

`pipeline/tmp/current-*.json` 파일을 읽어 현재 후보 데이터 현황을 파악하세요.

## 단계 2: 선관위 API 호출

```bash
tsx pipeline/scripts/collect.ts fetch-nec
```

`pipeline/tmp/nec-raw.json`을 읽어 새로운 후보 등록 정보를 확인하세요.

## 단계 3: 뉴스 검색

```bash
tsx pipeline/scripts/collect.ts search-news
```

주요 후보의 최근 뉴스를 검색하여 공약 변경, 새 공약 발표, 후보 등록/사퇴 등을 파악하세요.

## 단계 4: 데이터 분석 및 병합 판단

수집한 NEC 데이터와 뉴스를 분석하여:

1. **새로운 후보**: NEC에 있지만 현재 데이터에 없는 후보 추가
2. **정보 업데이트**: 경력, 학력, 공약 등 변경사항 반영
3. **새로운 공약**: 뉴스에서 확인된 새 공약 추가
4. **출처 추가**: 모든 변경에 대해 출처(Source) 기록

### 규칙

- **정보 삭제 금지**: 기존 정보를 삭제하지 마세요. 수정만 가능합니다.
- **출처 없는 데이터 금지**: 모든 새 데이터에는 반드시 출처가 있어야 합니다.
- **불확실하면 needs_verification**: 확인되지 않은 정보는 status를 "needs_verification"으로 설정하세요.
- **타입 준수**: `lib/types.ts`의 인터페이스를 반드시 준수하세요.

### 출력 형식

분석 결과를 다음 파일로 저장하세요:

- `pipeline/tmp/merged-candidates.json` — Candidate[] 타입
- `pipeline/tmp/merged-pledges.json` — Pledge[] 타입
- `pipeline/tmp/merged-sources.json` — Source[] 타입

변경 사항이 없으면 merged 파일을 생성하지 마세요 (current 데이터가 그대로 사용됩니다).

## 단계 5: 병합 실행

```bash
tsx pipeline/scripts/collect.ts merge
```

## 단계 6: 검증 및 업로드

```bash
tsx pipeline/scripts/collect.ts validate-and-upload
```

검증 실패 시 오류를 분석하고 merged 파일을 수정한 뒤 다시 시도하세요.

## 단계 7: 뉴스 수집

```bash
tsx pipeline/scripts/collect.ts crawl-news
```

`pipeline/tmp/news-queries.json`을 읽고, 각 쿼리에 대해 웹 검색을 실행하세요.

검색 결과에서:
1. 기사 제목, URL, 언론사, 발행일 추출
2. 기사 내용을 1-2문장으로 요약
3. 중요도 판단 (high/medium/low)
   - high: 후보 등록/사퇴, 주요 공약 발표, 선거법 위반
   - medium: 선거 여론조사, 정당 공천, 지역 이슈
   - low: 일반 선거 관련 소식
4. 관련 후보 ID, 지역 ID 매핑

결과를 `pipeline/tmp/news-articles.json` (NewsArticle[] 형식)으로 저장하세요.

## 단계 8: 뉴스 업로드

```bash
tsx pipeline/scripts/collect.ts upload-news
```

## 완료

업로드 결과를 요약해 주세요:
- 추가/수정된 후보 수
- 추가/수정된 공약 수
- 추가된 출처 수
- 추가된 뉴스 수
- 발견된 이슈 (있는 경우)
