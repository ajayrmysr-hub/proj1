document.addEventListener("DOMContentLoaded", () => {
  // ✅ Contact Form Validation
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        formMessage.textContent = "All fields are required.";
        formMessage.style.color = "red";
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        formMessage.textContent = "Enter a valid email address.";
        formMessage.style.color = "red";
        return;
      }

      formMessage.textContent = "Message sent successfully!";
      formMessage.style.color = "green";
      form.reset();
    });
  }

  // ✅ Fetch Dummy Testimonials from JSONPlaceholder API
  const testimonialList = document.getElementById("testimonial-list");
  if (testimonialList) {
    fetch("https://jsonplaceholder.typicode.com/comments?_limit=3")
      .then(res => res.json())
      .then(data => {
        testimonialList.innerHTML = data.map(item => `
          <div class="testimonial">
            <p>"${item.body.substring(0, 100)}..."</p>
            <h4>- ${item.name}</h4>
          </div>
        `).join("");
      })
      .catch(() => {
        testimonialList.innerHTML = "<p>Failed to load testimonials.</p>";
      });
  }
});



document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (!slides.length) return; // nothing to do

  // create dots dynamically so count always matches slides
  const nav = document.querySelector('.navigation');
  nav.innerHTML = slides.map((_, i) => `<span class="dot" data-index="${i}"></span>`).join('');
  const dots = Array.from(nav.querySelectorAll('.dot'));

  const btnPrev = document.querySelector('.arrow.prev');
  const btnNext = document.querySelector('.arrow.next');
  const slider = document.querySelector('.slider');

  let current = 0;
  const AUTO_DELAY = 5000;
  let timer = null;

  function show(index) {
    const idx = ((index % slides.length) + slides.length) % slides.length; // wrap
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    current = idx;
  }

  // dot clicks
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index);
      show(idx);
      restartAuto();
    });
  });

  // arrows
  btnPrev?.addEventListener('click', () => { show(current - 1); restartAuto(); });
  btnNext?.addEventListener('click', () => { show(current + 1); restartAuto(); });

  function startAuto() {
    stopAuto();
    timer = setInterval(() => show(current + 1), AUTO_DELAY);
  }
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function restartAuto() { stopAuto(); startAuto(); }

  // pause on hover (desktop)
  slider?.addEventListener('mouseenter', stopAuto);
  slider?.addEventListener('mouseleave', startAuto);

  // init
  show(0);
  startAuto();
});


// contact.js - validation and UX
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = Array.from(form.querySelectorAll('input[name], textarea[name]'));
  const formMessage = document.getElementById('formMessage');

  const getGroup = (field) => field.closest('.form-group');

  function validateField(field) {
    const group = getGroup(field);
    if (!group) return true;

    const value = field.value.trim();
    let valid = true;

    if (field.hasAttribute('required') && value === '') {
      valid = false;
    } else if (field.type === 'email' && value !== '') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value)) valid = false;
    }

    if (!valid) {
      group.classList.add('error');
      group.classList.remove('success');
    } else {
      group.classList.remove('error');
      group.classList.add('success');
    }

    return valid;
  }

  fields.forEach(field => {
    field.addEventListener('blur', () => {
      field.dataset.touched = 'true';
      validateField(field);
    });

    field.addEventListener('input', () => {
      if (field.dataset.touched === 'true') validateField(field);
      if (formMessage) { formMessage.className = ''; formMessage.style.display = 'none'; }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    fields.forEach(f => { f.dataset.touched = 'true'; });

    let allValid = true;
    fields.forEach(f => {
      if (!validateField(f)) allValid = false;
    });

    if (!allValid) {
      formMessage.className = 'error';
      formMessage.textContent = 'Please correct the highlighted fields.';
      formMessage.style.display = 'block';
      return;
    }

    formMessage.className = 'success';
    formMessage.textContent = '✅ Thank you — your message has been sent.';
    formMessage.style.display = 'block';

    setTimeout(() => {
      form.reset();
      fields.forEach(f => {
        const group = getGroup(f);
        if (group) group.classList.remove('success', 'error');
        delete f.dataset.touched;
      });
    }, 1000);
  });
});
