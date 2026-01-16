# 새로 추가된 기능 가이드

## ✅ 완료된 기능

### 1. 원그래프로 실시간 투표수 시각화
- **위치**: 메인 페이지 (`app/page.tsx`)
- **기능**: 
  - 투표 완료 후 원그래프(Pie Chart)로 결과 표시
  - 3초마다 자동 업데이트
  - 골드 계열 색상으로 시각화
  - 후보자별 득표수와 비율 표시
- **라이브러리**: `recharts`

### 2. 엑셀 파일 다운로드
- **위치**: 관리자 대시보드 (`app/admin/dashboard/page.tsx`)
- **기능**:
  - 각 투표의 "📥 엑셀" 버튼 클릭
  - 3개의 시트로 구성된 엑셀 파일 다운로드:
    1. 투표결과 (순위, 후보자명, 득표수, 비율)
    2. 투표상세기록 (투표시간, 사용자명, 가중치, 선택한후보)
    3. 사용자별현황 (이름, 가중치, 투표여부, 선택한후보)
- **라이브러리**: `xlsx` (SheetJS)
- **파일**: `lib/exportToExcel.ts`

### 3. 사용자 데이터 업데이트
- **파일**: `update_users.sql`, `database_setup.sql`
- **내용**: SUPABASE_SETUP.md에 있는 실제 19명의 이름과 가중치로 업데이트

## 📦 설치해야 할 패키지

터미널에서 실행:
```bash
npm install recharts xlsx
```

## 🔧 데이터베이스 업데이트

### 1. 사용자 데이터 업데이트
Supabase SQL Editor에서 `update_users.sql` 파일의 내용 실행:

```sql
UPDATE users SET name = '강신오', weight = 1 WHERE id = 'user1';
UPDATE users SET name = '곽유건', weight = 200 WHERE id = 'user2';
-- ... (전체 내용은 update_users.sql 참고)
```

또는 한 번에:
```sql
-- update_users.sql 파일의 전체 내용 복사하여 실행
```

### 2. polls 테이블에 is_active 컬럼 추가 (아직 안 했다면)
```sql
ALTER TABLE polls ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT FALSE;
```

## 📊 사용 방법

### 원그래프 보기
1. 일반 사용자로 로그인
2. 투표 완료
3. 메인 페이지에서 원그래프 자동 표시
4. 3초마다 자동 업데이트

### 엑셀 다운로드
1. 관리자로 로그인 (`/admin/login`)
2. 관리자 대시보드 접속
3. 원하는 투표의 "📥 엑셀" 버튼 클릭
4. 자동으로 다운로드됨

## 📁 생성된 파일

- `components/PieChart.tsx` - 원그래프 컴포넌트
- `lib/exportToExcel.ts` - 엑셀 다운로드 함수
- `update_users.sql` - 사용자 데이터 업데이트 SQL
- `EXCEL_EXPORT_GUIDE.md` - 엑셀 다운로드 가이드
- `NEW_FEATURES.md` - 이 파일

## ⚠️ 주의사항

1. **패키지 설치 필수**: `npm install recharts xlsx` 실행 필요
2. **데이터베이스 업데이트**: `update_users.sql` 실행 필요
3. **브라우저 호환성**: 엑셀 다운로드는 모든 최신 브라우저에서 작동


