
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  



  
  let index = 0;
  const track = document.querySelector(".life-slider-track");
  const slides = document.querySelectorAll(".life-slide");
  const dots = document.querySelectorAll(".dot");
  const counter = document.querySelector(".slide-counter");

  function showSlide() {
    track.style.transform = "translateX(-" + index * 100 + "%)";

    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.remove("active");
    }
    dots[index].classList.add("active");

    counter.textContent = "0" + (index + 1) + " / 0" + slides.length;
  }

  function goToSlide(n) {
    index = n;
    showSlide();
  }

  document.querySelector(".next-btn").onclick = function () {
    index = index + 1;
    if (index >= slides.length) {
      index = 0;
    }
    showSlide();
  };

  document.querySelector(".prev-btn").onclick = function () {
    index = index - 1;
    if (index < 0) {
      index = slides.length - 1;
    }
    showSlide();
  };




  
  const photoBoxes = document.querySelectorAll(".photo-box");

  photoBoxes.forEach(function (box) {
    const photos = box.querySelectorAll("img");
    if (photos.length <= 1) return; 

    let photoIndex = 0;

    setInterval(function () {
      photos[photoIndex].classList.remove("active");
      photoIndex = photoIndex + 1;
      if (photoIndex >= photos.length) {
        photoIndex = 0; 
      }
      photos[photoIndex].classList.add("active");
    }, 5000); 
  });
