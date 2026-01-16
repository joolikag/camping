# 아이디 저장 관련 파일 구조

## 주요 파일 위치

### 1. **lib/auth.ts** ⭐ (가장 중요)
- **역할**: 쿠키를 사용한 사용자 세션 관리
- **저장 위치**: 브라우저 쿠키
- **저장 키**:
  - `awards_user_id`: 사용자 ID
  - `user_{userId}`: 사용자 전체 정보 (JSON)
- **주요 함수**:
  - `setUserSession()`: 로그인 시 세션 저장
  - `getCurrentUser()`: 현재 로그인한 사용자 정보 가져오기
  - `clearUserSession()`: 로그아웃 시 세션 삭제

### 2. **app/login/page.tsx**
- **역할**: 로그인 페이지
- **기능**: 사용자 선택 → `setUserSession()` 호출 → 쿠키에 저장

### 3. **lib/db.ts**
- **역할**: Supabase에서 사용자 데이터 가져오기
- **함수**: `getUsers()` - 모든 사용자 목록 가져오기

### 4. **types/database.ts**
- **역할**: 사용자 데이터 타입 정의
- **타입**: `DatabaseUser` - id, name, weight, voted

## 데이터 흐름

1. **Supabase (users 테이블)** 
   → 실제 사용자 데이터 저장 (19명의 명단)

2. **lib/db.ts** 
   → Supabase에서 사용자 목록 가져오기

3. **app/login/page.tsx** 
   → 사용자가 이름 선택

4. **lib/auth.ts** 
   → 선택한 사용자 정보를 쿠키에 저장
   - `Cookies.set('awards_user_id', userId)`
   - `Cookies.set('user_{userId}', userData)`

5. **다른 페이지들**
   → `getCurrentUser()`로 쿠키에서 사용자 정보 읽기

## 쿠키 저장 형식

```javascript
// 사용자 ID
'awards_user_id' = 'user1'

// 사용자 전체 정보 (JSON)
'user_user1' = '{"id":"user1","name":"김철수","weight":1,"voted":false}'
```

## 수정이 필요한 경우

- **세션 저장 방식 변경**: `lib/auth.ts` 수정
- **로그인 로직 변경**: `app/login/page.tsx` 수정
- **사용자 데이터 구조 변경**: `types/database.ts` 수정


