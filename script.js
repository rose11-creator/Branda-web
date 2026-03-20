
let screenHistory = [];

const createBtn = document.getElementById("createBtn");
const selectionNextBtn = document.getElementById("selectionNextBtn");
const consentCheckbox = document.getElementById("consent");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.querySelector(".toggle-password");
const categoriesNextBtn = document.getElementById("categoriesNextBtn");
const verifyBtn = document.getElementById("verifyBtn");


 const form = document.getElementById("registerForm");

if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();

    // Only run register validation on the current active register screen
    const registerScreen = document.getElementById("screen-register");
    if (!registerScreen || !registerScreen.classList.contains("active")) {
      return;
    }

    let valid = true;

    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");

    if (!email.value.includes("@")) {
      emailError.textContent = "Enter valid email";
      valid = false;
    } else {
      emailError.textContent = "";
    }

    const fullName = document.getElementById("fullName");
    const fullNameError = document.getElementById("fullNameError");
    if (fullName.value.trim() === "") {
      fullNameError.textContent = "Full name is required";
      valid = false;
    } else {
      if (fullNameError) fullNameError.textContent = "";
    }

    if(valid){
      showLoading();
      setTimeout(()=>{
        hideLoading();
        goToScreen("screen-selection");
      }, 1200);
    }
  });
}

const screens = {
  register: document.getElementById("screen-register"),
  selection: document.getElementById("screen-selection"),
  categories: document.getElementById("screen-categories"),
  otp: document.getElementById("screen-otp"),
};

/* screen navigation*/
function goToScreen(screenId) {

  const activeScreen = document.querySelector(".screen.active");

  if(activeScreen){
    screenHistory.push(activeScreen.id);
  }

  document.querySelectorAll(".screen").forEach(screen=>{
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  updateProgressBar(screenId); 
}





/* back screen navigation*/
function goBack(){
  if(screenHistory.length > 0){
    const previousScreen = screenHistory.pop();

    document.querySelectorAll(".screen").forEach(screen=>{
      screen.classList.remove("active");
    });

    document.getElementById(previousScreen).classList.add("active");

    updateProgressBar(previousScreen); 
  }
}
  


 /*createBtn?.addEventListener("click", () => showScreen("selection"));*/
/*createBtn?.addEventListener("click", () => goToScreen("screen-selection"));*/
if (selectionNextBtn) {
  selectionNextBtn.disabled = true;
}

consentCheckbox?.addEventListener("change", () => {
  if (selectionNextBtn) {
    selectionNextBtn.disabled = !consentCheckbox.checked;
  }
});

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
    togglePasswordBtn.classList.toggle("active", isHidden);
  });
}

/*selectionNextBtn?.addEventListener("click", () => showScreen("categories"));*/
/*categoriesNextBtn?.addEventListener("click", () => showScreen("otp"));*/
selectionNextBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  if (consentCheckbox && !consentCheckbox.checked) {
    alert("You must agree to continue");
    return;
  }
  goToScreen("screen-categories");
});
categoriesNextBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  goToScreen("screen-otp");
});
verifyBtn?.addEventListener("click", () => {
  alert("Welcome to Branda!");
});

const resendBtn = document.getElementById("resendBtn");
resendBtn?.addEventListener("click", () => {
  alert("A new code has been sent.");
});

/* OTP auto advance */
const otpInputs = Array.from(document.querySelectorAll(".otp input"));

otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      otpInputs[index - 1].focus();
    }
  });
});

/* Add Loading state */
function showLoading(){
  const btnText = document.querySelector(".btn-text");
  const loader = document.querySelector(".loader");

  if(btnText && loader){
    btnText.style.display = "none";
    loader.style.display = "inline";
  }
}

function hideLoading(){
  const btnText = document.querySelector(".btn-text");
  const loader = document.querySelector(".loader");

  if(btnText && loader){
    btnText.style.display = "inline";
    loader.style.display = "none";
  }
}
/* Add progress bar */
function updateProgressBar(screenId){

  const progress = document.getElementById("progress");

  const steps = {
    "screen-register": 20,
    "screen-selection": 40,
    "screen-categories": 70,
    "screen-otp": 100
  };

  if(progress && steps[screenId] !== undefined){
    progress.style.width = steps[screenId] + "%";
  }

  const progressValue = document.getElementById("progressValue");
  if (progressValue && steps[screenId] !== undefined) {
    progressValue.textContent = steps[screenId] + "%";
  }

  const stepLabels = document.querySelectorAll(".progress-labels .step");
  stepLabels.forEach((step) => {
    const stepScreen = step.dataset.step;
    step.classList.toggle("active", stepScreen === screenId);
  });
}
  

/* initialize it*/
document.addEventListener("DOMContentLoaded", ()=>{
  updateProgressBar("screen-register");
});


/* Tags selection */
const industryTags = Array.from(document.querySelectorAll("#industryTags .tag"));
const serviceTags = Array.from(document.querySelectorAll("#serviceTags .tag"));

industryTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    const active = industryTags.filter((t) => t.classList.contains("active")).length;
    if (!tag.classList.contains("active") && active >= 3) {
      const hint = document.querySelector("#industryTags").closest(".card")?.querySelector(".hint");
      if (hint) {
        const prior = hint.textContent;
        hint.textContent = "You can select a maximum of 3";
        setTimeout(() => {
          hint.textContent = prior;
        }, 1300);
      }
      return;
    }
    tag.classList.toggle("active");
  });
});

serviceTags.forEach((tag) => {
  tag.addEventListener("click", () => {
    tag.classList.toggle("active");
  });
});
