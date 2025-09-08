

class Student {
  studentName: string;
  studentAge: number;
  constructor(studentName: string, studentAge: number) {
    this.studentName = studentName;
    this.studentAge = studentAge;
  }
}

class Department extends Student {
  departmentName: string;
  constructor(studentName: string, studentAge: number, departmentName: string) {
    super(studentName, studentAge);
    this.departmentName = departmentName;
  }

  displayData() {
    console.log(`Student Name: ${this.studentName}, Age: ${this.studentAge}, Department: ${this.departmentName}`);
  }
}


class Univercity extends Department {
  univercityName: string;
  constructor(univercityName: string, studentName: string, studentAge: number, departmentName: string) {
    super(studentName, studentAge, departmentName);
    this.univercityName = univercityName;
  }

  displayData() {
    console.log(this.univercityName);
    console.log('----------');
    console.log(`Student-Name: ${this.studentName}, Age: ${this.studentAge}, Department: ${this.departmentName}`);
    console.log('---- *** -----');
  }
}

const stud1 = new Univercity("Bharathiar University","Rohit Raja", 21, "Computer Science");
const stud2 = new Univercity("Manonmaniam University","Dinesh", 20, "Maths");
const stud3 = new Univercity("Karunya University","Stephen", 19, "Biology");

stud1.displayData();
stud2.displayData();
stud3.displayData();