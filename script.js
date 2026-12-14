
// =====================================
// MOVE WITH US - MAIN JAVASCRIPT
// =====================================


// 1. COPYRIGHT YEAR

document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
});


// 2. ACCESSIBILITY SETTINGS

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// 3. MOBILE NAVIGATION

const navbar = document.querySelector(".navbar");
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("site-navigation");

function closeMenu() {
    if (!navbar || !menuToggle || !navigation) return;

    navbar.classList.remove("menu-open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

function openMenu() {
    if (!navbar || !menuToggle || !navigation) return;

    navbar.classList.add("menu-open");
    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
}

if (navbar && menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.contains("menu-open")
            ? closeMenu()
            : openMenu();
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (
            navbar.classList.contains("menu-open") &&
            !navbar.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) closeMenu();
    });
}


// 4. PAGE FADE TRANSITIONS

document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", function(event) {
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0 ||
            this.target === "_blank"
        ) {
            return;
        }

        const destination = new URL(this.href, window.location.href);

        if (
            destination.origin !== window.location.origin ||
            destination.pathname === window.location.pathname
        ) {
            return;
        }

        event.preventDefault();

        if (reduceMotion) {
            window.location.href = destination.href;
            return;
        }

        document.body.classList.add("page-leave");

        setTimeout(() => {
            window.location.href = destination.href;
        }, 250);
    });
});


// 5. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => {
        element.classList.add("show");
    });
}


// 6. EXERCISE INFORMATION

