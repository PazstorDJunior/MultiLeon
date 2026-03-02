import { Sequelize } from "sequelize";

const sequelize = new Sequelize('multileon', 'root', 'Pazstor1108*', {
    host: 'localhost',
    dialect: 'mysql'
  });

  export default sequelize;