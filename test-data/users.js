const password = process.env.USER_PASSWORD;

const users = {
    standard: { username: 'standard_user', password: password, canLogin: true, sortingWorks: true, isSlow: false },
    lockedOut: { username: 'locked_out_user', password: password, canLogin: false, sortingWorks: false, isSlow: false },
    problemUser: { username: 'problem_user', password: password, canLogin: true, sortingWorks: false, isSlow: false },
    performanceGlitchUser: { username: 'performance_glitch_user', password: password, canLogin: true, sortingWorks: true, isSlow: true },
    errorUser: { username: 'error_user', password: password, canLogin: true },
    visualUser: { username: 'visual_user', password: password, canLogin: true },
    wrongPassword: { username: 'standard_user', password: 'parola_gresita', canLogin: false },
};

module.exports = { users };