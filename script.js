window.addEventListener('scroll' , () => {
  let feda_in = document.querySelectorAll('.fade-in-section');
  for(let i = 0 ; i < feda_in.length ; i++){
    let windowHeight = window.innerHeight;
    let selectedElementTop = feda_in[i].getBoundingClientRect().top;
    let H = 100;
    if(selectedElementTop < windowHeight-H){
      feda_in[i].classList.add('active');
    }else{
      feda_in[i].classList.remove('active');
    }
  }
  });
 //first selid
 const cards = [
    { img:'./img/treatment-img1.jpg', type:'./img/type-img1.png', title:'Personal Meeting', text:'Guis aute irure dolor reprehenderit...' },
    { img:'./img/treatment-img2.jpg', type:'./img/type-img2.png', title:'Family Counseling', text:'Ruis aute irure dolor reprehenderit...' },
    { img:'./img/treatment-img3.jpg', type:'./img/type-img3.png', title:'Anxiety Disorder', text:'Nuis aute irure dolor reprehenderit...' },
    { img:'./img/treatment-img1.jpg', type:'./img/type-img1.png', title:'Group Therapy', text:'Lorem ipsum dolor sit amet...' },
    { img:'./img/treatment-img2.jpg', type:'./img/type-img2.png', title:'Depression Therapy', text:'Lorem ipsum dolor sit amet...' },
    { img:'./img/treatment-img3.jpg', type:'./img/type-img3.png', title:'Child Counseling', text:'Lorem ipsum dolor sit amet...' }
  ];
function createCarouselItems() {
    const inner = document.getElementById('carousel-inner');
    const width = window.innerWidth;
    let cardsPerSlide = 3; // پیش‌فرض دسکتاپ
    if(width < 768) cardsPerSlide = 1; // موبایل
    else if(width < 992) cardsPerSlide = 2; // تبلت

    for(let i=0; i<cards.length; i+=cardsPerSlide){
      const slide = document.createElement('div');
      slide.className = 'carousel-item' + (i===0 ? ' active' : '');
      const row = document.createElement('div');
      row.className = 'row justify-content-center';

      for(let j=i; j<i+cardsPerSlide && j<cards.length; j++){
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4 mb-4';
        col.innerHTML = 
          `<div class="card">
            <div class="img-wrapper">
              <img src="${cards[j].img}" class="card-img-top" alt="img${j+1}">
              <div class="type-img">
                <figure class="mb-0">
                  <img src="${cards[j].type}" alt="type-img${j+1}">
                </figure>
              </div>
            </div>
            <div class="card-body mt-5 text-center">
              <h5 class="card-title">${cards[j].title}</h5>
              <p class="card-text">${cards[j].text}</p>
              <a href="services.html">Read More <i class="fas fa-angle-right"></i></a>
            </div>
          </div>`;
        row.appendChild(col);
      }
      slide.appendChild(row);
      inner.appendChild(slide);
    }
  }
  createCarouselItems();
  window.addEventListener('resize', () => {
    document.getElementById('carousel-inner').innerHTML = '';
    createCarouselItems();
  });
