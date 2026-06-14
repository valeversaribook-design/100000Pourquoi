
(function(){
  var C = window.CHAPTER; if(!C) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var badges = [[0,"Apprenti curieux 🌱"],[4,"Explorateur malin 🔭"],[7,"G\u00e9nie en herbe \u2B50"],[9,"Super-g\u00e9nie confirm\u00e9 🏆"]];
  var praises = ["Bravo, c\u2019est juste ! 🎉","Exact, petit g\u00e9nie ! \u2B50","Bien jou\u00e9 ! 🚀","Tu assures ! 💡","Super, c\u2019est \u00e7a ! 🌟"];
  var pops = ["🎉","\u2B50","🚀","💡","🎊","🥳","\u2728"];
  var COLORS = ["#ffd23f","#e6453f","#2b8cff","#3fb24d","#e86bb0","#f5a623","#6c7bff"];
  var idx=0, score=0, q=C.quiz, locked=false;
  var elQ=document.getElementById('quiz');
  function letter(i){return String.fromCharCode(65+i);}
  function confetti(){
    if(reduce) return;
    var layer=document.createElement('div'); layer.className='confetti-layer';
    for(var i=0;i<70;i++){
      var c=document.createElement('i');
      var size=6+Math.random()*8;
      c.style.cssText='left:'+(Math.random()*100)+'%;width:'+size+'px;height:'+(size*0.5+4)+'px;background:'+
        COLORS[i%COLORS.length]+';--xend:'+((Math.random()*2-1)*120)+'px;--rot:'+(Math.random()*360)+'deg;'+
        'animation-duration:'+(1.6+Math.random()*1.4)+'s;animation-delay:'+(Math.random()*0.25)+'s;'+
        (Math.random()<0.5?'border-radius:50%;':'');
      layer.appendChild(c);
    }
    document.body.appendChild(layer);
    setTimeout(function(){layer.remove();},3200);
  }
  function popEmoji(){
    if(reduce) return;
    var e=document.createElement('div'); e.className='pop-emoji';
    e.textContent=pops[Math.floor(Math.random()*pops.length)];
    document.body.appendChild(e);
    setTimeout(function(){e.remove();},1100);
  }
  function render(){
    locked=false;
    var item=q[idx];
    var pct=Math.round((idx)/q.length*100);
    var html='<div class="progress"><i style="width:'+pct+'%"></i></div>';
    html+='<div class="qmeta">Question '+(idx+1)+' / '+q.length+'  \u2022  Score : '+score+'</div>';
    html+='<div class="qtext">'+item.q+'</div><div class="opts">';
    item.options.forEach(function(o,i){
      html+='<button class="opt" data-i="'+i+'"><span class="k">'+letter(i)+'</span><span>'+o+'</span></button>';
    });
    html+='</div><div class="feedback" id="fb"></div><div class="qfoot"><button class="btn" id="next" style="display:none">Continuer \u2192</button></div>';
    elQ.innerHTML=html;
    Array.prototype.forEach.call(elQ.querySelectorAll('.opt'),function(b){b.addEventListener('click',choose);});
    document.getElementById('next').addEventListener('click',nextq);
  }
  function choose(e){
    if(locked) return; locked=true;
    var b=e.currentTarget, i=+b.dataset.i, item=q[idx];
    var fb=document.getElementById('fb');
    Array.prototype.forEach.call(elQ.querySelectorAll('.opt'),function(x){x.disabled=true;});
    if(i===item.answer){ b.classList.add('good','celebrate'); score++; fb.className='feedback ok'; fb.textContent=praises[Math.floor(Math.random()*praises.length)]; confetti(); popEmoji(); }
    else{ b.classList.add('bad','shake'); var good=elQ.querySelector('.opt[data-i="'+item.answer+'"]'); if(good) good.classList.add('good');
          fb.className='feedback no'; fb.textContent='Presque ! La bonne r\u00e9ponse \u00e9tait '+letter(item.answer)+'.'; }
    document.getElementById('next').style.display='inline-flex';
    document.getElementById('next').textContent = (idx===q.length-1)?'Voir mon score 🏆':'Continuer \u2192';
  }
  function nextq(){ idx++; if(idx<q.length) render(); else result(); }
  function result(){
    var b=badges[0][1]; badges.forEach(function(x){if(score>=x[0])b=x[1];});
    var msg = score===q.length ? "Incroyable, sans faute !" : score>=q.length*0.6 ? "Super travail, petit g\u00e9nie !" : "Bel effort \u2014 rejoue pour devenir incollable !";
    var next = C.next ? '<a class="btn" href="../chapitre-'+C.next+'/">Chapitre suivant \u2192</a>' : '';
    elQ.innerHTML='<div class="result"><div class="score">'+score+' / '+q.length+'</div>'+
      '<div class="badge">'+b+'</div><p class="lead">'+msg+'</p>'+
      '<div class="cta-row"><button class="btn" id="again">\u21BB Rejouer</button>'+next+
      '<a class="btn ghost" href="../../index.html">🏠 Tous les bonus</a></div></div>';
    if(score>=q.length*0.6){ confetti(); setTimeout(confetti,400); }
    document.getElementById('again').addEventListener('click',function(){idx=0;score=0;render();});
  }
  render();
  // facts reveal
  Array.prototype.forEach.call(document.querySelectorAll('.fact'),function(f){
    f.addEventListener('click',function(){f.querySelector('.txt').classList.toggle('hidden');});
  });
})();
