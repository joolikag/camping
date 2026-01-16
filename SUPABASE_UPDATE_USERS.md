# Supabase에서 사용자 데이터 직접 수정하기

## 방법 1: SQL Editor 사용 (추천)

### 1단계: Supabase 대시보드 접속
1. https://supabase.com 접속
2. 프로젝트 선택
3. 왼쪽 메뉴에서 **"SQL Editor"** 클릭

### 2단계: SQL 실행
`update_users.sql` 파일의 내용을 복사하여 실행하거나, 아래 SQL을 실행:

```sql
-- 19명의 사용자 데이터 업데이트
UPDATE users SET name = '강신오', weight = 1 WHERE id = 'user1';
UPDATE users SET name = '곽유건', weight = 200 WHERE id = 'user2';
UPDATE users SET name = '권성재', weight = 31 WHERE id = 'user3';
UPDATE users SET name = '김한휘', weight = 1 WHERE id = 'user4';
UPDATE users SET name = '나규승', weight = 5 WHERE id = 'user5';
UPDATE users SET name = '남예준', weight = 198 WHERE id = 'user6';
UPDATE users SET name = '문쌍준', weight = 2 WHERE id = 'user7';
UPDATE users SET name = '박요한', weight = 1 WHERE id = 'user8';
UPDATE users SET name = '백진현', weight = 3 WHERE id = 'user9';
UPDATE users SET name = '엄주환', weight = 199 WHERE id = 'user10';
UPDATE users SET name = '엄준원', weight = 2 WHERE id = 'user11';
UPDATE users SET name = '이상현', weight = 1 WHERE id = 'user12';
UPDATE users SET name = '이설민', weight = 4 WHERE id = 'user13';
UPDATE users SET name = '이용현', weight = 1 WHERE id = 'user14';
UPDATE users SET name = '이지훈', weight = 2 WHERE id = 'user15';
UPDATE users SET name = '전현태', weight = 1 WHERE id = 'user16';
UPDATE users SET name = '조서현', weight = 3 WHERE id = 'user17';
UPDATE users SET name = '조현욱', weight = 1 WHERE id = 'user18';
UPDATE users SET name = '최승원', weight = 2 WHERE id = 'user19';
```

### 3단계: 확인
왼쪽 메뉴에서 **"Table Editor"** → **"users"** 테이블 클릭하여 확인

## 방법 2: Table Editor 사용 (GUI)

### 1단계: Table Editor 접속
1. Supabase 대시보드
2. 왼쪽 메뉴에서 **"Table Editor"** 클릭
3. **"users"** 테이블 선택

### 2단계: 직접 수정
- 각 행을 클릭하여 `name`과 `weight` 값 수정
- 저장 버튼 클릭

### 3단계: 일괄 수정
- 여러 행 선택 후 일괄 수정 가능

## 방법 3: 한 번에 INSERT (기존 데이터 삭제 후)

```sql
-- 기존 데이터 삭제 (주의!)
DELETE FROM users;

-- 새 데이터 삽입
INSERT INTO users (id, name, weight) VALUES
('user1', '강신오', 1),
('user2', '곽유건', 200),
('user3', '권성재', 31),
('user4', '김한휘', 1),
('user5', '나규승', 5),
('user6', '남예준', 198),
('user7', '문쌍준', 2),
('user8', '박요한', 1),
('user9', '백진현', 3),
('user10', '엄주환', 199),
('user11', '엄준원', 2),
('user12', '이상현', 1),
('user13', '이설민', 4),
('user14', '이용현', 1),
('user15', '이지훈', 2),
('user16', '전현태', 1),
('user17', '조서현', 3),
('user18', '조현욱', 1),
('user19', '최승원', 2);
```

## 확인 방법

웹사이트에서:
1. 로그인 페이지 (`/login`) 접속
2. 19명의 이름과 가중치가 올바르게 표시되는지 확인

## 주의사항

- ✅ Supabase에서 직접 수정해도 됩니다
- ✅ SQL Editor 사용이 가장 빠릅니다
- ✅ Table Editor는 GUI로 편리합니다
- ⚠️ `voted` 필드는 투표 후 자동으로 변경되므로 수동 수정 권장하지 않음


