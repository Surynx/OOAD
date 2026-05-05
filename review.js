class Customer{

    constructor(name,address) {
        this.name = name;
        this.address = address
    }

    placeOrder(order) {
        order.placeOrder();
    }   
}

class Order{

    constructor(id,foodItem,customer,delveryPerson) {
        this.orderId = id;
        this.foodItem = foodItem;
        this.customer = customer;
        this.delveryPerson = delveryPerson;
        this.status = "confirmed"
    }

    placeOrder(){

        console.log("X----------X");
        console.log("orderId : "+this.orderId);
        console.log("Food Item : "+ this.foodItem.name);
        console.log("customer : "+this.customer.name);
        console.log("delivery Person : "+ this.delveryPerson.name);
        console.log("status : "+this.status);
        console.log("X----------X");
    }

    changeStatus(status) {
        this.status = status;
    }
}

class FoodItem {

    constructor(name,price) {
        this.name = name;
        this.price = price;
    }
}

class DelveryPerson {

    constructor(name,order){
        this.name = name; 
        this.order = order;   
    }

    changeStatus(status){
        this.order.changeStatus(status);
    }
}

const biriyani = new FoodItem("biriyani",100);
const user = new Customer("soorya","palakkad");
const dp = new DelveryPerson("rahul",order);
dp.changeStatus("shipped")

user.placeOrder(order)