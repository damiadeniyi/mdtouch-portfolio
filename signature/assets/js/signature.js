document.addEventListener('DOMContentLoaded',()=>{
  const header=document.querySelector('.site-header');
  const sync=()=>header?.classList.toggle('is-scrolled',window.scrollY>18);
  sync();window.addEventListener('scroll',sync,{passive:true});
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}
    },{threshold:0.08});
    document.querySelectorAll('.signature-home main > section:not(.signature-hero) .signature-section-head, .signature-service, .lux-physician-copy, .signature-intro-grid, .lux-life-grid').forEach(el=>{
      // Only animate elements below the first viewport. Never hide above-fold content.
      if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal-ready');observer.observe(el);}
    });
  }
  document.querySelectorAll('.signature-journey-steps details').forEach(el=>el.addEventListener('toggle',()=>{
    if(el.open)document.querySelectorAll('.signature-journey-steps details[open]').forEach(other=>{if(other!==el)other.open=false;});
  }));
});
