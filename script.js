const botaoPix = document.getElementById("btnPix");
const pix = document.getElementById("pix");
const msg = document.getElementById("msg");

botaoPix.addEventListener("click", () => {
    navigator.clipboard.writeText(pix.innerText);

    msg.style.display = "block";

    setTimeout(() => {
        msg.style.display = "none";
    }, 3000);
});
