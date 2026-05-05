class Upi{

    pay(amount) {
        console.log("Amound payed using UPI");
    }
}

class Wallet{

    pay(amount) {
        console.log("Amound payed using Wallet");
    }
}

class PaymentContext {

    constructor(method) {
        this.strategy = method;
    }

    pay(amount) {
        this.strategy.pay(amount);
    }
}

const payment = new PaymentContext(new Upi());
payment.pay()