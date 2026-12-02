if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.remove('is-pending');observer.unobserve(entry.target);}});
 }, {threshold:0,rootMargin:'0px 0px -15px 0px'});
 document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('is-pending');observer.observe(el);});
}
