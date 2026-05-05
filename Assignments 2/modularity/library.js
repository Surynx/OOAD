export class Library{

    constructor() {
        this.books = [];
        this.member = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    addMember(member) {
        this.member.push(member);
    }
}

