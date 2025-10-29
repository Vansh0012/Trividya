// courses.js - tiny behaviours for courses page
document.addEventListener('DOMContentLoaded', function(){

  // Course CTA buttons (open course-details page)
  document.querySelectorAll('.course-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = btn.dataset.target || btn.getAttribute('data-target');
      // open the details page; if it doesn't exist it'll 404 — replace with your route
      if (target) window.location.href = target;
    });
  });

  // Enroll button - placeholder behaviour (shows a small toast)
  document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const course = btn.dataset.course || 'this course';
      showToast(`Enrollment requested for ${course}. (Demo action)`);
    });
  });

  // minimal toast
  function showToast(msg){
    let t = document.createElement('div');
    t.textContent = msg;
    t.style.position = 'fixed';
    t.style.right = '20px';
    t.style.bottom = '20px';
    t.style.background = 'linear-gradient(135deg,#6a0dad,#9b30ff)';
    t.style.color='#fff';
    t.style.padding='10px 16px';
    t.style.borderRadius='10px';
    t.style.boxShadow='0 8px 20px rgba(0,0,0,.35)';
    document.body.appendChild(t);
    setTimeout(()=> t.style.opacity = '0', 2200);
    setTimeout(()=> t.remove(), 2600);
  }
});
