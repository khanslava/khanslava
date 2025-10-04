// Основной JavaScript файл для сайта IT Solutions

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех модулей
    initNavigation();
    initScrollEffects();
    initPortfolioFilter();
    initContactForm();
    initAnimations();
    initTypewriter();
});

// Модуль навигации
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Мобильное меню
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Закрытие мобильного меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Скрытие/показ навигации при прокрутке
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Прокрутка вниз - скрываем навигацию
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Прокрутка вверх - показываем навигацию
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Плавная прокрутка к разделам
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Учитываем высоту навигации
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Подсветка активного пункта меню
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`a[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Убираем активный класс у всех ссылок
                navLinks.forEach(link => link.classList.remove('active'));
                // Добавляем активный класс текущей ссылке
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    });
}

// Модуль эффектов при прокрутке
function initScrollEffects() {
    // Intersection Observer для анимации появления элементов
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .contact-item, .stat-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Параллакс эффект для hero секции
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        
        if (heroImage) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Модуль фильтрации портфолио
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Обновляем активную кнопку
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Фильтруем элементы портфолио
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hidden');
                    item.classList.add('show');
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('show');
                }
            });
        });
    });
}

// Модуль контактной формы
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем данные формы
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Валидация
            if (validateForm(data)) {
                // Показываем загрузку
                showLoading(form);
                
                // Имитация отправки (замените на реальную отправку)
                setTimeout(() => {
                    hideLoading(form);
                    showSuccess();
                    form.reset();
                }, 2000);
            } else {
                showError('Пожалуйста, заполните все обязательные поля правильно.');
            }
        });

        // Валидация в реальном времени
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

// Функции валидации
function validateForm(data) {
    let isValid = true;
    
    // Проверка обязательных полей
    if (!data.name || data.name.trim().length < 2) isValid = false;
    if (!data.email || !isValidEmail(data.email)) isValid = false;
    if (!data.service) isValid = false;
    if (!data.message || data.message.trim().length < 10) isValid = false;
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Удаляем предыдущие ошибки
    removeFieldError(field);
    
    switch(field.name) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Имя должно содержать минимум 2 символа';
            }
            break;
            
        case 'email':
            if (!isValidEmail(value)) {
                isValid = false;
                errorMessage = 'Введите корректный email адрес';
            }
            break;
            
        case 'phone':
            if (value && !isValidPhone(value)) {
                isValid = false;
                errorMessage = 'Введите корректный номер телефона';
            }
            break;
            
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Сообщение должно содержать минимум 10 символов';
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

function removeFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Функции уведомлений
function showLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
    submitBtn.disabled = true;
}

function hideLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.innerHTML = 'Отправить заявку';
    submitBtn.disabled = false;
}

function showSuccess() {
    showNotification('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
}

function showError(message) {
    showNotification(message, 'error');
}

function showNotification(message, type) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Добавляем стили для уведомления
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                padding: 1rem;
                border-radius: 0.5rem;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                max-width: 400px;
                transform: translateX(100%);
                transition: transform 0.3s ease-out;
            }
            
            .notification.success {
                background: #10b981;
                color: white;
            }
            
            .notification.error {
                background: #ef4444;
                color: white;
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                font-size: 1.25rem;
                cursor: pointer;
                margin-left: auto;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Добавляем на страницу
    document.body.appendChild(notification);
    
    // Показываем с анимацией
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Обработчик закрытия
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    // Автоматическое скрытие
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Модуль анимаций
function initAnimations() {
    // Добавляем CSS для анимаций
    if (!document.querySelector('#animation-styles')) {
        const styles = document.createElement('style');
        styles.id = 'animation-styles';
        styles.textContent = `
            .animate-in {
                animation: slideInUp 0.6s ease-out;
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .field-error {
                color: #ef4444;
                font-size: 0.75rem;
                margin-top: 0.25rem;
                display: block;
            }
            
            .form-group input.error,
            .form-group textarea.error,
            .form-group select.error {
                border-color: #ef4444;
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
            }
            
            .stats .stat-item {
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.6s ease-out;
            }
            
            .stats .stat-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .stats .stat-item:nth-child(1) { transition-delay: 0.1s; }
            .stats .stat-item:nth-child(2) { transition-delay: 0.2s; }
            .stats .stat-item:nth-child(3) { transition-delay: 0.3s; }
            .stats .stat-item:nth-child(4) { transition-delay: 0.4s; }
        `;
        document.head.appendChild(styles);
    }
    
    // Анимация счетчиков
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Анимация счетчика
function animateCounter(element) {
    const text = element.textContent;
    const number = parseInt(text.match(/\d+/));
    const suffix = text.replace(/\d+/, '');
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function для более плавной анимации
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (number - start) * easeOutQuart);
        
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = text; // Восстанавливаем оригинальный текст
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Модуль печатающего эффекта
function initTypewriter() {
    const codeLines = document.querySelectorAll('.code-lines .line');
    
    codeLines.forEach((line, index) => {
        // Сначала скрываем все строки
        line.style.opacity = '0';
        
        // Показываем строки с задержкой
        setTimeout(() => {
            line.style.opacity = '1';
            typewriterEffect(line, 50); // 50ms между символами
        }, index * 800 + 500); // 800ms между строками, 500ms начальная задержка
    });
}

function typewriterEffect(element, speed) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

// Утилиты
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Обработка ошибок
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Производительность - откладываем неважные скрипты
window.addEventListener('load', function() {
    // Здесь можно добавить код, который должен выполняться после полной загрузки страницы
    console.log('Site fully loaded');
});

// Обработка изменения размера окна
window.addEventListener('resize', debounce(function() {
    // Пересчитываем размеры при изменении окна
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        document.getElementById('hamburger').classList.remove('active');
    }
}, 250));