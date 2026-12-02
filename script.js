const numbers = document.querySelectorAll(".number");
const group_numbers = document.querySelector(".buttons-group");
const submit = document.querySelector(".submit-mobile");
const content = document.querySelector(".content");
const thankyouState = document.querySelector(".thankyou-state");
const thankyou_message = document.querySelector(".thankyou-message");
const error_message = document.querySelector(".error-message");
let loggedRate = 0


// create a loop over the buttons
numbers.forEach((number, index) => {
    // console.log("buttons")
    // change the background to white upon clicked.
    number.addEventListener("click", (e)=> {
        // console.log("You click the button", index + 1)
        
        loggedRate = Number(index + 1);
        numbers.forEach((num) => {
            num.classList.remove("active");
        });
        number.classList.add("active");
    })
})

const handleSubmit = (e) => {
    e.preventDefault(e);
    // console.log(loggedRate);
    submit.style.backgroundColor = "var(--white)"
    if (loggedRate === 0) {
        error_message.style.display = "block";
        error_message.textContent = 'Choose your rating';
    } else {
        // console.log("has a rating")
        error_message.style.display = "none";
        content.style.display = "none";
        thankyouState.style.display = "flex";
        thankyou_message.textContent = `You selected ${loggedRate} out of 5`;

    }

}

submit.addEventListener("click", handleSubmit)