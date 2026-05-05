class Room{

    constructor(type) {
        this.type = type
    }
}

class House{

    constructor() {
        this.room = [new Room("bedroom"),new Room("toilet")]
    }
}