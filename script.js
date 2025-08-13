// Prompt for user input (string)
let userName = prompt("Enter your name:");
let animal = prompt("Name an animal:");
let adjective = prompt("Give an adjective:");
let verb = prompt("Enter a verb:");
let number = Number(prompt("Pick a number:"));

// Create other variables
let doubleNumber = number * 2; // expression
let isMagical = true; // boolean

// Create the story
let story = "One day, " + userName + " found a " + adjective + " " + animal + 
            " that could " + verb + ". " + 
            "They spent " + number + " hours together, but it felt like " + doubleNumber + 
            " because the adventure was so magical. Is it a magical story? " + isMagical + "!";

// Output the story
console.log(story);
