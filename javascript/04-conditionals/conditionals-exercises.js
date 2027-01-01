// Ex 1: Elseif
let a = 5;
 
if (a > 3) {
  console.log("a is greater than 3");
} else {
  console.log("a is less than or equal to 3");
}

// Ex 2: Conditional Statements
let x = 5;
 
if (x > 10) {
  console.log("Red");
} else if (x > 5) {
  console.log("Blue");
} else {
  console.log("Green");
}

// Ex 3: Logical Operators

let isPremium = false;
let membershipDuration = 15;
let isBlocked = false;

if (isPremium && membershipDuration > 12 && !isBlocked) {
  console.log("Welcome!");
}
 
if (isPremium || (membershipDuration > 12 && !isBlocked)) {
  console.log("Welcome!");
}
 
if ((isPremium || membershipDuration > 12) && !isBlocked) {
  console.log("Welcome!");
}
 
if (!isPremium || membershipDuration <= 12 || isBlocked) {
  console.log("Welcome!");
}

// Ex 4: Switch Statements

let day = "Tuesday";
let activity;
 
switch (day) {
  case "Monday":
    activity = "Go to the gym";
    break;
  case "Tuesday":
    activity = "Attend coding meetup";
    break;
  case "Wednesday":
    activity = "Watch a movie";
    break;
  case "Thursday":
    activity = "Visit a museum";
    break;
  case "Friday":
    activity = "Dinner with friends";
    break;
  case "Saturday":
    activity = "Hiking in the mountains";
    break;
  case "Sunday":
    activity = "Rest at home";
    break;
  default:
    activity = "Undefined day";
}
console.log(activity);