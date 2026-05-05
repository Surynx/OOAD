class Address {

    constructor(zip,street){
        this.zip = zip;
        this.street = street;
    }
}


class User {

    constructor(name,age,phone,address) {
        this.name = name;
        this.age = age;
        this.phone = phone;
        this.address = address;
    }
}

class UserBuild {

    constructor(name){
        this.user = new User(name);
    }

    setAge(age) {
        this.user.age = age;
        return this;
    }

    setPhone(phone) {
        this.user.phone = phone
        return this;
    }

    setAddress(address) {
        this.user.address = address;
        return this;
    }

    build() {
        return this.user;
    }
}

const user = new UserBuild("soorya").setAge(10).setAddress(new Address(20,"new york")).build();
console.log(user);