const User = require('./users');
const Expenses = require('./expenses');
const Orders = require('./orders');

User.hasMany(Expenses, {foreignKey: 'userId'});
Expenses.belongsTo(User, {foreignKey: 'userId'});

User.hasMany(Orders, { foreignKey: 'userId' });
Orders.belongsTo(User, { foreignKey: 'userId' });

module.exports = { User, Expenses, Orders };