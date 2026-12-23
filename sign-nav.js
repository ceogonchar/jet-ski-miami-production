(function(){
 if(location.pathname.indexOf('/check-in')===0)return;
 function add(){
  var parents=[];
  document.querySelectorAll('header a').forEach(function(a){var h=a.getAttribute('href')||'';if((h==='/contact'||h==='/contact/')&&a.parentElement&&parents.indexOf(a.parentElement)<0)parents.push(a.parentElement)});
  parents.forEach(function(p){if(p.querySelector('[data-jsm-checkin]'))return;var ref=p.querySelector('a[href="/contact"]')||p.querySelector('a'),a=document.createElement('a'),m=innerWidth<1024;a.href='/check-in/';a.textContent=m?'Check-in: sign documents':'Sign documents';a.setAttribute('data-jsm-checkin','1');if(ref)a.className=ref.className;
   if(m&&ref){ref.insertAdjacentElement('afterend',a);var t=a.cloneNode(false);t.removeAttribute('data-jsm-checkin');t.href='/boater-safety/';t.textContent='Boater safety test';a.insertAdjacentElement('afterend',t)}else p.appendChild(a)});
  return parents.length>0;
 }
 // the phone menu is created only when it is opened
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('header'))[30,150,400].forEach(function(d){setTimeout(add,d)})},true);
 if(add())return;
 var n=0,t=setInterval(function(){if(add()||++n>50)clearInterval(t)},200);
})();
