class Student {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class Bootcamp {
  constructor(name, level, students = []) {
    this.name = name;
    this.level = level;
    this.students = students;
  }
  registerStudent(studentToRegister) {
    if (
      !studentToRegister ||
      !studentToRegister.name ||
      !studentToRegister.email
    ) {
      console.error("Invalid name or email.");
      return false;
    } else {
      this.students.find(
        (student) => student.email === studentToRegister.email,
      );
      if (
        this.students.find(
          (student) => student.email === studentToRegister.email,
        )
      ) {
        console.warn(
          `The student with email "${studentToRegister.email}" is already registered.`,
        );
        return false;
      } else {
        this.students.push(
          new Student(studentToRegister.name, studentToRegister.email),
        );
        console.log(
          `Registering  "${studentToRegister.name}" to the "${this.name}" bootcamp.`,
        );
        return true;
      }
    }
  }

  listStudents() {
    if (this.students.length === 0) {
      console.log(`No students are registered to the ${this.name} bootcamp.`);
      return false;
    } else {
      console.log(`The students registered in ${this.name} are:`);
      this.students.forEach((student) => {
        console.log(`Name: ${student.name}, Email: ${student.email}`);
      });
      return true;
    }
  }
}

//Testing the Student class
testStudent = new Student("Bugs Bunny", "bugs@bunny.com");
console.log(testStudent);
if (
  testStudent.name === "Bugs Bunny" &&
  testStudent.email === "bugs@bunny.com"
) {
  console.log("TASK 1: PASS");
}

//Testing the Bootcamp class
reactBootcamp = new Bootcamp("React", "Advanced");
console.log(reactBootcamp);
if (
  reactBootcamp.name === "React" &&
  reactBootcamp.level === "Advanced" &&
  Array.isArray(reactBootcamp.students) &&
  reactBootcamp.students.length === 0
) {
  console.log("TASK 2: PASS");
}

//Testing the registerStudent method
//const runTest = (bootcamp, student) => {
//  const attemptOne = bootcamp.registerStudent(student);
//  const attemptTwo = bootcamp.registerStudent(student);
//  const attemptThree = bootcamp.registerStudent(new Student("Babs Bunny"));
//  if (attemptOne && !attemptTwo && !attemptThree) {
//    console.log("TASK 3: PASS");
//  }
//};
//runTest(reactBootcamp, testStudent);
const runTest = (bootcamp, student) => {
  const attemptOne = bootcamp.registerStudent(student);
  const attemptTwo = bootcamp.registerStudent(student);
  const attemptThree = bootcamp.registerStudent(new Student("Babs Bunny"));

  if (attemptOne && !attemptTwo && !attemptThree) {
    console.log("TASK 3: PASS");
  }

  //Testing the listStudents method

  bootcamp.registerStudent(new Student("Babs Bunny", "babs@bunny.com"));
  if (bootcamp.listStudents()) {
    console.log("TASK 4: PASS 1/2");
  }
  bootcamp.students = [];
  if (!bootcamp.listStudents()) {
    console.log("TASK 4: PASS 2/2");
  }
};

//call the runTest function with the reactBootcamp and testStudent
runTest(reactBootcamp, testStudent);
