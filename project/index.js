//Library Managment System.

class Library {

    constructor() {
        this.members = [];
        this.books = [];
    }

    addBook(book){
        return this.books.push(book);
    }

    addMember(member){
        return this.members.push(member);
    }
}

class Book{

    constructor(title,author){
        this.title = title;
        this.author = author;
        this.isBorrowed = false;
    }
}

class Member{

    constructor(name) {
        this.name = name;
        this.borrowBooks = [];
    }

    borrow(book) {

        if(!book.isBorrowed) {
            book.isBorrowed = true;
            this.borrowBooks.push(book);
            console.log(`${book.title} borrowed successfully`);
        }else{
            console.log(`${book.title} is already borrowed`);
        }
    }
}

const library = new Library();

const book1 = new Book("Atomic habits","James Clerk");
const book2 = new Book("Rich Dad Poor Dad","Robert Kiyosaki");

const member = new Member("soorya");

library.addMember(member);
library.addBook(book1);
library.addBook(book2);

member.borrow(book1);
