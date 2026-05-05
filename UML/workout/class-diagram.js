class Student{

    constructor(name){
        this.name = name;
        this.cource = [];
    }

    enroll(cources){
        this.cource = cources;
    }
}

class Cource{

    constructor(name){
        this.name = name
    }
}

const c1 = new Cource("cs");
const c2 = new Cource("math");

const std = new Student("soorya");

std.enroll([c1,c2]);
console.log(std)