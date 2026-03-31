// Load your images on page-load
function preloader() {
    const imagesList = [
        "./img/img-1.jpg",
        "./img/img-2.jpg",
        "./img/img-3.jpg"
    ];
    const images = [];
    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }

    // Images ready to be used:
    console.log(`Preloaded images:\n\t${images[0].src}\n\t${images[1].src}\n\t${images[2].src}`);
}
window.addEventListener("load", preloader);

/* Get all buttons in a NODE LIST of buttons (array like structure) */
const buttons = document.querySelectorAll('.btn');

/* Complete your resource-object that will store the dynamic content.
Resource object should 3 sub-objects. 
*/
const energySolutions = {
    solutionOne: {
        headingContent: "Solar Power for Everyone",
        bodyText: "Solar energy is becoming increasingly accessible. With new financing options and tax incentives, average households can install solar panels with little to no upfront costs, locking in lower, predictable energy rates for decades while significantly reducing their carbon footprint.",
        imgUrl: "./img/img-1.jpg",
        imgAlt: "Solar panels on a residential roof"
    },
    solutionTwo: {
        headingContent: "Community Wind Projects",
        bodyText: "You don't need to own a wind turbine to benefit from wind energy. Community wind projects allow individuals to buy shares or subscriptions in local wind farms. This provides credits on utility bills and supports clean energy infrastructure without requiring direct installation.",
        imgUrl: "./img/img-2.jpg",
        imgAlt: "Wind turbines operating in a green field"
    },
    solutionThree: {
        headingContent: "Geothermal Heat Pumps",
        bodyText: "Geothermal systems utilize the stable temperatures underground to heat and cool homes highly efficiently. While the initial installation involves drilling, aggressive government rebates and massive reductions in monthly heating bills make it a realistic long-term investment.",
        imgUrl: "./img/img-3.jpg",
        imgAlt: "Diagram illustrating a geothermal ground loop system"
    }
};

/* Get the reference to your HTML-container that will be dynamically loaded from the resource-object. */
const container = document.getElementById('dynamic-content');

/* Start your handleSelection function here. */
function handleSelection(event) {
    
    /* Remove the id active-button from the element that contains it prior to the click-event. */
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute('id') && buttons[i].getAttribute('id') === 'active-button') {
            buttons[i].removeAttribute('id');
        }
    }

    /* Use the element-object method setAttribute() to set the id active-button to the currently clicked button. */
    event.target.setAttribute('id', 'active-button');

    /* Use conditional and event-object to check which button is clicked */
    let clickedText = event.target.innerText;
    let currentData;

    if (clickedText === "Solar Power") {
        currentData = energySolutions.solutionOne;
    } else if (clickedText === "Wind Energy") {
        currentData = energySolutions.solutionTwo;
    } else if (clickedText === "Geothermal") {
        currentData = energySolutions.solutionThree;
    }

    /* Create HTML with the data inside the backticks */
    let updatedContent = `
        <h1>${currentData.headingContent}</h1>
        <img src="${currentData.imgUrl}" alt="${currentData.imgAlt}">
        <p>${currentData.bodyText}</p>
    `;

    /* Assign this content to to your HTML-container */
    container.innerHTML = updatedContent;

} /* Close your handleSelection function here. */

/* Register all buttons to click event. The event-handler handleSelection will listen for this event to happen. */
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', handleSelection);
}