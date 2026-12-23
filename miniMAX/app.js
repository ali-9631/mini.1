import fs from 'node:fs';

import {
  addBook,
  getUnreadBooks,
  getBooksByGenre,
  markAsRead,
  hasUnreadBooks,
  printAllBooks,
  printSummary,
  displayBooks,
  getBooksByAuthor,
} from './readingList.js';

const newBook = {
  id: 13,
  author: 'Meriadoc Brandybuck',
  title: 'Herblore of the Shire',
  genre: 'Flora',
  read: false,
};

markAsRead(4);
markAsRead(1);

addBook(newBook);

console.log('\nHas unread books?', hasUnreadBooks());

console.log('\nBooks by author:');
displayBooks(getBooksByAuthor(' chAMiOn '));

console.log('\nBooks by genre:');
displayBooks(getBooksByGenre('   hIsTo  '));

printAllBooks();

console.log('\nUnread books:');
displayBooks(getUnreadBooks());

printSummary();
