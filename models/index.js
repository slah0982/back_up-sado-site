
const dbConfig = require("../config/db-config");
const {Sequelize,DataTypes} = require('sequelize')

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password,{
  host: dbConfig.host,
  port: dbConfig.port || 3306,
  dialect: dbConfig.dialect,
  // to not logging in console
  logging: false
})

const db = {}



db.sequelize = sequelize;
db.DataTypes = DataTypes;


module.exports = db;