// class Cars {
//   name: any;
//   constructor(name: any) {
//     this.name = name;
//   }
// }

// class Store extends Cars {
//   stores: any;
//   constructor(stores: (arg0: typeof Cars) => any) {
//     super(Cars.name);
//     this.stores = stores(Cars);
//   }
// }

// class Company extends Store {
//   constructor(company: (arg0: typeof Store) => any) {
//     super(this.company);
//     // super(Store);
//     this.stores = company(Store);
//   }
// }

// Base class
class Vehicle {
  // Vehicle properties
  make: string;
  model: string;

  constructor(make: string, model: string) {
    this.make = make;
    this.model = model;
  }

  displayInfo(): void {
    console.log(`Vehicle: ${this.make} ${this.model}`);
  }
}

// Intermediate class inheriting from Vehicle
class Car extends Vehicle {
  // Car properties
  color: string;

  constructor(make: string, model: string, color: string) {
    super(make, model);
    this.color = color;
  }

  displayInfo(): void {
    console.log(`CarName: ${this.make}, Modal: ${this.model}, Color: ${this.color}`);
  }

  startEngine(): void {
    console.log('Engine started');
  }
}

// Subclass inheriting from Car
class ElectricCar extends Car {
  // ElecticCar properties
  batteryCapacity: number;

  constructor(make: string, model: string, color: string, batteryCapacity: number) {
    super(make, model, color);
    this.batteryCapacity = batteryCapacity;
  }

  displayInfo(): void {
    console.log(`Electric Car: ${this.make}, Modal: ${this.model}, Color: ${this.color}, Battery: ${this.batteryCapacity} kWh`);
  }

  chargeBattery(): void {
    console.log('Battery charging');
  }
}

const car1 = new Car('lamborghini', 'terzo millennio', 'gray');
const electricCar = new ElectricCar('Tesla', 'Model S', 'Red', 75);
const electricCar1 = new ElectricCar('BMW', 'Scorpion', 'green', 105);

car1.displayInfo()
electricCar.displayInfo();
electricCar.startEngine();
electricCar.chargeBattery();
electricCar1.displayInfo();
electricCar1.startEngine();
electricCar1.chargeBattery();