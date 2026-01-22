class DbConnection {
    connect() { console.log("DB connected"); }
    disconnect() { console.log("DB disconnected"); }
}

class FileHandler {
    open() { console.log("File opened"); }
    close() { console.log("File closed"); }
}

class Service {
    start() { console.log("Service started"); }
    stop() { console.log("Service stopped"); }
}

module.exports = { DbConnection, FileHandler, Service };
