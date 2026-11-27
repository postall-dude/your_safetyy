
// Находим все ссылки навигации
const navigationLinks = document.querySelectorAll(".navigation a");

// Находим все разделы сайта
const sections = document.querySelectorAll("main section");

// Проверяем, какой раздел сейчас находится на экране
function updateNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    // Обновляем цвет пунктов меню
    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });
}

// Следим за прокруткой страницы
window.addEventListener("scroll", updateNavigation);

// Выполняем проверку при открытии сайта
updateNavigation();
