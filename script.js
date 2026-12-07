const numbers = document.querySelectorAll(".number");
const groupNumbers = document.querySelector(".buttons-group");
const submit = document.querySelector(".submit-mobile");
const content = document.querySelector(".content");
const thankyouState = document.querySelector(".thankyou-state");
const thankyouMessage = document.querySelector(".thankyou-message");
const errorMessage = document.querySelector(".error-message");
let loggedRate = 0

numbers.forEach((number, index) => {
    number.addEventListener("click", (e)=> {
        
        loggedRate = Number(index + 1);
        numbers.forEach((num) => {
            num.classList.remove("active");
        });
        number.classList.add("active");
    })
})

const handleSubmit = (e) => {
    e.preventDefault(e);
    submit.style.backgroundColor = "var(--white)"
    if (loggedRate === 0) {
        errorMessage.style.display = "block";
        errorMessage.textContent = 'Choose your rating';
    } else {
        errorMessage.style.display = "none";
        content.style.display = "none";
        thankyouState.style.display = "flex";
        thankyouMessage.textContent = `You selected ${loggedRate} out of 5`;

    }

}

submit.addEventListener("click", handleSubmit)