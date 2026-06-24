const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
var ALL = document.getElementById('ALL');
var WEBS = document.getElementById('WEBS');
var APPLY = document.getElementById('APPLY');
var DESGIN = document.getElementById('DESGIN');
var BIS = document.getElementById('BIS');
var items = Array.from (document.querySelectorAll(".portfolio-item"));
var themeBtn = document.getElementById("theme-toggle-button");
var html = document.documentElement;
var sun = document.getElementById("sun");
var moon = document.getElementById("moon");
var settingsBtn = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
var fontButtons = document.querySelectorAll(".font-option");
var colors = document.getElementById('theme-colors-grid');
var scrollBtn = document.getElementById("scroll-to-top");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var selects = document.querySelectorAll(".custom-select");
var options = document.querySelectorAll(".custom-option");
var phone = document.getElementById('phone');
var phoneError = document.getElementById("phone-error");

//return values

var savedFont = localStorage.getItem("font");

if (savedFont != null) {

    document.body.style.fontFamily = "'" + savedFont + "', sans-serif";

    for (var i = 0; i < fontButtons.length; i++) {

        if (fontButtons[i].dataset.font == savedFont) {

            fontButtons[i].classList.add("active");
            fontButtons[i].setAttribute("aria-checked", "true");

        }

    }

}

// nav bar active 
window.addEventListener("scroll", updateActiveNav);
function updateActiveNav() {
    var current = "";

    for (var i = 0; i < sections.length; i++) {
        var sectionTop = sections[i].offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = sections[i].getAttribute("id");
        }
    }

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");

        if (navLinks[i].getAttribute("href") === "#" + current) {
            navLinks[i].classList.add("active");
        }
    }
}

// nav and tabs

var buttons = [ALL, WEBS, APPLY, DESGIN, BIS];

function activeTab(btn){

    for(var i=0;i<buttons.length;i++){
        buttons[i].classList.remove("active-tab");
    }

    btn.classList.add("active-tab");
}

function filter(category){

    for(var i=0;i<items.length;i++){

        if(category=="all" || items[i].dataset.category==category){

            items[i].style.display="block";

            items[i].classList.remove("animate__zoomIn");
            void items[i].offsetWidth;
            items[i].classList.add("animate__animated"); 
            items[i].classList.add("animate__zoomIn");

        }else{

            items[i].style.display="none";

        }

    }

}

ALL.addEventListener("click",function(){

    activeTab(ALL);
    filter("all");

});

WEBS.addEventListener("click",function(){

    activeTab(WEBS);
    filter("web");

});

APPLY.addEventListener("click",function(){

    activeTab(APPLY);
    filter("app");

});

DESGIN.addEventListener("click",function(){

    activeTab(DESGIN);
    filter("design");

});

BIS.addEventListener("click",function(){

    activeTab(BIS);
    filter("ecommerce");

});

activeTab(ALL);
filter("all");


// dark mode 

themeBtn.addEventListener("click", function(){

    html.classList.toggle("dark");

    if(html.classList.contains("dark")){

        sun.style.display = "none";
        moon.style.display = "block";

    }else{

        sun.style.display = "block";
        moon.style.display = "none";

    }

});

//setting bar 

settingsBtn.addEventListener("click", function () {

    settingsSidebar.classList.toggle("translate-x-full");
    settingsSidebar.classList.toggle("translate-x-0");

    settingsBtn.classList.toggle("open");

});

closeBtn.addEventListener("click", function (e) {

    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");

    settingsBtn.classList.remove("open");

});

document.addEventListener("click", function (e) {

    if (
        !settingsSidebar.contains(e.target) &&
        !settingsBtn.contains(e.target)
    ) {
        settingsSidebar.classList.remove("translate-x-0");
        settingsSidebar.classList.add("translate-x-full");

        settingsBtn.classList.remove("open");
    }

});


