function pShow(buttons, paragraph) {
    buttons.addEventListener("click",() => {
        for (let j = 0; j < paras.length; j++) {
             paras[j].style.display = "none";
             }
        if (paragraph.style.display === "none") {
            paragraph.style.display = "block";
        }
        else {
            paragraph.style.display = "none";
        }
    })
}
let button = document.getElementsByClassName("Addition");
let paras = document.getElementsByClassName("hidden");
for (let index = 0; index < button.length; index++) {
    let btn = button[index]
    let para = paras[index]
    pShow(btn, para);
}





