const dns = require("dns");
dns.setServers(["1.1.1.1"]); // must be BEFORE mongoose loads

const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI;

async function connectToDatabase() {
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("MongoDB connected via Mongoose ✅");
  } catch (err) {
    console.error("MongoDB connection failed ❌", err);
    process.exit(1);
  }
}

module.exports = connectToDatabase;
