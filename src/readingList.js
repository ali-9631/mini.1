import fs from 'node:fs';
import chalk from 'chalk';

//Validation:
function validateBook(book) {
  return (
    book !== null &&
    !Array.isArray(book) &&
    typeof book === 'object' &&
    typeof book.title === 'string' &&
    book.title.trim() &&
    typeof book.genre === 'string' &&
    typeof book.author === 'string' &&
    book.author.trim() &&
    book.genre.trim() &&
    typeof book.read === 'boolean' &&
    typeof book.id === 'number'
  );
}

function validateLibrary(books) {
  return Array.isArray(books) && books.every((book) => validateBook(book));
}

function generateID(books) {
  return books.reduce((max, book) => (book.id > max ? book.id : max), 0) + 1;
}

//File operations:
export function loadBooks() {
  let books;

  try {
    books = JSON.parse(fs.readFileSync('data/books.json', 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log('Creating a new library');
      return [];
    }

    if (error.name === 'SyntaxError') {
      backup();
      throw new Error('books.json contains invalid JSON');
    }

    throw new Error(`Loading failed: ${error.message}`);
  }

  if (!validateLibrary(books)) {
    backup();
    throw new Error('Invalid library structure');
  }

  return books;
}

function saveBooks(books) {
  if (!validateLibrary(books)) {
    throw new Error(`Invalid library structure`);
  }

  try {
    fs.writeFileSync('data/books.json', JSON.stringify(books, null, 2));
    console.log('Saved to books.json');
  } catch (error) {
    throw new Error(`Saving failed:, ${error.message}`);
  }
}

function backup() {
  const timestamp = new Date().toISOString().replaceAll(':', '-');
  const backupName = `data/backup/books.json.backup.${timestamp}`;

  try {
    const content = fs.readFileSync('data/books.json', 'utf8');
    fs.writeFileSync(backupName, content);
    console.log('books.json backed up successfully');
  } catch (error) {
    throw new Error(`Backup failed:, ${error.message}`);
  }
}

//Book management:
export function addBook(title, author, genre, read) {
  const books = loadBooks();

  const id = generateID(books);

  if (!read) read = false;

  const book = {
    id: id,
    title: title,
    author: author,
    genre: genre,
    read: read,
  };

  if (!validateBook(book)) {
    console.error(
      'Error: Invalid book format, please follow this structure: ("title","author","genre", optional:boolean)'
    );
    return;
  }

  const match = books.some(
    (existing) =>
      existing.title.trim().toLowerCase() === book.title.trim().toLowerCase()
  );

  if (match) {
    console.error(`Error: "${book.title}" already exists`);
  } else {
    books.push(book);

    saveBooks(books); //Beatiful//

    console.log(`"${book.title}" is added`);
  }
}

export function markAsRead(id) {
  if (typeof id !== 'number') {
    console.error(`Error: id must be a number`);
    return;
  }

  const books = loadBooks();

  const match = books.find((book) => book.id === id);
  if (!match) {
    console.error(`Error: No books found with id ${id}`);
    return;
  }

  if (match.read) {
    console.error(`Error: "${match.id}.${match.title}" is already read`);
    return;
  }

  const updated = books.map((book) => {
    if (book.id === id) {
      return { ...book, read: true }; //spicy//
    }
    return book;
  });

  saveBooks(updated);

  console.log(`"${match.title}" is marked as read`);
}

export function deleteBook(id) {
  if (typeof id !== 'number') {
    console.error('Error: id must be a number');
    return;
  }

  const books = loadBooks();

  const match = books.find((book) => book.id === id);

  if (!match) {
    console.error(`Error: No books found with id ${id}`);
    return;
  }

  const updated = books.filter((book) => book.id !== id);

  saveBooks(updated);

  console.log(`"${match.title}" is deleted`);
}

//Book queries
function getTotalBooks(books) {
  return books.length;
}

export function hasUnreadBooks() {
  return loadBooks().some((book) => book.read === false);
}

export function getUnreadBooks() {
  const books = loadBooks();

  const results = books.filter((book) => book.read === false);

  if (validateLibrary(results)) return results;
}

export function getBooksByGenre(genre) {
  if (typeof genre !== 'string' || !genre.trim()) {
    console.error('Error: genre must be a non empty string');
    return [];
  }

  const books = loadBooks();

  const results = books.filter((book) =>
    book.genre.trim().toLowerCase().includes(genre.trim().toLowerCase())
  );

  if (validateLibrary(results)) return results;
}

export function getBooksByAuthor(author) {
  if (typeof author !== 'string' || !author.trim()) {
    console.error('Error: author must be a non empty string');
    return [];
  }

  const books = loadBooks();

  const results = books.filter((book) =>
    book.author.trim().toLowerCase().includes(author.trim().toLowerCase())
  );

  if (validateLibrary(results)) return results;
}

//Display:
export function displayBooks(books) {
  if (!validateLibrary(books) || !books.length) {
    console.log('No books found');
    return;
  }

  for (const book of books) {
    const title = chalk.cyan(book.title);
    const status = book.read ? chalk.green('Read') : chalk.yellow('Unread');
    console.log(
      `${book.id}. ${title} by ${book.author} (${book.genre}) - ${status}`
    );
  }
}

export function printAllBooks() {
  const books = loadBooks();

  console.log(chalk.bold('\n📚 READING LIST\n'));
  console.log(chalk.bold('All Books:'));

  displayBooks(books);
}

export function printSummary() {
  const books = loadBooks();
  const total = getTotalBooks(books);

  const readCount = books.filter((book) => book.read).length;
  const unreadCount = getTotalBooks(books) - readCount;

  console.log(chalk.bold('\n📊 SUMMARY\n'));
  console.log(chalk.bold(`Total Books: ${total}`));
  console.log(chalk.bold(`Read: ${readCount}`));
  console.log(chalk.bold(`Unread: ${unreadCount}\n`));
}

//Thank you for reviewing my code! <3
