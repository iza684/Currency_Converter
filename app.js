const BASE_URL ="https://2024-03-06.currency-api.pages.dev/v1/currencies";

const dropdowns =document.querySelectorAll(".dropdown select");
const btn =document.querySelector("form button ");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");

for (let select of dropdowns){
    for(let currcode in countryList){
        let newoptions =document.createElement("option");
        newoptions.innerText=currcode;
        newoptions.value=currcode;
        select.append(newoptions);
        if(select.name ==="from" && currcode==="USD"){
            newoptions.selected="selected";
        }
    
        if(select.name ==="to" && currcode==="INR"){
            newoptions.selected="selected";
        }
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
        updateBackground();
    });
} 

const updateflag=(Element)=>{
let currcode=Element.value;
let countrycode=countryList[currcode];
let newsrc =`https://flagsapi.com/${countrycode}/flat/64.png`;
 let img = Element.parentElement.querySelector("img");
 img.src=newsrc;
};

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amountval = amount.value;

    if (amountval === "" || amountval < 1) {
        amountval = 1;
        amount.value = "1";
    }

  
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;

    try {
        let response = await fetch(URL);
        if (!response.ok) {
            throw new Error("Currency data not found!");
        }

        let data = await response.json();
      
        let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];

        let finalAmount = (amountval * rate).toFixed(2);

        document.querySelector(".msg").innerText =
            `${amountval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;

    } catch (error) {
        console.error("Error fetching exchange rate:", error);
    }
});

const updateBackground = () => {
    let fromCode = countryList[fromcurr.value];
    let toCode = countryList[tocurr.value];

    let fromFlag = `https://flagsapi.com/${fromCode}/flat/64.png`;
    let toFlag = `https://flagsapi.com/${toCode}/flat/64.png`;

     document.body.style.background = `
        url(${fromFlag}) left center / 50% 100% no-repeat,
        url(${toFlag}) right center / 50% 100% no-repeat`;
}
updateBackground();

