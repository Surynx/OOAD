class Customer {

    constructor(name) {
        this.name = name;
        this.loggedIn = false;
    }

    login() {
        this.loggedIn = true;
        console.log(this.name + " logged in successfully.");
    }

    orderFood(foodItem) {
        if (!this.loggedIn) {
            console.log("Please login first.");
            return;
        }
        console.log(this.name + " ordered " + foodItem);
    }

    pay(amount) {
        console.log(this.name + " paid ₹" + amount);
    }
}


class Restaurant {

    constructor(name) {
        this.name = name;
        this.menu = [];
    }

    addFood(foodItem) {
        this.menu.push(foodItem);
        console.log(foodItem + " added to menu by " + this.name);
    }
}


class DeliveryPerson {

    constructor(name) {
        this.name = name;
    }

    trackOrder(orderId) {
        console.log("Delivery Person " + this.name + " is tracking order " + orderId);
    }
}