//viedo
  function lightbox_open() {
  const light = document.getElementById('light');
  const fade = document.getElementById('fade1');
  
  light.style.display = 'block';
  fade.style.display = 'block';
  const iframe = light.querySelector('iframe');
  iframe.src = iframe.src;
}
function lightbox_close() {
  const light = document.getElementById('light');
  const fade = document.getElementById('fade1');
  
  light.style.display = 'none';
  fade.style.display = 'none';

  const iframe = light.querySelector('iframe');
  iframe.src = iframe.src;
}
//form validation
document.getElementById("contactpage").addEventListener("submit", function(e){
    e.preventDefault();
    let valid = true;
    const fields = ["fname", "email", "department", "doctor", "date", "phone"];
    fields.forEach(id => {
        const input = document.getElementById(id);
        let span = input.nextElementSibling;
        if(span && span.tagName.toLowerCase() === "i"){ 
            span = span.nextElementSibling; 
        }
        if(!span || !span.classList.contains("error")) return;

        if(input.value.trim() === "" || input.value === "department" ||  input.value === "doctor"){
            span.style.display = "block";
            valid = false;
        } else {
            span.style.display = "none";
        }
    });
    // sucess massage
    let successMsg = document.getElementById("successMsg");
    if(!successMsg){
        successMsg = document.createElement("p");
        successMsg.id = "successMsg";
        successMsg.style.display = "none";
        successMsg.style.marginTop = "15px";
        successMsg.style.color = "#fff";
        successMsg.style.fontSize = "16px";
        successMsg.style.fontWeight = "bold";
        document.querySelector(".submit-btn").appendChild(successMsg);
    }
    if(valid){
        successMsg.textContent = "✅ Your appointment has been booked successfully!";
        successMsg.style.display = "block";
        this.reset();
        document.querySelectorAll("span.error").forEach(span => span.style.display = "none");
        setTimeout(() => {
            successMsg.style.display = "none";
        }, 5000);
    } else {
        successMsg.style.display = "none";
    }
});
//team section
const element= document.querySelectorAll('.team-item');
  element.forEach(item=>{
    const detailBox = item.querySelector('.member-detail-box');
  item.addEventListener('mouseover',()=>{
    detailBox.classList.add('active');
  });
  item.addEventListener('mouseout', () => {
      detailBox.classList.remove('active');
});
});
//dot selider
document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll(".carousel");
  carousels.forEach(carousel =>{
  const track = document.querySelector(".carousel-track");
  const items = Array.from(track.querySelectorAll(".item"));
  const dotsNav = document.querySelector(".dots");

  let itemsPerSlide = 3;
  let currentIndex = 0;
  let totalSlides;

  function updateItemsPerSlide() {
    const width = window.innerWidth;
    if (width <= 600) itemsPerSlide = 1;
    else if (width <= 950) itemsPerSlide = 2;
    else itemsPerSlide = 3;
  }
  function buildDots() {
    dotsNav.innerHTML = '';
    totalSlides = Math.ceil(items.length / itemsPerSlide);
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === currentIndex) dot.classList.add("active");
      dot.addEventListener("click", () => {
        currentIndex = i;
        updateCarousel();
      });
      dotsNav.appendChild(dot);
    }}
  function updateCarousel() {
    const itemWidth = items[0].getBoundingClientRect().width;
    let moveX = currentIndex * itemsPerSlide * itemWidth;

    const maxMove = (items.length - itemsPerSlide) * itemWidth;
    if (moveX > maxMove) moveX = maxMove;

    track.style.transform = `translateX(-${moveX}px)`;

    document.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }
  function initCarousel() {
    updateItemsPerSlide();
    buildDots();
    updateCarousel();
  }
  initCarousel();
  window.addEventListener('resize', () => {
    const oldItemsPerSlide = itemsPerSlide;
    updateItemsPerSlide();
    if (oldItemsPerSlide !== itemsPerSlide) {
      currentIndex = 0;
      buildDots();
      updateCarousel();
    }
  });
});
});


  const names =["Jonathan Andrew", "Alice Waters", "Jamie Oliver" , "Clare Smyth" , "Hekim Rswana"];
  
  const avatarNameEl = document.querySelector('.avatar-name');

  const carouselEl = document.getElementById('testCarousel');
  carouselEl.addEventListener('slid.bs.carousel', function (e) {
    const idx = e.to;
    if (avatarNameEl) {
      avatarNameEl.innerHTML = names[idx] +'<br><small class="text-muted">Happy customer</small>';
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
  const carouselEl = document.getElementById('testCarousel');
  const avatarNameEl = document.querySelector('.avatar-name');
  
  if (carouselEl && avatarNameEl) {
    carouselEl.addEventListener('slid.bs.carousel', function (e) {
      const idx = e.to;
      if (names && names[idx]) {
        avatarNameEl.innerHTML = names[idx] + '<br><small class="text-muted">Happy customer</small>';
      }
    });
  }
});
const searchIcon = document.getElementById('searchIcon');
const searchInput = document.getElementById('searchInput');

searchIcon.addEventListener('click', () => {
  searchInput.style.display = 'block';
  searchInput.focus();
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `search-results.html?q=${encodeURIComponent(query)}`;
    }
  }
});

//Login Form
const LoginForm = document.querySelector('.form-sec');
LoginForm.addEventListener('submit', function(e){
  e.preventDefault();
  const userName = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if(userName && password){
    localStorage.setItem("user" , userName);
    window.location.href ="dashboard.html";
  }else{
    alert("UserName & Password is requrid!") 
  }
});

//counter
 function animateCount(el, target) {
    let count = 0;
    const speed = 50;
    const increment = Math.ceil(target / speed);

    const update = () => {
      count += increment;
      if (count >= target) {
        el.innerText = target;
      } else {
        el.innerText = count;
        requestAnimationFrame(update);
      }
    };

    update();
  }
  const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.classList.add('is-visible');
      const countEl = el.querySelector('.count');
      if (countEl) {
        const target = parseInt(countEl.innerText);
        countEl.innerText = '0';
        animateCount(countEl, target);
      }
      observer.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.fade-in-section').forEach(section => {
  observer.observe(section);
});
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('button');
    if (btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
            
        });
    }
});

const box = document.querySelector('.box');
let radius = 18.5;

const toggleButton = document.getElementById('toggleTheme');
const icon = toggleButton.querySelector('i');

toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
   
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    localStorage.setItem('theme', 'light');
    
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  icon.classList.remove('fa-moon');
  icon.classList.add('fa-sun');
} else {
  icon.classList.remove('fa-sun');
  icon.classList.add('fa-moon');
}