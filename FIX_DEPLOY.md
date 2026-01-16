# Vercel 배포 에러 수정 가이드

## 문제
`@types/js-cookie` 타입 정의가 없어서 빌드 실패

## 해결 방법

### 1단계: 로컬에서 의존성 설치

터미널에서 (Cursor: `Ctrl + ``):
```bash
npm install
```

이렇게 하면 `package-lock.json`이 업데이트됩니다.

### 2단계: 모든 파일 다시 커밋

#### 방법 A: Cursor GUI 사용
1. `Ctrl + Shift + G` (Source Control)
2. 모든 변경된 파일 확인
3. 상단의 `+` 버튼으로 모든 파일 스테이징
4. 커밋 메시지: `Fix: Add @types/js-cookie and update dependencies`
5. `Ctrl + Enter` (커밋)
6. "Sync Changes" 또는 "Push" 클릭

#### 방법 B: 터미널 사용
```bash
git add .
git commit -m "Fix: Add @types/js-cookie and update dependencies"
git push
```

### 3단계: Vercel 자동 재배포 확인

- GitHub에 푸시하면 Vercel이 자동으로 재배포합니다
- Vercel 대시보드에서 배포 상태 확인
- 2-3분 후 완료

## 확인 사항

- `package.json`에 `@types/js-cookie`가 있는지 확인
- `package-lock.json`이 업데이트되었는지 확인
- 모든 파일이 커밋되었는지 확인



