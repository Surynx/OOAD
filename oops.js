//abstraction
class CoffeMachine {

    start() {

        this.#addcoffee();
        this.#addmilk();

        console.log("cofee maded");
    }

    #addmilk() {
        console.log("milk added");
    }

    #addcoffee() {
        console.log("coffee added");
    }
}

const c = new CoffeMachine();


//encapsulation
class Bank {

    #balance = 0;

    set credit(amount) {

        if(amount < 0) {
            console.log("Invalid amount");
            return;
        }

    this.#balance += amount;
    }

    get logs() {
        return this.#balance;
    }
}

const b = new Bank();

//modularity

export class User{

    constructor(name) {
        this.name = name;
    }

    login() {
        console.log("welcome "+this.name);
    }
}

//inheritance
class Animal {

    sound() {
        console.log("animal makes sound!!");
    }
}

class Cat extends Animal{

    walk() {
        console.log("Cat can walk");
    }
}

const cat = new Cat();

//method overloading
class Calculate {

    add(a,b,c) {
        if(!c) return a+b;

        return a+b+c;
    }
}

//method overriding
class Parent{
    greet() {
        console.log("hai from parent");
    }
}

class Child extends Parent{
    greet() {
        console.log("hai from child")
    }
}

const child = new Child();
child.greet();

