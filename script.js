let userName = "   Muhammad Saim   ";
let cnic = "42201-1345451-7";
let city = "karachi,lahore,bahawalpur,islamabad,multan";
let bio = "Passionate MERN Stack Developer with a strong foundation in MongoDB, Express.js, React.js, and Node.js.";



const cleanUserName = userName.trim();
console.log("1) : Clean Username : ", `"${cleanUserName}"`,"| Username Length : ", cleanUserName.length);

console.log("2) : LAST TWO DIGIT OF CNIC:",cnic.slice(-2));


const cityArr = city.split(",");    
console.log("3) : City jioned : ",cityArr.join(" | "));

console.log('4) : Bio Includes  "Developer"',bio.includes("Developer"));

console.log("5A) : UPPERCASE->",bio.toUpperCase());
console.log("5b) : lowercase->",bio.toLowerCase());


console.log("6) : word count:",bio.split("").length);


let isNameValid = (name) => {
    const n = name.trim();
    return n.length >= 3 && !/\d/.test(n)
}

let isUserNameValid = (uname) => {
    return uname.length >= 5 && uname.length <= 15 && !uname.includes(" ");
}

// console.log(isUserNameValid("umer"));
// console.log(isUserNameValid("um"));
// console.log(isUserNameValid("muhammadumar"));
// console.log(isUserNameValid("Muhammad Umar"));
// console.log(isUserNameValid("abcdefghijklmnop"));

let isPhoneNumberValid = (phone) =>{
    return /^03\d{9}$/.test(phone) && phone.length === 11;
};


let isBioValid = (bioText) =>{
    const trimmed = bioText.trim();
    const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
    return trimmed.length >= 50 && wordCount >= 10;
}


document.addEventListener("DOMContentLoaded", () =>{
    
const form = document.getElementById("signupForm");
const UserNameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

UserNameInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.toLowerCase()
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const uname = UserNameInput.value;
    const phone = document.getElementById("phone").value;
    const bioText = document.getElementById("bio").value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if(!isNameValid(fullName)){
        alert("Full Name is invalid (min 3 chars, no numbers).");
        return 
    }
if(!isUserNameValid(uname)){
    alert("Username is invalid (5–15 characters, no spaces).");
    return 
}
if(!isPhoneNumberValid(phone)){
    alert('Phone Number is invalid (must start with "03", exactly 11 digits).');
    return 
}
if(!isBioValid(bioText)){
    alert("Bio is invalid (at least 50 characters and 10 words).");
    return;
}
if(password.length < 6){
    alert("Password is invalid (at least 6 characters).");
    return;
}
if(password !== confirmPassword){
    alert("Confirm Password does not match Password.");
    return
}

alert("Signup successful!");  
form.reset();

});

})