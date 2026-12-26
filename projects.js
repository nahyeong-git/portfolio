// ✦ 프로젝트 이미지·링크 교체
// 1920×1080 이미지를 public/projects/에 넣고 아래 경로를 채우세요.
// cover: '/projects/파일명.webp'       → 목록 대표 이미지
// beforeLink / afterLink: [{src:'/projects/파일명.webp', alt:'이미지 설명'}]
//   → 링크 위·아래에 표시할 상세 이미지. 배열에 여러 장을 순서대로 추가할 수 있어요.
// link: { href:'https://…', label:'프로젝트 영상 보기' } → 상세 팝업 중간의 링크
export const tracks = [
  { title:'Artwork', projects:[
    { title:'3D Character Design - Fantasy Hero', cover:'', beforeLink:[], link:null, afterLink:[] },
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
