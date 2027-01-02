// Clean a skill name so that " React " and "react" match (default parameter)
const normaliseSkill = (skill = '') => String(skill).trim().toLowerCase();

// Clean a list and remove blanks and duplicates (spread, Set)
const cleanSkills = (skills = []) =>
    Array.isArray(skills)
        ? [...new Set(skills.map(normaliseSkill).filter(Boolean))] : [];

// Required skills that the person has
const matchedSkills = (job, userSkills = []) => {
    const owned = new Set(cleanSkills(userSkills));
    return cleanSkills(job?.skills).filter((skill) => owned.has(skill));
};

// Required skills that the person does not have
const missingSkills = (job, userSkills = []) => {
    const owned = new Set(cleanSkills(userSkills));
    return cleanSkills(job?.skills).filter((skill) => !owned.has(skill));
};

// Matching score: percentage of the job's skills the person has (pure function)
const matchScore = (job, userSkills = []) => {
    const required = cleanSkills(job?.skills);
    if (required.length === 0) return 0;
    return Math.round((matchedSkills(job, userSkills).length / required.length) * 100);
};

// Text label for a score
const scoreLabel = (score = 0) => {
    if (score >= 75) return 'Strong match';
    if (score >= 40) return 'Partial match';
    return 'Low match';
};

// Combine any number of skill lists (rest and spread)
const mergeSkills = (...lists) => cleanSkills(lists.flatMap((list) => list ?? []));

// Return a new list of jobs, best match first (object spread, no mutation)
const rankJobs = (jobList = [], userSkills = []) =>
    jobList
        .map((job) => ({ ...job, score: matchScore(job, userSkills) }))
        .sort((a, b) => b.score - a.score);

// A Promise that resolves after a short delay
const wait = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch JSON and treat HTTP error statuses as errors (async/await)
const fetchJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
};

// Browser only: call a public API and show the results
if (typeof document !== 'undefined' && document.querySelector('#api-list')) {
    const list = document.querySelector('#api-list');
    const status = document.querySelector('#api-status');

    // async/await with try/catch
    const showContacts = async () => {
        try {
            const users = await fetchJson('https://jsonplaceholder.typicode.com/users');
            const items = users.slice(0, 4).map(({ name, company }) => {
                const item = document.createElement('li');
                // textContent stops API data being read as HTML
                item.textContent = `${name} (${company.name})`;
                return item;
            });
            list.replaceChildren(...items);
            status.textContent = 'Test data loaded.';
        } catch (error) {
            console.error(error);
            status.textContent = 'Could not load the data. Check your connection and reload.';
        }
    };

    // The same Promise idea written with .then() and .catch()
    wait(300)
        .then(() => showContacts())
        .catch((error) => console.error(error));
}

// Lets the test file import these functions in Node.js
if (typeof module !== 'undefined') {
    module.exports = {
        normaliseSkill, cleanSkills, matchedSkills, missingSkills, matchScore,
        scoreLabel, mergeSkills, rankJobs, wait, fetchJson,
    };
}
