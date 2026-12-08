




// TASK 1: CREATE AN ARRAY OF 5 STUDENTS

let students = ["Mutiat", "John", "Mary", "David", "Sarah"];

console.log("Original students:", students);


// TASK 2: ADD A NAME USING PUSH()

students.push("Daniel");

console.log("After adding Daniel:", students);


// TASK 3: REMOVE THE FIRST NAME USING SHIFT()

students.shift();

console.log("After removing the first student:", students);


// TASK 4: PRINT EVERY NAME USING FOR LOOP

console.log("List of students:");

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}


// TASK 5:   ARRAY OF SCORES

let scores = [45, 78, 90, 62, 55];

console.log("Original scores:", scores);


// TASK 6: FILTER TO GET SCORES OF 50 OR MORE

let passedScores = scores.filter(function(score) {
    return score >= 50;
});

console.log("Scores of 50 or more:", passedScores);


// TASK 7: USE MAP TO ADD 5 BONUS MARKS

let bonusScores = scores.map(function(score) {
    return score + 5;
});

console.log("Scores after adding 5 bonus marks:", bonusScores);


// TASK 8: FIND THE AVERAGE USING A LOOP

let total = 0;

for (let i = 0; i < bonusScores.length; i++) {
    total += bonusScores[i];
}

let average = total / bonusScores.length;

console.log("Total score:", total);
console.log("Average score after bonus:", average);
