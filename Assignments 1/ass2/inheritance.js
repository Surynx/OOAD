class Vehicle{

    constructor(fuel) {
        this.fuel = fuel;
        this.speed = 0;
    }

    setSpeed(number) {
        this.speed = number;
    }

}

class Car extends Vehicle{

    openSunroof() {
        console.log("sunroof opened !!");
    }
}

const car = new Car(10);
console.log(car.fuel);
car.setSpeed(100);
car.openSunroof()