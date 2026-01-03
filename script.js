// page loader function
window.addEventListener('load', () => {
    const loader = document.getElementById('pageLoader');

    if(!loader) return;

    const hasVisited = sessionStorage.getItem('hasVisited');
    if(!hasVisited){
        sessionStorage.setItem('hasVisited', 'true');

        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 600);
        }, 2000);
    } else{
        loader.style.display = 'none';
    }
});



// page transition function
document.addEventListener('DOMContentLoaded', () => {
    const transition = document.getElementById('pageTransition');
    const links = document.querySelectorAll('a[href]');

    if(transition){
        transition.classList.remove('active');
    }

    links.forEach(link => {
        const href = link.getAttribute('href');

        if(!href || href.startsWith('#') || link.target === '_blank' || href.startsWith('http')){
            return;
        }

        link.addEventListener('click', e => {
            e.preventDefault();

            transition.classList.add('active');

            setTimeout(() => {
                window.location.href = href;
            }, 400)
        });
    });
});


// Sign in function
const accountBtn = document.getElementById('accountBtn');
const popup = document.getElementById('accountPopUp');
const avatar = document.getElementById('userAvatar');
const defaultIcon = document.getElementById('defaultUserIcon');
const userName = document.getElementById('userName');
const userInfo = document.getElementById('userInfo');


// popup
accountBtn.addEventListener('click', () => {
    popup.hidden = !popup.hidden;
});

// google login
window.onload = function(){
    google.accounts.id.initialize({
        client_id: "1029212792998-4tq4dcbnclt7ksn98uhnl4tkfjtlq90a.apps.googleusercontent.com",
        callback: handleLogin
    });

    google.accounts.id.renderButton(
        document.getElementById('googleSignIn'),
        { theme: 'outline', size: 'medium'}
    );

    checkLogin();
};


// After login
function handleLogin(response){
    const data = parseJwt(response.credential);
    const user = {
        name: data.name,
        email: data.email,
        picture: data.picture
    };
    localStorage.setItem('user', JSON.stringify(user));
    updateUI(user);

    setTimeout(() => {
        popup.style.display = "none";
    }, 3000);
      
}

// When checking if already logged in
function checkLogin(){
    const user = JSON.parse(localStorage.getItem('user'));
    if(user) updateUI(user);
}


function updateUI(user){
    avatar.src = user.picture;
    avatar.hidden = false;
    defaultIcon.style.display = 'none';  


    userName.textContent = user.name;
    userInfo.hidden = false;

    document.getElementById('googleSignIn').style.display = 'none';
}


// logout function
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('user');
    location.reload();
});

// decode jwt
function parseJwt(token){
    return JSON.parse(atob(token.split('.')[1]));
}


// header shadow function
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');


    window.addEventListener('scroll', () => {
        if(window.scrollY> 0){
            header.classList.add('headerShadow')
        } else{
            header.classList.remove('headerShadow');
        }
    });
})


// mobile menu function
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuOverlay = document.getElementById("menuOverlay");
const closeMenu = document.getElementById("closeMenu");

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.classList.add('menu-open');
});

closeMenu.addEventListener('click', closeAll);
menuOverlay.addEventListener('click', closeAll);


function closeAll(){
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.classList.remove('menu-open');
}




// hero slider
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    const heroContent = document.querySelector('.hero-content'); 

    let currentSlide = 0;
    let slideshowInterval;

    function showSlide(index) {
        // Hide all slides and remove active class
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Show the current slide and add active class
        slides[index].classList.add('active');
        indicators[index].classList.add('active');

        // Reset and trigger slide-in animation for content
        heroContent.classList.remove('active');
        // A small delay is often needed to re-trigger CSS animations
        void heroContent.offsetWidth; // Trigger reflow
        heroContent.classList.add('active');

        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function startSlideshow() {
        slideshowInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function resetSlideshow() {
        clearInterval(slideshowInterval);
        startSlideshow();
    }

    // Event listeners for indicators
    indicators.forEach(indicator => {
        indicator.addEventListener('click', (event) => {
            const slideIndex = parseInt(event.target.dataset.slide);
            showSlide(slideIndex);
            resetSlideshow(); // Reset timer when manually changed
        });
    });

    // Initial load
    showSlide(currentSlide);
    startSlideshow();
});



document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('cardsTrack');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    const indicators = indicatorsContainer.querySelectorAll('.Indicator');

    // shift by 100%
    const pageshiftWidth = 100;

    indicators.forEach(indicator => {
        indicator.addEventListener('click', (event) => {
            const targetIndex = parseInt(event.target.dataset.index);

            const translateXValue = targetIndex * pageshiftWidth;

            track.style.transform = `translateX(-${translateXValue}%)`;

            updateActiveIndicator(targetIndex);
        });
    });


    function updateActiveIndicator(activeIndex){
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        indicators[activeIndex].classList.add('active');
    }
});

