// ==============================
// KALENDER
// ==============================

function initCalendar() {

    const calendar = document.getElementById("calendar");
    const monthYear = document.getElementById("monthYear");

    const prevMonth = document.getElementById("prevMonth");
    const nextMonth = document.getElementById("nextMonth");

    // Jika halaman tidak memiliki kalender, hentikan fungsi
    if (!calendar || !monthYear || !prevMonth || !nextMonth) {
        return;
    }

    let currentDate = new Date();

    function renderCalendar() {

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = [
            "January", "February", "March",
            "April", "May", "June",
            "July", "August", "September",
            "October", "November", "December"
        ];

        monthYear.textContent = monthNames[month] + " " + year;

        const firstDay = new Date(year, month, 1);
        const totalDays = new Date(year, month + 1, 0).getDate();

        let startDay = firstDay.getDay();
        startDay = (startDay === 0) ? 6 : startDay - 1;

        calendar.innerHTML = "";

        const dayNames = ["M", "T", "W", "T", "F", "S", "S"];

        dayNames.forEach(day => {
            const dayElement = document.createElement("div");
            dayElement.className = "calendar-day-name";
            dayElement.textContent = day;
            calendar.appendChild(dayElement);
        });

        for (let i = 0; i < startDay; i++) {
            const empty = document.createElement("div");
            empty.className = "calendar-date empty";
            calendar.appendChild(empty);
        }

        for (let day = 1; day <= totalDays; day++) {

            const dateElement = document.createElement("div");
            dateElement.className = "calendar-date";
            dateElement.textContent = day;

            const today = new Date();

            if (
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
            ) {
                dateElement.classList.add("today");
            }

            calendar.appendChild(dateElement);
        }
    }

    prevMonth.addEventListener("click", function () {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonth.addEventListener("click", function () {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();
}


// ==============================
// NAVBAR DROPDOWN
// ==============================

function initNavbar() {

    const dropdownItems = document.querySelectorAll(".nav-item.dropdown");

    dropdownItems.forEach(item => {

        const button = item.querySelector(".dropdown-toggle");

        if (!button) return;

        button.addEventListener("click", function(event) {

            event.stopPropagation();

            dropdownItems.forEach(other => {

                if (other !== item) {
                    other.classList.remove("open");

                    other.querySelectorAll(".submenu-item").forEach(sub => {
                        sub.classList.remove("open");
                    });
                }

            });

            item.classList.toggle("open");

        });

    });


    // ==============================
    // SUBMENU LIPUTAN TV
    // ==============================

    const submenuItems = document.querySelectorAll(".submenu-item");

    submenuItems.forEach(item => {

        const button = item.querySelector(".submenu-toggle");

        if (!button) return;

        button.addEventListener("click", function(event) {

            event.stopPropagation();

            item.classList.toggle("open");

        });

    });


    // Tutup dropdown jika klik di luar navbar
    document.addEventListener("click", function(event) {

        if (!event.target.closest(".navbar")) {

            dropdownItems.forEach(item => {

                item.classList.remove("open");

                item.querySelectorAll(".submenu-item").forEach(sub => {
                    sub.classList.remove("open");
                });

            });

        }

    });

}


// ==============================
// SEARCH DAN MICROPHONE
// ==============================

function initSearch() {

    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const micButton = document.getElementById("micButton");

    // SEARCH
    if (searchForm && searchInput) {

        searchForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const keyword = searchInput.value.trim();

            if (keyword === "") {
                alert("Silakan masukkan kata yang ingin dicari.");
                return;
            }

            alert("Kata pencarian: " + keyword);

        });

    }


    // VOICE SEARCH / MICROPHONE
    if (micButton && searchInput) {

        micButton.addEventListener("click", function() {

            const SpeechRecognition =
                window.SpeechRecognition ||
                window.webkitSpeechRecognition;

            if (!SpeechRecognition) {

                alert(
                    "Browser kamu belum mendukung pencarian suara. " +
                    "Silakan gunakan Google Chrome."
                );

                return;

            }

            const recognition = new SpeechRecognition();

            recognition.lang = "id-ID";
            recognition.interimResults = false;
            recognition.continuous = false;

            recognition.onstart = function() {
                micButton.style.background = "#d7eaff";
            };

            recognition.onresult = function(event) {

                const result = event.results[0][0].transcript;

                searchInput.value = result;

            };

            recognition.onerror = function() {
                alert("Pencarian suara gagal. Silakan coba kembali.");
            };

            recognition.onend = function() {
                micButton.style.background = "#f1f1f1";
            };

            recognition.start();

        });

    }

}


// ==============================
// JALANKAN KOMPONEN
// ==============================

// Kalender berada langsung di HTML halaman
document.addEventListener("DOMContentLoaded", function() {
    initCalendar();
});

// Navbar dan pencarian menunggu include.js selesai
document.addEventListener("componentsLoaded", function() {
    initNavbar();
    initSearch();
    initHeroCarousel();
});

// ==============================
// HERO CAROUSEL
// ==============================

function initHeroCarousel() {

    const carousel = document.querySelector(".hero-carousel");

    if (!carousel) return;

    const slides = carousel.querySelectorAll(".hero-slide");
    const dots = carousel.querySelectorAll(".hero-dot");

    const prevButton = carousel.querySelector(".hero-prev");
    const nextButton = carousel.querySelector(".hero-next");

    let currentSlide = 0;

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }

    // Tombol sebelumnya
    prevButton.addEventListener("click", function() {
        showSlide(currentSlide - 1);
    });

    // Tombol berikutnya
    nextButton.addEventListener("click", function() {
        showSlide(currentSlide + 1);
    });

    // Klik indikator titik
    dots.forEach((dot, index) => {

        dot.addEventListener("click", function() {
            showSlide(index);
        });

    });

    // ==============================
    // SWIPE / GESER
    // ==============================

    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener("touchstart", function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener("touchend", function(event) {

        touchEndX = event.changedTouches[0].screenX;

        const distance = touchEndX - touchStartX;

        if (Math.abs(distance) < 50) return;

        if (distance < 0) {
            showSlide(currentSlide + 1);
        } else {
            showSlide(currentSlide - 1);
        }

    }, { passive: true });

    // ==============================
    // SWIPE MENGGUNAKAN MOUSE
    // ==============================

    let mouseStartX = 0;
    let mouseDown = false;

    carousel.addEventListener("mousedown", function(event) {

        if (event.target.closest("button, a")) return;

        mouseDown = true;
        mouseStartX = event.clientX;

    });

    carousel.addEventListener("mouseup", function(event) {

        if (!mouseDown) return;

        const distance = event.clientX - mouseStartX;

        mouseDown = false;

        if (Math.abs(distance) < 50) return;

        if (distance < 0) {
            showSlide(currentSlide + 1);
        } else {
            showSlide(currentSlide - 1);
        }

    });

    carousel.addEventListener("mouseleave", function() {
        mouseDown = false;
    });

    // Tampilkan slide pertama
    showSlide(0);

}