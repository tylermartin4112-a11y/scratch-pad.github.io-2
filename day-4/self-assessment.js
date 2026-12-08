/*
Create a function called countGreaterThanFour that takes in an array of strings.
This function should return the number of strings in the input array that have
a length greater than 4. If the input array is not an array, return 0.

In your implementation, breakdown the IOCE in detail and pseudocode every step.

example output:

      countGreaterThanFour(['hello', 'world', 'we', 'are', 'strings']); // => 3
*/

function countGreaterThanFour(array){
  // Step 1: Return 0 if the input is not an array
  if (!Array.isArray(array)) {
      return 0;
    }
  
    // Step 2: Initialize counter
    let count = 0;
  
    // Step 3 & 4: Iterate and count strings with length strictly greater than 4
    for (let i = 0; i < array.length; i++) {
      if (typeof array[i] === 'string' && array[i].length > 4) {
        count++;
      }
    }
  
    // Step 5: Return the total count
    return count;
}
