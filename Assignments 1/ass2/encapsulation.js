class Car{

    #engineOn = false;
    #gear = 0;
    #brakeApplied = false;

    start() {
        this.#engineOn = true;
        console.log("car started...🚗");
    }

    stop() {
        this.#engineOn = false;
        console.log("car stopped...🛑");
    }

    accelerate() {
        this.#brakeApplied = false;
        console.log("car running....💨");
    }

    brake() {
        this.#brakeApplied = true
        console.log("brake applied !!");
    }

    set changeGear(number) {
        this.#gear = number;
    }

    get currentGear() {
        return this.#gear;
    }

}

const alto = new Car() 

alto.start();
alto.accelerate();
alto.changeGear = 1;
console.log(alto.currentGear);

