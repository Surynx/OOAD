class Admin {
    constructor() {
        this.role = "admin"
    }
}

class Customer {
    constructor() {
        this.role = "customer"
    }
}

class UserFactory {

    create(type) {
        switch(type) {
            case "admin":
                return new Admin();
            case "customer":
                return new Customer();
            default:
                return null;
        }
    }
}

const factory = new UserFactory();

let admin = factory.create("admin");
console.log(admin);