const exercises = {
    squat: {
        name: "Bodyweight Squats",
        category: "STRENGTH TRAINING",
        image: "https://fitnessvolt.com/wp-content/uploads/2025/05/bodyweight-squats-endurance-challenge.jpg.webp",
        description: "Bodyweight squats are a simple lower-body exercise that works the legs and glute muscles. They can be done at home without special equipment.",
        duration: "2–3 sets",
        level: "Beginner",
        equipment: "No equipment",
        steps: [
            "Stand with your feet about shoulder-width apart.",
            "Keep your chest lifted and your back in a comfortable neutral position.",
            "Bend your knees and hips as if sitting on a chair.",
            "Lower only as far as feels comfortable.",
            "Press through your feet to return to standing."
        ],
        tips: [
            "Keep your feet firmly on the floor.",
            "Move slowly and with control.",
            "Avoid forcing a deep squat.",
            "Use a chair behind you for support if needed."
        ],
        safety: "Stop if you feel pain, dizziness, or unusual discomfort. Adjust the movement to your ability."
    },

    wallpushup: {
        name: "Wall Push-ups",
        category: "STRENGTH TRAINING",
        image: "https://images.pexels.com/photos/4720311/pexels-photo-4720311.jpeg?cs=tinysrgb&dpr=1&w=500",
        description: "Wall push-ups are a beginner-friendly upper-body exercise that uses a wall for support.",
        duration: "2–3 sets",
        level: "Beginner",
        equipment: "A sturdy wall",
        steps: [
            "Stand facing a sturdy wall.",
            "Place your palms on the wall around shoulder height.",
            "Take a small step backward.",
            "Bend your elbows and bring your chest gently toward the wall.",
            "Push through your hands to return to the starting position."
        ],
        tips: [
            "Keep your body in a straight line.",
            "Move slowly.",
            "Keep your hands comfortably apart.",
            "Choose a distance from the wall that feels manageable."
        ],
        safety: "Make sure the floor is not slippery and the wall is stable."
    },

    glute: {
        name: "Glute Bridges",
        category: "STRENGTH TRAINING",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS12yDGYHsSXK5ogsqdqq_pnkIjyH5nTGqC1ZzcCdZgpw&s=10",
        description: "Glute bridges are a floor exercise that works the glute muscles and supports lower-body strength.",
        duration: "2–3 sets",
        level: "Beginner",
        equipment: "Exercise mat",
        steps: [
            "Lie on your back with your knees bent.",
            "Place your feet flat on the floor.",
            "Rest your arms beside your body.",
            "Gently lift your hips while keeping your shoulders on the floor.",
            "Lower your hips slowly."
        ],
        tips: [
            "Keep your movement controlled.",
            "Avoid arching your lower back.",
            "Use a comfortable range of motion."
        ],
        safety: "Use a comfortable surface and stop if you experience discomfort."
    },

    lunges: {
        name: "Forward Lunges",
        category: "STRENGTH TRAINING",
        image: "https://ik.imagekit.io/02fmeo4exvw/fit-life/2018/03/2018-03-14-lunge-variations-standard.jpg",
        description: "Forward lunges are a lower-body movement that helps develop balance and leg strength.",
        duration: "2 sets",
        level: "Beginner",
        equipment: "No equipment",
        steps: [
            "Stand upright with your feet comfortably apart.",
            "Take one step forward.",
            "Bend both knees slightly while keeping your balance.",
            "Push through your front foot to return to standing.",
            "Repeat on the other side."
        ],
        tips: [
            "Take a comfortable step.",
            "Use a wall or chair for balance if needed.",
            "Keep your upper body upright."
        ],
        safety: "Do not force your knees into an uncomfortable position."
    },

    tree: {
        name: "Tree Pose",
        category: "YOGA",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTX_xxPag_du12h42pRSHluz1rBp0hpI1ombOI9rB2iw&s=10",
        description: "Tree Pose is a standing yoga pose that encourages balance, focus, and body awareness.",
        duration: "Hold comfortably",
        level: "Beginner",
        equipment: "Yoga mat (optional)",
        steps: [
            "Stand tall with both feet on the floor.",
            "Shift your weight gently onto one foot.",
            "Place the other foot against your ankle or lower leg.",
            "Bring your hands together in front of your chest if comfortable.",
            "Breathe steadily, then switch sides."
        ],
        tips: [
            "Use a wall for balance.",
            "Keep your standing knee relaxed.",
            "Look at one steady point."
        ],
        safety: "Do not place your foot directly against the side of your knee. Choose a position that feels stable."
    },

    child: {
        name: "Child's Pose",
        category: "YOGA",
        image: "https://assets.clevelandclinic.org/transform/96ab9701-06c2-4942-acf7-fa150eb7b1a2/yoga-childs-pose-1354213608",
        description: "Child's Pose is a gentle resting yoga position that can help you relax and slow your breathing.",
        duration: "Hold comfortably",
        level: "Beginner",
        equipment: "Yoga mat",
        steps: [
            "Begin on your hands and knees.",
            "Gently move your hips toward your heels.",
            "Rest your arms forward or beside your body.",
            "Allow your head to rest comfortably.",
            "Breathe slowly and return when ready."
        ],
        tips: [
            "Place a cushion under your knees if needed.",
            "Keep your breathing natural.",
            "Do not force your hips toward your heels."
        ],
        safety: "Use a comfortable range of motion. Skip the pose if it causes pain."
    },

    catcow: {
        name: "Cat-Cow Stretch",
        category: "YOGA",
        image: "https://cdn.mos.cms.futurecdn.net/3xL7Wra4BgJUkabNaK7tDo.jpg",
        description: "Cat-Cow is a gentle movement between two positions that helps bring awareness to the spine.",
        duration: "5–8 slow rounds",
        level: "Beginner",
        equipment: "Yoga mat",
        steps: [
            "Start on your hands and knees.",
            "As you breathe in, gently lift your chest and look slightly forward.",
            "As you breathe out, gently round your back.",
            "Move slowly between the two positions.",
            "Return to a neutral position."
        ],
        tips: [
            "Keep your hands under your shoulders.",
            "Avoid forcing your neck.",
            "Coordinate the movement with comfortable breathing."
        ],
        safety: "Keep the movement gentle and avoid any painful range."
    },

    mountain: {
        name: "Mountain Pose",
        category: "YOGA",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFzJtIH9bFEeQEdKqeY9p67FL3l_eVl6aeyFzVF9oU1w&s=10",
        description: "Mountain Pose is a basic standing yoga position that encourages posture and steady breathing.",
        duration: "30–60 seconds",
        level: "Beginner",
        equipment: "No equipment",
        steps: [
            "Stand with your feet comfortably apart.",
            "Let your arms rest beside your body.",
            "Relax your shoulders.",
            "Look straight ahead.",
            "Breathe slowly while maintaining a comfortable stance."
        ],
        tips: [
            "Keep your knees relaxed.",
            "Distribute your weight comfortably.",
            "Avoid holding your breath."
        ],
        safety: "Stand near a support if you need help with balance."
    },

    briskwalk: {
        name: "Brisk Walking",
        category: "WALKING",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMVTX7eYWCpBKiLYzlNND9byXe_rwaSvUXhJ0gbPW6m44qh40SmxNRRug&s=10",
        description: "Brisk walking is a simple way to stay active. Walk at a pace that makes you breathe a little faster while still allowing you to talk.",
        duration: "10–30 minutes",
        level: "Beginner",
        equipment: "Comfortable shoes",
        steps: [
            "Choose a safe and comfortable walking route.",
            "Start with an easy pace.",
            "Gradually increase your pace if comfortable.",
            "Keep your shoulders relaxed.",
            "Slow down before finishing."
        ],
        tips: [
            "Wear comfortable shoes.",
            "Bring water.",
            "Choose a safe route.",
            "Adjust the duration to your energy level."
        ],
        safety: "Be aware of traffic, weather, and your surroundings. Walk with someone when appropriate."
    },

    naturewalk: {
        name: "Nature Walking",
        category: "WALKING",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
        description: "Nature walking combines light physical activity with time outdoors in a park or other safe natural area.",
        duration: "15–30 minutes",
        level: "Beginner",
        equipment: "Comfortable shoes",
        steps: [
            "Choose a familiar and safe outdoor path.",
            "Begin at a comfortable pace.",
            "Walk while observing your surroundings.",
            "Take breaks when needed.",
            "Return at a relaxed pace."
        ],
        tips: [
            "Stay on marked paths.",
            "Bring drinking water.",
            "Check the weather before leaving."
        ],
        safety: "Avoid isolated or unsafe routes and let someone know where you are going."
    },

    intervalwalk: {
        name: "Walk and Rest",
        category: "WALKING",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqQ-VJkvS7YIU5CbUo92m3mmG7VY1KTNX6F1b8stDqN3wtUqYWxiEqtP0&s=10",
        description: "Walk and Rest is a simple walking routine that alternates comfortable walking with slower recovery periods.",
        duration: "10–20 minutes",
        level: "Beginner",
        equipment: "Comfortable shoes",
        steps: [
            "Start with a slow walking pace.",
            "Walk at a comfortable, slightly quicker pace.",
            "Slow down for a recovery period.",
            "Repeat the pattern only as comfortable.",
            "Finish with an easy pace."
        ],
        tips: [
            "There is no need to rush.",
            "Use shorter walking periods when starting.",
            "Take extra rest whenever needed."
        ],
        safety: "Keep the pace comfortable and stop if you feel unwell."
    },

    warmupwalk: {
        name: "Warm-up Walk",
        category: "WALKING",
        image: "hhttps://domf5oio6qrcr.cloudfront.net/medialibrary/17004/p5-joggingman-n0925-gi2178413162.jpg",
        description: "A warm-up walk is an easy-paced walk that prepares the body for more activity.",
        duration: "5–10 minutes",
        level: "Beginner",
        equipment: "Comfortable shoes",
        steps: [
            "Begin walking slowly.",
            "Allow your arms to move naturally.",
            "Gradually settle into a comfortable pace.",
            "Keep your breathing steady.",
            "Continue into your planned activity or finish."
        ],
        tips: [
            "Start gently.",
            "Choose a flat route.",
            "Do not rush the warm-up."
        ],
        safety: "Choose a safe walking surface and wear suitable footwear."
    },

    jumpingjacks: {
        name: "Jumping Jacks",
        category: "CARDIO",
        image: "https://www.eatthis.com/wp-content/uploads/sites/4/2023/03/man-jumping-jacks.jpg?resize=640,468&quality=82&strip=all",
        description: "Jumping jacks are a whole-body cardio movement. A low-impact step-out version is also available.",
        duration: "Short comfortable rounds",
        level: "Beginner",
        equipment: "Open space",
        steps: [
            "Stand upright with your feet together.",
            "Step or jump your feet outward while raising your arms.",
            "Bring your feet back together.",
            "Lower your arms.",
            "Repeat at a comfortable pace."
        ],
        tips: [
            "Try stepping instead of jumping for a low-impact option.",
            "Keep your movements controlled.",
            "Wear supportive footwear."
        ],
        safety: "Use a clear, non-slippery surface. Choose the step-out version if jumping feels uncomfortable."
    },

    dance: {
        name: "Dance Cardio",
        category: "CARDIO",
        image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e",
        description: "Dance cardio uses simple dance movements to make physical activity enjoyable.",
        duration: "10–20 minutes",
        level: "Beginner",
        equipment: "Open space and music",
        steps: [
            "Choose a song with a comfortable rhythm.",
            "Start by marching in place.",
            "Add simple side steps.",
            "Move your arms naturally.",
            "Slow down when you are ready to finish."
        ],
        tips: [
            "Choose movements you enjoy.",
            "Keep the floor clear.",
            "Take breaks when needed."
        ],
        safety: "Use a safe space and avoid movements that feel uncomfortable."
    },

    march: {
        name: "Marching in Place",
        category: "CARDIO",
        image: "https://chrisjohnsonpt.com/wp-content/uploads/2022/03/Improve-running-marching-drills-1.jpg",
        description: "Marching in place is a simple low-impact cardio activity that can be done indoors.",
        duration: "5–10 minutes",
        level: "Beginner",
        equipment: "No equipment",
        steps: [
            "Stand with your feet comfortably apart.",
            "Lift one foot gently.",
            "Lower it and lift the other foot.",
            "Continue alternating sides.",
            "Move your arms naturally if comfortable."
        ],
        tips: [
            "Start slowly.",
            "Use a chair or wall for balance if needed.",
            "Keep your shoulders relaxed."
        ],
        safety: "Use a clear, flat surface and choose a pace that feels manageable."
    },

    stepTouch: {
        name: "Side Step Touch",
        category: "CARDIO",
        image: "https://s3assets.skimble.com/assets/1586201/image_full.jpg",
        description: "Side Step Touch is a simple low-impact movement that can be used in a beginner cardio routine.",
        duration: "5–10 minutes",
        level: "Beginner",
        equipment: "Open space",
        steps: [
            "Stand with your feet comfortably apart.",
            "Take a small step to one side.",
            "Bring the other foot toward it.",
            "Repeat in the opposite direction.",
            "Continue at a comfortable pace."
        ],
        tips: [
            "Keep your steps small at first.",
            "Stay relaxed.",
            "Add gentle arm movements if comfortable."
        ],
        safety: "Make sure there is enough clear space around you."
    }
};


