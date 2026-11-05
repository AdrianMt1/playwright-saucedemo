const { products } = require('./products');

const password = process.env.USER_PASSWORD;

const users = {
    standard: { username: 'standard_user', password: password, canLogin: true, nameSortWorks: true, priceSortWorks: true, isSlow: false, addToCartBroken: [], removeWorks: true },
    lockedOut: { username: 'locked_out_user', password: password, canLogin: false },
    problemUser: { username: 'problem_user', password: password, canLogin: true, nameSortWorks: false, priceSortWorks: false, isSlow: false, addToCartBroken: [products.sauceLabsBoltTShirt.name, products.sauceLabsFleeceJacket.name, products.testAllTheThings.name], removeWorks: false },
    performanceGlitchUser: { username: 'performance_glitch_user', password: password, canLogin: true, nameSortWorks: true, priceSortWorks: true, isSlow: true, addToCartBroken: [], removeWorks: true },
    errorUser: { username: 'error_user', password: password, canLogin: true, nameSortWorks: false, priceSortWorks: false, isSlow: false, addToCartBroken: [products.sauceLabsBoltTShirt.name, products.sauceLabsFleeceJacket.name, products.testAllTheThings.name], removeWorks: false },
    visualUser: { username: 'visual_user', password: password, canLogin: true, nameSortWorks: true, priceSortWorks: false, isSlow: false, addToCartBroken: [], removeWorks: true },
    wrongPassword: { username: 'standard_user', password: 'parola_gresita', canLogin: false },
};

module.exports = { users };
