// ==========================
// CAELO PREMIUM SCRIPT
// ==========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

    // ==========================
    // INIT ICONS
    // ==========================

    lucide.createIcons();

    // ==========================
    // EMAILJS INIT
    // ==========================

    emailjs.init({

        publicKey:
        "FcKhLa5jjEhSk7VHh"

    });

    // ==========================
    // CHANGING WORD ANIMATION
    // ==========================

    const words = [

        "Creators",
        "Founders",
        "Professionals",
        "Personal Brands"

    ];

    let currentIndex = 0;

    const changingWord =
    document.querySelector(
        ".changing-word"
    );

    function changeWord(){

        if(!changingWord)
        return;

        changingWord.style.opacity =
        "0";

        changingWord.style.filter =
        "blur(8px)";

        changingWord.style.transform =
        "translateY(12px)";

        setTimeout(() => {

            currentIndex =
            (
                currentIndex + 1
            ) % words.length;

            changingWord.textContent =
            words[currentIndex];

            changingWord.style.opacity =
            "1";

            changingWord.style.filter =
            "blur(0px)";

            changingWord.style.transform =
            "translateY(0px)";

        },350);
    }

    setInterval(
        changeWord,
        2500
    );

    // ==========================
    // NAVBAR SCROLL EFFECT
    // ==========================

    const navbar =
    document.querySelector(
        ".navbar"
    );

    window.addEventListener(
        "scroll",
        () => {

        if(window.scrollY > 40){

            navbar.style.background =
            "rgba(255,255,255,.92)";

            navbar.style.boxShadow =
            "0 12px 40px rgba(0,0,0,.08)";

        }else{

            navbar.style.background =
            "rgba(255,255,255,.72)";

            navbar.style.boxShadow =
            "none";
        }
    });

    // ==========================
    // MOBILE MENU
    // ==========================

    const menuBtn =
    document.querySelector(
        ".menu-btn"
    );

    const mobileMenu =
    document.querySelector(
        ".mobile-menu"
    );

    let isMenuOpen =
    false;

    if(menuBtn){

        menuBtn.addEventListener(
            "click",
            () => {

            isMenuOpen =
            !isMenuOpen;

            mobileMenu.style.opacity =
            isMenuOpen ? "1" : "0";

            mobileMenu.style.pointerEvents =
            isMenuOpen ? "all" : "none";

            mobileMenu.style.transform =
            isMenuOpen
            ? "translateX(-50%) translateY(0px)"
            : "translateX(-50%) translateY(-20px)";
            });
    }

    // ==========================
    // SCROLL REVEAL
    // ==========================

    const revealItems =
    document.querySelectorAll(

    ".service-card, .work-card, .why-card, .stat-card, .section-head, .contact-form"

    );

    revealItems.forEach(
        (item) => {

        item.style.opacity =
        "0";

        item.style.transform =
        "translateY(70px)";

        item.style.transition =
        "all .8s cubic-bezier(.2,.8,.2,1)";
    });

    const observer =
    new IntersectionObserver(

        (entries) => {

        entries.forEach(
            (entry) => {

            if(
                entry.isIntersecting
            ){

                entry.target.style.opacity =
                "1";

                entry.target.style.transform =
                "translateY(0px)";
            }
        });

    },{
        threshold:0.12
    });

    revealItems.forEach(
        (item) => {

        observer.observe(item);
    });

    // ==========================
    // HERO ORB PARALLAX
    // ==========================

    const orb =
    document.querySelector(
        ".premium-orb"
    );

    document.addEventListener(
        "mousemove",
        (e) => {

        if(
            !orb ||
            window.innerWidth < 1000
        ) return;

        const x =
        (
            window.innerWidth / 2
            - e.clientX
        ) / 45;

        const y =
        (
            window.innerHeight / 2
            - e.clientY
        ) / 45;

        orb.style.transform =
        `translate(${x}px, ${y}px)`;
    });

    // ==========================
    // CONTACT FORM EMAIL
    // ==========================

    const form =
    document.querySelector(
        ".contact-form"
    );

    if(form){

        form.addEventListener(
            "submit",
            async function(e){

            e.preventDefault();

            const submitBtn =
            document.querySelector(
                ".submit-btn"
            );

            submitBtn.innerHTML =
            "Sending...";

            submitBtn.disabled =
            true;

            const templateParams = {

                from_name:
                document.getElementById(
                "name"
                ).value,

                from_email:
                document.getElementById(
                "email"
                ).value,

                phone:
                document.getElementById(
                "phone"
                ).value,

                message:
                document.getElementById(
                "message"
                ).value
            };

            try{

                await emailjs.send(

                    "service_foe104m",
                    "template_3fuifwf",
                    templateParams

                );

                // SUCCESS

                form.reset();

                submitBtn.innerHTML =
                "✓ Sent Successfully";

                submitBtn.style.background =
                "#22c55e";

                // THANK YOU MESSAGE

                alert(
                    "Thank you for contacting CAELO. We will get back to you shortly."
                );

                setTimeout(() => {

                    submitBtn.innerHTML =
                    "Enquire Now";

                    submitBtn.style.background =
                    "#111";

                    submitBtn.disabled =
                    false;

                },3000);

            }catch(error){

                console.error(
                    "Email Error:",
                    error
                );

                submitBtn.innerHTML =
                "Try Again";

                submitBtn.disabled =
                false;

                submitBtn.style.background =
                "#ef4444";

                alert(
                    "Failed to send enquiry. Please try again."
                );
            }

        });
    }

});
// ==========================
// VIDEO OPTIMIZATION
// ==========================

const videos =
document.querySelectorAll(
    ".work-video"
);

const videoObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(
(entry)=>{

const video =
entry.target;

if(
    entry.isIntersecting
){

    video.play();

}else{

    video.pause();
}

});

},{
    threshold:0.35
});

videos.forEach(
(video)=>{

videoObserver.observe(
    video
);
});