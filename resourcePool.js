const EventEmitter = require("./eventEmitter");
const ResourceAdapter = require("./resourceAdapter");

class ResourcePool extends EventEmitter {
    constructor() {
        super();

        if (ResourcePool.instance) {
            return ResourcePool.instance;
        }

        this.available = [];
        this.busy = new Set();

        ResourcePool.instance = this;
    }

    addResource(resource) {
        const adapted = new ResourceAdapter(resource);
        this.available.push(adapted);
        this.emit("resourceAdded", adapted);
    }

    acquire() {
        return new Promise(resolve => {
            const tryAcquire = () => {
                if (this.available.length > 0) {
                    const res = this.available.pop();
                    this.busy.add(res);
                    resolve(res);
                } else {
                    this.on("resourceReleased", tryAcquire);
                }
            };
            tryAcquire();
        });
    }

    release(resource) {
        if (this.busy.has(resource)) {
            this.busy.delete(resource);
            this.available.push(resource);
            this.emit("resourceReleased", resource);
        }
    }
}

module.exports = ResourcePool;
