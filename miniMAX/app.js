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

markAsRead(4);

addBook('Herblore of the Shire', 'Meriadoc Brandybuck', 'Flora');

console.log('\nHas unread books?', hasUnreadBooks());

console.log('\nBooks by author:');
displayBooks(getBooksByAuthor(' chAMiOn '));

console.log('\nBooks by genre:');
displayBooks(getBooksByGenre('   hIsTo  '));

printAllBooks();

console.log('\nUnread books:');
displayBooks(getUnreadBooks());

printSummary();

// tests:
//markAsRead(1);
//markAsRead('1');
//markAsRead(104);
//displayBooks(getBooksByAuthor(''));
//displayBooks(getBooksByGenre('cars'));
//addBook('Quenta Silmarillion', 'Pengolodh', 'History');
//addBook('The Art of Second Breakfast', 'Peregrin Took', '');
