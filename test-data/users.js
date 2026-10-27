const password = process.env.USER_PASSWORD;

const users = {
  standard: { username: 'standard_user', password: password, canLogin: true },
  lockedOut: { username: 'locked_out_user', password: password, canLogin: false },
  problemUser: {username: 'problem_user', password: password, canLogin: true },
  performanceGlitchUser: { username: 'performance_glitch_user', password: password, canLogin: true },
  errorUser: { username: 'error_user', password: password, canLogin: true },
  visualUser: { username: 'visual_user', password: password, canLogin: true },
  wrongPassword: { username: 'standard_user', password: 'parola_gresita', canLogin: false },
};

module.exports = { users };