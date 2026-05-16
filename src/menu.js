import { divContent } from "./index.js";

export function addTitleMenu(){
    //main title
    const divTitle=document.createElement("div");
    divTitle.textContent="Menu";
    divTitle.classList.add("title");
    divContent.appendChild(divTitle);
}



export function addMenuSection1(){
//section card
const divSection=document.createElement("div");
divSection.classList.add("section");
divContent.appendChild(divSection);

//section title
const divSectionTitle=document.createElement("div");
divSectionTitle.textContent="Beverages";
divSectionTitle.classList.add("sectiontitle");
divSection.appendChild(divSectionTitle);

    // li
    const arrLi=[
        {title:"Honey Tea", text:"A warm, sweet tea made with the highest quality honey and a bit of lemon to start your day off right!", price: "$2"},
        {title:"Beary Tea", text:"A comforting, almost filling, tea that is infused with the flavors of several kinds of berries. Best served cold, but can be served hot on request.", price: "$3"}
    ]
    arrLi.forEach(element => {
         //item
    const divItem=document.createElement("div");
    divItem.classList.add("item");
    divSection.appendChild(divItem);

    //title
    const divTitle=document.createElement("div");
    divTitle.textContent=element.title;
    divTitle.classList.add("title");
    divItem.appendChild(divTitle);

    //text
    const divText=document.createElement("div");
    divText.classList.add("text");
    divText.textContent=element.text;
    divItem.appendChild(divText);

    //item footer
    const itemFooter=document.createElement("div");
    itemFooter.classList.add("itemfooter");
    divItem.appendChild(itemFooter);
    //price
    const divPrice=document.createElement("div");
    divPrice.classList.add("price");
    divPrice.textContent=element.price;
    itemFooter.appendChild(divPrice);
    //image
    const divImage=document.createElement("div");
    divImage.classList.add("image");
    itemFooter.appendChild(divImage);
    });
}

export function addMenuSection2(){
//section card
const divSection=document.createElement("div");
divSection.classList.add("section");
divContent.appendChild(divSection);

//section title
const divSectionTitle=document.createElement("div");
divSectionTitle.textContent="Sides";
divSectionTitle.classList.add("sectiontitle");
divSection.appendChild(divSectionTitle);

    // li
    const arrLi=[
        {title:"Toast and Jam", text:"A slice of toast, your choice of bread, and our homemade blackberry or raspberry jam.", price: "$1"},
        {title:"Fresh Fruit", text:"A small bowl of fresh fruit, whatever we find at the market for the day.", price: "$3"}
    ]
    arrLi.forEach(element => {
         //item
    const divItem=document.createElement("div");
    divItem.classList.add("item");
    divSection.appendChild(divItem);

    //title
    const divTitle=document.createElement("div");
    divTitle.textContent=element.title;
    divTitle.classList.add("title");
    divItem.appendChild(divTitle);

    //text
    const divText=document.createElement("div");
    divText.classList.add("text");
    divText.textContent=element.text;
    divItem.appendChild(divText);

    //item footer
    const itemFooter=document.createElement("div");
    itemFooter.classList.add("itemfooter");
    divItem.appendChild(itemFooter);
    //price
    const divPrice=document.createElement("div");
    divPrice.classList.add("price");
    divPrice.textContent=element.price;
    itemFooter.appendChild(divPrice);
    //image
    const divImage=document.createElement("div");
    divImage.classList.add("image");
    itemFooter.appendChild(divImage);
    });
}

export function addMenuSection3(){
//section card
const divSection=document.createElement("div");
divSection.classList.add("section");
divContent.appendChild(divSection);

//section title
const divSectionTitle=document.createElement("div");
divSectionTitle.textContent="Main Dishes";
divSectionTitle.classList.add("sectiontitle");
divSection.appendChild(divSectionTitle);

    // li
    const arrLi=[
        {title:"Pancakes", text:"A stack of homemade buttermilk pancakes, served with our locally sourced maple syrup.", price: "$4"},
        {title:"French Toast", text:"Two slices of the best french toast you will ever eat, served with our locally sourced maple syrup.", price: "$5"},
        {title:"Beary Veggie Sandwich", text:"Do you like vegetables? Then this is the sandwich for you! Stuffed full of a variety of fresh produce, it will fill you up.", price: "$8"},
        {title:"BLT", text:"Interested in the Beary Veggie Sandwich but also love bacon? Say no more.", price: "$6"},
        {title:"Bagel and Lox", text:"Our house specialty, you can't go wrong with a hearty bagel topped with sustainably harvested salmon.", price: "$8"},
        {title:"Honeycomb", text:"Are you a bear like us? Then you will love our honeycomb. And, yes humans, it is just a piece of honeycomb, not the popular breakfast cereal.", price: "$6"},
        {title:"Beary Bowl", text:"Get a big ole bowl of our berries! Side of honey is $1 extra.", price: "$7"},
        {title:"The Beary Best Porridge", text:"Made by Baby Bear himself, this porridge is guarenteed to be just right, or your money back.", price: "$5"}
    ]
    arrLi.forEach(element => {
         //item
    const divItem=document.createElement("div");
    divItem.classList.add("item");
    divSection.appendChild(divItem);

    //title
    const divTitle=document.createElement("div");
    divTitle.textContent=element.title;
    divTitle.classList.add("title");
    divItem.appendChild(divTitle);

    //text
    const divText=document.createElement("div");
    divText.classList.add("text");
    divText.textContent=element.text;
    divItem.appendChild(divText);

    //item footer
    const itemFooter=document.createElement("div");
    itemFooter.classList.add("itemfooter");
    divItem.appendChild(itemFooter);
    //price
    const divPrice=document.createElement("div");
    divPrice.classList.add("price");
    divPrice.textContent=element.price;
    itemFooter.appendChild(divPrice);
    //image
    const divImage=document.createElement("div");
    divImage.classList.add("image");
    itemFooter.appendChild(divImage);
    });
}