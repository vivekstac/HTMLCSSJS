class Person {
  constructor(name) {
    this.name = name;
    this.bankAccounts = [];
  }

  createBankAccount(accountNumber) {
    const bankAccount = new BankAccount(accountNumber, this);
    this.bankAccounts.push(bankAccount);
    return bankAccount;
  }

  getBankAccounts() {
    return this.bankAccounts;
  }
}

class BankAccount {
  constructor(accountNumber, person) {
    this.accountNumber = accountNumber;
    this.person = person;
  }

  getPerson() {
    return this.person;
  }
}

const person = new Person('Satheesh');
const account1 = person.createBankAccount('10082124', 1000);
const account2 = person.createBankAccount('20034232', 2000);

console.log('*** One To Many Relationship ***')
console.log('Person Name:', person.name);
console.log('Bank Accounts:', person.getBankAccounts().map(account => account.accountNumber));
