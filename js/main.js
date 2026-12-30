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

// Quote request forms
(function(){
  var endpoint="https://formsubmit.co/ajax/db9e93b28dc4c54da8e44681ca450e69";
  var labels={
    name:"Name",
    phone:"Phone",
    email:"email",
    location:"City or ZIP",
    service:"Service",
    details:"Pool details"
  };
  document.querySelectorAll("form[data-quote-form]").forEach(function(form){
    var button=form.querySelector('button[type="submit"]');
    var status=form.querySelector(".form-status");
    var original=button.textContent;
    var sending=false;

    function show(message){
      status.hidden=false;
      status.style.fontWeight="700";
      status.textContent=message;
    }

    form.addEventListener("submit",function(e){
      e.preventDefault();
      if(sending)return;
      if(!form.reportValidity())return;
      var fields=new FormData(form);
      var payload={};
      fields.forEach(function(value,key){
        payload[labels[key]||key]=typeof value==="string"?value.trim():value;
      });
      var missing=["Name","Phone","City or ZIP"].some(function(key){return !payload[key];});
      if(missing){
        show("Please enter your name, phone number, and city or ZIP code.");
        status.focus();
        return;
      }
      if(!payload.email)delete payload.email;
      var honey=form.querySelector('[name="_honey"]');
      if(honey&&honey.value){
        form.reset();
        show("Thank you. Your quote request has been sent.");
        return;
      }
      sending=true;
      button.disabled=true;
      button.textContent="Sending...";
      form.setAttribute("aria-busy","true");
      show("Sending your request...");

      var controller=new AbortController();
      var timer=setTimeout(function(){controller.abort();},20000);
      fetch(endpoint,{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(payload),
        signal:controller.signal
      }).then(function(response){
        if(!response.ok)throw new Error("Submission failed");
        return response.json();
      }).then(function(result){
        if(!result||(result.success!==true&&result.success!=="true"))throw new Error("Submission failed");
        form.reset();
        show("Thank you. Your quote request has been sent. A local pool resurfacing contractor can now follow up with you.");
      }).catch(function(){
        show("We could not confirm that your request was sent. Please try again or email us at ");
        var link=document.createElement("a");
        link.href="mailto:"+EMAIL;
        link.textContent=EMAIL;
        status.appendChild(link);
        status.appendChild(document.createTextNode("."));
      }).finally(function(){
        clearTimeout(timer);
        sending=false;
        button.disabled=false;
        button.textContent=original;
        form.removeAttribute("aria-busy");
        status.focus();
      });
    });
  });
})();
