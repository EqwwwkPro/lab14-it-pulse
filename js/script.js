/* ==========================================================
   IT Pulse: интерактивность сайта (общий скрипт для всех страниц)
   Автор: Шушанов Алишер, 2026
   ========================================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Данные для модального окна ---------- */
    var events = {
        hackathon: {
            title: 'IT Hackathon',
            date: '15 декабря 2026 г., 10:00',
            place: 'Технопарк, зал «Старт»',
            status: ['success', 'Регистрация открыта'],
            desc: '48 часов командной работы над задачами от компаний-партнёров. В финале команды показывают прототип и защищают его перед жюри.',
            conditions: ['Участие бесплатное.', 'Команда от 2 до 5 человек, можно прийти одному.', 'Питание и рабочие места предоставляются.'],
            requirements: ['Студент колледжа или вуза.', 'Базовые знания любого языка программирования.', 'Свой ноутбук.'],
            registration: 'Регистрация открыта до 12 декабря включительно. Мест: 120.',
            canRegister: true
        },
        ai: {
            title: 'AI Workshop',
            date: '18 декабря 2026 г., 16:00',
            place: 'Корпус 2, аудитория 305',
            status: ['info', 'Скоро'],
            desc: 'Практикум по машинному обучению. За три часа соберём и обучим простую нейросеть для распознавания изображений.',
            conditions: ['Участие бесплатное.', 'Продолжительность 3 часа.', 'Сертификат участника.'],
            requirements: ['Знание основ Python.', 'Ноутбук с установленным Python 3.10 или новее.'],
            registration: 'Предварительная запись через форму на сайте. Подтверждение придёт на почту.',
            canRegister: true
        },
        battle: {
            title: 'Code Battle',
            date: '20 декабря 2026 г., 12:00',
            place: 'Онлайн и компьютерный класс 101',
            status: ['warning', 'Мало мест'],
            desc: 'Соревнование по спортивному программированию: пять раундов задач на алгоритмы, живой рейтинг и призы для тройки лидеров.',
            conditions: ['Участие бесплатное.', 'Личный зачёт.', 'Можно участвовать очно или онлайн.'],
            requirements: ['Уверенное знание C++, Python или Java.', 'Аккаунт на платформе проверки решений.'],
            registration: 'Осталось 8 мест. Запись закроется, как только места закончатся.',
            canRegister: true
        },
        sql: {
            title: 'SQL Challenge',
            date: '24 декабря 2026 г., 14:00',
            place: 'Корпус 1, лаборатория баз данных',
            status: ['success', 'Регистрация открыта'],
            desc: 'Набор задач на SELECT, JOIN, группировку и оптимизацию запросов. Задания разделены на уровни, так что подойдёт и новичкам.',
            conditions: ['Участие бесплатное.', 'Личный зачёт, 2 часа на решение.', 'Призы за первые три места.'],
            requirements: ['Знание основ SQL.', 'Свой ноутбук или место в лаборатории.'],
            registration: 'Регистрация открыта до 22 декабря. Мест: 40.',
            canRegister: true
        },
        design: {
            title: 'Web Design Contest',
            date: '15 января 2027 г., 11:00',
            place: 'Медиацентр',
            status: ['info', 'Скоро'],
            desc: 'Конкурс адаптивных лендингов. Тема объявляется в день старта, на работу даётся 6 часов.',
            conditions: ['Участие бесплатное.', 'Индивидуально или в паре.', 'Работы оценивают дизайнеры из студий-партнёров.'],
            requirements: ['Знание HTML и CSS.', 'Опыт работы с Figma будет плюсом.'],
            registration: 'Предварительная запись уже идёт, основная регистрация откроется 20 декабря.',
            canRegister: true
        },
        meetup: {
            title: 'IT Meetup',
            date: '28 ноября 2026 г., 18:00',
            place: 'Коворкинг «Точка роста»',
            status: ['secondary', 'Завершено'],
            desc: 'Встреча студентов с разработчиками из местных компаний: истории о карьере, стажировках и первых шагах в профессии.',
            conditions: ['Участие было бесплатным.', 'Запись выступлений появится в нашем Telegram-канале.'],
            requirements: ['Специальных требований не было.'],
            registration: 'Мероприятие завершено, регистрация закрыта. Следите за анонсом следующей встречи.',
            canRegister: false
        }
    };

    /* ---------- Тёмная тема (все страницы) ---------- */
    var root = document.documentElement;
    var themeToggle = document.getElementById('themeToggle');
    var themeIcon = themeToggle.querySelector('i');

    function applyTheme(theme) {
        root.setAttribute('data-bs-theme', theme);
        themeIcon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
        localStorage.setItem('theme', theme);
    }

    applyTheme(root.getAttribute('data-bs-theme') || 'light');

    themeToggle.addEventListener('click', function () {
        applyTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });

    /* ---------- Закрытие мобильного меню после выбора пункта ---------- */
    var menu = document.getElementById('mainMenu');
    menu.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (menu.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    /* ---------- Кнопка «Наверх» ---------- */
    var backToTop = document.getElementById('backToTop');

    function onScroll() {
        backToTop.classList.toggle('show', window.scrollY > 600);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Главная: поиск, фильтрация и счётчик ---------- */
    var searchInput = document.getElementById('searchInput');

    if (searchInput) {
        var filterButtons = document.querySelectorAll('.filter-btn');
        var columns = document.querySelectorAll('.event-col');
        var emptyState = document.getElementById('emptyState');
        var shownCount = document.getElementById('shownCount');
        var availableCount = document.getElementById('availableCount');
        var currentFilter = 'all';

        document.getElementById('totalCount').textContent = columns.length;

        var updateEvents = function () {
            var query = searchInput.value.trim().toLowerCase();
            var shown = 0;
            var available = 0;

            columns.forEach(function (col) {
                var title = col.querySelector('.event-title').textContent.toLowerCase();
                var matchFilter = currentFilter === 'all' || col.dataset.category === currentFilter;
                var matchSearch = title.indexOf(query) !== -1;
                var visible = matchFilter && matchSearch;

                col.classList.toggle('d-none', !visible);
                col.classList.remove('is-visible');

                if (visible) {
                    void col.offsetWidth; // перезапуск анимации появления
                    col.classList.add('is-visible');
                    shown++;
                    if (col.dataset.status !== 'closed') {
                        available++;
                    }
                }
            });

            shownCount.textContent = shown;
            availableCount.textContent = available;
            emptyState.classList.toggle('d-none', shown !== 0);
        };

        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentFilter = btn.dataset.filter;
                filterButtons.forEach(function (b) {
                    var active = b === btn;
                    b.classList.toggle('btn-primary', active);
                    b.classList.toggle('btn-outline-primary', !active);
                    b.setAttribute('aria-pressed', active);
                });
                updateEvents();
            });
        });

        searchInput.addEventListener('input', updateEvents);

        document.getElementById('resetFilters').addEventListener('click', function () {
            searchInput.value = '';
            filterButtons[0].click();
        });

        updateEvents();
    }

    /* ---------- Главная: обратный отсчёт до ближайшего мероприятия ---------- */
    var countdown = document.getElementById('countdown');

    if (countdown) {
        var target = new Date(countdown.dataset.target).getTime();
        var cells = {
            days: document.getElementById('cdDays'),
            hours: document.getElementById('cdHours'),
            minutes: document.getElementById('cdMinutes'),
            seconds: document.getElementById('cdSeconds')
        };

        var pad = function (n) {
            return n < 10 ? '0' + n : String(n);
        };

        var tick = function () {
            var left = Math.max(0, Math.floor((target - Date.now()) / 1000));
            cells.days.textContent = Math.floor(left / 86400);
            cells.hours.textContent = pad(Math.floor(left % 86400 / 3600));
            cells.minutes.textContent = pad(Math.floor(left % 3600 / 60));
            cells.seconds.textContent = pad(left % 60);

            if (left === 0) {
                clearInterval(timer);
                countdown.querySelector('.countdown__timer').innerHTML =
                    '<span class="badge text-bg-success fs-6">Мероприятие уже идёт!</span>';
            }
        };

        var timer = setInterval(tick, 1000);
        tick();
    }

    /* ---------- Главная: динамическое модальное окно ---------- */
    var modalEl = document.getElementById('eventModal');

    if (modalEl) {
        var modalRegisterBtn = document.getElementById('eventModalRegister');
        var selectedEvent = null;

        var fillList = function (id, items) {
            var list = document.getElementById(id);
            list.innerHTML = '';
            items.forEach(function (text) {
                var li = document.createElement('li');
                li.textContent = text;
                list.appendChild(li);
            });
        };

        modalEl.addEventListener('show.bs.modal', function (e) {
            var key = e.relatedTarget ? e.relatedTarget.dataset.event : null;
            var data = events[key];
            if (!data) {
                return;
            }
            selectedEvent = key;

            document.getElementById('eventModalLabel').textContent = data.title;
            document.getElementById('eventModalMeta').innerHTML =
                '<i class="bi bi-calendar3 me-1"></i>' + data.date +
                '<span class="mx-2">|</span><i class="bi bi-geo-alt me-1"></i>' + data.place;
            document.getElementById('eventModalStatus').innerHTML =
                '<span class="badge text-bg-' + data.status[0] + '">' + data.status[1] + '</span>';
            document.getElementById('eventModalDesc').textContent = data.desc;
            fillList('eventModalConditions', data.conditions);
            fillList('eventModalRequirements', data.requirements);
            document.getElementById('eventModalRegistration').textContent = data.registration;

            modalRegisterBtn.disabled = !data.canRegister;
            modalRegisterBtn.innerHTML = data.canRegister
                ? '<i class="bi bi-pencil-square me-1"></i>Зарегистрироваться'
                : 'Регистрация закрыта';
        });

        // «Зарегистрироваться» открывает страницу контактов с уже выбранным мероприятием
        modalRegisterBtn.addEventListener('click', function () {
            window.location.href = 'contacts.html?event=' + encodeURIComponent(selectedEvent) + '#register';
        });
    }

    /* ---------- Контакты: форма регистрации с проверкой ---------- */
    var form = document.getElementById('registerForm');

    if (form) {
        var success = document.getElementById('registerSuccess');
        var comment = document.getElementById('regComment');
        var commentCount = document.getElementById('commentCount');
        var eventSelect = document.getElementById('regEvent');

        // Мероприятие, выбранное в окне «Подробнее» на главной странице
        var fromUrl = new URLSearchParams(window.location.search).get('event');
        if (fromUrl && events[fromUrl] && events[fromUrl].canRegister) {
            eventSelect.value = fromUrl;
            document.getElementById('regName').focus({ preventScroll: true });
        }

        comment.addEventListener('input', function () {
            commentCount.textContent = comment.value.length;
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            success.classList.add('d-none');

            if (!form.checkValidity()) {
                form.classList.add('was-validated');
                var firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            var name = document.getElementById('regName').value.trim();
            var eventName = eventSelect.options[eventSelect.selectedIndex].text.split(',')[0];

            document.getElementById('registerSuccessText').textContent =
                name + ', заявка на «' + eventName + '» принята! Подтверждение придёт на указанную почту.';
            success.classList.remove('d-none');

            form.reset();
            form.classList.remove('was-validated');
            commentCount.textContent = '0';
        });

        form.addEventListener('reset', function () {
            form.classList.remove('was-validated');
            commentCount.textContent = '0';
        });
    }
});
