function copyObject(books) {
  const updatedBook = [];
  for (let index = 0; index < books.length; index++) {
    updatedBook.push({ ...books[index] });
  }
  return updatedBook;
}

function processLoans(books, requests) {
  const updatedBook = copyObject(books);
  const borrow = [];
  const rejected = [];
  for (let i = 0; i < requests.length; i++) {
    let found = false;
    for (let j = 0; j < updatedBook.length; j++) {
      if (updatedBook[j].id === requests[i]) {
        found = true;
        if (updatedBook[j].copies > 0) {
          updatedBook[j].copies--;
          borrow.push(requests[i]);
        } else {
          rejected.push({ id: requests[i], resson: "Out Of stock" });
        }
        break;
      }
    }
    if (found === false) {
      rejected.push({ id: requests[i], resson: "Not Found" });
    }
  }
  return {
    book: updatedBook,
    borrowed: borrow,
    rejected: rejected,
  };
}

const books = [
  { id: 101, title: "JavaScript", copies: 2 },
  { id: 102, title: "CSS", copies: 0 },
  { id: 103, title: "HTML", copies: 1 },
];
const requests = [103, 101, 103, 999, 102];
const result = processLoans(books, requests);
console.log(result);
