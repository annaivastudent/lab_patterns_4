class ResourceAdapter {
    constructor(resource) {
        this.resource = resource;
    }

    acquire() {
        if (typeof this.resource.connect === "function") {
            return this.resource.connect();
        }
        if (typeof this.resource.open === "function") {
            return this.resource.open();
        }
        if (typeof this.resource.start === "function") {
            return this.resource.start();
        }
        console.error("Неизвестный интерфейс ресурса");
    }

    release() {
        if (typeof this.resource.disconnect === "function") {
            return this.resource.disconnect();
        }
        if (typeof this.resource.close === "function") {
            return this.resource.close();
        }
        if (typeof this.resource.stop === "function") {
            return this.resource.stop();
        }
    }
}

module.exports = ResourceAdapter;
