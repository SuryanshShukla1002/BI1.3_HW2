import mongoose from "mongoose";

const twitterShema = new mongoose.Schema({
  profilePic: String,
  fullName: String,
  userName: String,
  bio: String,
  companyName: String,
  city: String,
  portfolioLink: String,
  handle: String,
  followersCount: Number,
  followingCount: Number,
  isOnline: Boolean,
});

const Twitter = mongoose.model("Twitter", twitterShema);

export default Twitter;
