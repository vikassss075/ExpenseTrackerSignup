const User = require('./users');
const Expenses = require('./expenses');

User.hasMany(Expenses, {foreignKey: 'userId'});
Expenses.belongsTo(User, {foreignKey: 'userId'});

module.exports ={User, Expenses};