let library = [];

const booksList = document.querySelector('.books-list');
const addBookBtn = document.querySelector('.btn-add-book');

function Book(title, author, pages) {
    if (!new.target) throw Error("use 'new' operator for constructor");

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = false;
}

function addBookToLibrary(title, author, pages) {
    const book = new Book(title, author, pages);
    library.push(book);
}

function removeBookFromLibrary(uid) {
    library = library.filter(book => book.id !== uid);
}

Book.prototype.toggleReadStatus = function() {
    this.isRead = !this.isRead;
}

console.log(addBookToLibrary("Mere Christianity", "C.S.S. Lewis", 254));
console.log(addBookToLibrary("Man's Search for Meaning", "Viktor Frankl", 144));

function displayAllBooks() {
    if (library.length === 0) {
        booksList.textContent = 'You currently have no books. ' +
            'Add a book to see it here.';
    } else {
        booksList.textContent = '';

        library.forEach((book, index) => {
            const p = document.createElement('p');
            const readStatus = book.isRead ? 'Read' : 'Not read yet';
            p.textContent = `${index + 1}. "${book.title}" by ${book.author}, ${book.pages} pages, ${readStatus}`;

            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.classList.add('btn-remove');
            removeBtn.dataset.id = book.id;

            const statusBtn = document.createElement('button');
            statusBtn.textContent = 'Status';
            statusBtn.classList.add('btn-status');
            statusBtn.dataset.id = book.id;

            booksList.append(p, removeBtn, statusBtn);
        });
    }
}

displayAllBooks();

addBookBtn.addEventListener('click', (event) => {
    const title = prompt('Enter book title:');
    const author = prompt('Enter book author:');
    const pages = Number(prompt('Enter number of pages:'));

    if (title && author && pages) {
        addBookToLibrary(title, author, pages);
        displayAllBooks();
        event.preventDefault();
    }
})

booksList.addEventListener('click', (event) => {
    const uid = event.target.dataset.id;
    if (!uid) return;

    if (event.target.classList.contains('btn-remove')) {
        removeBookFromLibrary(uid);
        displayAllBooks();
    }

    if (event.target.classList.contains('btn-status')) {
        let book = library.find(book => book.id === uid);
        if (book) {
            book.toggleReadStatus();
            displayAllBooks();
        }
    }
})