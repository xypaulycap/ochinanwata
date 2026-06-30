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

// Handle File Upload UI Updates
document.addEventListener("DOMContentLoaded", () => {
  const fileInputs = document.querySelectorAll('input[type="file"]');
  fileInputs.forEach(input => {
    input.addEventListener('change', function(e) {
      const fileUploadDiv = this.closest('.file-upload');
      if (fileUploadDiv) {
        const pTag = fileUploadDiv.querySelector('p');
        if (pTag) {
          if (this.files && this.files.length > 0) {
            pTag.innerHTML = `Selected File: <strong>${this.files[0].name}</strong>`;
          } else {
            pTag.innerHTML = `Drag & Drop Your RFQ/Technical Document (PDF, Word) here or <strong>Browse</strong>`;
          }
        }
      }
    });
  });
});
