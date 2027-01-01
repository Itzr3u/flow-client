(function(){
  // Christmas: a few warm lights across the top and a soft snowfall. Purely decorative.
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,d=new Date(),festive=d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6);
  var hd=document.querySelector('header');if(hd){var sc=function(){hd.classList.toggle('scrolled',scrollY>8)};sc();addEventListener('scroll',sc,{passive:true})}
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
  if(rm||!festive)return;
  var cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W,H,D=Math.min(2,devicePixelRatio||1),F=[];
  function size(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0)}
  size();addEventListener('resize',size);
  var N=Math.round(Math.min(110,Math.max(50,W/14)));
  for(var i=0;i<N;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.7+.5,v:Math.random()*.7+.35,s:Math.random()*Math.PI*2,a:Math.random()*.4+.22});
  var last=performance.now();
  function tick(t){
    var dt=Math.min(40,t-last)/16.7;last=t;c.clearRect(0,0,W,H);
    for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v*dt;f.s+=.012*dt;f.x+=Math.sin(f.s)*.35*dt;
      if(f.y>H+6){f.y=-6;f.x=Math.random()*W}
      c.beginPath();c.fillStyle='rgba(225,110,130,'+(f.a*.55)+')';c.arc(f.x,f.y,f.r,0,6.283);c.fill()}
    if(!document.hidden)requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange',function(){if(!document.hidden){last=performance.now();requestAnimationFrame(tick)}});
  requestAnimationFrame(tick);
})();
