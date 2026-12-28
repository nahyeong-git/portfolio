// ✦ 글꼴 불러오기: 새 글꼴을 추가한 뒤 style.css 맨 위의 글꼴 설정에서 선택하세요.paper
import '@fontsource/pinyon-script/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/abril-fatface/400.css'
import 'pretendard/dist/web/variable/pretendardvariable.css'
import './style.css'
import { tracks } from './projects.js'
import { showTrack } from './gallery.js'

// ✦ 이미지 교체: public 폴더에 파일을 넣고 아래 이름을 변경하세요.
// 글자까지 디자인된 표지라면 printedCover를 true로 변경하세요.
const images = {
 cover:'/cover.webp', disc:'/disc.webp', portrait:'/portrait.png', printedCover:false,
 // ✦ 내지 이미지 교체: 이어지는 그림이라면 같은 크기로 반씩 잘라 두 파일을 넣으세요.
 'left-page':'/left.webp',   // 프로필 및 Selected Works 배경
 'right-page':'/right.webp', // 이력 및 목차 배경
}
const assetPath=path=>`${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
// ✦ SNS 로고 추가: public에 로고를 넣고 아래 예시의 // 를 지운 뒤 주소를 바꾸세요.
const socials = [
  // {name:'Instagram', logo:'/instagram.svg', url:'https://www.instagram.com/계정명/'},
]
// ✦ 프로필과 이력 수정
const profile = {name:'김나형', english:'Kim Na Hyeong', birth:'2004.03.12', phone:'010 2763 1130', email:'weiing0123@gmail.com',
 Education:
 [['아주대학교 디지털미디어학과','2027.08 졸업 예정'],['복수전공: 소프트웨어학과']],
 Experience:
 [['2026.12','교내 Media Day 우수상'],
 ['2026.07 – 08','Minimum Studio 인턴 | 디자인'],
 ['2026.06','Unity Studio Challenge 수상'],
 ['2026.03 – 11','아주대 연구실 안전 서포터즈 홍보팀'],
 ['2024.03 – 25.10','아주대 오케스트라 APO | Cello'],
 ['2023.09 – 25.12','서브웨이 아르바이트'],
 ['2023.03 – 24.12','아주대 3D 소학회 Artisan'],
 ['2023.03 – 06','아주대 게임 소학회 TML']]}
const $=s=>document.querySelector(s)
const star='<svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true"><path fill="currentColor" d="M9 0Q10 10 18 11Q10 12 9 22Q8 12 0 11Q8 10 9 0Z"/></svg>'
$('#social').innerHTML=socials.length?socials.map(s=>`<a href="${s.url}" target="_blank" rel="noopener"><img width="22" height="22" src="${assetPath(s.logo)}" alt="${s.name}"></a>`).join(''):star+star+star
for(const key of ['cover','disc','left-page','right-page']) document.body.style.setProperty('--'+key,`url("${assetPath(images[key])}")`)
$('#cover').classList.toggle('printed',images.printedCover)
$('.profile').innerHTML=`<h2>Profile</h2><img width="413" height="531" src="${assetPath(images.portrait)}" alt="${profile.name}">
 <div><div class="name">${profile.name}<span>${profile.english}</span></div><span class="birth">${profile.birth}</span></div>
 <div>P. <a href="tel:${profile.phone.replaceAll(' ','')}">${profile.phone}</a><br>E. <a href="mailto:${profile.email}">${profile.email}</a></div>`
$('.bio').innerHTML=`<div class="education"><h2>Education</h2><div>${profile.Education.map(([school,date])=>`<div>${school}${date ? `<small>${date}</small>` : ''}</div>`).join('')}</div></div>
 <div class="skills">
 <h2>Skills</h2><div class="tools"><div><b>Programming</b>C, Python</div><div><b>Dev Tools</b>VS Code, Git</div><div><b>Design Tools</b><span>Blender, Substance&nbsp;Painter, Photoshop, After Effects Illustrator, Premiere&nbsp;Pro, Figma</span></div></div></div>
 <div class="experience"><h2>Experience</h2><div>${profile.Experience.map(([date,work])=>`<div><span>${date}</span><span>${work}</span></div>`).join('')}</div></div>`
$('nav').innerHTML=tracks.map(({title},i)=>`<a href="#track-${i+1}"><span>0${i+1}.</span><em>${title}</em><b aria-hidden="true">✧</b></a>`).join('')
let page=0,timer,activeTrack=0
const stage=$('#stage'), caption=$('#caption')
const mobile=matchMedia('(max-width: 720px) and (orientation:portrait)')
function display(){
 clearTimeout(timer);timer=null
 const id=location.hash.slice(1), index=/^track-([1-9]\d*)$/.exec(id)?.[1]
 const track=tracks[Number(index)-1]?Number(index):0
 page=track||id==='tracks'?3:id==='bio'?2:id==='profile'?1:0
 stage.hidden=!!track
 document.body.classList.toggle('detail',!!track)
 stage.classList.remove('loading');stage.dataset.page=page
 $('.prev').hidden=!page;$('.next').hidden=page===3
 $('#cover').inert=page!==0;$('.profile').inert=page!==1&&!(page===2&&!mobile.matches)
 $('.bio').inert=page!==2&&!(page===1&&!mobile.matches);$('.list').inert=page!==3
 caption.innerHTML=page===0?`<button>${star}Click to open${star}</button>`:''
 if(track!==activeTrack){
   activeTrack=track
   showTrack(tracks,track)
   window.scrollTo(0,0)
   if(id==='tracks')$('nav a').focus({preventScroll:true})
 }
 $('#home').textContent=track?'Tracklist':'Home'
}
function go(to){location.hash=to}
function turn(dir){
 if(timer||stage.hidden)return
 const order=mobile.matches?['','profile','bio','tracks']:['','profile','tracks']
 const next=order[order.indexOf(page===2&&!mobile.matches?'profile':['','profile','bio','tracks'][page])+dir]
 if(next!==undefined)go(next)
}
$('#home').onclick=()=>{if(activeTrack)go('tracks');else if(!location.hash)display();else go('')}
$('.prev').onclick=()=>turn(-1)
$('.next').onclick=$('#cover').onclick=()=>turn(1)
$('#album').onclick=e=>{
  if(e.target.closest('button,a')) return;

  const rect=$('#album').getBoundingClientRect();
  const clickX=e.clientX-rect.left;

  if(page===1){
    if(clickX<rect.width/2) turn(-1);
    else turn(1);
  } else if(page===3){
    if(clickX<rect.width/2) turn(-1);
  } else if(page===0){
    turn(1);
  } else if(page===2){
    turn(1);
  }
}
caption.onclick=e=>{if(e.target.closest('button'))turn(1)}
document.onkeydown=e=>{
 if(e.defaultPrevented||$('#project-dialog').open)return
 if(e.key==='ArrowRight')turn(1)
 if(e.key==='ArrowLeft')turn(-1)
 if(e.key==='Escape')$('#home').click()
}
$('nav').onclick=e=>{
 const link=e.target.closest('a');if(!link||e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();if(timer)return
 stage.classList.add('loading');caption.innerHTML='<progress aria-label="트랙 열기"></progress>'
 timer=setTimeout(()=>go(link.hash),matchMedia('(prefers-reduced-motion:reduce)').matches?350:1650)
}
window.onhashchange=display
mobile.onchange=display;display()
