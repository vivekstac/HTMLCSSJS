class Person {
  constructor(name) {
    this.name = name;
    this.bankAccount = null;
  }

  createBankAccount(accountNumber) {
    this.bankAccount = new BankAccount(accountNumber, this);
  }

  getBankAccount() {
    return this.bankAccount;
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

const person = new Person('Amar');
person.createBankAccount('100081234', 1000);

console.log('*** One To One Relationship ***')
console.log('Person:', person.name);
console.log('Bank Account:', person.getBankAccount().accountNumber);
