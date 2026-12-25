import dns from "node:dns";
import { MongoClient } from "mongodb";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function testConnection() {
  const uri = process.env.MONGODB_URL;
  if (!uri) throw new Error("MONGODB_URL is missing");

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("MongoDB connected successfully!");

    const db = client.db("bazar_dor_website");
    const result = await db.command({ ping: 1 });

    console.log("Database ping result:", result);
  } catch (error) {
    console.error("MongoDB connection failed:");
    console.error(error);
  } finally {
    await client.close();
  }
}

testConnection();