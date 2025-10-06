function fortuneTeller(userAge, userNamename){ 
     let nameWithAge = userName + userAge;
     return nameWithAge;

}

console.log(fortuneTeller);

let userName = prompt("Enter your name:");
let userAge = prompt("Enter your age:");

if (userName.length >=7){
    alert( "Will marry late in life.");
}if(userName.length >=5){
    alert( "Will marry within a year.")
}if (userName.length >=5 && userName.length <=7){
    alert("Will encounter a once-in-a-lifetime opportunity.")
}
if (userName.startsWith("R") || userName.startsWith("r")) {
    alert("Will be rich.")
}
if (userName.startsWith("I") || userName.startsWith("i")) {
    alert("Will fall in love this week.")
}
