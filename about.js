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
    const scrollBtn = document.getElementById('scrollToTopBtn');

    //Show/Hide Button Logic

    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    };


    scrollBtn.addEventListener('click', () => {
        // Check for the modern, CSS-based smooth scroll support
        if ('scrollBehavior' in document.documentElement.style) {
            
            // Uses built-in browser scrolling with animation
            window.scrollTo({
                top: 0,
                behavior: 'smooth' 
            });

        } else {
            // Fallback for older browsers
            document.body.scrollTop = 0; // For Safari
            document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE, Opera
        }
    });
});





const cards = document.querySelectorAll(".process-card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    document.querySelector(".process-card.active")
      ?.classList.remove("active");

    card.classList.add("active");
  });
});







// sub form function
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