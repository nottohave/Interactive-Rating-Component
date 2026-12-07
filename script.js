const numbers = document.querySelectorAll(".number");
const submit = document.querySelector(".submit-mobile");
const content = document.querySelector(".content");
const thankyouState = document.querySelector(".thankyou-state");
const thankyouMessage = document.querySelector(".thankyou-message");
const errorMessage = document.querySelector(".error-message");
const h2 = document.querySelector("h2");
let loggedRate = 0

thankyouState.style.display = "none";

numbers.forEach((number, index) => {
    number.addEventListener("click", (e)=> {
        
        loggedRate = Number(index + 1);
        numbers.forEach((num) => {
            num.classList.remove("active");
            num.setAttribute("aria-pressed", "false");
        });
        number.classList.add("active");
        number.setAttribute("aria-pressed", "true");
    })
})

const handleSubmit = (e) => {
    e.preventDefault(e);
    if (loggedRate === 0) {
        submit.style.backgroundColor = "var(--white)"
        errorMessage.style.display = "block";
        errorMessage.textContent = 'Choose your rating';
    } else {
        errorMessage.style.display = "none";
        content.style.display = "none";
        thankyouState.style.display = "flex";
        thankyouMessage.textContent = `You selected ${loggedRate} out of 5`;
        h2.focus();
        document.title = h2.textContent;
    }

}

submit.addEventListener("click", handleSubmit)