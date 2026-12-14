// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
const API = "https://matthew-dean-brown.github.io/lifechoices_api/"
 async function retrieveBooks() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = [];

  data.books.forEach(function(book) {
    arr.push({title: book.title, genre: book.genre });
  });
  console.log(arr);
 }

 retrieveBooks();
// TODO: Use map() to build an array of member full names
 async function membersFullname() {
  const response = await fetch(API);
  const data = await response.json();

 const arr = data.members.map(function(member) {
    return {FullName: member.firstName + " " + member.lastName};
 });
console.log(arr);
}

 membersFullname()
// TODO: Build an array of all the genres, with no duplicates
async function getgenres() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = data.books.map(function(book) {
    return book.genre;
  });
  const getgenress = [...new Set(arr)];

  console.log(getgenress);
}

getgenres()
// TODO: Build an array of the books that are out of stock (available is 0)
async function noStockBooks() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = data.books.filter(function(book) {
    return book.available === 0;
  });
  console.log(arr);
}

noStockBooks()
// TODO: Build an array of overdue loans: not yet returned and due before today
async function overdueLoans() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = data.loans.filter(function(loan) {
    return loan.returned === null;
  });
  console.log(arr);
}

overdueLoans()
// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
async function membersLoans() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = data.members.map(function (member){
    const membersLoans = data.loans.filter(function (loan){
      return loan.memberId === member.id;
    });

    return {
      name: member.firstName + " " + member.lastName,
      totalLoans: membersLoans.length
    };
  });

  console.log(arr);
}

membersLoans();
// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
async function membersLoans() {
  const response = await fetch(API);
  const data = await response.json();

  const arr = data.members.map(function (member){
    const membersLoans = data.loans.filter(function (loan){
      return loan.memberId === member.id;
    });

    return {
      name: member.firstName + " " + member.lastName,
      totalLoans: membersLoans.length
    };
  });

  console.log(arr);
}

membersLoans();
