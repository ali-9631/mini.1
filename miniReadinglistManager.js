const library = [
  {
    id: 1,
    title: "There and Back Again",
    genre: "Memoir",
    read: false,
  },
  {
    id: 2,
    title: "Herblore of the Shire",
    genre: "Flora",
    read: false,
  },
];

function validateLibrary(books) {
  if (!Array.isArray(books)) {
    return false;
  } else {
    return books.every((book) => {
      return (
        book !== null &&
        typeof book === "object" &&
        typeof book.title === "string" &&
        book.title.trim() &&
        typeof book.genre === "string" &&
        book.genre.trim() &&
        typeof book.read === "boolean" &&
        typeof book.id === "number"
      );
    });
  }
}

function displayBooks(books) {
  if (!validateLibrary(books) || !books.length) {
    console.log("No books found");
    return;
  }
  for (const book of books) {
    const status = book.read ? "Read" : "Unread";
    console.log(`${book.id}. ${book.title} (${book.genre}) - ${status}`);
  }
}

function hasUnreadBooks(books) {
  return validateLibrary(books) && books.some((book) => !book.read);
}

function getBooksByGenre(genre, books) {
  if (typeof genre !== "string" || !genre.trim() || !validateLibrary(books)) {
    return [];
  }
  const search = genre.trim().toLowerCase();
  const results = books.filter((book) =>
    book.genre.trim().toLowerCase().includes(search),
  );
  return results;
}

function markAsRead(id, books) {
  if (typeof id !== "number" || !validateLibrary(books)) {
    console.error("Error: Invalid id or library");
    return;
  }
  const match = books.find((book) => book.id === id);
  if (!match) {
    console.error(`Error: No books found with id ${id}`);
    return;
  }
  if (match.read) {
    console.error("Error: This book is already read");
    return;
  }

  match.read = true;
  console.log(`"${match.title}" marked as read`);
}

function printReport(books) {
  if (!validateLibrary(books)) {
    console.error("Error: Invalid library");
    return;
  }

  console.log("\n📚 READING LIST 📚\n");
  displayBooks(books);
  const total = books.length;
  const readCount = books.filter((book) => book.read).length;
  const unreadCount = total - readCount;
  console.log("\n📊 SUMMARY 📊\n");
  console.log(`Total: ${total}\nRead: ${readCount}\nUnread: ${unreadCount}`);
}

markAsRead(1, library); //If several library.ids have the same value, it ony recognises the first one, and it can't find id: NaN
console.log("\nBooks by genre:");
displayBooks(getBooksByGenre(" mEMO  ", library)); //vulnerable to special characters
printReport(library);
console.log("\nHas unread books:", hasUnreadBooks(library)); //Thank you for reviewing my code! <3
