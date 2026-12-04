import mongoose from "mongoose"

import {cfg} from "../config.js"

export async function connectMongo() {
  await mongoose.connect(cfg.mongoUri, { serverSelectionTimeoutMS: 8000 });
  console.log(`MongoDB connected (database: ${mongoose.connection.name})`);
}