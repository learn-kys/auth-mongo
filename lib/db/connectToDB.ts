import mongoose from "mongoose";

async function connectToDB(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    // console.log("Already connected to the database");
    return mongoose;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined");
  }

  try {
    const db = await mongoose.connect(mongoUri);
    console.log("DB Connected Successfully");
    return db;
  } catch (error) {
    console.log("Database Connection Failed", error);
    throw error;
  }
}

export { connectToDB };
