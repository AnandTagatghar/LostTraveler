const joi = require("joi");

module.exports.signUpFormSchema = joi
  .object({
    user: joi
      .object({
        username: joi.string().required(),
        email: joi.string().email().required(),
        password: joi.string().required(),
      })
      .required(),
  })
  .unknown(true);

module.exports.loginFormSchema = joi
  .object({
    email: joi.string().email().required(),
    password: joi.string().required(),
  })
  .unknown(true);
