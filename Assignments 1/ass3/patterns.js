//singleton

class Engine {

    constructor() {

        if(!Engine.instance){
            Engine.instance = this;
        }else {
            return Engine.instance;
        }
    }
}

const engine1 = new Engine();
const engine2 = new Engine();

console.log(engine1 == engine2);

//state pattern

class Neutral{

    accelerate() {
        return "car is not moving!!"
    }
}

class FirstGear{

    accelerate() {
        return "car moving slowly in first gear!!"
    }
}

class SecondGear{

    accelerate() {
        return "car moving faster in first gear!!"
    }
}

class Car {

    constructor() {
        this.state = new Neutral();
    }

    changeGear(gear) {
        this.state = gear;
    }

    accelerate() {
        console.log(this.state.accelerate());
    }
}

const car = new Car();
car.accelerate();
car.changeGear(new FirstGear());
car.accelerate();
car.changeGear(new SecondGear());
car.accelerate();


//observer pattern

class Bus {

    constructor() {
        this.fuel = 100;
        this.observer = [];
    }

    addObserver(obs) {
        this.observer.push(obs);
    }

    notify() {
        this.observer.forEach((obs)=>obs.update());
    }

    consumeFuel(ltr) {

        this.fuel -= ltr

        if(this.fuel <= 30) {
            this.notify();
        }

        console.log(`fuel level : ${this.fuel}`);
    }
}

class Driver {

    update() {
        console.log("Driver : Low Fuel ⛽️")
    }
}

class Conductor {

    update() {
        console.log("Conductor : Low Fuel ⛽️")
    }
}

const bus = new Bus();

bus.addObserver(new Driver());
bus.addObserver(new Conductor());

bus.consumeFuel(40);
bus.consumeFuel(30);