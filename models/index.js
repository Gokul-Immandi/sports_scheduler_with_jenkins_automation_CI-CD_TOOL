const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'sports_scheduler',
  process.env.DB_USER || 'sports_user',
  process.env.DB_PASSWORD || 'change-me',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 5432),
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    dialectOptions: process.env.DB_SSL === 'true'
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {}
  }
);

const User = sequelize.define('User', {
  firstName: { type: DataTypes.STRING(60), allowNull: false },
  lastName: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'player'), allowNull: false, defaultValue: 'player' }
});

const Event = sequelize.define('Event', {
  title: { type: DataTypes.STRING(120), allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.STRING(20), allowNull: false },
  venue: { type: DataTypes.STRING(160), allowNull: false },
  teamLimit: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  description: { type: DataTypes.TEXT, allowNull: true }
});

const PlayerEvent = sequelize.define('PlayerEvent', {}, { indexes: [{ unique: true, fields: ['playerId', 'eventId'] }] });
const Report = sequelize.define('Report', {
  startDate: { type: DataTypes.DATEONLY, allowNull: false },
  endDate: { type: DataTypes.DATEONLY, allowNull: false },
  totalSessions: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  mostPopularEventTitle: { type: DataTypes.STRING(120), allowNull: true },
  participationRate: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }
});

User.hasMany(Event, { foreignKey: { name: 'adminId', allowNull: false }, onDelete: 'CASCADE' });
Event.belongsTo(User, { as: 'admin', foreignKey: 'adminId' });
User.belongsToMany(Event, { through: PlayerEvent, as: 'joinedEvents', foreignKey: 'playerId' });
Event.belongsToMany(User, { through: PlayerEvent, as: 'players', foreignKey: 'eventId' });
Event.hasMany(PlayerEvent, { foreignKey: 'eventId', onDelete: 'CASCADE' });
PlayerEvent.belongsTo(Event, { foreignKey: 'eventId' });
PlayerEvent.belongsTo(User, { as: 'player', foreignKey: 'playerId' });
User.hasMany(Report, { foreignKey: { name: 'adminId', allowNull: false }, onDelete: 'CASCADE' });
Report.belongsTo(User, { foreignKey: 'adminId' });

module.exports = { sequelize, User, Event, PlayerEvent, Report };
