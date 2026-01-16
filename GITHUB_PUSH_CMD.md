# CMD에서 GitHub에 Push하기 - 완벽 가이드

## 전체 과정 요약

1. Git 저장소 초기화
2. 파일 추가 (Staging)
3. 커밋 (Commit)
4. GitHub 저장소 생성
5. Remote 연결
6. Push

---

## 1단계: CMD 열기

1. Windows 키 + R
2. `cmd` 입력 후 Enter
3. 또는 시작 메뉴에서 "명령 프롬프트" 검색

---

## 2단계: 프로젝트 폴더로 이동

```cmd
cd /d "C:\Users\jooli\OneDrive\바탕 화면\cursor\camping"
```

**확인**: 프롬프트에 경로가 표시되면 성공
```
C:\Users\jooli\OneDrive\바탕 화면\cursor\camping>
```

---

## 3단계: Git 저장소 초기화 (처음 한 번만)

```cmd
git init
```

**결과**: `.git` 폴더가 생성됨

---

## 4단계: 모든 파일 추가 (Staging)

```cmd
git add .
```

**의미**: 현재 폴더의 모든 파일을 Git에 추가

**확인**: 아무 메시지가 없으면 성공 (정상)

---

## 5단계: 커밋 (Commit)

```cmd
git commit -m "Initial commit"
```

또는 더 자세한 메시지:
```cmd
git commit -m "제 1회 캠핑 시상식 - 기능 추가"
```

**의미**: 추가한 파일들을 저장소에 기록

**결과 예시**:
```
[master (root-commit) abc1234] Initial commit
 31 files changed, 4198 insertions(+)
```

---

## 6단계: GitHub에서 저장소 생성

### 브라우저에서:
1. https://github.com 접속 → 로그인
2. 우측 상단 **"+"** 버튼 → **"New repository"**
3. Repository name: `awards-ceremony` (또는 원하는 이름)
4. **Public** 또는 **Private** 선택
5. ⚠️ **"Initialize this repository with a README" 체크 해제**
6. **"Create repository"** 클릭

---

## 7단계: Remote 연결

GitHub 저장소를 만든 후, GitHub에서 제공하는 URL을 사용:

```cmd
git remote add origin https://github.com/당신의사용자명/저장소이름.git
```

**예시**:
```cmd
git remote add origin https://github.com/joolikag/awards-ceremony.git
```

**확인**:
```cmd
git remote -v
```

다음과 같이 보여야 함:
```
origin  https://github.com/joolikag/awards-ceremony.git (fetch)
origin  https://github.com/joolikag/awards-ceremony.git (push)
```

---

## 8단계: 브랜치 이름 변경 (필요한 경우)

```cmd
git branch -M main
```

**의미**: 브랜치 이름을 `master`에서 `main`으로 변경

---

## 9단계: GitHub에 Push

```cmd
git push -u origin main
```

**의미**: 로컬 저장소를 GitHub에 업로드

**처음 Push 시**:
- 브라우저가 자동으로 열림
- GitHub 로그인/인증 필요
- "Authorize Git Credential Manager" 클릭
- 인증 완료 후 자동으로 Push 진행

**성공 메시지**:
```
Enumerating objects: 31, done.
Counting objects: 100% (31/31), done.
Delta compression using up to X threads
Compressing objects: 100% (XX/XX), done.
Writing objects: 100% (31/31), XX KiB | XX MiB/s, done.
Total 31 (delta X), reused 0 (delta 0), pack-reused 0
To https://github.com/joolikag/awards-ceremony.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

## 이후 변경사항 Push하기

파일을 수정한 후:

```cmd
git add .
git commit -m "변경사항 설명"
git push
```

---

## 전체 명령어 한 번에 (복사용)

```cmd
cd /d "C:\Users\jooli\OneDrive\바탕 화면\cursor\camping"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/당신의사용자명/저장소이름.git
git branch -M main
git push -u origin main
```

---

## 문제 해결

### "Repository not found" 에러
- 저장소 이름이 정확한지 확인
- GitHub 사용자명이 맞는지 확인
- 저장소가 실제로 생성되었는지 확인

### "Authentication failed" 에러
- 브라우저에서 GitHub 로그인 확인
- Personal Access Token 필요할 수 있음

### Remote URL 확인/수정
```cmd
git remote -v          # 현재 URL 확인
git remote remove origin   # 기존 URL 제거
git remote add origin 새_URL   # 새 URL 추가
```

---

## 팁

- **한 번에 여러 파일 커밋**: `git add .` 후 `git commit -m "메시지"`
- **특정 파일만 커밋**: `git add 파일명` 후 `git commit -m "메시지"`
- **커밋 메시지 확인**: `git log` (최근 커밋 목록)
- **상태 확인**: `git status` (변경된 파일 확인)

