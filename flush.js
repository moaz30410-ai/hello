import Redis from "ioredis";

// This connects to your local Redis server
const redis = new Redis(); 

async function refreshRedis() {
    try {
        console.log("Connecting to Redis...");
        
        // flushall deletes everything across all Redis databases
        const result = await redis.flushall();
        
        console.log("✅ Redis Refreshed:", result); 
    } catch (err) {
        console.error("❌ Error clearing Redis:", err);
    } finally {
        // Close the connection so the script finishes
        await redis.quit();
    }
}

refreshRedis();