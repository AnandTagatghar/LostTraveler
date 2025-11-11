class ExError extends Error {
  constructor(message = "Something went wrong", statusCode = 500) {
    super();
    this.message = message;
    this.statusCode = statusCode;
  }
}

module.exports = ExError;