// counter function
function startCounter(entries, observer){
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const counterElement = entry.target.querySelector('.counter-number');
            const target = parseInt(counterElement.getAttribute('data-target'));
            let current = 0;
            const increment = target / 100;

            const updateCounter = () => {
                current += increment;
                if(current < target){
                    counterElement.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else{
                    counterElement.innerText = target;
                }
            };

            updateCounter();
            observer.unobserve(entry.target);
        }
    });
}

const counterBoxes = document.querySelectorAll('.counter-box');

const observer = new IntersectionObserver(startCounter, {
    root: null,
    threshold: 0.5
});

counterBoxes.forEach(box => {
    observer.observe(box);
});




document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.marquee-track');

    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });

    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });
});




document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.history-item');
    const imageContainer = document.querySelector('.history-display-container');

    
    function showImage(year) {
        const targetImage = imageContainer.querySelector(`.history-image[data-year="${year}"]`);
        
        if (targetImage) {
            targetImage.classList.add('active');
            imageContainer.querySelectorAll('.history-image').forEach(img => {
                if (img !== targetImage) {
                    img.classList.remove('active');
                }
            });
        }

        timelineItems.forEach(item => {
            item.classList.remove('active-nav');
        });
        const activeItem = document.querySelector(`.history-item[data-year="${year}"]`);
        if (activeItem) {
            activeItem.classList.add('active-nav');
        }
    }

    showImage('2005');

    // Add event listeners for hover on each timeline item
    timelineItems.forEach(item => {
        const year = item.getAttribute('data-year');

        
        item.addEventListener('mouseenter', () => {
            showImage(year);
        });
    });
});





const track = document.querySelector(".testimonial-track");
const dots = document.querySelectorAll(".dot");
let index = 0;
const total = 4;

function updateSlider() {
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(d => d.classList.remove("active"));
  dots[index].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % total;
  updateSlider();
}

let autoSlide = setInterval(nextSlide, 4000);

// Allow clicking dots
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateSlider();
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 4000);
  });
});


document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('cardTrack');
    const indicatorsContainer = document.getElementById('carouselIndicator');
    const indicators = indicatorsContainer.querySelectorAll('.Indicator');

    // shift by 100%
    const pageshiftWidth = 100;

    indicators.forEach(indicator => {
        indicator.addEventListener('click', (event) => {
            const targetIndex = parseInt(event.target.dataset.index);

            const translateXValue = targetIndex * pageshiftWidth;

            track.style.transform = `translateX(-${translateXValue}%)`;

            updateActiveIndicator(targetIndex);
        });
    });


    function updateActiveIndicator(activeIndex){
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        indicators[activeIndex].classList.add('active');
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const infoBoxes = document.querySelectorAll('.location-info');
    
    const totalLocations = infoBoxes.length;
    let currentLocationIndex = 0; 
    

    
    function updateLocationDisplay() {
        infoBoxes.forEach((box, index) => {
            box.classList.remove('active');
            if (index === currentLocationIndex) {
                box.classList.add('active');
            }
        });
    }

    function slideNext() {
        currentLocationIndex = (currentLocationIndex + 1) % totalLocations; 
        updateLocationDisplay();
    }

    function slidePrev() {
        currentLocationIndex = (currentLocationIndex - 1 + totalLocations) % totalLocations;
        updateLocationDisplay();
    }

    
    nextArrow.addEventListener('click', slideNext);
    prevArrow.addEventListener('click', slidePrev);

    
    updateLocationDisplay(); 
});


document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.getElementById('scrollToTopBtn');


    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    };


    scrollBtn.addEventListener('click', () => {
        if ('scrollBehavior' in document.documentElement.style) {
            
            // Uses built-in browser scrolling with animation
            window.scrollTo({
                top: 0,
                behavior: 'smooth' 
            });

        } else {
            // Fallback for older browsers
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE, Opera
        }
    });
});



// sub function
const modal = document.querySelector('.firstModal');
const closeBtn = document.querySelector('.closeModal');

function openModal() {
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

closeBtn.addEventListener('click', closeModal);



document.getElementById("subscribeForm").addEventListener("submit", function(event){
    event.preventDefault();
    let form = event.target;

    fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if(response.ok){
            openModal();
            form.reset();


            setTimeout(closeModal, 3000);
        } else{
            alert("⚠️ Oops! Something went wrong.");
        }
    }).catch(error => {
        alert("⚠️ Network error, please try again later.");
    });
});

