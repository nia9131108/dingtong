document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. 手機版漢堡選單
       ========================================================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.querySelector('i').classList.remove('fa-times');
            navToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    /* ==========================================================================
       2. 作品集原生輪播 (Carousel)
       ========================================================================== */
    const track = document.getElementById('carouselTrack');
    const items = Array.from(track.children);
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentIndex = 0;
    const totalItems = items.length;

    items.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            moveToSlide(index);
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    const moveToSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    };

    nextButton.addEventListener('click', () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= totalItems) nextIndex = 0;
        moveToSlide(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = totalItems - 1;
        moveToSlide(prevIndex);
    });

    let autoPlay = setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= totalItems) nextIndex = 0;
        moveToSlide(nextIndex);
    }, 5000);

    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carouselContainer.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= totalItems) nextIndex = 0;
            moveToSlide(nextIndex);
        }, 5000);
    });

    /* ==========================================================================
       3. 預約諮詢表單處理 (新增店別資料撈取)
       ========================================================================== */
    const form = document.getElementById('appointmentForm');
    const successMsg = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const store = document.getElementById('store').value; // 新增：桃園店或台中店
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;

        // 模擬送出到後台的格式
        console.log('丁同窗飾收到跨店預約：', { name, phone, store, service, message });

        // 隱藏表單，顯示感謝詞
        form.style.display = 'none';
        successMsg.style.display = 'block';

        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});