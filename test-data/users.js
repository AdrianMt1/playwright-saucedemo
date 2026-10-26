const password = process.env.USER_PASSWORD;

const users = {
  standard: { username: 'standard_user', password: password },
  lockedOut: { username: 'locked_out_user', password: password },
  wrongPassword: { username: 'standard_user', password: 'parola_gresita' },
};

module.exports = { users };