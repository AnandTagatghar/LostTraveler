const { Schema, model } = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const usersSchema = new Schema({
  email: {
    type: String,
    trim: true,
    unique: true,
    required: [true, "Please provide email!"],
    match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please provide valid email address!"]
  },
  username: {
    type: String,
    trim: true,
    required: [true, "Please provide username!"]
  }
});

usersSchema.plugin(passportLocalMongoose, {
  usernameField: "email"
});

const Users = model("User", usersSchema);

module.exports = Users;