const ResourcePool = require("./resourcePool");
const { DbConnection, FileHandler, Service } = require("./resources");

const pool = new ResourcePool();

// Observer
pool.on("resourceAdded", () => console.log("Добавлен новый ресурс"));
pool.on("resourceReleased", () => console.log("Ресурс освобождён и доступен"));

// Добавление ресурсов
pool.addResource(new DbConnection());
pool.addResource(new FileHandler());
pool.addResource(new Service());

// Клиент
(async () => {
    const res1 = await pool.acquire();
    res1.acquire();

    setTimeout(() => {
        res1.release();
        pool.release(res1);
    }, 2000);
})();