// 7. DISPLAY SELECTED EXERCISE

const exerciseParams = new URLSearchParams(window.location.search);
const selectedExercise = exerciseParams.get("type");

const exercise = exercises[selectedExercise];

if (document.getElementById("exercise-name")) {
    if (exercise) {

    // Automatically return to the correct workout category
    const categoryPages = {
        "STRENGTH TRAINING": "strength.html",
        "YOGA": "yoga.html",
        "WALKING": "walking.html",
        "CARDIO": "cardio.html"
    };

    const backLink = document.querySelector(".back-link");

    if (backLink) {
        backLink.href = categoryPages[exercise.category] || "workouts.html";
    }

    document.title = exercise.name + " | Move With Us";

        document.getElementById("exercise-name").textContent = exercise.name;
        document.getElementById("exercise-category").textContent = exercise.category;
        document.getElementById("exercise-description").textContent = exercise.description;
        document.getElementById("exercise-duration").textContent = exercise.duration;
        document.getElementById("exercise-level").textContent = exercise.level;
        document.getElementById("exercise-equipment").textContent = exercise.equipment;

        const exerciseImage = document.getElementById("exercise-image");
        exerciseImage.src = exercise.image;
        exerciseImage.alt = exercise.name;

        const stepsList = document.getElementById("exercise-steps");
        const tipsList = document.getElementById("exercise-tips");

        exercise.steps.forEach((step) => {
            const item = document.createElement("li");
            item.textContent = step;
            stepsList.appendChild(item);
        });

        exercise.tips.forEach((tip) => {
            const item = document.createElement("li");
            item.textContent = tip;
            tipsList.appendChild(item);
        });

        document.getElementById("exercise-safety").textContent = exercise.safety;
    } else {
        document.getElementById("exercise-name").textContent = "Exercise Not Found";
        document.getElementById("exercise-category").textContent = "MOVE WITH US";
        document.getElementById("exercise-description").textContent =
            "We could not find that exercise. Please return to the workout categories and choose another activity.";
        document.getElementById("exercise-duration").textContent = "—";
        document.getElementById("exercise-level").textContent = "—";
        document.getElementById("exercise-equipment").textContent = "—";
        document.getElementById("exercise-safety").textContent =
            "Please select an exercise from the workout library.";
        document.getElementById("exercise-steps").innerHTML = "";
        document.getElementById("exercise-tips").innerHTML = "";
        document.getElementById("exercise-image").style.display = "none";
    }
}


// 8. WEBSITE READY

console.log("Move With Us is ready!");
