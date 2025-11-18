const modeToggle = document.getElementById('modeToggle');
const body = document.body;
const hitory = document.getElementById('history');
const history = document.getElementById('history2');
const journey = document.getElementById('journey');
const mobileMenu = document.getElementById('mobileMenu');
const menuToggle = document.getElementById('menuToggle');
const jrnH = document.getElementById('jrnH');
const leap = document.getElementById('leap');
const today = document.getElementById('today');
const tomorrow = document.getElementById('tomorrow');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden')
})
modeToggle.addEventListener('click', () => {
    body.classList.toggle('bg-white');
    body.classList.toggle('bg-[#0f0f10]');
    jrnH.classList.toggle('text-black')
    body.classList.toggle('text-black');
    body.classList.toggle('text-white');

    if (hitory.classList.contains('bg-black')) {
        hitory.classList.toggle('bg-white')
        hitory.classList.toggle('text-black')
    }


    journey.classList.toggle('bg-white');
    journey.classList.toggle('text-white');
    journey.classList.toggle('text-black');

    jon.classList.toggle('bg-white');
    jon.classList.toggle('text-black');

    leap.classList.toggle('bg-white')
    leap.classList.toggle('text-black')

    today.classList.toggle('bg-white')
    today.classList.toggle('text-black')

    tomorrow.classList.toggle('bg-white')
    tomorrow.classList.toggle('text-black');
    history.classList.toggle('bg-black')

});


document.addEventListener('DOMContentLoaded', () => {
    const sliderSection = document.querySelector('.slider-section');
    const slides = document.querySelectorAll('.slide');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const dotsContainer = document.querySelector('.slider-dots');

    let currentSlideIndex = 0;
    let autoPlayInterval;
    const autoPlayDuration = 1000;

    function showSlide(index) {
        slides.forEach((slide) => {
            slide.style.display = 'none';
        });

        if (index >= slides.length) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = slides.length - 1;
        } else {
            currentSlideIndex = index;
        }

        slides[currentSlideIndex].style.display = 'block';

        updateDots();
    }

    function nextSlide() {
        showSlide(currentSlideIndex + 1);
    }

    function prevSlide() {
        showSlide(currentSlideIndex - 1);
    }

    nextArrow.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
    });
    prevArrow.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
    });

    function createDots() {
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.addEventListener('click', () => {
                stopAutoPlay();
                showSlide(index);
            });
            dotsContainer.appendChild(dot);
        });
    }

    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentSlideIndex) {
                dot.classList.add('active');
            }
        });
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDuration);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    sliderSection.addEventListener('mouseenter', stopAutoPlay);
    sliderSection.addEventListener('mouseleave', startAutoPlay);

    createDots();
    showSlide(currentSlideIndex);
    startAutoPlay();
});

const btn1 = document.getElementById('btn1');
const box1 = document.getElementById('box1');
const accordion = document.getElementById('accordion');
const accIcon = accordion.querySelectorAll('i')
btn1.addEventListener('click', () => {
    if (box1.classList.contains('hidden')) {
        box1.classList.remove('hidden');
    } else {
        box1.classList.add('hidden')
    }
    accIcon.classList.toggle('fa-solid fa-minus')
});

const btn2 = document.getElementById('btn2');
const box2 = document.getElementById('box2');

btn2.addEventListener('click', () => {
    if (box2.classList.contains('hidden')) {
        box2.classList.remove('hidden')
    } else {
        box2.classList.add('hidden')
    }
});

const btn3 = document.getElementById('btn3');
const box3 = document.getElementById('box3');

btn3.addEventListener('click', () => {
    if (box3.classList.contains('hidden')) {
        box3.classList.remove('hidden')
    } else {
        box3.classList.add('hidden')
    }
});


const btn4 = document.getElementById('btn4');
const box4 = document.getElementById('box4');

btn4.addEventListener('click', () => {
    if (box4.classList.contains('hidden')) {
        box4.classList.remove('hidden')
    } else {
        box4.classList.add('hidden')
    }
});

const btn5 = document.getElementById('btn5');
const box5 = document.getElementById('box5');

btn5.addEventListener('click', () => {
    if (box5.classList.contains('hidden')) {
        box5.classList.remove('hidden')
    } else {
        box5.classList.add('hidden')
    }
});


const btn6 = document.getElementById('btn6');
const box6 = document.getElementById('box6');

btn6.addEventListener('click', () => {
    if (box6.classList.contains('hidden')) {
        box6.classList.remove('hidden')
    } else {
        box6.classList.add('hidden')
    }
});


const emailBtn = document.getElementById('emailBtn');
const email = document.getElementById('email');
const emailInput = document.getElementById('emailInput');

emailBtn.addEventListener('click', function () {
    const userEmail = emailInput.value;
    email.textContent = userEmail
})