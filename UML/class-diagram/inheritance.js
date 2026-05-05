class Animal{

    walk() {
        console.log("Animal can walk!");
    }
}

class Dog extends Animal{

    sound(){
        console.log("bark...")
    }
}

const d = new Dog();
d.walk()