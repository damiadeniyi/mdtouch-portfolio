document.addEventListener('DOMContentLoaded', () => {
 const nav=document.querySelector('.primary-nav'), toggle=document.querySelector('.mobile-toggle'), dropdown=document.querySelector('.nav-dropdown'), trigger=document.querySelector('.nav-dropdown-toggle');
 const setMenu=(open)=>{nav?.classList.toggle('open',open);toggle?.setAttribute('aria-expanded',String(open));};
 const setDropdown=(open)=>{dropdown?.classList.toggle('open',open);trigger?.setAttribute('aria-expanded',String(open));};
 if(nav&&toggle){toggle.setAttribute('aria-controls','site-navigation');nav.id='site-navigation';toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));}
 if(dropdown&&trigger){const menu=dropdown.querySelector('.nav-dropdown-menu');if(menu){menu.id='treatments-navigation';trigger.setAttribute('aria-controls',menu.id);}trigger.addEventListener('click',()=>setDropdown(!dropdown.classList.contains('open')));}
 document.addEventListener('click',e=>{if(dropdown&&!dropdown.contains(e.target))setDropdown(false);if(nav&&toggle&&!nav.contains(e.target)&&!toggle.contains(e.target))setMenu(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(dropdown?.classList.contains('open')){setDropdown(false);trigger?.focus();}else if(nav?.classList.contains('open')){setMenu(false);toggle?.focus();}}});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{setDropdown(false);setMenu(false);}));
 document.querySelectorAll('.faq-question').forEach((button,i)=>{const item=button.closest('.faq-item'), answer=item?.querySelector('.faq-answer');if(!answer)return;answer.id='faq-answer-'+i;button.setAttribute('aria-controls',answer.id);const setOpen=(open)=>{item.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));answer.setAttribute('aria-hidden',String(!open));};setOpen(item.classList.contains('open'));button.addEventListener('click',()=>setOpen(!item.classList.contains('open')));});
 document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',e=>e.preventDefault()));
});
