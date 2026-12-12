/* SCROLL ANIMATION */

const hiddenElements =
document.querySelectorAll(
".welcome-section, .highlight-section, .quality-section, .history-section, .why-gist-grid"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");
        }
    });

});

hiddenElements.forEach(el => {

    observer.observe(el);

});


/* BACK TO TOP */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";
    }
});


topBtn.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});