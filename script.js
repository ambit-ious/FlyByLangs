/* =========================
   Dark Mode
========================= */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
    }else{
        themeBtn.textContent = "🌙";
    }
});

/* =========================
   Back To Top
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* =========================
   Navbar Shadow
========================= */

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 100){

        nav.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.2)";

    }else{

        nav.style.boxShadow = "none";

    }

});

/* =========================
   Counter Animation
========================= */

const counters =
document.querySelectorAll(".stats h3");

const runCounter = () => {

    counters.forEach(counter => {

        const target =
        parseInt(counter.innerText);

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            if(count < target){

                count += speed;

                counter.innerText =
                Math.ceil(count);

                requestAnimationFrame(updateCounter);

            }else{

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const stats =
    document.querySelector("#stats");

    const statsTop =
    stats.getBoundingClientRect().top;

    if(statsTop < window.innerHeight &&
       !counterStarted){

        runCounter();

        counterStarted = true;

    }

});

/* =========================
   Scroll Reveal Animation
========================= */

const revealElements =
document.querySelectorAll(
".card,.winner,.placeholder,.stats div"
);

const reveal = () => {

    revealElements.forEach(el => {

        const position =
        el.getBoundingClientRect().top;

        const screenHeight =
        window.innerHeight;

        if(position < screenHeight - 100){

            el.style.opacity = "1";
            el.style.transform =
            "translateY(0)";

        }

    });

};

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
    "translateY(50px)";

    el.style.transition =
    "all .8s ease";

});

window.addEventListener("scroll", reveal);

reveal();

/* =========================
   Active Navigation Link
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){

            link.classList.add("active");

        }

    });

});

/* =========================
   Hero Typing Effect
========================= */

const heroTitle =
document.querySelector(".hero h1");

const originalText =
heroTitle.textContent;

heroTitle.textContent = "";

let index = 0;

function typeWriter(){

    if(index < originalText.length){

        heroTitle.textContent +=
        originalText.charAt(index);

        index++;

        setTimeout(typeWriter,100);
    }

}

window.onload = () => {

    setTimeout(typeWriter,500);

};

/* =========================
   Welcome Console Message
========================= */

console.log(
"%cCompetition Website Ready 🚀",
"color:gold;font-size:20px;font-weight:bold;"
);
const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.getElementById("navLinks");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});