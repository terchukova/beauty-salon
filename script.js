// МОБИЛЬНОЕ МЕНЮ

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {
    navigation.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

// Закрытие меню после нажатия на ссылку

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("active");
        menuToggle.classList.remove("active");
    });
});

// ЗАПРЕТ ПРОШЕДШИХ ДАТ

const bookingDate = document.getElementById("bookingDate");

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// ШАПКА ПРИ ПРОКРУТКЕ

const header = document.getElementById("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// АНИМАЦИИ ПРИ ПРОКРУТКЕ

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function(el) {
    revealObserver.observe(el);
});

// ФОРМА ЗАПИСИ

const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("formMessage");
const submitButton = bookingForm.querySelector(".booking-button");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;

    message.textContent = "";

    if (!name || !phone || !service || !date || !time) {
        message.textContent = "Пожалуйста, заполните все поля!";
        message.style.color = "#c0392b";
        return;
    }

    if (!/^[+()\d\s-]{7,20}$/.test(phone)) {
        message.textContent = "Проверьте правильность номера телефона.";
        message.style.color = "#c0392b";
        return;
    }

    // Формируем заявку (без открытия WhatsApp)
    const application = {
        name: name,
        phone: phone,
        service: service,
        date: date,
        time: time,
        createdAt: new Date().toISOString()
    };

    // Сохраняем заявку в браузере (имитация отправки)
    try {
        const saved = JSON.parse(localStorage.getItem("lumiApplications") || "[]");
        saved.push(application);
        localStorage.setItem("lumiApplications", JSON.stringify(saved));
    } catch (e) {
        console.warn("Не удалось сохранить заявку:", e);
    }

    // Показываем сообщение об успехе
    submitButton.disabled = true;
    submitButton.textContent = "Заявка отправлена ✓";
    message.textContent =
        "Спасибо, " + name + "! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.";
    message.style.color = "#4a8c5f";

    // Через 3 секунды возвращаем форму в исходное состояние
    setTimeout(function() {
        submitButton.disabled = false;
        submitButton.textContent = "Отправить заявку";
        message.textContent = "";
        bookingForm.reset();
    }, 3000);
});