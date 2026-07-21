// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    },3000);

});

// ==============================
// ELEMENTS
// ==============================

const gift=document.getElementById("gift");
const openBtn=document.getElementById("openGift");
const surprise=document.getElementById("surprise");
const lid=document.querySelector(".lid");

const music=document.getElementById("song");
const musicBtn=document.getElementById("musicBtn");

const flame=document.querySelector(".flame");
const blowBtn=document.getElementById("blow");

// ==============================
// OPEN GIFT
// ==============================

openBtn.addEventListener("click",()=>{

    lid.style.transform="rotate(-30deg) translateY(-40px)";

    gift.style.transform="scale(1.1)";

    setTimeout(()=>{

        document.querySelector(".hero").style.display="none";

        surprise.style.display="block";

        document.querySelector(".gallery").style.display="block";

        document.querySelector(".message").style.display="flex";

        document.querySelector(".cake-section").style.display="block";

        document.querySelector(".music").style.display="block";

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    },1000);

});

// ==============================
// MUSIC
// ==============================

let playing=false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        playing=true;

        musicBtn.innerHTML="⏸ Pause Music";

    }

    else{

        music.pause();

        playing=false;

        musicBtn.innerHTML="▶ Play Music";

    }

});

// ==============================
// BLOW CANDLE
// ==============================

blowBtn.addEventListener("click",()=>{

    flame.style.display="none";

    alert("🎉 Happy Birthday! Make A Wish ❤️");

});

// ==============================
// SIMPLE CONFETTI
// ==============================

function confetti(){

    for(let i=0;i<80;i++){

        let div=document.createElement("div");

        div.style.position="fixed";

        div.style.width="8px";

        div.style.height="8px";

        div.style.background=`hsl(${Math.random()*360},100%,50%)`;

        div.style.left=Math.random()*100+"vw";

        div.style.top="-20px";

        div.style.zIndex="9999";

        div.style.borderRadius="50%";

        document.body.appendChild(div);

        let y=0;

        let speed=Math.random()*5+3;

        let x=(Math.random()-0.5)*4;

        let move=setInterval(()=>{

            y+=speed;

            div.style.top=y+"px";

            div.style.left=(parseFloat(div.style.left)+x)+"px";

            if(y>window.innerHeight){

                clearInterval(move);

                div.remove();

            }

        },20);

    }

}

openBtn.addEventListener("click",()=>{

    setTimeout(confetti,900);

});