import './gallery.css'

const dialog=document.querySelector('#project-dialog')
const scroll=dialog.querySelector('.project-scroll')
const gallery=document.querySelector('#work-gallery')
const grid=gallery.querySelector('.work-grid')
const heading=gallery.querySelector('h1')
let openedFrom

function frame(src, alt, label){
  const wrapper=document.createElement('span')
  wrapper.className='work-frame'
  const placeholder=document.createElement('span')
  placeholder.textContent=label
  if(!src){wrapper.append(placeholder);return wrapper}
  const image=document.createElement('img')
  image.width=1920;image.height=1080;image.loading='lazy';image.decoding='async';image.alt=alt
  image.addEventListener('error',()=>image.replaceWith(placeholder),{once:true})
  image.src=src
  wrapper.append(image)
  return wrapper
}

function openProject(project,trigger){
  openedFrom=trigger
  dialog.querySelector('h2').textContent=project.title
  const images=(items,label)=>items.length
    ? items.map(item=>frame(item.src,item.alt||project.title,label))
    : [frame('', '', label)]
  const slot=document.createElement('div')
  slot.className='project-link'
  const href=project.link?.href
  if(href && /^https?:\/\//i.test(href)){
    const anchor=document.createElement('a')
    anchor.href=href;anchor.target='_blank';anchor.rel='noopener noreferrer'
    anchor.textContent=project.link.label||'프로젝트 링크 열기'
    slot.append(anchor)
  }else{slot.textContent='프로젝트 링크 추가 예정'}
  const content=[...images(project.beforeLink,'상세 이미지 추가 예정'),slot]
  if(!project.video?.src || project.afterLink.length) content.push(...images(project.afterLink,'상세 이미지 추가 예정'))
  if(project.video?.src){
    const figure=document.createElement('figure')
    figure.className='project-video'
    const label=document.createElement('figcaption')
    label.textContent=project.video.label || `${project.title} 영상`
    const player=document.createElement('video')
    player.controls=true;player.playsInline=true;player.preload='metadata'
    player.width=project.video.width;player.height=project.video.height
    player.setAttribute('aria-label',label.textContent)
    player.src=project.video.src
    figure.append(label,player)
    content.push(figure)
  }
  if(project.afterVideo?.length){
    content.push(...project.afterVideo.map(item=>frame(item.src,item.alt||project.title,'영상 아래 이미지 추가 예정')))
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
  for(const [selector,neighbor,direction] of [['.work-prev',number-1,'이전'],['.work-next',number+1,'다음']]){
    const link=gallery.querySelector(selector)
    const target=tracks[neighbor-1]
    link.hidden=!target
    if(target){
      link.href=`#track-${neighbor}`
      link.textContent=selector==='.work-prev'?`‹ ${String(neighbor).padStart(2,'0')}`:`${String(neighbor).padStart(2,'0')} ›`
      link.setAttribute('aria-label',`${direction}: ${target.title}`)
    }else{link.removeAttribute('href');link.textContent=''}
  }
  gallery.querySelector('.work-current').textContent=String(number).padStart(2,'0')
  gallery.querySelector('.work-number').textContent=`0${number}.`
  heading.textContent=track.title
  grid.replaceChildren(...track.projects.map(project=>{
    const button=document.createElement('button')
    button.type='button';button.className='work-card'
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-label',`${project.title} 상세 보기`)
    const name=document.createElement('span')
    name.className='work-name';name.textContent=project.title.replace(/\s+[-–—]\s+/g,' ')
    button.append(frame(project.cover,'','대표 이미지 추가 예정'),name)
    button.addEventListener('click',()=>openProject(project,button))
    return button
  }))
  heading.focus({preventScroll:true})
}
