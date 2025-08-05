function flavorArray(flavors) {}

// === READ BUT DO NOT EDIT THE CODE BELOW ===

// Prompt the user for input
const userInputString = prompt(
  "Enter your froyo flavors, separated by commas.",
  "vanilla, chocolate, strawberry"
);

// Convert the string to an array
const userInputArray = userInputString.split(",");

// Function to log how many flavors were entered
function describeInputCount() {
  console.log(`You have entered ${userInputArray.length} flavors.`);
}

// Function to list each flavor on its own line
function describeInputList() {
  for (let i = 0; i < userInputArray.length; i++) {
    console.log(userInputArray[i].trim());
  }
}

// Run both functions
describeInputCount();
describeInputList();
