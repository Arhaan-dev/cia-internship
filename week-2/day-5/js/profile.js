// Week 2, Day 4: profile skills saved in localStorage

const SKILLS_KEY = 'cia-profile-skills';
const DEFAULT_SKILLS = ['HTML', 'CSS', 'JavaScript', 'Git'];

// Used by this page and by the job cards on the home page
const loadSkills = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(SKILLS_KEY));
        if (Array.isArray(saved)) {
            return saved.filter((skill) => typeof skill === 'string');
        }
    } catch (error) {
        console.warn('Saved skills could not be read.', error);
    }
    return [...DEFAULT_SKILLS];
};

const form = document.querySelector('#skill-form');

// The editor only runs on the profile page
if (form) {
    const input = document.querySelector('#skill-input');
    const skillList = document.querySelector('#profile-skill-list');
    const message = document.querySelector('#skill-message');
    const matchList = document.querySelector('#match-list');
    let skills = loadSkills();

    const saveSkills = () => {
        try {
            localStorage.setItem(SKILLS_KEY, JSON.stringify(skills));
        } catch (error) {
            console.warn('Skills could not be saved.', error);
            message.textContent = 'Your browser blocked saving. Changes will be lost on reload.';
        }
    };

    const createSkillItem = (skill) => {
        const item = document.createElement('li');
        item.textContent = `${skill} `;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'remove-button';
        button.dataset.skill = skill;
        button.textContent = '×';
        button.setAttribute('aria-label', `Remove ${skill}`);

        item.appendChild(button);
        return item;
    };

    const render = () => {
        skillList.replaceChildren(...skills.map(createSkillItem));

        const matches = rankJobs(jobs, skills).map(({ title, score }) => {
            const item = document.createElement('li');
            item.textContent = `${title}: ${score}% (${scoreLabel(score)})`;
            return item;
        });
        matchList.replaceChildren(...matches);
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const skill = input.value.trim();

        if (!skill) {
            message.textContent = 'Enter a skill first.';
            return;
        }
        if (skills.map(normaliseSkill).includes(normaliseSkill(skill))) {
            message.textContent = `${skill} is already in your list.`;
            return;
        }

        skills = [...skills, skill];
        message.textContent = `${skill} added.`;
        saveSkills();
        render();
        input.value = '';
        input.focus();
    });

    // Event delegation: one listener handles every Remove button
    skillList.addEventListener('click', (event) => {
        const button = event.target.closest('.remove-button');
        if (!button) return;

        const { skill } = button.dataset;
        skills = skills.filter((current) => current !== skill);
        message.textContent = `${skill} removed.`;
        saveSkills();
        render();
        input.focus();
    });

    render();
}
