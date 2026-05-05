class Vehicle{

    start() {
        console.log("Car start using key...")
    }

}

class BMW extends Vehicle{

    start() {
        console.log("Car start using Push button!");
    }
}

const car = new BMW();

car.start();
