class Engine {
    start() {
        console.log("Engine started.");
    }
}

class Gearbox {
    constructor() {
        this.currentGear = 0;
    }

    updateGear(speed) {
        if (speed === 0) this.currentGear = 0;
        else if (speed <= 30) this.currentGear = 1;
        else if (speed <= 60) this.currentGear = 2;
        else this.currentGear = 3;

        console.log("Gear:", this.currentGear);
    }
}

class FuelSystem {
    constructor() {
        this.fuel = 100; 
    }

    consume() {
        this.fuel -= 1;
        if (this.fuel < 0) this.fuel = 0;

        console.log("Fuel level:", this.fuel + "%");
    }
}

class CruiseControl {
    constructor() {
        this.active = false;
        this.targetSpeed = 0;
    }

    activate(speed) {
        this.active = true;
        this.targetSpeed = speed;
        console.log("Cruise control ON at", speed);
    }

    deactivate() {
        this.active = false;
        console.log("Cruise control OFF");
    }
}

class Car {
    constructor() {
        this.speed = 0;
        this.engine = new Engine();
        this.gearbox = new Gearbox();
        this.fuelSystem = new FuelSystem();
        this.cruiseControl = new CruiseControl();
    }

    start() {
        this.engine.start();
    }

    accelerate() {
        this.speed += 20;
        console.log("Speed:", this.speed);

        this.gearbox.updateGear(this.speed);
        this.fuelSystem.consume();
    }

    brake() {
        this.speed -= 20;
        if (this.speed < 0) this.speed = 0;

        console.log("Speed:", this.speed);
        this.gearbox.updateGear(this.speed);
    }
}

const car = new Car();

car.start();
car.accelerate();
car.accelerate();
car.brake();
car.cruiseControl.activate(60);