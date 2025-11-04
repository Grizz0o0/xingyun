const app = require('./src/app');
const initDatabase = require('./src/dbs/init.mongodb');

const PORT = process.env.DEV_APP_PORT || 3000;

(async () => {
    await initDatabase();

    const server = app.listen(PORT, async () => {
        console.log(`Server đang chạy ở port http://localhost:${PORT}`);
    });

    process.on('SIGINT', () => {
        server.close(() => {
            console.log(`Exit Server Express`);
        });
    });
})();
