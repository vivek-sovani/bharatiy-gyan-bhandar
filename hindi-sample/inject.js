(function(){
if(window.parent===window)return;
var b=document.createElement('base');b.href=location.href.replace(/[^\/]*([?#].*)?$/,'');document.head.appendChild(b);
try{if(!localStorage.getItem('bgb-hi-seen')){localStorage.setItem('bgb-hi-seen','1');localStorage.setItem('bgb-lang','mr')}}catch(e){}
var M={'':'home','vedas/suktas/karpura-gauram':'karpura','verses/whole-and-still-whole':'calves','puranas/shaiva':'shaiva','gita/vishvarupa':'vishva'};
var say=function(m){window.parent.postMessage(m,'*')};
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
var h=a.getAttribute('href');if(/^(https?:|mailto:)/.test(h)&&h.indexOf('vivek-sovani.github.io')<0)return;
e.preventDefault();e.stopPropagation();
var x=h.indexOf('#'),id=x>=0?h.slice(x+1):'',p=(x>=0?h.slice(0,x):h).split('?')[0].replace(/^[.\/]+/,'').replace(/^BGBX\/?/,'').replace(/\/$/,'');
if(id&&(h[0]=='#'||M[p]==PAGE)){var t=document.getElementById(id);if(t)t.scrollIntoView({behavior:'smooth'});else say({bgb:'missing'});return}
if(M[p])say({bgb:'go',page:M[p]});else say({bgb:'missing'})},true);
})();
