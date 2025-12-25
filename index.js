let x=document.getElementById("home-el");
let y=document.getElementById("guest-el");
let count1=0;
let count=0;
function add1(){
    count +=1;
    x.textContent=count;
    
}

function add2(){
    count +=2;
    x.textContent=count;
}

function add3(){
    count +=3;
    x.textContent=count;
}

function add4(){
    count1 +=1;
    y.textContent=count1;
}

function add5(){
    count1 +=2;
    y.textContent=count1;
}

function add6(){
    count1 +=3;
    y.textContent=count1;
}

function newgame(){
    count=0;
    count1=0;
    x.textContent=0;
    y.textContent=0;
}




