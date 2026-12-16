



const themeToggle = document.getElementById('theme-toggle');


const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateToggleIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateToggleIcon(next);
});

function updateToggleIcon(theme) {
  if (!themeToggle) return;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}



const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage) {
    link.classList.add('active');
  }
});


let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 80) {
   
    header?.classList.add('header-hidden');
  } else {
   
    header?.classList.remove('header-hidden');
  }

  lastScroll = currentScroll;
});



const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
     
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));


const listItems = document.querySelectorAll('ul li');
listItems.forEach(li => {
  li.addEventListener('mouseenter', () => {
    li.style.paddingLeft = '24px';
  });
  li.addEventListener('mouseleave', () => {
    li.style.paddingLeft = '';
  });
});




const form = document.getElementById('register-form');

if (form) {
  const fields = {
    username: {
      el: document.getElementById('username'),
      validate: v => v.length >= 3,
      msg: 'Username must be at least 3 characters.'
    },
    email: {
      el: document.getElementById('email'),
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      msg: 'Please enter a valid email address.'
    },
    password: {
      el: document.getElementById('password'),
      validate: v => v.length >= 8,
      msg: 'Password must be at least 8 characters.'
    },
    phone: {
      el: document.getElementById('phone'),
      validate: v => v === '' || /^[\d\s\-+()]{7,15}$/.test(v),
      msg: 'Please enter a valid phone number.'
    }
  };

  
  Object.values(fields).forEach(({ el, validate, msg }) => {
    if (!el) return;

    el.addEventListener('blur', () => checkField(el, validate, msg));
    el.addEventListener('input', () => {
      
      if (el.classList.contains('input-error')) {
        checkField(el, validate, msg);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;

    Object.values(fields).forEach(({ el, validate, msg }) => {
      if (!el) return;
      const valid = checkField(el, validate, msg);
      if (!valid) allValid = false;
    });

    if (allValid) {
      showSuccess();
    }
  });
}


function checkField(el, validate, msg) {
  const value = el.value.trim();
  const isValid = validate(value);
  const errorEl = document.getElementById(el.id + '-error');

  if (isValid) {
    el.classList.remove('input-error');
    el.classList.add('input-valid');
    if (errorEl) errorEl.textContent = '';
  } else {
    el.classList.remove('input-valid');
    el.classList.add('input-error');
    if (errorEl) errorEl.textContent = msg;
  }

  return isValid;
}


function showSuccess() {
  const wrapper = document.querySelector('.form-wrapper');
  if (!wrapper) return;

  wrapper.innerHTML = `
    <div class="success-box reveal revealed">
      <div class="success-icon">✅</div>
      <h2>You're registered!</h2>
      <p>Welcome to CodeLearn. Your journey starts now.</p>
      <a href="index.html" class="btn-primary" style="display:inline-block; margin-top:20px; text-decoration:none; padding: 14px 28px; border-radius:12px;">
        Go to Home →
      </a>
    </div>
  `;
}
