// ==========================================
// 1. VARIABLES, SCOPE & PERSONAL PROFILE
// ==========================================
let studentName = "Vineet";
let studentAge = 18;
{
  let studentName = "Vineet (Block)";
  var studentCity = "Mathura";
  console.log(studentName);
}
console.log(studentCity);

function showProfile() {
  document.getElementById("studentInfo").innerHTML =
    "<b>Name:</b> " + studentName + " | <b>Age:</b> " + studentAge + " | <b>City:</b> " + studentCity;
}

showProfile();

function updateCity() {
  studentCity = "Agra";
  showProfile();
}

function increaseAge() {
  studentAge = studentAge + 1;
  showProfile();
}


// ==========================================
// 2. IF / ELSE-IF (Grade Checker)
// ==========================================
function checkGrade() {
  const marks = Number(document.getElementById("marksInput").value);
  let result = "";

  if (marks >= 90) {
    result = "Grade A+";
  } else if (marks >= 80 && marks < 90) {
    result = "Grade A";
  } else if (marks >= 60 && marks < 80) {
    result = "Grade B";
  } else {
    result = "Grade C";
  }

  document.getElementById("gradeResult").innerHTML = studentName + "'s Result: " + result;
}


// ==========================================
// 3. SWITCH CASE (Calculator)
// ==========================================
function calculator() {
  let num1 = Number(document.getElementById("num1Input").value);
  let op = document.getElementById("opInput").value;
  let num2 = Number(document.getElementById("num2Input").value);
  let ans = 0;

  switch (op) {
    case "+":
      ans = num1 + num2;
      break;
    case "-":
      ans = num1 - num2;
      break;
    case "/":
      ans = num1 / num2;
      break;
    case "*":
      ans = num1 * num2;
      break;
    default:
      ans = "Invalid operator (use +, -, *, /)";
  }

  document.getElementById("calcResult").innerHTML = "Answer: " + ans;
}


// ==========================================
// 4. FOR LOOP & ARRAY REDUCE
// ==========================================
function runArray() {
  const numbers = [1, 2, 3, 4, 5];

  let e_sum = 0;
  for (let index = 0; index < numbers.length; index++) {
    if (index % 2 == 0) {
      e_sum += numbers[index];
    }
  }

  const total = numbers.reduce(function (acc, curr) {
    return acc * curr;
  }, 1);

  document.getElementById("arrayResult").innerHTML =
    "Even Index Sum: " + e_sum + " | Multiply using reduce: " + total;
}


// ==========================================
// 5. OBJECTS, CONSTRUCTOR & CLASS
// ==========================================
function showObjects() {
  const student = {
    name: "Vineet",
    age: 18
  };
  student.city = "Agra";
  student.age = 19;

  function User(name, age) {
    this.name = name;
    this.age = age;
  }
  const u1 = new User("Vineet", 18);

  class Course {
    constructor(name, course) {
      this.name = name;
      this.course = course;
    }
    display() {
      return this.name + " learns " + this.course;
    }
  }
  const c1 = new Course("Vineet", "JavaScript");

  document.getElementById("objectResult").innerHTML =
    "Object: " + student.name + " (" + student.city + ") <br>" +
    "Constructor: " + u1.name + ", Age: " + u1.age + "<br>" +
    "Class: " + c1.display();
}


// ==========================================
// 6. DOM MANIPULATION
// ==========================================
function changeColor() {
  const title = document.getElementById("title");
  title.style.color = "red";
  title.classList.add("highlight");
}

function addTask() {
  const input = document.getElementById("topicInput");
  const topic = input.value;
  if (topic !== "") {
    const list = document.getElementById("taskList");
    const li = document.createElement("li");
    li.textContent = topic;
    li.classList.add("item");
    list.appendChild(li);
    input.value = "";
  }
}