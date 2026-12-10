const mongoose = require("mongoose");
require("colors");

let connectionPromise = null;

/**
 * Connect to MongoDB, reusing any active or in-flight connection across serverless invocations.
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL environment variable is not defined");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URL)
      .then((conn) => {
        console.log(
          `Connected to MongoDB Database ${conn.connection.host}`.bgMagenta
            .white,
        );
        return conn.connection;
      })
      .catch((error) => {
        connectionPromise = null;
        console.log(`Mongodb Database Error ${error}`.bgRed.white);
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
