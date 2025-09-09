document.addEventListener('DOMContentLoaded',function(){
  var themeToggle=document.getElementById('theme-toggle');
  var currentTheme=localStorage.getItem('theme');
  if(currentTheme==='dark')document.body.classList.add('dark-theme');
  if(themeToggle)themeToggle.addEventListener('click',function(){
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme',document.body.classList.contains('dark-theme')?'dark':'light');
  });
  var greetingEl=document.getElementById('greeting');
  if(greetingEl){
    var hour=new Date().getHours();
    if(hour<12)greetingEl.textContent='Good Morning';
    else if(hour<18)greetingEl.textContent='Good Afternoon';
    else greetingEl.textContent='Good Evening';
  }
  var clockEl=document.getElementById('clock');
  if(clockEl){
    function updateClock(){clockEl.textContent=new Date().toLocaleTimeString();}
    updateClock();
    setInterval(updateClock,1000);
  }
  var skills=document.querySelectorAll('.skill-progress');
  if(skills.length){
    skills.forEach(function(sp,i){
      var val=sp.getAttribute('data-progress');
      setTimeout(function(){sp.style.width=val+'%';},200+ i*200);
    });
  }
  var form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=form.querySelector('#name').value.trim();
      var email=form.querySelector('#email').value.trim();
      var phone=form.querySelector('#phone').value.trim();
      var messageEl=document.getElementById('form-message');
      var errors=[];
      if(!name)errors.push('Name is required');
      if(!email||email.indexOf('@')===-1)errors.push('Valid email is required');
      if(phone&&!/^\d+$/.test(phone))errors.push('Phone must contain numbers only');
      if(errors.length){messageEl.textContent=errors.join(', ');messageEl.classList.remove('success');messageEl.classList.add('error');}
      else{messageEl.textContent='Form Submitted Successfully';messageEl.classList.remove('error');messageEl.classList.add('success');form.reset();}
    });
  }
  var faqQuestions=document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function(q){
    q.addEventListener('click',function(){
      var answer=q.nextElementSibling;
      if(answer.style.maxHeight)answer.style.maxHeight=null;
      else answer.style.maxHeight=answer.scrollHeight+'px';
    });
  });
  var sliders=document.querySelectorAll('.slider');
  sliders.forEach(function(slider){
    var slides=slider.querySelectorAll('.slide');
    var prev=slider.querySelector('.prev');
    var next=slider.querySelector('.next');
    var idx=0;
    function show(){slides.forEach(function(s,i){s.style.display=i===idx?'block':'none';});}
    show();
    if(prev)prev.addEventListener('click',function(){idx=(idx-1+slides.length)%slides.length;show();});
    if(next)next.addEventListener('click',function(){idx=(idx+1)%slides.length;show();});
  });
});