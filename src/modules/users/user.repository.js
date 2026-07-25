const BaseRepository = require("../../core/repository/BaseRepository");
const User = require("./user.model");

module.exports = new BaseRepository(User);