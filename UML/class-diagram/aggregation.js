class Teacher{

    constructor(name) {
        this.name = name;
    }
}

class Department {

    constructor(name,teachers) {
        this.name = name
        this.teacher = teachers
    }
}

const t1 = new Teacher("divya");
const t2 = new Teacher("amritha");

const dp = new Department("cs",[t1,t2]);
console.log(dp);