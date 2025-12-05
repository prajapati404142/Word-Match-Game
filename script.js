const word = ['Apple','Banana','Mango','Peach','Grapes','Papaya','Tomato','Potato','Cucumber','Cauliflower','Cabbage'];
const message = document.getElementById('message');
const wordDisplay = document.getElementById('wordDisplay');

let targetWord='';
function changeWord(){
    document.getElementById('input-box').value='';
    message.innerHTML = '';
    targetWord = word[Math.floor(Math.random()*word.length)]; /*find random word from word array*/
    mixword(targetWord);
}
function mixword(targetWord){
    targetWord = targetWord.split('');
    textlen = targetWord.length-1;
    for(let i=0; i<=textlen;i++){
        temp = targetWord[i];
        randIndex = Math.floor(Math.random()*textlen);
        targetWord[i] = targetWord[randIndex];
        targetWord[randIndex] = temp;
    }
    wordDisplay.innerHTML = targetWord.join('').toLowerCase();
}

function matchWord(){
    let correctWord = document.getElementById('input-box').value;
    targetWord = targetWord.toLowerCase();
    if(targetWord == correctWord){
        message.innerHTML = `<font color="white">Word Match! Congratulations..🎉</font>`;
    }else{
        message.innerHTML = `<font color="red">Sorry! You Are Wrong!😞</font>`
    }
}
changeWord();