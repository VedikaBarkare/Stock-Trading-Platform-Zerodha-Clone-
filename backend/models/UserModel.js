const {model} = require("mongoose")

const {UserSchema} = require("../Schemas/UserSchema")

const User = new model("user",UserSchema)

module.exports = {User}