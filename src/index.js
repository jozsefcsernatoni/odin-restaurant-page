import "./styles.css";
import {addTitle,addReviewCard,addSchedule,addLocationCard} from "./home.js";
import { addTitleMenu,addMenuSection1,addMenuSection2,addMenuSection3 } from "./menu.js";
import { addTitleMenu2,addContactCard } from "./about.js";
export const divContent=document.querySelector("#content");

addTitle();
addReviewCard();
addSchedule();
addLocationCard();


const navBar=document.querySelector("nav");
navBar.addEventListener("click", function(e){
switch(e.target.textContent.toLowerCase()){
    case "home":
        clearContent(divContent);
        addTitle();
        addReviewCard();
        addSchedule();
        addLocationCard();
        break;

    case "menu":
        clearContent(divContent);
        addTitleMenu();
        addMenuSection1();
        addMenuSection2();
        addMenuSection3();
        break;

    case "about":
        clearContent(divContent);
        addTitleMenu2();
        addContactCard();
        break;
}
});


function clearContent(element){
    while (element.firstChild) {
  element.removeChild(element.firstChild);
}
}