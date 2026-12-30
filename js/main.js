// Mobile navigation toggle
(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
  if(!t||!n)return;
  t.addEventListener('click',function(){
    var open=n.classList.toggle('open');
    t.setAttribute('aria-expanded',open?'true':'false');
  });
})();

// Contact email used in form error messages
var EMAIL="ryanlein@rmlgrowth.com";

// Quote request forms
// Every quote form on the site posts to the FormSubmit AJAX endpoint below,
// which delivers submissions to ryanlein@rmlgrowth.com.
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
    form.setAttribute("action",endpoint);
    var button=form.querySelector('button[type="submit"]');
    var status=form.querySelector(".form-status");
    var original=button.textContent;
    var sending=false;

    function show(message,isError){
      status.hidden=false;
      status.style.fontWeight="700";
      status.classList.toggle("error",!!isError);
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
        show("Please enter your name, phone number, and city or ZIP code.",true);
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
        show("We could not confirm that your request was sent. Please try again or email us at ",true);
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
