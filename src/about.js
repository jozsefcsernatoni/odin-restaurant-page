import { divContent } from "./index.js";

export function addTitleMenu2(){
    //main title
    const divTitle=document.createElement("div");
    divTitle.textContent="Contact Us";
    divTitle.classList.add("title");
    divContent.appendChild(divTitle);
}

export function addContactCard(){
    const arrContacts=[
        {name:"Mama Bear", position:"Chef", phone:"555-555-5554", email:"totallyRealEmail@notFake.com" },
        {name:"Papa Bea", position:"Manager", phone:"555-555-5555", email:"perfectlyRealEmail@notFake.com" },
        {name:"Baby Bear", position:"Waiter", phone:"555-555-5556", email:"totallyRealEmail@notFake.com" }
    ];


arrContacts.forEach(element => {
    //contact card
const divCard=document.createElement("div");
divCard.classList.add("contact");
divCard.classList.add("card");
divContent.appendChild(divCard);
     //location
    const divName=document.createElement("div");
    divName.textContent=element.name;
    divName.classList.add("name");
    divCard.appendChild(divName);

    //pos
    const divPosition=document.createElement("div");
    divPosition.textContent=element.position;
    divPosition.classList.add("text");
    divCard.appendChild(divPosition);
    //phone
    const divPhone=document.createElement("div");
    divPhone.textContent=element.phone;
    divPhone.classList.add("text");
    divCard.appendChild(divPhone);
    //email
    const divEmail=document.createElement("div");
    divEmail.textContent=element.email;
    divEmail.classList.add("text");
    divCard.appendChild(divEmail);
});
   

    
}