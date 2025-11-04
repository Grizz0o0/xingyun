const mongoose = require('mongoose');

const {
    db: { host, name, port },
} = require('../configs/config.mongodb');

const MONGODB_URI = `mongodb://${host}:${port}/${name}`;

mongoose.set('strictQuery', true);
mongoose.set('debug', process.env.NODE_ENV !== 'production');

async function initDatabase(retries = 5, delay = 3000) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            await mongoose.connect(MONGODB_URI, {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
            });
            console.log('MongoDB connected successfully');
            return mongoose;
        } catch (err) {
            console.error(
                `❌ MongoDB connection failed (attempt ${attempt}):`,
                err.message
            );
            if (attempt < retries) {
                console.log(`Retrying in ${delay / 1000}s...`);
                await new Promise((res) => setTimeout(res, delay));
            } else {
                console.error(
                    'Could not connect to MongoDB after several attempts. Exiting...'
                );
                process.exit(1);
            }
        }
    }
}

module.exports = initDatabase;
