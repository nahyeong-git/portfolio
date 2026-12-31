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
      //3D 캐릭터 디자인 - 판타지 히어로
      title:'3D Character Design - Fantasy Hero',
      cover:'/projects/fantasy-hero-cover.webp',
       beforeLink:[
      {src:'/projects/fantasy-hero-1.webp', alt:'Fantasy Hero 캐릭터와 제작 정보'},
      {src:'/projects/fantasy-hero-2.webp', alt:'캐릭터 디테일'},
      {src:'/projects/fantasy-hero-3.webp', alt:'캐릭터 제작 과정'},
      {src:'/projects/fantasy-hero-4.webp', alt:'캐릭터 전신'}
     ],
      video:{src:'/projects/fantasy-hero-video.mp4', label:'Turntable', width:1080, height:1080},
    },

    //AI 생성 3D 애니메이션
    { title:'AI-Generated 3D Animation', 
      cover:'/projects/Animation-cover.webp', 
      beforeLink:[
        {src:'/projects/Animation-1.webp', alt:'AI-Generated 3D Animation 상세 이미지'},
        {src:'/projects/Animation-2.webp', alt:'스틸컷'},
      ],  
      youtube:{
      src:'https://www.youtube.com/embed/z3T3z4Ngc7w',
      label:'AI-Generated 3D Animation'
      }, 
    afterLink:[
      {src:'/projects/Animation-3.webp', alt:'AI-Generated 3D Animation 제작 과정'},
      {src:'/projects/Animation-4.webp', alt:'AI-Generated 3D Animation 제작 과정'}
    ]
    },

    //아티스트 모션 그래픽 - LUCY
    { title:'Artist Motion Graphic - LUCY', 
      cover:'/projects/Motion-cover.webp', 
      beforeLink:[
        {src:'/projects/Motion-1.webp', alt:'Artist Motion Graphic 상세 이미지'}
      ], 
      youtube:{
      src:'https://www.youtube.com/embed/d0VkhCGkD6k',
      label:'Youtube'
      },  
      afterLink:[
        {src:'/projects/Motion-2.webp', alt:'Artist Motion Graphic 상세 이미지'},
        {src:'/projects/Motion-3.webp', alt:'Artist Motion Graphic 상세 이미지'}
      ] 
    },

    //패키지 디자인
    { title:'Package Design', 
      cover:'/projects/package-cover.webp',
      beforeLink:[
        {src:'/projects/package-1.webp', alt:'Package Design 상세 이미지'},
        {src:'/projects/package-2.webp', alt:'Package Design 상세 이미지'},
        {src:'/projects/package-3.webp', alt:'Package Design 상세 이미지'}
      ], 
      link:null, 
      afterLink:[] },
  ] },

  { title:'Technical Projects', projects:[
    //유니티 스튜디오 – 인터랙티브 기타 가이드
    { title:'Unity Studio – Interactive Guitar Lesson', 
      cover:'/projects/Unity-cover.webp', 
      beforeLink:[
         {src:'/projects/Unity-1.webp', alt:'Unity Studio – Interactive Guitar Guide 상세 이미지'}
      ], 
      link:{
      href:'https://cloud.unity.com/public/studio?publication=073a9841-9876-4cd0-945d-49b67a4ef3ae',
      label:'프로젝트 실행하기 ↗'
      },
      video:{src:'/projects/Unity-video.mp4', label:'프로젝트 실행 영상', width:1800, height:1080},
      afterLink:[
        {src:'/projects/Unity-2.webp', alt:'Unity Studio – Interactive Guitar Lesson 상세 이미지'}
      ] 
    },

    //블렌더 UI 번역
    { title:'Blender UI Translation', 
      cover:'/projects/Blender-cover.webp', 
      beforeLink:[
        {src:'/projects/Blender-1.webp', alt:'Blender UI Translation 상세 이미지'},
        {src:'/projects/Blender-2.webp', alt:'Blender UI Translation 상세 이미지'},
        {src:'/projects/Blender-3.webp', alt:'Blender UI Translation 상세 이미지'}
      ], 
      links:[
    {
      href:'https://git.ajou.ac.kr/yegoun/blender-translation-kr',
      label:'GitLab'
    },
    {
      href:'https://translate.blender.org/projects/blender-ui/ui/ko/#translation',
      label:'translate.blender.org'
    }
  ],
      afterLink:[] },
  ] },

  { title:'Experience', projects:[
    { title:'Game Studio Internship', 
      cover:'/projects/Internship-cover.webp', 
      beforeLink:[
        {src:'/projects/Internship-1.webp', alt:'Game Studio Internship 상세 이미지'},
        {src:'/projects/Internship-2.webp', alt:'Game Studio Internship 상세 이미지'},
        {src:'/projects/Internship-3.webp', alt:'Game Studio Internship 상세 이미지'},
      ], 
      link:null, 
      afterLink:[] 
    },
    { title:'University Supporters - PR Team', 
      cover:'',
      beforeLink:[], 
      link:null, 
      afterLink:[] },
  ] },
  // 04. { title:'', projects:[] },
  // 05. { title:'', projects:[] },
]
