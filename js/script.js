document.getElementById("select-model").selectedIndex = 0;
items = "";


function display_result(selected_item){
  items += selected_item;
  document.getElementsByClassName("current-operand")[0].innerHTML = items;
}

function del(){
  items = items.slice(0, -1);
  document.getElementsByClassName("current-operand")[0].innerHTML = items;
}

function clear_btn(){
  items = "";
  document.getElementsByClassName("current-operand")[0].innerHTML = items;
  document.getElementsByClassName("previous-operand")[0].innerHTML = items;
}

function change_model(){
  document.getElementsByClassName("buttons-grid")[0].style = "display: grid;";
  document.getElementsByClassName("display")[0].hidden = false;
  
  const model = document.getElementById("select-model").selectedIndex;
  if (model == 0){
    document.getElementsByClassName("converter-section")[0].hidden = true;
    document.getElementById("operator-1").hidden = true;
    document.getElementById("operator-2").hidden = true;
    document.getElementById("operator-3").hidden = true;
    document.getElementById("operator-4").hidden = true;
    document.getElementById("operator-5").hidden = true;
    document.getElementById("operator-6").hidden = true;
  }
  else if (model == 1){
    document.getElementsByClassName("converter-section")[0].hidden = true;
    document.getElementById("operator-1").hidden = false;
    document.getElementById("operator-2").hidden = false;
    document.getElementById("operator-3").hidden = false;
    document.getElementById("operator-4").hidden = false;
    document.getElementById("operator-5").hidden = false;
    document.getElementById("operator-6").hidden = false;
  } else {
    document.getElementsByClassName("buttons-grid")[0].style = "display: none;";
    document.getElementsByClassName("display")[0].hidden = true;
    document.getElementsByClassName("converter-section")[0].hidden = false;
  }
}

function redirect(redirect_url){
  window.location = redirect_url;
}


// کد هوش مصنوعی برای عملگر های حرفه ای
function prepareExpression(expr){
  if (!expr || typeof expr !== "string") return "";

  expr = expr.trim();

  expr = expr.replace(/رادیکا[لن]/g, "√");

  expr = expr.replace(/×/g, "*")
             .replace(/÷/g, "/")
             .replace(/\^/g, "**");

  expr = expr.replace(/\s+/g, "");

  const funcs = {
    "sin": "Math.sin",
    "cos": "Math.cos",
    "tan": "Math.tan",
    "log": "Math.log10"
  };
  for (const name in funcs){
    const mathName = funcs[name];
    expr = expr.replace(new RegExp(name + "\\(", "gi"), mathName + "(");
  }

  for (const name in funcs){
    const mathName = funcs[name];
    expr = expr.replace(new RegExp(name + "(-?\\d+(?:\\.\\d+)?)", "gi"), function(m, p1){
      return mathName + "(" + p1 + ")";
    });
  }

  expr = expr.replace(/(Math\.sin|Math\.cos|Math\.tan|Math\.log10)(-?\d+(\.\d+)?)/g, function(m, fn, num){
    return fn + "(" + num + ")";
  });

  expr = expr.replace(/√\(/g, "Math.sqrt(");
  expr = expr.replace(/√(-?\d+(\.\d+)?)/g, function(_, n){
    return "Math.sqrt(" + n + ")";
  });

  expr = expr.replace(/(\d|\))(?=(Math\.|Math\.sqrt|Math\.sin|Math\.cos|Math\.tan|Math\.log10))/g, "$1*");

  expr = expr.replace(/\s+/g, "");

  return expr;
}

function calculate(){
  document.getElementsByClassName("previous-operand")[0].innerHTML = items;
  try {
    if (!items || items.trim() === "") {
      document.getElementsByClassName("current-operand")[0].innerHTML = "";
      return;
    }

    const finalExpr = prepareExpression(items);
    if (!/^[0-9+\-*/().*Mathsdincoagtlrepx√]+$/i.test(finalExpr)) {
    }

    const result = eval(finalExpr); 

    if (typeof result === "number" && !isNaN(result) && isFinite(result)) {
      document.getElementsByClassName("current-operand")[0].innerHTML = result;
      items = result.toString();
    } else {
      document.getElementsByClassName("current-operand")[0].innerHTML = "Error";
      items = "";
    }
  } catch (err) {
    document.getElementsByClassName("current-operand")[0].innerHTML = "Error";
    items = "";
    console.error("Calc error:", err);
  }
}

// کد هوش مصنوعی برای رسپانسیو شدن منو در گوشی
const hamburgerBtn = document.getElementById("hamburgerBtn");
const sideMenu = document.getElementById("sideMenu");

hamburgerBtn.addEventListener("click", () => {
    sideMenu.classList.toggle("active");
});
