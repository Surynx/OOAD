class OldPayment{

    pay(amount){
        console.log("Amount: ",+ amount);
    }
}

class Adapter {
    constructor(payment){
        this.payment = payment;
    }

    pay(amount) {
        this.payment.pay(amount);
    }

}

const old = new OldPayment();
const adapter = new Adapter(old);
adapter.pay(1000);