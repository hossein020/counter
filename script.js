const countNum = document.getElementById('number');
const increaseBTN = document.getElementById('increase');
const resetBTN = document.getElementById('reset');
const decreaseBTN = document.getElementById('decrease');

let newNum ;

increaseBTN.addEventListener('click' , function(){
    newNum = Number(countNum.innerHTML) + 1;
    countNum.innerHTML = newNum
});

decreaseBTN.addEventListener('click' , function(){
    newNum = Number(countNum.innerHTML) - 1;
    countNum.innerHTML = newNum
});

resetBTN.addEventListener('click' , function(){
    countNum.innerHTML = 0
});
