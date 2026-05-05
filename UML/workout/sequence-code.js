class Database {

    findUser(user){
        return user === "admin"
    }
}

class AuthService {

    constructor(db) {
        this.db = db;
    }

    loginService(user) {
        return this.db.findUser(user);
    }
}

class AuthController {

    constructor(AuthService) {
        this.authservice = AuthService;
    }

    loginController(user) {
        console.log(this.authservice.loginService(user));
    }
}

const db = new Database();
const service = new AuthService(db);
const controller = new AuthController(service);

controller.loginController("soorya");