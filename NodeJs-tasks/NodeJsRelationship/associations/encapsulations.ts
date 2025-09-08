class CarDetails {
  private makeName: string;
  private modelName: string;

  constructor(make: string, model: string) {
    this.makeName = make;
    this.modelName = model;
  }

  get make(): string {
    return this.makeName;
  }

  set make(value: string) {
    this.makeName = value;
  }

  get model(): string {
    return this.modelName;
  }

  set model(value: string) {
    this.modelName = value;
  }

  displayInfo(): void {
    console.log(`Car: ${this.makeName} ${this.modelName}`);
  }
}

const myCar = new CarDetails('Toyota', 'Camry');
console.log(`Make: ${myCar.make}, Model: ${myCar.model}`);

myCar.make = 'Honda';
myCar.model = 'Accord';

console.log(`Updated Make: ${myCar.make}, Updated Model: ${myCar.model}`);
myCar.displayInfo();


class Book {
  static LOAN_INTEREST(LOAN_INTEREST: any) {
    throw new Error("Method not implemented.");
  }
  private bankLoanInterest: number = 10; // Private property
  private loanAmount: number = 0;

  getLoanAmount(): number {
    return this.loanAmount + (this.loanAmount * (this.bankLoanInterest / 100));
  }

  setLoanAmount(amount: number): this {
    this.loanAmount = amount;
    return this;
  }

  displayInfo(): void {
    console.log(`Book Loan Amount: ${this.getLoanAmount()}`);
  }
}

// Example usage
const myBook = new Book();
myBook.setLoanAmount(50000);
myBook.displayInfo();
