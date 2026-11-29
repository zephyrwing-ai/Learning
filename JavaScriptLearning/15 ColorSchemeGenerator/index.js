const getSchemeEl = document.getElementById("get-scheme")
let inputEl = document.getElementById("seed-color")
let modeEl = document.getElementById("color-mode")
let colorListEl = document.getElementById("colorList")
const toast = document.getElementById("toast");

getSchemeEl.addEventListener("click", function() {
    const url = `https://www.thecolorapi.com/scheme?hex=${inputEl.value.slice(1)}&mode=${modeEl.value}&count=5`
    
    console.log(url)

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data.colors)
            let html = ""
            for (let color of data.colors){
                html += `
                        <div class="color-list" data-hex="${color.hex.value}">
                            <div class="colorDisplay" 
  
                            style="background-color: ${color.hex.value}">
                            </div>
                            <p class="colorValue">${color.hex.value}</p>
                        </div>
                        `
            }
            colorListEl.innerHTML = html
        })
    .catch(error => {
            console.log("Error:", error)
        })
})


colorListEl.addEventListener("click", function(event) {
    const target = event.target.closest(".color-list");

    if (!target || !colorListEl.contains(target)) return;

    const hexValue = target.dataset.hex;

    navigator.clipboard.writeText(hexValue)
        .then(() => {
            console.log("Copy Succeed!")
            toast.textContent = `Copied ${hexValue}`
            toast.classList.add("show");

            setTimeout(() => {
                toast.classList.remove("show");
            }, 1500);
        })
        .catch(error => console.log("Copy failed:", error));
})
        
