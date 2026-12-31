import {useEffect,useRef} from 'react'

const revealGroups=[
  '.section-intro',
  '.section > .eyebrow',
  '.section > h2',
  '.section > p',
  '.about > div h2',
  '.about > div h3',
  '.about > div',
  '.ministry-card',
  '.schedule-row',
  '.cards article',
  '.quarter',
  '.sermon-copy',
  '.media-card',
  '.leader-grid > article',
  '.growth-heading',
  '.growth-panel',
  '.hour-banner',
  '.giving > *'
]

export default function ScrollEffects(){
  const progressRef=useRef(null)
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress=progressRef.current
    const hero=document.querySelector('.hero-parallax-bg')
    let frame=0
    const update=()=>{
      frame=0
      const max=document.documentElement.scrollHeight-window.innerHeight
      const amount=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0
      if(progress)progress.style.transform='scaleX('+amount+')'
      if(hero&&!reduce)hero.style.setProperty('--parallax-y',Math.min(window.scrollY*.12,90)+'px')
    }
    const onScroll=()=>{
      if(!frame)frame=window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll',onScroll,{passive:true})
    window.addEventListener('resize',onScroll,{passive:true})

    const targets=[]
    revealGroups.forEach(selector=>{
      document.querySelectorAll(selector).forEach((element,index)=>{
        element.classList.add('scroll-reveal')
        element.style.setProperty('--reveal-index',index%8)
        targets.push(element)
      })
    })
    if(reduce||!('IntersectionObserver' in window)){
      targets.forEach(element=>element.classList.add('is-visible'))
    }else{
      const observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },{threshold:.12,rootMargin:'0px 0px -48px 0px'})
      targets.forEach(element=>observer.observe(element))
      return ()=>{
        observer.disconnect()
        window.removeEventListener('scroll',onScroll)
        window.removeEventListener('resize',onScroll)
        if(frame)window.cancelAnimationFrame(frame)
      }
    }
    return ()=>{
      window.removeEventListener('scroll',onScroll)
      window.removeEventListener('resize',onScroll)
      if(frame)window.cancelAnimationFrame(frame)
    }
  },[])
  return <div className="scroll-progress" aria-hidden="true"><span ref={progressRef}/></div>
}
