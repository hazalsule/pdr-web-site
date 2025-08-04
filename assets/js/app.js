// header  

(function(){
    const openNavMenu = document.querySelector(".open-nav-menu"),
    closeNavMenu = document.querySelector(".close-nav-menu"),
    navMenu = document.querySelector(".nav-menu"),
    menuOverlay = document.querySelector(".menu-overlay"),
    mediaSize = 991;
  
    openNavMenu.addEventListener("click", toggleNav);
    closeNavMenu.addEventListener("click", toggleNav);
    // close the navMenu by clicking outside
    menuOverlay.addEventListener("click", toggleNav);
  
    function toggleNav() {
        navMenu.classList.toggle("open");
        menuOverlay.classList.toggle("active");
        document.body.classList.toggle("hidden-scrolling");
    }
  
    navMenu.addEventListener("click", (event) =>{
        if(event.target.hasAttribute("data-toggle") && 
            window.innerWidth <= mediaSize){
            // prevent default anchor click behavior
            event.preventDefault();
            const menuItemHasChildren = event.target.parentElement;
          // if menuItemHasChildren is already expanded, collapse it
          if(menuItemHasChildren.classList.contains("active")){
              collapseSubMenu();
          }
          else{
            // collapse existing expanded menuItemHasChildren
            if(navMenu.querySelector(".menu-item-has-children.active")){
              collapseSubMenu();
            }
            // expand new menuItemHasChildren
            menuItemHasChildren.classList.add("active");
            const subMenu = menuItemHasChildren.querySelector(".sub-menu");
            subMenu.style.maxHeight = subMenu.scrollHeight + "px";
          }
        }
    });
    function collapseSubMenu(){
        navMenu.querySelector(".menu-item-has-children.active .sub-menu")
        .removeAttribute("style");
        navMenu.querySelector(".menu-item-has-children.active")
        .classList.remove("active");
    }
    function resizeFix(){
         // if navMenu is open ,close it
         if(navMenu.classList.contains("open")){
             toggleNav();
         }
         // if menuItemHasChildren is expanded , collapse it
         if(navMenu.querySelector(".menu-item-has-children.active")){
              collapseSubMenu();
       }
    }
  
    window.addEventListener("resize", function(){
       if(this.innerWidth > mediaSize){
           resizeFix();
       }
    });
  
  })();
  
  // var myModal = document.getElementById('myModal')
  // var myInput = document.getElementById('myInput')
  
  // myModal.addEventListener('shown.bs.modal', function () {
  //   myInput.focus()
  // })

function geriGit(){
  window.history.back()
}
function ileriGit(){
  window.history.forward()
}

/* Carousel */
function multiCarousel() {
  function loadCarousel(c) {
    const list = c.querySelector('.list');
    list.style.transform = "translateX(0px)";

    const items = c.querySelectorAll('.item');
    const btnLeft = c.querySelector('.arrow.left');
    const btnRight = c.querySelector('.arrow.right');

    c.removeAttribute('multi-carousel');

    setTimeout(function () {
      let carouselWidth = c.clientWidth;
      let itemCount = 0;
      let visibleItemCount = parseInt(c.getAttribute('data-items')) || 0;
      let loopTime = parseInt(c.getAttribute('data-loop')) || 0;

      if (visibleItemCount <= 0) { visibleItemCount = 1; }
      else if (visibleItemCount > 5) { visibleItemCount = 5; }
      let itemWidth = carouselWidth / visibleItemCount;
      
      if (carouselWidth < 768) {
        itemWidth = carouselWidth;
        visibleItemCount = 1;
      }
      else if (carouselWidth < 992 && visibleItemCount > 2) {
        visibleItemCount = 2;
        itemWidth = carouselWidth / visibleItemCount;
      }
      else if (carouselWidth < 1170 && visibleItemCount > 3) {
        visibleItemCount = 3;
        itemWidth = carouselWidth / visibleItemCount;
      }

      [].forEach.call(items, function (item) {
        itemCount++;
        item.style.width = itemWidth + 'px';
      });
      let step = 0;

      function changeVisible() {
        list.style.transform = "translateX(-" + (itemWidth * step) + "px)";
      }

      let tick = 0;
      function autoPlay(c) {
        setTimeout(function () {
          if (c.getAttribute('multi-carousel')) {
            if (tick > loopTime) {
              if (step < itemCount - visibleItemCount) {
                  step++;
                  changeVisible();
              }
              else {
                  step = 0;
                  changeVisible();
              }
              tick = 0;
              autoPlay(c);
            }
            else {
              tick += 100;
              autoPlay(c);
            }
          }
        }, 100);
      }

      if (btnLeft) {
        btnLeft.onclick = function () {
          if (step > 0) {
            step--;
            changeVisible();
            tick -= loopTime;
          }
        }
      }
      if (btnRight) {
        btnRight.onclick = function () {
          if (step < itemCount - visibleItemCount) {
            step++;
            changeVisible();
            tick -= loopTime;
          }
        }
      }
      c.setAttribute('multi-carousel', true);
      if (loopTime > 1000) {
        autoPlay(c);
      }
    }, 300);
  }

  const carousels = document.querySelectorAll('.multi-carousel');
  [].forEach.call(carousels, function (carousel) {
    try {
      loadCarousel(carousel);
    } catch (error) { console.log(error); }
  });
}
window.addEventListener("DOMContentLoaded", function (event) {
  //multiCarousel
  try {
      multiCarousel();
  } catch (e) { console.log(e.message); }
});

// Back To Top
document.addEventListener("DOMContentLoaded", function () {
  const backToTopButton = document.getElementById("backToTopBtn");

  window.addEventListener("scroll", () => {
      if (window.pageYOffset > 100) {
          // Show the button when the user scrolls down 100 pixels
          backToTopButton.style.display = "block";
      } else {
          // Hide the button when the user is at the top of the page
          backToTopButton.style.display = "none";
      }
  });

  backToTopButton.addEventListener("click", () => {
      // Smoothly scroll back to the top of the page when the button is clicked
      window.scrollTo({
          top: 0,
          behavior: "smooth"
      });
  });
});
// Wp
document.getElementById('whatsapp-link').addEventListener('click', function() {
  var phoneNumber = '1234567890'; // Replace with your WhatsApp phone number
  var message = 'Hello, I have a question.'; // Replace with your default message
  var whatsappURL = 'https://api.whatsapp.com/send?phone=' + phoneNumber + '&text=' + encodeURIComponent(message);
  window.open(whatsappURL, '_blank');
});

if (!('boxShadow' in document.body.style)) {
  document.body.setAttribute('class', 'noBoxShadow');
}

document.body.addEventListener("click", function(e) {
  var target = e.target;
  if (target.tagName === "INPUT" &&
      target.getAttribute('class').indexOf('liga') === -1) {
      target.select();
  }
});