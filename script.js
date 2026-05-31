const message = `
Aujourd'hui ce n'est pas un jour comme les autres.

C'est le jour où une personne spéciale est née.

Même si nos chemins se sont séparés,
je n'ai jamais oublié les beaux souvenirs.

Je voulais simplement te souhaiter
un très joyeux anniversaire.

Que tes 19 ans soient remplis de bonheur,
de réussite et de beaux moments.

Prends soin de toi Amina ❤️
`;

function openGift(){

document.getElementById("giftBox").style.display="none";
document.getElementById("content").style.display="block";

document.getElementById("music").play();

let i=0;
let speed=50;

function typeWriter(){
if(i < message.length){
document.getElementById("text").innerHTML += message.charAt(i);
i++;
setTimeout(typeWriter,speed);
}else{
document.getElementById("finalBtn").style.display="inline-block";
}
}

typeWriter();
}

function showFinalMessage(){

document.getElementById("finalMessage").innerHTML=`
✨ 19 Years of Beauty ✨ <br><br>

Some people leave memories
that time can never erase. ❤️<br><br>

Je ne sais pas ce que l'avenir nous réserve,
mais je te souhaite sincèrement le meilleur.

Happy Birthday Amina 🎂❤️
`;
}

/* Stars */

for(let i=0;i<200;i++){

let star=document.createElement("div");
star.classList.add("star");

let size=Math.random()*3;

star.style.width=size+"px";
star.style.height=size+"px";

star.style.left=Math.random()*100+"%";
star.style.top=Math.random()*100+"%";

star.style.animationDuration=
(Math.random()*3+2)+"s";

document.getElementById("stars")
.appendChild(star);
}