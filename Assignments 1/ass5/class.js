class Engine{

    constructor(str) {
        this.horsePower = str; 
    }

    start() {
        console.log("engine has started!");
    }

    stop() {
        console.log("engine has stopped");
    }
}


class Car{

    constructor(model) {
        this.model = model;
        this.engine = new Engine("144 bhp");
        this.speed = 0;
        this.driver = null;
    }

    accelerate(km) {
        this.engine.start();
        this.speed += km;
        console.log("Speed : "+this.speed);
    }

    addDriver(d) {
        this.driver = d;
        console.log(this.driver.name + " Appointed as driver");
    }
}

class Driver {

    constructor(name) {
        this.name = name;
    }
}

const driver = new Driver("soorya");

const car = new Car();

car.addDriver(driver);
car.accelerate(30);