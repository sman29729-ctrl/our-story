let i=0;
function unlock(){if(document.getElementById('pw').value==='23082009'){document.getElementById('s1').style.display='none';document.getElementById('slides').style.display='block';show(0);}else document.getElementById('msg').innerText='Wrong password ❤️';}
function show(n){const s=document.querySelectorAll('#slides .slide');s.forEach(x=>x.style.display='none');s[n].style.display='flex';i=n;}
function next(){const s=document.querySelectorAll('#slides .slide');if(i<s.length-1)show(i+1);}
function prev(){if(i>0)show(i-1);}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();});