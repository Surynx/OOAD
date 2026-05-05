class PaymentService{

    processPayment() {
        console.log("Payment is being processed....")
    }
}

class Order{

    placeOrder() {

        const paymentservice = new PaymentService();
        paymentservice.processPayment(); //here the paymentservice obj is not being stored as property 
        // rather used temporerly only;
    }
}

const order1 = new Order();
order1.placeOrder();