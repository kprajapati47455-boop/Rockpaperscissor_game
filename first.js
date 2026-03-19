const baseurl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".From select");
const tocurr = document.querySelector(".To select");
const msg = document.querySelector(".msg");


  const updatechangerate=async()=>{
 let amount = document.querySelector(".amount input");
   let amtvalue = amount.value;
   if (amtvalue === "" || amtvalue < 1) {
      amtvalue = 1;
      amount.value = "1";
  }
   const url = `${baseurl}/${fromcurr.value.toLowerCase()}.json`;
   let responce = await fetch(url);
   let data = await responce.json();
   let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
   

   let finalamount = (amtvalue * rate).toFixed(2);
   msg.innerText = `${amtvalue} ${fromcurr.value} = ${finalamount} ${tocurr.value}`;
   
}

for (let select of dropdowns) {
   for (currcode in country_codelist) {

      let newoption = document.createElement("option");
      newoption.innerText = currcode;
      newoption.value = currcode;
      if (select.name == "from" && currcode == "USD") {
         newoption.selected = "selected";
      }
      else if (select.name == "to" && currcode == "INR") {
         newoption.selected = "selected";
      }
      select.append(newoption);
   }
   select.addEventListener("change", (evt) => {
      updateFlag(evt.target);
   });
}
const updateFlag = (element) => {
    
   let currcode = element.value;
   let contrycode = country_codelist[currcode];
   let newsrc = `https://flagsapi.com/${contrycode}/flat/64.png`;
   let img = element.parentElement.querySelector("img");
   img.src = newsrc;
};
btn.addEventListener("click", (evt) => {
   evt.preventDefault();
  
updatechangerate();
   

  

})
window.addEventListener("load",()=>{

updatechangerate();
})
