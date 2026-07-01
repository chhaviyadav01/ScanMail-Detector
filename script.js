function scan() {

let text =
document.getElementById("mail").value;

if (!text) {

alert("Paste email");

return;

}

text =
text.toLowerCase();

let score = 0;

let reasons = [];

let words = [

"urgent",
"otp",
"bank",
"click",
"verify"

];

for(

let i=0;

i<words.length;

i++

){

if(

text.includes(
words[i]
)

){

score += 20;

reasons.push(
words[i]
);

}

}

if(

text.includes(
"http://"
)

){

score += 20;

reasons.push(
"unsafe link"
);

}

let result =
document.getElementById(
"result"
);

if(score>=50){

result.innerHTML=

"🔴 HIGH RISK <br><br>" +

reasons.join("<br>");

}

else{

result.innerHTML=

"🟢 LOW RISK";

}

function scan(){
alert("working");
}
}