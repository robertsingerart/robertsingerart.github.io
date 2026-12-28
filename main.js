
(function(){var lb=document.getElementById('lb');if(!lb)return;var cells=[].slice.call(document.querySelectorAll('.cell'));var img=document.getElementById('lb-img'),t=document.getElementById('lb-t'),d=document.getElementById('lb-d');var idx=0;
function show(i){idx=(i+cells.length)%cells.length;var c=cells[idx];var v=c.querySelector('video');var lv=document.getElementById('lb-video');if(v&&lv){img.style.display='none';lv.style.display='block';if(!lv.src)lv.src=v.querySelector('source')?v.querySelector('source').src:v.getAttribute('src');lv.play&&lv.play()}else{if(lv){lv.pause&&lv.pause();lv.style.display='none'}img.style.display='';img.src=c.querySelector('img')?c.querySelector('img').src:(v?c.querySelector('video').getAttribute('poster'): '');img.alt=c.dataset.title}t.textContent=c.dataset.title;d.textContent=c.dataset.det;lb.classList.add('open');document.body.style.overflow='hidden'}
function hide(){lb.classList.remove('open');document.body.style.overflow=''}
cells.forEach(function(c,i){c.addEventListener('click',function(){show(i)})});
[].slice.call(document.querySelectorAll('.cell a')).forEach(function(a){a.addEventListener('click',function(e){e.stopPropagation()})});
lb.querySelector('.lb-x').addEventListener('click',hide);
lb.querySelector('.lb-prev').addEventListener('click',function(e){e.stopPropagation();show(idx-1)});
lb.querySelector('.lb-next').addEventListener('click',function(e){e.stopPropagation();show(idx+1)});
lb.addEventListener('click',function(e){if(e.target===lb)hide()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
})();
