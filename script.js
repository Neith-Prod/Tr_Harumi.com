const levelData = {
    N5: {
        fee: '120,000',
        slots: [
            { day: 'Weekends', time: '8 AM - 10 AM' },
            { day: 'Weekdays', time: '7 PM - 9 PM' }
        ],
        notes: [
            'Free digital flashcards included.',
            'Focus on daily life conversation basics.',
            'Bi-weekly progress check-ins.'
        ]
    },
    N4: {
        fee: '150,000',
        slots: [
            { day: 'Weekends', time: '10 AM - 12 PM' },
            { day: 'Weekdays', time: '6 PM - 8 PM' }
        ],
        notes: [
            'JLPT mock test every month.',
            'Extended grammar analysis sessions.',
            'Reading comprehension workshops.'
        ]
    },
    N3: {
        fee: '180,000',
        slots: [
            { day: 'Weekends', time: '9 AM - 11 AM' },
            { day: 'Weekdays', time: '6 PM - 8 PM' }
        ],
        notes: [
            'All materials included. No hidden costs.',
            'Flexible scheduling for intensive preparation.',
            'Interactive 1-on-1 feedback sessions.'
        ]
    },
    N2: {
        fee: '220,000',
        slots: [
            { day: 'Weekends', time: '1 PM - 3 PM' },
            { day: 'Weekdays', time: '8 PM - 10 PM' }
        ],
        notes: [
            'Advanced JLPT N2 strategy sessions.',
            'Business Japanese etiquette modules.',
            'Individual essay corrections provided.'
        ]
    }
};

const levelCards = document.querySelectorAll('.level-v2-card');
const levelPopup = document.getElementById('levelPopup');
const closePopup = document.getElementById('closePopup');
const popupLevel = document.getElementById('popup-level');
const popupFee = document.getElementById('popup-fee');
const popupSlots = document.getElementById('popup-slots');
const popupNotes = document.getElementById('popup-notes');

function openLevelPopup(level) {
    const data = levelData[level];
    if (!data) return;

    popupLevel.textContent = `Level ${level}`;
    popupFee.textContent = data.fee;

    popupSlots.innerHTML = data.slots.map(slot => `
        <li class="flex justify-between items-center bg-surface-container-low p-4 rounded-2xl">
            <span class="font-semibold text-on-surface">${slot.day}</span>
            <span class="text-on-surface-variant">${slot.time}</span>
        </li>
    `).join('');

    popupNotes.innerHTML = data.notes.map(note => `
        <li class="flex gap-3 bg-surface-container-low p-4 rounded-2xl">
            <span class="material-symbols-outlined text-tertiary">check_circle</span>
            <span class="text-on-surface-variant leading-7">${note}</span>
        </li>
    `).join('');

    levelPopup.classList.remove('hidden');
    levelPopup.classList.add('flex');
}

function closeLevelPopup() {
    levelPopup.classList.add('hidden');
    levelPopup.classList.remove('flex');
}

levelCards.forEach(card => {
    card.addEventListener('click', () => {
        const level = card.dataset.level;
        openLevelPopup(level);
    });
});

closePopup.addEventListener('click', closeLevelPopup);

levelPopup.addEventListener('click', (event) => {
    if (event.target === levelPopup) {
        closeLevelPopup();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeLevelPopup();
        closeContactPopupFn();
    }
});

const levelsSection = document.getElementById('levels');
const aboutSection = document.getElementById('about');
const heroCoursesBtn = document.getElementById('heroCoursesBtn');
const heroLearnBtn = document.getElementById('heroLearnBtn');
const enrollBtn = document.getElementById('enrollBtn');
const navContactBtn = document.getElementById('navContactBtn');
const footerContactBtn = document.getElementById('footerContactBtn');
const contactPopup = document.getElementById('contactPopup');
const closeContactPopup = document.getElementById('closeContactPopup');

function scrollToSection(section) {
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth' });
}

heroCoursesBtn.addEventListener('click', () => scrollToSection(levelsSection));
heroLearnBtn.addEventListener('click', () => scrollToSection(aboutSection));
enrollBtn.addEventListener('click', () => scrollToSection(levelsSection));

function openContactPopup() {
    contactPopup.classList.remove('hidden');
    contactPopup.classList.add('flex');
}

function closeContactPopupFn() {
    contactPopup.classList.add('hidden');
    contactPopup.classList.remove('flex');
}

navContactBtn.addEventListener('click', openContactPopup);
footerContactBtn.addEventListener('click', openContactPopup);
closeContactPopup.addEventListener('click', closeContactPopupFn);

contactPopup.addEventListener('click', (event) => {
    if (event.target === contactPopup) {
        closeContactPopupFn();
    }
});
