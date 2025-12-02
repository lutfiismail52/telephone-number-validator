const userInput = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultsDiv = document.getElementById("results-div");

// Telephone number validator function
const telephoneNumberValidator = () => {
  let userInputValue = userInput.value;
  const countryCode = "^(1\\s?)?";
  const areaCode = "(\\([0-9]{3}\\)|[0-9]{3})";
  const spacesDashes = "[\\s\\-]?";
  const phoneNumber = "[0-9]{3}[\\s\\-]?[0-9]{4}$";
  const phoneRegex = new RegExp(
    `${countryCode}${areaCode}${spacesDashes}${phoneNumber}`
  );

  if (userInputValue === "") {
    alert("Please provide a phone number");
    return;
  }

  if (phoneRegex.test(userInputValue)) {
    resultsDiv.textContent = `Valid US number: ${userInputValue}`;
  } else {
    resultsDiv.textContent = `Invalid US number: ${userInputValue}`;
  }
};

// Call telephoneNumberValidator function when user press Enter btn
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    telephoneNumberValidator();
  }
});

// Call telephoneNumberValidator function when user click Check btn
checkBtn.addEventListener("click", telephoneNumberValidator);

// Clear #results-div content when Clear btn clicked
clearBtn.addEventListener("click", () => {
  resultsDiv.textContent = "";
});
