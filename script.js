/**
 * Yogesh Medical Store - Client-Side Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Sticky Navigation Header Scroll Effect
  const mainHeader = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Toggle Hamburger Icon (Bars vs Xmark)
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // 3. Active Section Intersection Observer (Highlights current section link in navbar)
  const sections = document.querySelectorAll('section');
  
  const navObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the main screen area
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // 4. Contact Form WhatsApp Message Generator
  const whatsappForm = document.getElementById('whatsappForm');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const clientName = document.getElementById('clientName').value.trim();
      const inquiryType = document.getElementById('inquiryType').value;
      const medicineDetails = document.getElementById('medicineDetails').value.trim();
      
      // WhatsApp API configuration
      const phoneNumber = '917798094040'; // Yogesh Medical Store Phone Number
      
      // Format the WhatsApp message text
      const message = `Hello Yogesh Medical Store,
I would like to make an inquiry:

*Name:* ${clientName}
*Purpose:* ${inquiryType}
*Inquiry Details:*
${medicineDetails}

Please let me know the availability/cost as soon as possible. Thank you!`;
      
      // Encode URI and open WhatsApp window
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
      
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 5. Prescription Upload Modal & Interactivity
  const prescriptionModal = document.getElementById('prescriptionModal');
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('prescriptionFileInput');
  const fileDetails = document.getElementById('fileDetails');
  const fileNameDisplay = document.getElementById('fileName');
  const fileIconDisplay = document.getElementById('fileIcon');
  const fileRemoveBtn = document.getElementById('fileRemoveBtn');
  const sendPrescriptionBtn = document.getElementById('sendPrescriptionBtn');

  // Trigger file selection on click
  if (uploadArea && fileInput) {
    uploadArea.addEventListener('click', () => {
      fileInput.click();
    });

    // Drag and Drop event listeners
    ['dragenter', 'dragover'].forEach(eventName => {
      uploadArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      uploadArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
      }, false);
    });

    uploadArea.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0) {
        fileInput.files = files;
        handleFileSelection(files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleFileSelection(e.target.files[0]);
      }
    });
  }

  // Handle selected file details and styles
  function handleFileSelection(file) {
    if (!file) return;

    // Validate size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('File size exceeds 5MB limit. Please upload a smaller image/file.');
      resetFileInput();
      return;
    }

    // Display selected file details
    fileNameDisplay.textContent = file.name;
    
    // Choose icon based on file extension
    const extension = file.name.split('.').pop().toLowerCase();
    if (extension === 'pdf') {
      fileIconDisplay.className = 'fa-solid fa-file-pdf';
      fileIconDisplay.style.color = '#ef4444';
    } else {
      fileIconDisplay.className = 'fa-solid fa-file-image';
      fileIconDisplay.style.color = '#0284c7';
    }

    fileDetails.classList.add('active');
    sendPrescriptionBtn.disabled = false;
  }

  // Reset file details and input values
  function resetFileInput() {
    fileInput.value = '';
    fileDetails.classList.remove('active');
    sendPrescriptionBtn.disabled = true;
  }

  if (fileRemoveBtn) {
    fileRemoveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetFileInput();
    });
  }

  // Send Prescription Action (Triggers WhatsApp)
  if (sendPrescriptionBtn) {
    sendPrescriptionBtn.addEventListener('click', () => {
      const phoneNumber = '917798094040';
      const file = fileInput.files[0];
      const fileName = file ? file.name : 'Prescription';
      
      const message = `Hello Yogesh Medical Store,
I am sending you my Doctor's Prescription for order fulfillment.

*Prescription Uploaded:* ${fileName}

Please allow me to send the prescription file in this chat directly. Let me know the medicines availability.`;
      
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
      
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      closeModal();
      resetFileInput();
    });
  }
});

// Modal Open/Close Globals (Accessed via onclick attributes in HTML)
function openModal() {
  const modal = document.getElementById('prescriptionModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  }
}

function closeModal() {
  const modal = document.getElementById('prescriptionModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock background scrolling
  }
}

// Global helper to transition from service card CTAs to Contact section with pre-filled category
function openOrderModal(inquiryTypeVal) {
  const inquirySelect = document.getElementById('inquiryType');
  const contactSection = document.getElementById('contact');
  
  if (inquirySelect) {
    // Find matching option and set it
    for (let option of inquirySelect.options) {
      if (option.value.toLowerCase().includes(inquiryTypeVal.toLowerCase()) || 
          inquiryTypeVal.toLowerCase().includes(option.value.toLowerCase())) {
        inquirySelect.value = option.value;
        break;
      }
    }
  }
  
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
    
    // Focus the client name input to prompt direct typing
    setTimeout(() => {
      const nameInput = document.getElementById('clientName');
      if (nameInput) nameInput.focus();
    }, 800);
  }
}
