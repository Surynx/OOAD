
//one to one relationship.
class Student{

    constructor(name) {
        this.name = name
    }
}

class Cource{

    constructor(){
        this.student = [];
    }

    subscribe(std){
        this.student.push(std);
    }
}

const s1 = new Student("soorya");
const s2 = new Student("sree");

const cource = new Cource();
cource.subscribe([s1,s2]);

//many to many relationship.

class Student1{

    constructor(name) {
        this.name = name;
        this.cource = [];
    }

    enroll(cource) {
        this.cource.push(cource);
    }
}

class Cource1{

    constructor(name) {
        this.name = name;
        this.student = [];
    }

    subscribe(std){
        this.student.push(std);
    }
}

const std1 = new Student1("soorya");
const std2 = new Student1("sree");

const c1 = new Cource1("cs");
const c2 = new Cource1("math");

std1.enroll([c1,c2]);
std2.enroll([c1]);

c1.subscribe([std1,std2]);
c2.subscribe([std1]);

