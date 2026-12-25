
/* =================================
   1. SELECT ELEMENTS
================================= */

const snowContainer = document.getElementById("snow-container");
const surpriseButton = document.getElementById("surprise-btn");
const giftBox = document.getElementById("gift-box");
const giftMessage = document.getElementById("gift-message");
const surpriseSection = document.getElementById("surprise");


/* =================================
   2. SNOWFALL ANIMATION
================================= */

const createSnowflake = function () {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent = Math.random() > 0.5 ? "❄" : "•";

    const size = Math.random() * 12 + 5;
    const duration = Math.random() * 10 + 7;
    const left = Math.random() * 100;

    snowflake.style.left = left + "%";
    snowflake.style.fontSize = size + "px";
    snowflake.style.animationDuration = duration + "s";
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;

    snowContainer.appendChild(snowflake);

    setTimeout(function () {
        snowflake.remove();
    }, duration * 1000);
};


for (let i = 0; i < 100; i++) {

    setTimeout(function () {
        createSnowflake();
    }, i * 100);

}


setInterval(function () {

    createSnowflake();

}, 150);


/* =================================
   3. SURPRISE BUTTON
================================= */

surpriseButton.addEventListener("click", function () {

    surpriseSection.scrollIntoView({
        behavior: "smooth"
    });

});


/* =================================
   4. GIFT OPENING ANIMATION
================================= */

let giftOpened = false;

giftBox.addEventListener("click", function () {

    if (giftOpened) {
        return;
    }

    giftOpened = true;

    giftBox.style.transform = "scale(1.5) rotate(20deg)";

    giftBox.textContent = "🎉";

    giftMessage.innerHTML =
        "🎄 Merry Christmas, Stephens' Family! ❤️<br><br>" +
        "May your family always be surrounded by love, " +
        "joy, peace and happiness.<br><br>" +
        "Wishing you a magical Christmas! ✨";

    createCelebration();

});


/* =================================
   5. CELEBRATION EFFECT
================================= */

const createCelebration = function () {

    const emojis = ["✨", "🎄", "🎁", "⭐", "❤️", "❄️"];

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.fontSize =
            Math.random() * 20 + 15 + "px";

        particle.style.zIndex = "200";
        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        const animation = particle.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(110vh) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: Math.random() * 2000 + 2500,
                easing: "linear"
            }
        );

        animation.onfinish = function () {
            particle.remove();
        };

    }

};


/* =================================
   6. REVEAL ANIMATIONS
================================= */

const revealElements = document.querySelectorAll(
    ".surprise-section, .gallery-section, .final-content"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(function (element) {

    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition = "all 1s ease";

    observer.observe(element);

});


/* =================================
   7. CHRISTMAS CONSOLE MESSAGE
================================= */

console.log(
    "🎄 Merry Christmas, Stephens' Family! ❤️"
);

console.log(
    "Made with love by NAVAZ ✨"
);


/* =================================
   8. CHRISTMAS BACKGROUND MUSIC
================================= */

const music = document.getElementById("christmas-music");

if (music) {

    music.volume = 0.5;

    function playChristmasMusic() {

        music.play().then(function () {
            console.log("Christmas music started!");
        }).catch(function (error) {
            console.log("Music playback failed:", error);
        });

    }

    document.addEventListener("click", playChristmasMusic, {
        once: true
    });

} else {

    console.error("Audio element not found!");

}
