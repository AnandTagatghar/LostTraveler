require("dotenv").config();
const app = require("./app");
const { dbConnect } = require("./config/dbConnect");
const { dbName } = require("./constants");

const dbUrl = process.env.MONGODB_URL + dbName;
const port = process.env.PORT;


dbConnect(dbUrl).then(() => {
  app.listen(port, () => {
    console.log(`Listening at port: http://localhost:${port}`);
  });
});
