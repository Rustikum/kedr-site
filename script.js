/* =========================================================
   script.js — общий скрипт для всех страниц.
   Адаптирован под мобильные устройства и iPhone.
   ========================================================= */


/* ---------------------------------------------------------
   1. ГОД В ПОДВАЛЕ
   --------------------------------------------------------- */
const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ---------------------------------------------------------
   2. МОБИЛЬНОЕ МЕНЮ (бургер)
   --------------------------------------------------------- */
const burger = document.querySelector('#burger');
const nav = document.querySelector('#nav');

if (burger && nav) {
  const openMenu = () => {
    nav.classList.add('is-open');
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
  };

  const closeMenu = () => {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  };

  burger.addEventListener('click', (event) => {
    event.stopPropagation();
    if (nav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      nav.classList.contains('is-open') &&
      !nav.contains(event.target) &&
      !burger.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      burger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && nav.classList.contains('is-open')) {
      closeMenu();
    }
  });
}


/* ---------------------------------------------------------
   3. ФОРМА БРОНИРОВАНИЯ
   --------------------------------------------------------- */
const form = document.querySelector('#bookingForm');

if (form) {
  const dateInput = document.querySelector('#date');
  const timeInput = document.querySelector('#time');

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    let isValid = true;

    const name = document.querySelector('#name');
    if (name.value.trim().length < 2) {
      markError(name, true);
      isValid = false;
    } else {
      markError(name, false);
    }

    const phone = document.querySelector('#phone');
    const digits = phone.value.replace(/\D/g, '');
    const phoneOk =
      (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) ||
      digits.length === 10;

    if (!phoneOk) {
      markError(phone, true);
      isValid = false;
    } else {
      markError(phone, false);
    }

    if (!dateInput.value) {
      markError(dateInput, true);
      isValid = false;
    } else if (dateInput.min && dateInput.value < dateInput.min) {
      markError(dateInput, true);
      isValid = false;
    } else {
      markError(dateInput, false);
    }

    if (!timeInput.value) {
      markError(timeInput, true);
      isValid = false;
    } else if (timeInput.value < '12:00' || timeInput.value > '23:30') {
      markError(timeInput, true);
      isValid = false;
    } else {
      markError(timeInput, false);
    }

    const agree = document.querySelector('#agree');
    const agreeError = document.querySelector('#agreeError');
    if (!agree.checked) {
      agreeError.classList.add('error-text--visible');
      isValid = false;
    } else {
      agreeError.classList.remove('error-text--visible');
    }

    if (!isValid) {
      const firstError = form.querySelector('.field--error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    /* Отправка на сервер пока не подключена — см. README.md. */
    form.style.display = 'none';
    document.querySelector('#formSuccess').classList.add('is-visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    el.addEventListener('input', () => {
      const field = el.closest('.field');
      if (field && field.classList.contains('field--error')) {
        markError(el, false);
      }
    });
  });
}

function markError(input, hasError) {
  const field = input.closest('.field');
  if (!field) return;
  field.classList.toggle('field--error', hasError);
}


/* ---------------------------------------------------------
   4. ЛАЙТБОКС (gallery.html)
   --------------------------------------------------------- */
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightboxImg');

if (lightbox && lightboxImg) {
  const photos = document.querySelectorAll('.gallery-grid img');

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
  };

  photos.forEach((photo) => {
    photo.addEventListener('click', () => {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt;
      lightbox.classList.add('is-open');
      document.body.classList.add('lightbox-open');
    });
  });

  lightbox.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}