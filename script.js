const myLibrary = [];

const dialog = document.querySelector("#book-dialog");
const showFormBtn = document.querySelector("#show-form-btn");
const closeFormBtn = document.querySelector("#close-form");
const bookForm = document.querySelector("#book-form");
const libraryGrid = document.querySelector("#library-grid");

class Book {
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleRead() {
    this.read = !this.read;
  }
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  renderLibrary();
}

function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    renderLibrary();
  }
}

function createBookCard(book) {
  const card = document.createElement("div");
  card.classList.add("book-card");
  card.dataset.id = book.id;

  const title = document.createElement("h3");
  title.textContent = `"${book.title}"`;

  const author = document.createElement("p");
  author.textContent = `By: ${book.author}`;

  const pages = document.createElement("p");
  pages.textContent = `${book.pages} pages`;

  const statusBtn = document.createElement("button");
  statusBtn.classList.add("status-btn");
  statusBtn.textContent = book.read ? "Read" : "Not Read";

  const removeBtn = document.createElement("button");
  removeBtn.classList.add("remove-btn");
  removeBtn.textContent = "Remove";

  statusBtn.addEventListener("click", () => {
    book.toggleRead();
    renderLibrary();
  });

  removeBtn.addEventListener("click", () => {
    removeBook(book.id);
  });

  card.append(title, author, pages, statusBtn, removeBtn);

  return card;
}

function renderLibrary() {
  libraryGrid.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = createBookCard(book);
    libraryGrid.appendChild(card);
  });
}

function getFormData() {
  return {
    title: document.querySelector("#title").value,
    author: document.querySelector("#author").value,
    pages: document.querySelector("#pages").value,
    read: document.querySelector("#read-status").checked,
  };
}

showFormBtn.addEventListener("click", () => dialog.showModal());

closeFormBtn.addEventListener("click", () => dialog.close());

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const { title, author, pages, read } = getFormData();

  addBookToLibrary(title, author, pages, read);

  bookForm.reset();
  dialog.close();
});
