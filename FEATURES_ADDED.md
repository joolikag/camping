# 추가된 기능 목록

## ✅ 완료된 기능

### 1. 중복 투표 방지 강화
- **파일**: `app/vote/[id]/page.tsx`, `lib/db.ts`
- **기능**: 
  - `hasUserVotedInPoll()` 함수로 사용자가 이미 투표했는지 확인
  - 투표 페이지 진입 시 자동 체크
  - 투표 버튼 클릭 시 다시 한 번 체크
  - 한 명당 한 번만 투표 가능

### 2. 실시간 투표 결과 그래프
- **파일**: `app/page.tsx`
- **기능**:
  - 투표 완료 후 메인 페이지에서 실시간 결과 그래프 표시
  - 3초마다 자동 업데이트
  - 후보자별 득표수, 비율, 순위 표시
  - 골드 그라데이션 진행 바

### 3. 활성 투표 관리 (한 번에 하나만)
- **파일**: 
  - `types/database.ts` - `is_active` 필드 추가
  - `lib/db.ts` - `getActivePoll()`, `setActivePoll()` 함수 추가
  - `app/page.tsx` - 활성 투표만 표시
  - `app/admin/dashboard/page.tsx` - 활성 투표 설정 기능
  - `database_setup.sql` - `is_active` 컬럼 추가
- **기능**:
  - 관리자가 투표를 활성화하면 다른 투표는 자동으로 비활성화
  - 일반 사용자는 활성화된 투표만 볼 수 있음
  - 관리자 대시보드에서 "활성화" 버튼으로 설정

## 📝 데이터베이스 변경사항

### polls 테이블에 추가된 필드
```sql
is_active BOOLEAN DEFAULT FALSE
```

### Supabase에서 실행해야 할 SQL
```sql
ALTER TABLE polls ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT FALSE;
```

## 🎯 사용 방법

### 관리자
1. 관리자 대시보드 접속
2. 투표 목록에서 원하는 투표의 "활성화" 버튼 클릭
3. 다른 투표는 자동으로 비활성화됨

### 일반 사용자
1. 로그인 후 활성화된 투표만 표시됨
2. 투표 완료 후 메인 페이지에서 실시간 결과 그래프 확인
3. 한 번 투표하면 다시 투표 불가

## ⚠️ 주의사항

- Supabase 데이터베이스에 `is_active` 컬럼을 추가해야 함
- 기존 투표는 모두 `is_active = false` 상태
- 관리자가 하나를 활성화하면 나머지는 자동 비활성화


