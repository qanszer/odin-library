const library = [];

const booksList = document.querySelector('.books-list');

function Book(title, author, pages) {
    if (!new.target) throw Error("use 'new' operator for constructor");

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = false;
}

function addBookToLibrary(title, author, pages) {
    if (!title || !author || !pages) {
        return 'Fill in all book details.';
    }

    const book = new Book(title, author, pages);
    library.push(book);
    return 'Book added sucessfully';
}

console.log(addBookToLibrary("Mere Christianity", "C.S.S. Lewis", 254));
console.log(addBookToLibrary("Man's Search for Meaning", "Viktor Frankl", 144));

function displayAllBooks() {
    if (library.length === 0) {
        booksList.textContent = 'You currently have no books. Add a book to see it here.';
    } else {
        booksList.textContent = '';

        library.forEach((book, index) => {
            const p = document.createElement('p');
            p.textContent = `${index + 1}. "${book.title}" by ${book.author}`;
            booksList.appendChild(p);
        });
    }
}

displayAllBooks();

