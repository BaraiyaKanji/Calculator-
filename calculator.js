let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");

let Sttring = "";
let operators = ["+", "-", "*", "/", "%", "**"];

buttons.forEach(button => {
    button.addEventListener("click", (evt) => {

        let value = evt.target.innerText;
        let lastChar = Sttring.slice(-1);

        if (value === "=") {
            try {
                Sttring = eval(Sttring).toString();
                input.value = Sttring;
            } catch {
                input.value = "Error";
                Sttring = "";
            }
        }
        else if (value === "C") {
            Sttring = "";
            input.value = "";
        }
        else if (value === "Dt") {
            Sttring = Sttring.slice(0, -1);
            input.value = Sttring;
        }
        else if (operators.includes(value)) {
            if (Sttring === "" || operators.includes(lastChar)) {
                return; // operator repeat block
            }
            Sttring += value;
            input.value = Sttring;
        }
        else {
            Sttring += value;
            input.value = Sttring;
        }
    });
});
