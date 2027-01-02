const test = require('node:test');
const assert = require('node:assert/strict');
const { matchScore, mergeSkills, rankJobs } = require('./js_fundamentals.js');

const job = { title: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React'] };

test('scores a partial match', () => {
    assert.equal(matchScore(job, ['HTML', 'CSS', 'JavaScript']), 75);
});

test('ignores capital letters, spaces and duplicates', () => {
    assert.equal(matchScore(job, [' html ', 'HTML', 'css']), 50);
});

test('returns 0 for missing or empty input', () => {
    assert.equal(matchScore(job), 0);
    assert.equal(matchScore({ skills: [] }, ['HTML']), 0);
    assert.equal(matchScore(null, ['HTML']), 0);
    assert.equal(matchScore(job, 'HTML'), 0);
});

test('extra skills do not push the score above 100', () => {
    assert.equal(matchScore(job, [...job.skills, 'Docker']), 100);
});

test('merges skill lists without duplicates', () => {
    assert.deepEqual(mergeSkills(['Git'], ['git', 'SQL']), ['git', 'sql']);
});

test('ranks jobs without changing the original list', () => {
    const jobs = [{ skills: ['SQL'] }, { skills: ['CSS'] }];
    assert.equal(rankJobs(jobs, ['CSS'])[0].score, 100);
    assert.deepEqual(jobs, [{ skills: ['SQL'] }, { skills: ['CSS'] }]);
});
