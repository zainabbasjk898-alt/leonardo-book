// سادہ کلک ایونٹ: CTA بٹن پر کلک کرنے پر ویڈیوز سیکشن میں جائیں
document.addEventListener('DOMContentLoaded', function() {
  
  // ہیرو بٹن کی سرفائی
  const ctaButtons = document.querySelectorAll('.btn');
  ctaButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ناویگیشن لنکس کے لیے سموتھ سکرول
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ویڈیو کے لیے Lazy Loading (صرف local ویڈیوز کے لیے)
  const localVideos = document.querySelectorAll('video');
  localVideos.forEach(video => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.load();
          observer.unobserve(video);
        }
      });
    });
    observer.observe(video);
  });

  // فارم کی ویلیڈیشن اور سبمیشن
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // فیلڈز سے ڈیٹا حاصل کریں
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // ای میل ویلڈیشن
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!name) {
        showStatus('براہِ کرم اپنا نام درج کریں۔', 'error');
        return;
      }
      
      if (!email || !emailRegex.test(email)) {
        showStatus('براہِ کرم درست ای میل درج کریں۔', 'error');
        return;
      }
      
      if (!message) {
        showStatus('براہِ کرم اپنا پیغام لکھیں۔', 'error');
        return;
      }
      
      // کامیابی کا پیغام دکھائیں
      showStatus('✓ شکریہ! آپ کا فارم موصول ہو گیا ہے۔ ہم جلد آپ سے رابطہ کریں گے۔', 'success');
      form.reset();
      
      // 5 سیکنڈ بعد پیغام خود ختم کر دیں
      setTimeout(() => {
        status.classList.add('hidden');
      }, 5000);
    });
    
    // ری ٹائم ویلیڈیشن - جیسے ہی صارف ٹائپ کرے
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', function() {
        status.classList.add('hidden');
      });
    });
  }
  
  // اسٹیٹس پیغام دکھانے کی فنکشن
  function showStatus(message, type) {
    if (status) {
      status.textContent = message;
      status.className = type === 'error' ? 'error-message' : 'success-message';
      status.classList.remove('hidden');
    }
  }

  // ناویگیشن میں سکرول ہائی لائٹ
  window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // بیک ٹو ٹاپ بٹن
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '↑ اوپر جائیں';
  backToTopBtn.className = 'back-to-top hidden';
  backToTopBtn.id = 'backToTop';
  document.body.appendChild(backToTopBtn);
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.remove('hidden');
    } else {
      backToTopBtn.classList.add('hidden');
    }
  });
  
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
