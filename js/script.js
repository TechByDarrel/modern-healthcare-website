// ==============================
// Mobile Navigation
// ==============================

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if(navToggle && navMenu){

    navToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon = navToggle.querySelector("i");

        if(icon){

            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");

        }

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            const icon = navToggle.querySelector("i");

            if(icon){

                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");

            }

        });

    });

}

// ==============================
// FAQ Accordion
// ==============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});
// ==============================
// Scroll Reveal
// ==============================

const reveals = document.querySelectorAll("section");

window.addEventListener("scroll", revealSections);

revealSections();

function revealSections(){

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        const trigger = window.innerHeight - 120;

        if(top < trigger){

            section.classList.add("active");

        }

    });

}

reveals.forEach(section=>{

    section.classList.add("reveal");

});
// ==============================
// Active Navigation
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.clientHeight;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});
