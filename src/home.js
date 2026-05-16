import { divContent } from "./index.js";

export function addTitle(){
    //main title
    const divTitle=document.createElement("div");
    divTitle.textContent="Beary's Breakfast Bar";
    divTitle.classList.add("title");
    divContent.appendChild(divTitle);
}

export function addReviewCard(){
//review card
const divCard=document.createElement("div");
divCard.classList.add("review");
divCard.classList.add("card");
divContent.appendChild(divCard);

    //text
    const divText=document.createElement("div");
    divText.textContent="Beary's has the best porridge! The atmosphere and customer service make you feel like you are sitting in the middle of the woods, eating like a bear! This is exactly the kind of place that I like to return to again and again.";
    divText.classList.add("text");
    divCard.appendChild(divText);

    //author
    const divTitle=document.createElement("div");
    divTitle.textContent="Goldilocks";
    divTitle.classList.add("title");
    divTitle.classList.add("author");
    divCard.appendChild(divTitle);
}

export function addSchedule(){
//hours card
const divCard=document.createElement("div");
divCard.classList.add("hours");
divCard.classList.add("card");
divContent.appendChild(divCard);

    //title
    const divTitle=document.createElement("div");
    divTitle.textContent="Hours";
    divTitle.classList.add("title");
    divCard.appendChild(divTitle);

    //content
    const divText=document.createElement("ul");
    divText.classList.add("text");
    divCard.appendChild(divText);

    // li
    const arrLi=["Sunday: 8am - 8pm",
        "Monday: 6am - 6pm",
        "Tuesday: 6am - 6pm",
        "Wednesday: 6am - 6pm",
        "Thursday: 6am - 10pm",
        "Friday: 6am - 10pm",
        "Saturday: 8am - 10pm"
    ]
    arrLi.forEach(element => {
        let liHours=document.createElement("li");
        liHours.textContent=element;
        divText.appendChild(liHours);
    });
}


export function addLocationCard(){
//review card
const divCard=document.createElement("div");
divCard.classList.add("location");
divCard.classList.add("card");
divContent.appendChild(divCard);

    //location
    const divTitle=document.createElement("div");
    divTitle.textContent="Location";
    divTitle.classList.add("title");
    divCard.appendChild(divTitle);

    //text
    const divText=document.createElement("div");
    divText.textContent="123 Forest Drive, Forestville, Maine";
    divText.classList.add("text");
    divCard.appendChild(divText);

    
}



