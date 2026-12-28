import './gallery.css'

const dialog=document.querySelector('#project-dialog')
const scroll=dialog.querySelector('.project-scroll')
const gallery=document.querySelector('#work-gallery')
const grid=gallery.querySelector('.work-grid')
const heading=gallery.querySelector('h1')
let openedFrom
const assetPath=path=>`${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

function frame(src, alt, label){
  const wrapper=document.createElement('span')
  wrapper.className='work-frame'
  const placeholder=document.createElement('span')
  placeholder.textContent=label
  if(!src){wrapper.append(placeholder);return wrapper}
  const image=document.createElement('img')
  image.width=1920;image.height=1080;image.loading='lazy';image.decoding='async';image.alt=alt
  image.addEventListener('error',()=>image.replaceWith(placeholder),{once:true})
  image.src=assetPath(src)
  wrapper.append(image)
  return wrapper
}


function openProject(project,trigger){
  openedFrom=trigger
  dialog.querySelector('h2').textContent=project.title

const images=(items,label)=>Array.isArray(items)
  ? items.map(item=>frame(item.src,item.alt||project.title,label))
  : []

  const content=[
    ...images(project.beforeLink,'상세 이미지 추가 예정')
  ]

    // 유튜브 영상이 등록된 프로젝트만 플레이어 표시
  if(project.youtube?.src){
    const figure=document.createElement('figure')
    figure.className='project-youtube'

    const label=document.createElement('figcaption')
    label.textContent=project.youtube.label || `${project.title} 영상`

    const player=document.createElement('iframe')
    player.src=project.youtube.src
    player.title=label.textContent
    player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
    player.allowFullscreen=true
    player.loading='lazy'

    figure.append(label,player)
    content.push(figure)
  }
    // 프로젝트 링크 표시
  if(project.link?.href && /^https?:\/\//i.test(project.link.href)){
    const slot=document.createElement('div')
    slot.className='project-link'

    const anchor=document.createElement('a')
    anchor.href=project.link.href
    anchor.target='_blank'
    anchor.rel='noopener noreferrer'
    anchor.textContent=project.link.label||'프로젝트 실행하기 ↗'

    slot.append(anchor)
    content.push(slot)
  }
   // 여러 프로젝트 링크 표시
if(project.links?.length){
  const slot=document.createElement('div')
  slot.className='project-link'

  project.links.forEach((item,index)=>{
    if(index>0){
      const separator=document.createElement('span')
      separator.textContent=' | '
      slot.append(separator)
    }

    const anchor=document.createElement('a')
    anchor.href=item.href
    anchor.target='_blank'
    anchor.rel='noopener noreferrer'
    anchor.textContent=item.label

    slot.append(anchor)
  })

  content.push(slot)
}

if(project.title === 'Unity Studio – Interactive Guitar Lesson'){
  // Unity: 링크 아래 영상, 영상 아래 이미지
  if(project.video?.src){
    const figure=document.createElement('figure')
    figure.className='project-video'

    const label=document.createElement('figcaption')
    label.textContent=project.video.label || `${project.title} 영상`

    const player=document.createElement('video')
    player.controls=true
    player.playsInline=true
    player.preload='metadata'
    player.width=project.video.width
    player.height=project.video.height
    player.src=assetPath(project.video.src)

    figure.append(label,player)
    content.push(figure)
  }

  content.push(...images(project.afterLink,'상세 이미지 추가 예정'))
}else{
  content.push(...images(project.afterLink,'상세 이미지 추가 예정'))

  // Unity 외 프로젝트 영상
  if(project.video?.src){
    const figure=document.createElement('figure')
    figure.className='project-video'

    const label=document.createElement('figcaption')
    label.textContent=project.video.label || `${project.title} 영상`

    const player=document.createElement('video')
    player.controls=true
    player.playsInline=true
    player.preload='metadata'
    player.width=project.video.width
    player.height=project.video.height
    player.src=assetPath(project.video.src)

    figure.append(label,player)
    content.push(figure)
  }
}



  if(project.afterVideo?.length){
    content.push(...images(project.afterVideo,'영상 아래 이미지 추가 예정'))
  }

  scroll.replaceChildren(...content)
  dialog.showModal()
  scroll.scrollTop=0
}

dialog.querySelector('button').onclick=()=>dialog.close()
dialog.addEventListener('close',()=>{
  scroll.querySelector('video')?.pause()
  scroll.replaceChildren()
  if(!gallery.hidden && openedFrom?.isConnected) openedFrom.focus({preventScroll:true})
})
dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close()})

export function showTrack(tracks,number){
  const track=tracks[number-1]
  if(dialog.open)dialog.close()
  gallery.hidden=!track
  if(!track)return
// 01, 02, 03 항상 표시
gallery.querySelectorAll('.work-track-link').forEach(link=>{
  const selected=Number(link.dataset.track)===number;

  link.hidden=false;
  link.classList.toggle('active',selected);

  if(selected){
    link.setAttribute('aria-current','page');
  }else{
    link.removeAttribute('aria-current');
  }
});

gallery.querySelector('.work-number').textContent=`0${number}.`;

  heading.textContent=track.title
  grid.replaceChildren(...track.projects.map(project=>{
    const button=document.createElement('button')
    button.type='button';button.className='work-card'
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-label',`${project.title} 상세 보기`)
    const name=document.createElement('span')
    name.className='work-name';name.textContent=project.title
    button.append(frame(project.cover,'','대표 이미지 추가 예정'),name)
    button.addEventListener('click',()=>openProject(project,button))
    return button
  }))
  heading.focus({preventScroll:true})
}
