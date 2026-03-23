// keep existing behavior; only UI wiring here
document.addEventListener('DOMContentLoaded', function () {

  // Slider drag support
  const sliders = document.querySelectorAll('.slider');
  sliders.forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      slider.classList.add('grabbing');
    });

    ['mouseleave','mouseup'].forEach(evt=>{
      slider.addEventListener(evt, () => {
        isDown = false;
        slider.classList.remove('grabbing');
      });
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2.5; // scroll-fast factor
      slider.scrollLeft = scrollLeft - walk;
    });
  });

  // Nav link redirects (keep same behavior)
  const aboutLink = document.querySelector('nav ul li a[href="#about-us"], header .container ul li a[href="#about-us"]');
  if (aboutLink) {
    aboutLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'Aboutuspage.html';
    });
  }

  const mgmtLink = document.querySelector('nav ul li a[href="#managmentloginpage"], header .container ul li a[href="#managmentloginpage"]');
  if (mgmtLink) {
    mgmtLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'managmentloginpage.html';
    });
  }

  // --- Login form handling (preserves original logic) ---
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');

  loginForm.addEventListener('submit', function (ev) {
    ev.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    const predefinedEmail = "patient@gmail.com";
    const predefinedPassword = "12345";

    // basic validation
    if (!email || !password) {
      loginError.textContent = "Please fill in both fields.";
      return;
    }

    if (email === predefinedEmail && password === predefinedPassword) {
      loginError.style.color = 'lightgreen';
      loginError.textContent = "Login successful — redirecting...";
      // short delay for UX
      setTimeout(() => {
        window.location.href = 'patientdashboard.html';
      }, 700);
    } else {
      loginError.style.color = '#ffb3b3';
      loginError.textContent = "Incorrect email or password. Please try again.";
    }
  });

});
