document.addEventListener('DOMContentLoaded', function () {

  // Timeline Modal
  const timelineModal = document.getElementById('infoModal');
  if (timelineModal) {
    timelineModal.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      if (!button) return;
      document.getElementById('infoModalTitle').textContent = button.dataset.title;
      document.getElementById('infoModalSubtitle').textContent = button.dataset.subtitle;
      document.getElementById('infoModalDescription').textContent = button.dataset.description;
      const image = document.getElementById('infoModalImage');
      image.src = button.dataset.image;
      image.alt = 'Picture of ' + button.dataset.title;
    });
  }

  // Project Modal
  const projectModal = document.getElementById('projectModal');
  if (projectModal) {
    const video = document.getElementById('projectModalVideo');
    const videoWrap = document.getElementById('projectModalVideoWrap');

    projectModal.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      if (!button) return;
      document.getElementById('projectModalTitle').textContent = button.dataset.title;
      document.getElementById('projectModalSubtitle').textContent = button.dataset.subtitle;
      document.getElementById('projectModalDescription').textContent = button.dataset.description;

      if (button.dataset.video) {
        video.src = button.dataset.video;
        videoWrap.classList.remove('d-none');
      } else {
        videoWrap.classList.add('d-none');
      }
    });

    // Stop the video when the modal closes
    projectModal.addEventListener('hidden.bs.modal', function () {
      video.src = '';
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const feedback = document.getElementById('formSuccess');
  if (contactForm && feedback) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      feedback.classList.add('d-none');
      contactForm.classList.add('was-validated');

      if (!contactForm.checkValidity()) {
        const firstInvalid = contactForm.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = document.getElementById('fullName').value.trim();
      feedback.textContent = 'Thanks, ' + name + '! Your message has been received.';
      feedback.classList.remove('d-none');
      feedback.focus();

      contactForm.reset();
      contactForm.classList.remove('was-validated');
    });
  }

  // Scroll to Top
  const toTop = document.querySelector('.top-scroll');
  if (toTop) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY || document.documentElement.scrollTop || 0;
      if (scrolled > 100) {
        toTop.classList.add('active');
      } else {
        toTop.classList.remove('active');
      }
    }, { passive: true });

    toTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});