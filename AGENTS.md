## 이 앱
2027 디자인 포트폴리오 Kim Nahyeong. 검은 배경의 Portfolio 앨범을 펼쳐 프로필과 이력, 세 트랙을 본다. 모바일 세로에서는 프로필과 이력을 한 장씩 본다.
표지, CD, 좌우 내지 이미지, SNS와 프로필은 main.js 상단의 주석에서 교체한다. 표지 이미지는 먼저 불러오고, 로딩 중에도 불투명한 파란 배경으로 내지가 비치지 않게 한다. 커버가 보일 때 CD가 천천히 회전하고 커버를 열면 멈춘다. 이력과 디자인 도구는 텍스트로 편집한다. 표지는 paint.py, 내지와 푸른빛 CD는 booklet.py로 만들었다. CD의 하얀 별빛은 그림에 포함되어 있다.
style.css 상단에서 글꼴과 굵기를 설정한다. 내지 산세리프는 Pretendard Variable로 통일하고 Selected Works에는 Cormorant Garamond를 사용한다.
목차 왼쪽에는 Selected Works 타이포만, 오른쪽에는 산세리프 목록만 표시한다. 하단 문구는 표지의 Click to open만 사용한다.
트랙 선택 후 CD가 나오고 Artwork, Technical Projects, Experience 갤러리로 이동한다. 04·05 트랙은 projects.js에 주석 처리했다. 각 갤러리는 두 열이고, 작품을 누르면 상세 이미지와 링크를 세로로 보는 팝업이 열린다.
projects.js에서 각 작품의 대표 이미지, 상세 이미지, 링크와 하단 영상을 편집한다. Fantasy Hero에는 첨부 대표·상세 이미지와 재생 가능한 영상을 넣었다. 영상 제목은 Turntable이며, afterVideo 배열에 넣은 이미지는 영상에 여백 없이 이어진다. 저장 데이터는 없다.
배포 링크 미리보기 문구는 index.html, 800×400 이미지는 public/og.jpg에서 편집한다.
자바스크립트에서 public 파일을 불러올 때 import.meta.env.BASE_URL을 앞에 붙인다. 기본 빌드는 루트 경로이며, GitHub Pages 빌드만 GITHUB_PAGES=true로 /portfolio/ 경로를 쓴다.
feat/portfolio에 push하면 GitHub Pages가 자동으로 다시 배포된다.
배포 용량을 위해 public의 WebP 이미지는 가로 최대 1920px, 품질 88로 최적화했다.
갤러리에서는 상단 Tracklist로 앨범의 목차에 돌아오고, 제목 위 번호로 인접 갤러리를 오간다. 프로젝트 이름은 구분용 대시 없이 왼쪽에 정렬한다. 대표 이미지에는 커서를 올렸을 때만 얇은 테두리가 나타난다. 하늘색과 팝업 모양은 gallery.css에서 편집한다.
갤러리 번호는 제목보다 어둡고 채도가 낮다. 짙은 회색 배경과 밝은 글씨는 프로젝트 팝업에만 적용한다.
프로필에서는 증명사진 없이 Profile 제목 아래에 이름, 생년월일, 연락처를 표시하며 제목과 세부 정보 간격은 오른쪽 페이지 제목 간격과 맞춘다. 첫 장 여백을 넓혔고 CD 별과 페이지 전환 나비 애니메이션은 삭제했다.
내지에는 밝은 종이와 양쪽으로 이어지는 얇은 바다 그림을 쓴다. style.css 상단의 색상 설정에서 본문, 제목, 목차와 장식 색상을 편집한다.
