// ✦ 프로젝트 이미지·링크 교체
// 1920×1080 이미지를 public/projects/에 넣고 아래 경로를 채우세요.
// cover: '/projects/파일명.webp'       → 목록 대표 이미지
// beforeLink / afterLink: [{src:'/projects/파일명.webp', alt:'이미지 설명'}]
//   → 링크 위·아래에 표시할 상세 이미지. 배열에 여러 장을 순서대로 추가할 수 있어요.
// afterVideo: [{src:'/projects/파일명.webp', alt:'이미지 설명'}] → 영상 바로 아래에 붙일 이미지. 여백 없이 이어져요.
// link: { href:'https://…', label:'프로젝트 영상 보기' } → 상세 팝업 중간의 링크
// video: { src:'/projects/파일명.mp4', label:'영상 제목', width:1080, height:1080 } → 상세 팝업 맨 아래 영상
export const tracks = [
  { title:'Artwork', projects:[
    {
      title:'3D Character Design - Fantasy Hero',
      // ✦ 1. 목록 대표 이미지
      cover:'/projects/fantasy-hero-cover.webp',
      // ✦ 2. 팝업 첫 번째 이미지
      beforeLink:[{src:'/projects/fantasy-hero-detail.webp', alt:'Fantasy Hero 캐릭터와 제작 정보. 2025년 10~12월 동안 Blender와 Substance Painter를 사용해 기획과 3D 제작 전 과정을 진행했어요.'}],
      link:null, afterLink:[], afterVideo:[],
      // ✦ 3. 팝업 맨 아래 영상
      video:{src:'/projects/fantasy-hero-video.mp4', label:'Turntable', width:1080, height:1080},
    },
    { title:'AI-Generated 3D Animation', cover:'', beforeLink:[], link:null, afterLink:[] },
    { title:'Artist Motion Graphic - LUCY', cover:'', beforeLink:[], link:null, afterLink:[] },
    { title:'Package Design', cover:'', beforeLink:[], link:null, afterLink:[] },
  ] },
  { title:'Technical Projects', projects:[
    { title:'Unity Studio – Interactive Guitar Guide', cover:'', beforeLink:[], link:null, afterLink:[] },
    { title:'Blender UI Translation', cover:'', beforeLink:[], link:null, afterLink:[] },
  ] },
  { title:'Experience', projects:[
    { title:'Game Studio Internship', cover:'', beforeLink:[], link:null, afterLink:[] },
    { title:'University Supporters - PR Team', cover:'', beforeLink:[], link:null, afterLink:[] },
  ] },
  // 04. { title:'AI-Assisted Projects', projects:[] },
  // 05. { title:'Internship Experience', projects:[] },
]
