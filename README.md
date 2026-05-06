# 🎨 Hunt Your Color

일상 속에서 나만의 색을 발견하고 기록하는 컬러헌팅 웹앱

## 배포 방법

### 1. GitHub 레포지토리 생성

1. [github.com/new](https://github.com/new) 에서 새 레포지토리 생성
2. 레포 이름: `color-hunt-app` (원하는 이름으로)
3. Public 선택 → Create repository

### 2. 코드 업로드

다운로드 받은 zip을 풀고 터미널에서:

```bash
cd color-hunt-app
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/color-hunt-app.git
git push -u origin main
```

### 3. Vercel 배포

1. [vercel.com](https://vercel.com) 접속 → GitHub로 로그인
2. "Add New Project" 클릭
3. 방금 만든 `color-hunt-app` 레포 선택
4. Framework Preset: `Vite` 자동 감지됨
5. "Deploy" 클릭 → 1~2분 후 배포 완료!
6. `https://color-hunt-app.vercel.app` 같은 URL이 생성됨

### 4. 아이폰 홈 화면 추가

1. Safari에서 배포된 URL 접속
2. 하단 공유 버튼 (□↑) 탭
3. "홈 화면에 추가" 선택
4. "추가" 탭 → 앱처럼 사용 가능!

### 5. 이후 수정 반영

1. Claude에서 코드 수정 → 파일 다운로드
2. 프로젝트 폴더에서 변경된 파일 교체
3. 터미널:
```bash
git add .
git commit -m "update"
git push
```
4. Vercel이 자동으로 재배포 (약 30초~1분)

## 로컬 개발

```bash
npm install
npm run dev
```

## 기술 스택

- React 18
- Vite 5
- PWA (Progressive Web App)
