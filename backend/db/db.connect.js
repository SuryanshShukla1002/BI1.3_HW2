import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const UriConnection = process.env.MONGODB;

const connectDb = async () => {
  await mongoose
    .connect(UriConnection)
    .then(() => {
      console.log("Successfully connected to database");
    })
    .catch((error) => {
      console.log("Error while connecting to database" + error);
    });
};

export default connectDb;
