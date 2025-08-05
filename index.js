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

// Count each flavor
function trackFlavorCounts(userInputArray) {
  const flavorCounts = {};

  for (let i = 0; i < userInputArray.length; i++) {
    const flavor = userInputArray[i].trim();
    if (flavorCounts[flavor]) {
      flavorCounts[flavor] += 1;
    } else {
      flavorCounts[flavor] = 1;
    }
  }

  return flavorCounts;
}

// 4. Get the result and log it
const result = trackFlavorCounts(userInputArray);
console.log(result);
