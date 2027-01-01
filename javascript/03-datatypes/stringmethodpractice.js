// 1. remove the trailing space from the string using a predefined method. stringWithWhitespace are removed using trim()

let greeting = "Hello World! ";
 
console.log(greeting.trim()); // Hello World!
console.log(greeting.length); // 13 (before trim)
console.log(greeting.trim().length); // 12 (after trim)

// 2. the word loves is present in the string. includes() method simplifies the task of checking whether a string contains a specific substring, returning a boolean value
let sentence = "freeCodeCamp loves The Odin Project!";

console.log(sentence.includes("loves")); // true

// 3. know the index of the last occurrence of the word The in the string. lastindexOf() method starts the search from the end of the string.

let sentence2 = "freeCodeCamp loves The Odin Project! The Odin Project is great!";

console.log(sentence2.lastIndexOf("The")); // 37