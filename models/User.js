//user model with username, password
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const passwordHash = require("../middlewares/passwordHash");
const { Schema } = mongoose;
const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
userSchema.pre("save", passwordHash);

userSchema.methods.comparePassword = function(password) {
    return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;