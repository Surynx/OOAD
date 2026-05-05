class Database {

    constructor() {

        if(!Database.instance) {
            Database.instance = this;
        }else {
            return Database.instance;
        }
    }

    connectDb() {
        console.log("db connected successfully!!");
    }
}

const db = new Database();
db.connectDb();