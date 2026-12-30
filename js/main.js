// Mobile navigation toggle
(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
  if(!t||!n)return;
  t.addEventListener('click',function(){
    var open=n.classList.toggle('open');
    t.setAttribute('aria-expanded',open?'true':'false');
  });
})();

// LAUNCH SETUP: phone and email (single config for every page)
// Every phone link uses data-phone and every email link uses data-email.
// 1. Set PHONE_TEL to the tracking number in digits with country code, e.g. "+17065550100".
// 2. Set PHONE_DISPLAY to how it should read on the page, e.g. "(706) 555-0100".
// 3. Set EMAIL to the inbox that should receive leads.
// Leave a value empty to keep the visible [TRACKING PHONE] and [LEAD EMAIL] placeholders until launch.
var PHONE_TEL="";
var PHONE_DISPLAY="";
var EMAIL="ryanlein@rmlgrowth.com";
(function(){
  if(PHONE_TEL&&PHONE_DISPLAY){
    document.querySelectorAll('[data-phone]').forEach(function(el){
      el.setAttribute('href','tel:'+PHONE_TEL);
      el.textContent=PHONE_DISPLAY;
      el.classList.remove('placeholder');
    });
  }
  if(EMAIL){
    document.querySelectorAll('[data-email]').forEach(function(el){
      el.setAttribute('href','mailto:'+EMAIL);
      el.textContent=EMAIL;
      el.classList.remove('placeholder');
    });
  }
})();
