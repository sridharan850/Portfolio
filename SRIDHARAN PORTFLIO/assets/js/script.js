'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
if (sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// testimonials modal (guarded if elements exist)
if (
  testimonialsItem && testimonialsItem.length > 0 &&
  modalContainer && modalCloseBtn && overlay &&
  modalImg && modalTitle && modalText
) {
  // modal toggle function
  const testimonialsModalFunc = function () {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }

  // add click event to all modal items
  for (let i = 0; i < testimonialsItem.length; i++) {
    testimonialsItem[i].addEventListener("click", function () {
      const avatarEl = this.querySelector("[data-testimonials-avatar]");
      const titleEl = this.querySelector("[data-testimonials-title]");
      const textEl = this.querySelector("[data-testimonials-text]");

      if (avatarEl) {
        modalImg.src = avatarEl.src;
        modalImg.alt = avatarEl.alt;
      }
      if (titleEl) modalTitle.innerHTML = titleEl.innerHTML;
      if (textEl) modalText.innerHTML = textEl.innerHTML;

      testimonialsModalFunc();
    });
  }

  // add click event to modal close button
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
  overlay.addEventListener("click", testimonialsModalFunc);
}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    if (select) elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}


// ================= Project Modal =================
const projectItems = document.querySelectorAll('[data-project-item]');
const projectModalContainer = document.querySelector('[data-project-modal-container]');
const projectOverlay = document.querySelector('[data-project-overlay]');
const projectCloseBtn = document.querySelector('[data-project-modal-close-btn]');
const projectModalTitle = document.querySelector('[data-project-modal-title]');
const projectModalText = document.querySelector('[data-project-modal-text]');
const projectModalTools = document.querySelector('[data-project-modal-tools]');
const projectModalGallery = document.querySelector('[data-project-modal-gallery]');

if (
  projectItems && projectItems.length > 0 &&
  projectModalContainer && projectOverlay && projectCloseBtn &&
  projectModalTitle && projectModalText && projectModalTools
) {
  const openProjectModal = function (title, desc, tools, images) {
    projectModalTitle.textContent = title || 'Project';
    projectModalText.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = desc || '';
    projectModalText.appendChild(p);
    projectModalTools.innerHTML = '';
    if (Array.isArray(tools)) {
      tools.forEach(function (tool) {
        const li = document.createElement('li');
        li.textContent = tool;
        projectModalTools.appendChild(li);
      });
    }
    if (projectModalGallery) {
      projectModalGallery.innerHTML = '';
      if (Array.isArray(images)) {
        images.forEach(function (src) {
          const img = document.createElement('img');
          img.src = src;
          img.alt = title + ' screenshot';
          img.style.width = '100%';
          img.style.borderRadius = '12px';
          img.style.marginBottom = '10px';
          projectModalGallery.appendChild(img);
        });
      }
    }
    projectModalContainer.classList.add('active');
    projectOverlay.classList.add('active');
  };

  const closeProjectModal = function () {
    projectModalContainer.classList.remove('active');
    projectOverlay.classList.remove('active');
  };

  for (let i = 0; i < projectItems.length; i++) {
    projectItems[i].addEventListener('click', function (e) {
      e.preventDefault();
      const titleEl = this.querySelector('.project-title');
      const meta = this.querySelector('[data-project-meta]');
      const descEl = meta ? meta.querySelector('[data-project-desc]') : null;
      const toolsEl = meta ? meta.querySelectorAll('[data-project-tools] li') : [];
      const imagesEl = meta ? meta.querySelectorAll('[data-project-images] li') : [];
      const tools = [];
      const images = [];
      if (toolsEl && toolsEl.length) {
        for (let j = 0; j < toolsEl.length; j++) {
          tools.push(toolsEl[j].textContent.trim());
        }
      }
      if (imagesEl && imagesEl.length) {
        for (let k = 0; k < imagesEl.length; k++) {
          images.push(imagesEl[k].textContent.trim());
        }
      }
      openProjectModal(
        titleEl ? titleEl.textContent.trim() : 'Project',
        descEl ? descEl.textContent.trim() : '',
        tools,
        images
      );
    });
  }

  projectCloseBtn.addEventListener('click', closeProjectModal);
  projectOverlay.addEventListener('click', closeProjectModal);
}