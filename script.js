let data = document.querySelector("#qrText");
let img = document.querySelector("#qrImg");

function qrGenerator() {

    if(data.value.length > 0) {
        img.src = " https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + data.value;
        imgBox.classList.add("showImg");
    }
    else {
        imgBox.classList.add("error");
        setTimeout(()=> {
            imgBox.classList.remove("error");
        },1000)
    }
    
}