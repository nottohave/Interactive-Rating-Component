# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

Hello, I have completed the Interactive rating component solution. This helps me think about user interface. When they click the rating and store it in a variable then later a submition. I had a lot of fun doing this challenge. I hope you are too. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![mobile](./Screenshot%20IRC%20mobile%201.png)
![mobile](./Screenshot%20IRC%20mobile%202.png)
![TabletDesktop](./Screenshot%20IRC%20desktop%201.png)
![TabletDesktop](./Screenshot%20IRC%20desktop%202.png)


### Links

- Solution URL: [Solution URL here](https://github.com/nottohave/Interactive-Rating-Component)
- Live Site URL: [Live site URL here](https://nottohave.github.io/Interactive-Rating-Component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

Use this section to recap over some of your major learnings while working through this project. Writing these out and providing code samples of areas you want to highlight is a great way to reinforce your own knowledge.

To see how you can add code snippets, see below:

```html
<!-- to make input button for rating -->
<form class="buttons-group">
  <input type="button" value="1" class="number">
```
```css
/* to make the image star appear large or small or to fit in with content */
  .img-star {
      width: 40px;
      height: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--grey-900);
      border-radius: 50%;
  }
```
```js
// To make buttons in the thank you 
const buttons = document.querySelectorAll(".action-btn");

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      alert(`You clicked Button ${index + 1}`);
    });
  });
  ```

If you want more help with writing markdown, we'd recommend checking out [The Markdown Guide](https://www.markdownguide.org/) to learn more.


### Continued development

Use this section to outline areas that you want to continue focusing on in future projects. These could be concepts you're still not completely comfortable with or techniques you found useful that you want to refine and perfect.

- This project could use grid to factor the css code. If I know React, this junior project maybe a good fit for a start.

- I proud to use AI to review and refactor my code to fit with project points. They are very helpful. But I can't rely on it to write everything otherwise you can't learnt to code and find the joy to solve problems. I spent more time tinkering on this project than others. I think I find small little mistake here and there with rem, em, and font sizes. Tell me what you think about it. I also haven't used the clamp technique so I don't know what it is.

- The challenges: only one rating should look selected, mobile overflow, hover and focus state, use better form controls.
- How to overcome: 

1. remove the class from all buttons and only add the active class to the selected button.
2. Fix padding and width size of the content. Add media screen and min width for 320px screen.
3. add hover and focus-visible for tab users
4. Keep input=button. I do not change it to radio buttons as suggested.

### Useful resources

MDN sources and Google AI.

### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use (e.g., ChatGPT, Claude, GitHub Copilot)?
- How did you use them (e.g., debugging, generating boilerplate, brainstorming solutions)?
- What worked well? What didn't?

Solving problems, debugging, brainstorming solution, copy code and learn from the given examples

Google AI
Question: javascript how to create a loop for button click?
Answer: Run a loop when button is clicked or looping through multiple buttons to attach click events

Answer 2: (use AI exmaple then implement on the project. I have to test it a few times to make sure the code runs. See code example on #what I learned section.)

I also used Github Copilot. It's a wonderful tool to learn along with it. I used it to review my code and gain feedback from them. I don't know if I should follow all its steps for improvement. This is the Github Copilot suggestion: 

1. Only one rating should look selected
In script.js, the clicked button becomes white, but previously selected buttons keep their white background too. Before the next choice, users should not see several ratings selected. 

2. Fix the mobile overflow
The main card is 327px wide, while style.css gives the content 20px padding and style.css gives the button group 300px. Because the group is wider than the available content area, it may overflow.

3. Add hover and focus states
The rating buttons have a hover style in style.css, but the submit button only changes the cursor in style.css.

4. Use better form controls
The rating choices are currently <input type="button"> elements in index.html. Radio buttons paired with labels communicate “choose one rating” to assistive technology more accurately. 

- I won't follow this note because I think input type button is okay. If I use radio buttons, it will be a redo over and a lot of codes and style have to change. For now, I think type button is acceptable. I'm not sure what are others thoughts.

5. Review colors and the smallest screen
The body is currently pure black in style.css, rather than the guide’s Grey 950. The main breakpoint starts at 375px, so devices between 320px and 374px receive no main card styles. The thank-you badge also uses darkblue instead of a design color.

- I have followed this reccomendation even though the design file only give 375px and up. This is a nice bonus learnt even though nowaday screen can view 375px.

## Author

- Website - [nottohave](https://github.com/nottohave)
- Frontend Mentor - [@nottohave](https://www.frontendmentor.io/profile/nottohave)


## Acknowledgments

This is where you can give a hat tip to anyone who helped you out on this project. Perhaps you worked in a team or got some inspiration from someone else's solution. This is the perfect place to give them some credit.

Frontend Mentor, Google and Github.