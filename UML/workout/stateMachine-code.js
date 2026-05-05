class Order{

    constructor() {
        this.state = "created"
    }

    pay() {
        if(this.state == "created"){
            this.state = "paid"
        }
    }

    ship() {
        if(this.state == "paid"){
            this.state = "shipped"
        }
    }

    deliverd() {
        if(this.state == "shipped"){
            this.state = "delivered"
        }
    }

    getState() {
        console.log(this.state);
    }
}

const order = new Order();
order.pay()
order.ship()
order.deliverd()
order.getState()

