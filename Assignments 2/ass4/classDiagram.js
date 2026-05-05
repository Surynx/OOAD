class Product {

    constructor(id,name,price) {
        this.id = id;
        this.name = name;
        this.price = price
    }

    getDetails() {

        console.log("Id: "+this.id);
        console.log("Name: "+this.name);
        console.log("Price: "+this.price);
    }
}

class Customer {

    constructor(id,name,email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    placeOrder(date,payment,product) {
        const order = new Order(date,this,payment,product);
        order.placeOrder();
    }
}

class Order {

    constructor(date,customer,payment,product) {

        this.product = product;
        this.customer = customer;
        this.date = date;
        this.payment = payment;
    }

    placeOrder(){
        console.log(`Order placed by ${this.customer.name}`);
        this.product.getDetails()
        this.payment.pay();
        console.log("Order Successful!");
    }
}

class PaymentInterface {

    pay() {

    }
}

class Upi extends PaymentInterface {

    pay() {
        console.log("payed using upi")
    }
}

class Card extends PaymentInterface {

    pay() {
        console.log("payed using Card")
    }
}

const chair = new Product(1,"chair",2000);
const user = new Customer(1,"soorya","soorya@123");

user.placeOrder("26/02/2026",new Upi(1),chair);
