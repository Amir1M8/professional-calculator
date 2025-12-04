function convertBases(lang){
    document.getElementsByClassName("converter-error")[0].style = "display: none;";
    const numberInput = document.getElementById("inputNumber").value.trim();
    const baseType = document.getElementById("selectBase").value;

    if(numberInput === ""){
        if (lang == "fa"){
            showError("لطفاً یک عدد وارد کنید!");
        } else{
            showError("Please enter valid number!");
        }
        return;
    }

    let decValue;

    try {
        switch(baseType){
            case "dec": decValue = parseInt(numberInput, 10); break;
            case "bin": decValue = parseInt(numberInput, 2); break;
            case "hex": decValue = parseInt(numberInput, 16); break;
            case "oct": decValue = parseInt(numberInput, 8); break;
            default: decValue = parseInt(numberInput, 10);
        }

        if(isNaN(decValue)){
            if (lang == "fa"){
                showError("عدد وارد شده معتبر نیست!");
            }
            else{
                showError("Input number is not valid!");
            }
            return;
        }

        document.getElementById("decOutput").innerText = decValue.toString(10);
        document.getElementById("binOutput").innerText = decValue.toString(2);
        document.getElementById("hexOutput").innerText = decValue.toString(16).toUpperCase();
        document.getElementById("octOutput").innerText = decValue.toString(8);

    } catch(e){
        if (lang == "fa"){
            showError("خطا در تبدیل عدد!");
        }
        else{
            showError("Error in convert!");
        }
    }
}

function showError(msg){
    let errorDiv = document.getElementsByClassName("converter-error")[0];

    errorDiv.innerText = msg;
    errorDiv.style = "display: block;";
}
