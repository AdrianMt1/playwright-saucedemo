const sortOptions = [
    { name: 'Name (A to Z)', value: 'az', field: 'name', order: 'asc' },
    { name: 'Name (Z to A)', value: 'za', field: 'name', order: 'desc' },
    { name: 'Price (low to high)', value: 'lohi', field: 'price', order: 'asc' },
    { name: 'Price (high to low)', value: 'hilo', field: 'price', order: 'desc' },
];

module.exports = { sortOptions };
