const {DataTypes} = require('sequelize');
const sequelize = require('../utils/connection-db');

const expenses = sequelize.define('Expenses', {
    id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        autoIncrement: true,
        primaryKey: true
    },
    spent:{
        type:DataTypes.INTEGER,
        allowNull: false,
    },
    description:{
        type:DataTypes.STRING,
        allowNull: false
    },
    category:{
        type:DataTypes.STRING,
        allowNull: false
    }
});

module.exports = expenses;