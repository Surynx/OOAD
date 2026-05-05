class Student{

    constructor(name,age) {
        this.name = name;
        this.age = age;
    }

    greet() {

        console.log("hai",this.name);
    }
} 

const std = new Student("soorya",21);
std.greet()

class Bank{

    #balance = 0;

    deposite(amount) {
        this.#balance += amount;
    }

    log(){
        return this.#balance;
    }
}

let acc1 = new Bank();
let acc2 = new Bank();



