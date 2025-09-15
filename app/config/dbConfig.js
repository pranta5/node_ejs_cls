const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URL);
    if (connection) {
      console.log("db connection successfull");
    }
  } catch (error) {
    console.log("dbconnection failed", error.message);
  }
};

module.exports = dbConnect;
