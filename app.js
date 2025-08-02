// Task no 1
var studentNames = [];
console.log("studentNames")

//Task no 2
var studentNames = new Array();
console.log("studentNames")

// Task no 3
var stringArray = ["Ali", "Sara", "Ahmed"];
console.log("String Array")

// Task no 4
var numberArray = [10, 20, 30, 40];
console.log("Number Array")


// Task no 5
var booleanArray = [true, false, true];
console.log("Boolean Array")

// Task no 6
var mixedArray = ["Ali", 25, true, null];
console.log("Mixed Array")

// Task no 7
var educationQualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];

document.write("<h2>Education Qualifications in Pakistan:</h2>");
document.write("<ul>");
for (var i = 0; i < educationQualifications.length; i++) {
    document.write("<li>" + educationQualifications[i] + "</li>");
}
document.write("</ul>");


// Task no 8
var studentNames = ["Ali", "Sara", "Ahmed"];
var studentScores = [420, 380, 450];
var totalMarks = 500;

for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;
    alert(
        "Score of " + studentNames[i] + " is " + studentScores[i] +
        ". Percentage: " + percentage.toFixed(2) + "%<br>"
    );
}


// Task no 9
var colors = ["Red", "Green", "Blue"];
console.log("<br>Initial Colors: " + colors.join(", ") + "<br>");

// a. Add color at beginning
var colorToAddBeginning = prompt("Which color do you want to add to the beginning?");
colors.unshift(colorToAddBeginning);
console.log("After adding at beginning: " + colors.join(", ") + "<br>");

// b. Add color at end
var colorToAddEnd = prompt("Which color do you want to add to the end?");
colors.push(colorToAddEnd);
console.log("After adding at end: " + colors.join(", ") + "<br>");

// c. Add two colors at beginning
colors.unshift("Pink", "Orange");
console.log("After adding two more at beginning: " + colors.join(", ") + "<br>");

// d. Delete first color
colors.shift();
console.log("After deleting first color: " + colors.join(", ") + "<br>");

// e. Delete last color
colors.pop();
console.log("After deleting last color: " + colors.join(", ") + "<br>");

// f. Add color at user-defined index
var indexToAdd = +prompt("At which index do you want to add a color?");
var colorName = prompt("Enter the color name to add:");
colors.splice(indexToAdd, 0, colorName);
console.log("After adding color at index " + indexToAdd + ": " + colors.join(", ") + "<br>");

// g. Delete colors at user-defined index and count
var indexToDelete = +prompt("At which index do you want to delete color(s)?");
var deleteCount = +prompt("How many colors do you want to delete?");
colors.splice(indexToDelete, deleteCount);
console.log("After deleting " + deleteCount + " color(s) from index " + indexToDelete + ": " + colors.join(", ") + "<br>");


// Task no 10
var scores = [320, 230, 480, 120];
document.write("Scores of Students: " + scores.join(", ") + "<br>");
scores.sort(function(a, b) {
  return a - b;
});
console.log("Ordered Scores of Students: " + scores.join(", ") + "<br>");


// Task no 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(2, 5);  // Copies Islamabad, Quetta, Peshawar
console.log("Cities List: " + cities.join(", ") + "<br>");
console.log("Selected Cities List: " + selectedCities.join(", ") + "<br>");


// Task no 12
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join("");
console.log("Array: " + arr.join(" | ") + "<br>");
console.log("String: " + singleString + "<br>");


// Task no 13
var fifoArray = [];
fifoArray.push("Keyboard");
fifoArray.push("Mouse");
fifoArray.push("Printer");
fifoArray.push("Monitor");

console.log("FIFO (First In First Out):");

// Task no 14
  var lifoArray = [];
lifoArray.push("Keyboard");
lifoArray.push("Mouse");
lifoArray.push("Printer");
lifoArray.push("Monitor");

console.log("LIFO (Last In First Out):");


// Task no 15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<h3>Phone Manufacturers Dropdown:</h3>");
document.write("<select>");
for (var i = 0; i < manufacturers.length; i++) {
  document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>");







