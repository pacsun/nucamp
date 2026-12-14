let newBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    available: true,
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    available: true,
  },
  {
    title: "1984",
    author: "George Orwell",
    available: true,
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    available: true,
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    available: true,
  },
];

class Books {
  available = true;
  constructor(title, author, available = true) {
    this.title = title;
    this.author = author;
    this.available = available;
  }
}

class Library {
  constructor(name, location) {
    this.name = name;
    this.location = location;
    this.books = [];
  }
  getAvailableBooks() {
    console.log("Available books in the library:");
    const availableBooks = this.books.filter((book) => book.available);
    availableBooks.forEach((book) => {
      console.log(`- ${book.title} by ${book.author}`);
    });
    return availableBooks;
  }
  addBook(book) {
    this.books.push(book);
    console.log(`The book "${book.title}" has been added to the library.`);
    //this.getAvailableBooks();
  }
  addBookByTitle(title, author, available = true) {
    this.books.push(new Books(title, author, available));
    console.log(`The book "${title}" has been added to the library.`);
    // this.getAvailableBooks();
  }
  checkOutBook(title) {
    try {
      const book = this.books.find((book) => book.title === title);
      if (!book) {
        console.warn(`The book "${title}" is not available in the library.`);
      } else if (book.available) {
        book.available = false;
        console.log(`The book "${title}" has been checked out.`);
      }
    } catch (error) {
      console.error("Error checking out book:", error);
    }
    // this.getAvailableBooks();
  }
}

function receiveBooks(library, booksList) {
  try {
    //let books = JSON.parse(c);
    console.log("Received books list:");
    for (const book of booksList) {
      library.addBook(new Books(book.title, book.author, book.available));
    }
  } catch (error) {
    console.error("Error parsing books list:", error);
  }
  return library;
}

// Tests

const library = new Library("My Library", "123 Main St");
console.log(
  `There are currently ${library.books.length} books in the library's database.`,
);
library.addBookByTitle("Eloquent JavaScript", "Marijn Haverbeke");
console.log("receivedBooks");
receiveBooks(library, newBooks);
library.checkOutBook("Eloquent JavaScript");
library.checkOutBook("Grokking the Coding Interview");
library.getAvailableBooks();
