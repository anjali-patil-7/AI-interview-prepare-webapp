import mongoose from "mongoose";
import { config } from "./env";

export const connectDB = async (): Promise<void> => {
  try {
    console.log("🔄 Attempting MongoDB connection...");
    console.log("   Using URI:", config.MONGO_URI.substring(0, 50) + "...");
    
    const conn = await mongoose.connect(config.MONGO_URI, {
      connectTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      serverSelectionTimeoutMS: 15000,
      maxPoolSize: 10,
      minPoolSize: 2,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    const err = error as Error;
    console.error("❌ Database connection failed.");
    console.error("   → Error Type:", err.name);
    console.error("   → Error Message:", err.message);
    
    if (err.message.includes("querySrv") || err.message.includes("ECONNREFUSED")) {
      console.error("   → This is a DNS/Network issue:");
      console.error("      1. Check your internet connection");
      console.error("      2. Try using VPN if behind corporate firewall");
      console.error("      3. Disable antivirus/firewall temporarily");
      console.error("      4. Restart your router");
      console.error("      5. Try from a different network");
    } else if (err.message.includes("authentication")) {
      console.error("   → Authentication failed - check username/password");
    } else if (err.message.includes("ENOTFOUND")) {
      console.error("   → DNS resolution failed - check internet connection");
    }
    
    console.error("   → Original error:", err.message);
    process.exit(1);
  }
};
