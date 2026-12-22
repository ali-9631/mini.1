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
} from './readingList.js';

const newBook = {
  id: 13,
  author: 'Meriadoc Brandybuck',
  title: 'Herblore of the Shire',
  genre: 'Flora',
  read: false,
};

markAsRead(4);
addBook(newBook);
console.log('\nHas unread books?', hasUnreadBooks());
console.log('\nUnread books:');
displayBooks(getUnreadBooks());
console.log('\nBooks by genre:');
displayBooks(getBooksByGenre('memoir'));
printAllBooks();
printSummary();
