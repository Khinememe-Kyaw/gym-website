// workout options + gallery pictures
let workouts = [
  {
    title: "Athletics Gym Classic",
    type: "Strength",
    steps: [
      "Conventional Deadlift: 4 sets x 5 reps",
      "Barbell Bent-Over Row: 4 sets x 8 reps",
      "Weighted Pull-Ups: 3 sets x 6-8 reps",
      "Farmer's Carries: 4 trips x 40 yards"
    ]
  },
  {
    title: "Upper Body Press",
    type: "Strength",
    steps: [
      "Barbell Bench Press: 5 sets x 5 reps",
      "Standing Overhead Press: 4 sets x 6 reps",
      "Incline Dumbbell Press: 3 sets x 10 reps",
      "Triceps Rope Pushdowns: 3 sets x 12-15 reps"
    ]
  },
  {
    title: "Pull and Push",
    type: "Conditioning",
    steps: [
      "4 Rounds for Time:",
      "500m Concept2 Row",
      "40-Yard Heavy Sled Push",
      "15 Kettlebell Swings (24kg / 16kg)",
      "Rest 90 seconds between rounds"
    ]
  },
  {
    title: "Conditioning Circuit",
    type: "Conditioning",
    steps: [
      "Minute 1: 15/12 Calorie Assault Bike",
      "Minute 2: 12 Burpees Over Bar",
      "Minute 3: 16 Alternating Dumbbell Snatches",
      "Minute 4: Rest & Reset"
    ]
  },
  {
    title: "Core & Hips",
    type: "Core",
    steps: [
      "Ab Wheel Rollouts: 3 sets x 10 reps",
      "Hanging Leg Raises: 3 sets x 12 reps",
      "Copenhagen Side Planks: 3 sets x 25 sec per side",
      "90/90 Hip Switches & Thoracic Rotations: 5 minutes"
    ]
  }
];

let galleryPhotos = [
  {
    src: "images/hero.jpg",
    alt: "Woman at the gym with barbell",
    caption: "Weight Area: You will find all the weights you will ever need."
  },
  {
    src: "images/trainers.jpg",
    alt: "Coach helping gym member",
    caption: "Personal Coaching: 1-on-1 or small-group instruction."
  },
  {
    src: "images/gym-floor.jpg",
    alt: "Gym floor layout",
    caption: "Lifting weight, cardio or some HIIT, you can do it all."
  }
];

// returns the price based on which plan they pick
function getPlanPrice(planName) {
  let price = 0;
  let oneTimeFees = 15;
  switch (planName) {
    case "Basic":
      price = 49;
      break;
    case "Premium":
      price = 89;
      break;
    case "Student":
      price = 39;
      break;
    case "Pass":
      price = 120;
      break;
    default:
      price = 0;
  }
  return price + oneTimeFees;
}

// form validation for register.html
let form = document.getElementById("registration-form");

