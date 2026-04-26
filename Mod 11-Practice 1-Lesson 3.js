//Task 1: Create the Profile. Write code to create a profile array containing the
//required elements. Fill the array with data for one fictional user profile. Remember
//to include all the elements (user name, age, subscription status, user’s location,
//user’s hobbies).

let userProfile = ["James", 46, true, {city: "St. Charles"}, ["calculus", "tootin' in the Jeep"]];

//Task 2: Access and Log Profile Details. Use console.log() to access and display
//the following:
//● The user’s name.
//● The second hobby from the hobbies array.

console.log(userProfile[0]);
console.log(userProfile[4][1]); 

//Task 3: Modify the Profile. Make the following updates:
//● Update the user’s age to a new value.
//● Add a new hobby to the hobbies array.
//Task 4: Display the Updated Profile. Log the entire updated profile to verify the
//changes.

userProfile[1] = 21;
userProfile[4][2] = "reading";
console.log(userProfile);
