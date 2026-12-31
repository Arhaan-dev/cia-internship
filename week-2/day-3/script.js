const jobs = [
    { id: 1, title: 'Frontend Developer', company: 'ABC Technologies', location: 'Bengaluru', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { id: 2, title: 'Backend Developer', company: 'XYZ Solutions', location: 'Hyderabad', skills: ['Node.js', 'PostgreSQL', 'JavaScript'] },
    { id: 3, title: 'Data Analyst', company: 'PQR Analytics', location: 'Pune', skills: ['SQL', 'Python', 'Excel'] },
    { id: 4, title: 'Full Stack Intern', company: 'ABC Technologies', location: 'Bengaluru', skills: ['JavaScript', 'React', 'Node.js'] },
    { id: 5, title: 'DevOps Engineer', company: 'XYZ Solutions', location: 'Pune', skills: ['Docker', 'Git', 'Linux'] },
    { id: 6, title: 'UI Designer', company: 'PQR Analytics', location: 'Hyderabad', skills: ['CSS', 'HTML', 'Figma'] },
];

// Sample profile skills (same as the My Profile page)
const profileSkills = ['HTML', 'CSS', 'JavaScript', 'Git'];

const jobList = document.querySelector('#job-list');
const skillSelect = document.querySelector('#skill-filter');
const locationSelect = document.querySelector('#location-filter');
const resetButton = document.querySelector('#reset-filters');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');

const unique = (values) => [...new Set(values)].sort();

const fillSelect = (select, allLabel, options) => {
    select.innerHTML = [
        `<option value="all">${allLabel}</option>`,
        ...options.map((option) => `<option value="${option}">${option}</option>`),
    ].join('');
};

// A job must match BOTH filters
const matchesFilters = ({ skills, location }, selectedSkill, selectedLocation) =>
    (selectedSkill === 'all' || skills.includes(selectedSkill)) &&
  (selectedLocation === 'all' || location === selectedLocation);

const renderJob = ({ id, title, company, location, skills }) => `
    <article>
                <h3>${title}</h3>
        <p>Company: ${company}</p>
        <p>Location: ${location}</p>
        <p><strong>${matchScore({ skills }, profileSkills)}%</strong> ${scoreLabel(matchScore({ skills }, profileSkills))} (sample profile)</p>
        <ul class="skill-list">
            ${skills.map((skill) => `<li>${skill}</li>`).join('')}
        </ul>
        <a href="${id === 1 ? 'job-detail.html' : '#contact'}">Learn more about the ${title} role</a>
    </article>
`;

const updateJobs = () => {
    const visibleJobs = jobs.filter((job) =>
        matchesFilters(job, skillSelect.value, locationSelect.value)
    );

    jobList.innerHTML = visibleJobs.map(renderJob).join('');
    emptyState.hidden = visibleJobs.length > 0;
    resultCount.textContent = `Showing ${visibleJobs.length} of ${jobs.length} sample jobs`;
};

fillSelect(skillSelect, 'All skills', unique(jobs.flatMap(({ skills }) => skills)));
fillSelect(locationSelect, 'All locations', unique(jobs.map(({ location }) => location)));

skillSelect.addEventListener('change', updateJobs);
locationSelect.addEventListener('change', updateJobs);

resetButton.addEventListener('click', () => {
    skillSelect.value = 'all';
    locationSelect.value = 'all';
    updateJobs();
});

// reduce(): count how many sample jobs are in each location
const jobsPerLocation = jobs.reduce((counts, { location }) => ({
    ...counts,
    [location]: (counts[location] || 0) + 1,
}), {});

console.log('Jobs per location:', jobsPerLocation);

updateJobs();
