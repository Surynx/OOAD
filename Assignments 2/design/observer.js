class NewPublisher {

    constructor() {
        this.subscribers = [];
    }

    addSubscribers(arr) {
        this.subscribers = arr;
    }

    notify() {
        this.subscribers.forEach((obj)=>obj.alert())
    }
}

class User{

    constructor(name) {
        this.name = name;
    }

    alert() {
        console.log(this.name + " notify: "+"new article publised!");
    }
}

const user1 = new User("soorya");
const user2 = new User("sree");

const newPublisher = new NewPublisher();
newPublisher.addSubscribers([user1,user2]);
newPublisher.notify()