// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');
const dropdownItems = document.querySelectorAll('.has-dropdown');

if (mobileToggle && mainNav) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
  });
}

// Handle Mobile Dropdowns
dropdownItems.forEach(item => {
  item.addEventListener('click', (e) => {
    // Only apply on mobile view
    if (window.innerWidth <= 992) {
      // Prevent default link behavior if clicking the main item text
      if(e.target.classList.contains('nav-link')) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    }
  });
});

// Formspree AJAX Submission Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    if(submitBtn) { submitBtn.innerText = 'Submitting...'; submitBtn.disabled = true; }

    try {
      const ajaxAction = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
      const response = await fetch(ajaxAction, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
      });
      if (response.ok) {
        alert('RFQ Submitted Successfully!');
        form.reset();
      } else {
        const responseData = await response.json();
        if (Object.hasOwn(responseData, 'errors')) {
          alert(responseData.errors.map(error => error.message).join(', '));
        } else {
          alert('Oops! There was a problem submitting your form');
        }
      }
    } catch (error) {
      alert('Oops! There was a problem submitting your form');
    } finally {
      if(submitBtn) { submitBtn.innerText = 'Submit Enquiry'; submitBtn.disabled = false; }
    }
  });
}
