
export default class MyController{
    constructor() {
        this.iconContainer = document.querySelector(".icon-container");
        this.popup = document.querySelector(".share-popup");

        if (!this.iconContainer || !this.popup) {
            console.error("Element fehlt!");
            return;
        }

        // Button im Popup holen (egal ob display:none)
        this.sharePopupIconContainer = this.popup.querySelector(".share-popup-icon-container");

        console.log("sharePopupIconContainer:", this.sharePopupIconContainer);

        // Öffnen
        this.iconContainer.addEventListener("click", () => {
            console.log("Wir click on iconCOntainer");
            this.popup.classList.toggle("active");
            this.iconContainer.classList.toggle("active");
            const icon=this.iconContainer.querySelector("img");
            console.log(`icon.src:${icon.src}`);
            if(this.popup.classList.contains("active")){
                icon.src="./images/icon-share-white.svg";
                /*this.iconContainer.style.backgroundColor =
    "hsl(217, 19%, 35%)";*/
            }else{
                icon.src="./images/icon-share.svg"
            }
            console.log(`icon.src:${icon.src}`);
        });

        // Schließen
        this.sharePopupIconContainer.addEventListener("click", () => {
            console.log("Wir click on share popup icon container");
            this.popup.classList.remove("active");
            this.iconContainer.classList.remove("active");
            const icon = this.iconContainer.querySelector("img");
console.log(`icon.src:${icon.src}`);
            icon.src = "./images/icon-share.svg";
            console.log(`icon.src:${icon.src}`);
        });
    }
}
document.addEventListener("DOMContentLoaded",()=>{new MyController();

});