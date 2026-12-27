import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected) {
    console.log("Database Already Connected...");
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined");
  }

  const dbName = process.env.MONGODB_DB_NAME || "secret-alley";

  try {
    const connectionObj = await mongoose.connect(uri, { dbName });
    connection.isConnected = connectionObj.connections[0].readyState;
    console.log(`MONGODB CONNECTED to ${dbName}...`);
  } catch (error) {
    console.error("Database Connection Failed!!! : ", error);
    throw error;
  }
}

export default dbConnect;