if (form) {
  let planSelect = document.getElementById("membership-type");
  let priceText = document.getElementById("plan-price-preview");
  let feedback = document.getElementById("form-feedback");

  // show price when they pick a plan
  planSelect.addEventListener("change", function () {
    let chosenPrice = getPlanPrice(planSelect.value);
    if (chosenPrice > 0) {
      priceText.textContent = "Monthly rate: $" + chosenPrice + "/month (plus $15 fee for Basic/Student)";
    } else {
      priceText.textContent = "";
    }
  });

  // check everything when they hit submit
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let nameInput = document.getElementById("full-name");
    let emailInput = document.getElementById("email");
    let phoneInput = document.getElementById("phone");
    let ageInput = document.getElementById("age");
    let dateInput = document.getElementById("start-date");
    let timeInput = document.getElementById("workout-time");
    let goalsInput = document.getElementById("fitness-goals");
    let termsBox = document.getElementById("terms");

    let errors = [];

    // name
    let nameVal = nameInput.value.trim();
    if (nameVal === "" || nameVal.indexOf(" ") === -1) {
      errors.push("Please enter your first and last name.");
      nameInput.classList.add("invalid");
      document.getElementById("error-full-name").textContent = "Enter first and last name.";
    } else {
      nameInput.classList.remove("invalid");
      document.getElementById("error-full-name").textContent = "";
    }

    // email
    let emailVal = emailInput.value.trim();
    let atIndex = emailVal.indexOf("@");
    let dotIndex = emailVal.lastIndexOf(".");
    if (emailVal === "" || atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === emailVal.length - 1) {
      errors.push("Please enter a valid email address.");
      emailInput.classList.add("invalid");
      document.getElementById("error-email").textContent = "Valid email required (example@domain.com).";
    } else {
      emailInput.classList.remove("invalid");
      document.getElementById("error-email").textContent = "";
    }

    // phone (needs 10 digits)
    let phoneVal = phoneInput.value.trim();
    let digits = 0;
    for (let i = 0; i < phoneVal.length; i++) {
      if (phoneVal[i] >= "0" && phoneVal[i] <= "9") {
        digits++;
      }
    }
    if (digits !== 10) {
      errors.push("Phone number must contain 10 digits.");
      phoneInput.classList.add("invalid");
      document.getElementById("error-phone").textContent = "Enter a 10-digit phone number.";
    } else {
      phoneInput.classList.remove("invalid");
      document.getElementById("error-phone").textContent = "";
    }

    // age
    let ageVal = ageInput.value.trim();
    let ageNumber = Number(ageVal);
    if (ageVal === "" || isNaN(ageNumber)) {
      errors.push("Age must be a number.");
      ageInput.classList.add("invalid");
      document.getElementById("error-age").textContent = "Please enter a valid number for age.";
    } else if (ageNumber < 16 || ageNumber > 99) {
      errors.push("Age must be between 16 and 99.");
      ageInput.classList.add("invalid");
      document.getElementById("error-age").textContent = "Age must be 16 to 99.";
    } else {
      ageInput.classList.remove("invalid");
      document.getElementById("error-age").textContent = "";
    }

    // membership plan
    if (planSelect.value === "") {
      errors.push("Please select a membership plan.");
      planSelect.classList.add("invalid");
      document.getElementById("error-membership-type").textContent = "Choose a membership plan.";
    } else {
      planSelect.classList.remove("invalid");
      document.getElementById("error-membership-type").textContent = "";
    }

    // start date
    if (dateInput.value === "") {
      errors.push("Please choose a start date.");
      dateInput.classList.add("invalid");
      document.getElementById("error-start-date").textContent = "Start date is required.";
    } else {
      dateInput.classList.remove("invalid");
      document.getElementById("error-start-date").textContent = "";
    }

    // goals
    if (goalsInput.value.trim().length < 10) {
      errors.push("Fitness goals must be at least 10 characters.");
      goalsInput.classList.add("invalid");
      document.getElementById("error-fitness-goals").textContent = "Write at least 10 characters.";
    } else {
      goalsInput.classList.remove("invalid");
      document.getElementById("error-fitness-goals").textContent = "";
    }

    // terms checkbox
    if (!termsBox.checked) {
      errors.push("You must agree to the Terms & Conditions.");
      termsBox.classList.add("invalid");
      document.getElementById("error-terms").textContent = "Please check this box to continue.";
    } else {
      termsBox.classList.remove("invalid");
      document.getElementById("error-terms").textContent = "";
    }

    // show errors or success
    feedback.innerHTML = "";
    if (errors.length > 0) {
      feedback.className = "error";
      let listHTML = "<p>Please fix the following errors:</p><ul>";
      for (let i = 0; i < errors.length; i++) {
        listHTML += "<li>" + errors[i] + "</li>";
      }
      listHTML += "</ul>";
      feedback.innerHTML = listHTML;
    } else {
      let totalDue = getPlanPrice(planSelect.value);
      if (planSelect.value === "Basic" || planSelect.value === "Student") {
        totalDue += 15;
      }
      if (ageNumber >= 65) {
        totalDue -= 10;
      }
      feedback.className = "success";
      feedback.textContent = "Welcome to Athletics Gym, " + nameVal + "! Your " + planSelect.value + " membership is confirmed ($" + totalDue + " due on " + dateInput.value + ").";
      form.reset();
      priceText.textContent = "";
    }
  });
}

// workout generator on creativity.html
let generateBtn = document.getElementById("generate-wod-btn");

if (generateBtn) {
  function generateWorkout() {
    let focusValue = document.getElementById("wod-focus").value;
    let filteredWorkouts = [];

    for (let i = 0; i < workouts.length; i++) {
      if (focusValue === "all" || workouts[i].type === focusValue) {
        filteredWorkouts.push(workouts[i]);
      }
    }

    let randomIndex = Math.floor(Math.random() * filteredWorkouts.length);
    let chosenWorkout = filteredWorkouts[randomIndex];

    document.getElementById("wod-title").textContent = chosenWorkout.title;
    document.getElementById("wod-category").textContent = "Focus: " + chosenWorkout.type;

    let exerciseList = document.getElementById("wod-exercises");
    exerciseList.innerHTML = "";
    for (let i = 0; i < chosenWorkout.steps.length; i++) {
      let li = document.createElement("li");
      li.textContent = chosenWorkout.steps[i];
      exerciseList.appendChild(li);
    }
  }

  generateBtn.addEventListener("click", generateWorkout);
}

// slideshow on creativity.html
let slideImage = document.getElementById("slide-image");

if (slideImage) {
  let currentIndex = 0;

  function showSlide(index) {
    if (index < 0) {
      currentIndex = galleryPhotos.length - 1;
    } else if (index >= galleryPhotos.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    slideImage.src = galleryPhotos[currentIndex].src;
    slideImage.alt = galleryPhotos[currentIndex].alt;
    document.getElementById("slide-caption").textContent = galleryPhotos[currentIndex].caption;
    document.getElementById("slide-counter").textContent = (currentIndex + 1) + " / " + galleryPhotos.length;
  }

  document.getElementById("prev-slide-btn").addEventListener("click", function () {
    showSlide(currentIndex - 1);
  });

  document.getElementById("next-slide-btn").addEventListener("click", function () {
    showSlide(currentIndex + 1);
  });
}