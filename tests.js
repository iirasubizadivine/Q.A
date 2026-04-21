function isValidPassword(password) { 
 return password.length >= 6; 
}

function containsWord(sentence, word) { 
 return sentence.includes(word); 
} 

function addItem(arr, item) { 
 arr.push(item); 
 return arr; 
}

// isValidPassword Tests
console.assert(isValidPassword("password123") === true);
console.assert(isValidPassword("123") === false);
console.assert(isValidPassword("123456") === true);
console.assert(isValidPassword("") === false);
console.assert(isValidPassword("      ") === true);

// containsWord Tests
const text = "The quick brown fox";
console.assert(containsWord(text, "quick") === true);
console.assert(containsWord(text, "lazy") === false);
console.assert(containsWord(text, "The") === true);
console.assert(containsWord(text, "QUICK") === false);
console.assert(containsWord(text, "") === true);

// addItem Tests
console.assert(addItem([1, 2], 3).length === 3);
console.assert(addItem([], "A")[0] === "A");
console.assert(addItem(["apple"], "apple").length === 2);
console.assert(typeof addItem([1, 2], { id: 3 })[2] === "object");
console.assert(addItem([1, 2], null)[2] === null);

console.log("Tests finished execution.");