//fonts of slider
for (var i = 0; i < fontButtons.length; i++) {

    fontButtons[i].addEventListener("click", function () {

        for (var j = 0; j < fontButtons.length; j++) {
            fontButtons[j].classList.remove("active");
            fontButtons[j].setAttribute("aria-checked", "false");
        }

        this.classList.add("active");
        this.setAttribute("aria-checked", "true");

        var font = this.dataset.font;

        if (font == "alexandria") {
            document.body.style.fontFamily = "'Alexandria', sans-serif";
        }

        if (font == "tajawal") {
            document.body.style.fontFamily = "'Tajawal', sans-serif";
        }

        if (font == "cairo") {
            document.body.style.fontFamily = "'Cairo', sans-serif";
        }

        localStorage.setItem("font", font);
    });

}

//colors 

colors.children[0].addEventListener('click', function(e) {
   document.documentElement.classList.add("#540496");
})

colors.children[1].addEventListener('click', function(e) {
    console.log('hiiiii')
   document.documentElement.style.setProperty("--primary", "#ec4899");
})


//top buttom

window.addEventListener("scroll", function () {

    if (window.scrollY >= window.innerHeight) {

        scrollBtn.classList.remove("opacity-0");
        scrollBtn.classList.remove("invisible");

        scrollBtn.classList.add("opacity-100");
        scrollBtn.classList.add("visible");

    } else {

        scrollBtn.classList.remove("opacity-100");
        scrollBtn.classList.remove("visible");

        scrollBtn.classList.add("opacity-0");
        scrollBtn.classList.add("invisible");

    }

});

scrollBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



//carousel


let currentIndex = 0;

function getCardsPerView() {

    if (window.innerWidth >= 1024) {
        return 3;
    }

    if (window.innerWidth >= 640) {
        return 2;
    }

    return 1;
}

function updateCarousel() {

    const cardsPerView = getCardsPerView();

    const maxIndex = cards.length - cardsPerView;

    if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
    }

    const move = (100 / cardsPerView) * currentIndex;

    carousel.style.transform = `translateX(${move}%)`;

    indicators.forEach((dot, i) => {

        dot.classList.remove("bg-accent");
        dot.classList.add("bg-slate-400");

        if (i === currentIndex) {

            dot.classList.remove("bg-slate-400");
            dot.classList.add("bg-accent");

        }

    });

}

nextBtn.addEventListener("click", function () {

    const maxIndex = cards.length - getCardsPerView();

    if (currentIndex < maxIndex) {

        currentIndex++;
        updateCarousel();

    }

});

prevBtn.addEventListener("click", function () {

    if (currentIndex > 0) {

        currentIndex--;
        updateCarousel();

    }

});

indicators.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        currentIndex = index;
        updateCarousel();

    });

});

window.addEventListener("resize", updateCarousel);

updateCarousel();



// form dropdown

for (var i = 0; i < selects.length; i++) {

    selects[i].addEventListener("click", function () {

        var options = this.nextElementSibling;
        var icon = this.querySelector("i");

        options.classList.toggle("hidden");
        icon.classList.toggle("rotate-180");

    });

}



for (var i = 0; i < options.length; i++) {

    options[i].addEventListener("click", function () {

        var select = this.parentElement.previousElementSibling;
        var text = select.querySelector(".selected-text");
        var icon = select.querySelector("i");

        text.innerHTML = this.innerHTML;

        this.parentElement.classList.add("hidden");
        icon.classList.remove("rotate-180");

    });

}

//phone validation

phone.addEventListener("input", function () {

    var regex = /^(?:\+20|0)?1[0125][0-9]{8}$/;

    if (phone.value == "") {

        phoneError.innerHTML = "";
        phone.style.borderColor = "";

    }
    else if (regex.test(phone.value)) {

        phoneError.innerHTML = "";
        phone.style.borderColor = "green";

    }
    else {

        phoneError.innerHTML = "رقم الهاتف غير صحيح";
        phone.style.borderColor = "red";

    }

});
