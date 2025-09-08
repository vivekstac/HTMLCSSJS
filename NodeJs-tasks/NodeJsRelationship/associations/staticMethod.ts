class Books {
  static LOAN_INTEREST = 10;

  loadMethod(): void {
    console.log(Books.LOAN_INTEREST);
  }
}

// Corrected usage
Books.LOAN_INTEREST; // Accessing the static property directly
const myBooks = new Books();
myBooks.loadMethod(); // Calling the method
