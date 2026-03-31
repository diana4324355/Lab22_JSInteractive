export class Calculator {
    constructor() {
        this.display = document.getElementById("display");
        this.expression = "";
        this.hasError = false;
    }
    
    init() {
        document.querySelectorAll("button").forEach((button) => {
            button.addEventListener("click", () => {
                this.handleButtonClick(button.textContent);
            });
        });
        this.updateDisplay();
    }
    handleButtonClick(value) {
    if (this.hasError && value !== "C") {
        this.clear();
    }
    if (value === "C") {
        this.clear();
    } else if (value === "=") {
        this.calculate();
    } else {
        this.addToExpression(value);
    }
}
    addToExpression(value) {
    if (this.isOperator(value) && this.isLastCharOperator()) {
        this.expression = this.expression.slice(0,-1) + value;
    } else if (value === "." && this.hasDuplicateDot()) {
        return;
    } else if (this.isOperator(value) && !this.expression && value !== "-") {
        return;
    }else {
        this.expression += value;
    }
    this.updateDisplay();
}
    calculate() {
    if (!this.expression || this.hasError) return;
    try {
        const result = this.safeEvaluate(this.expression);
        if (!isFinite(result)) {
            throw new Error("Некорректный результат");
        }
        this.expression = String(result);
        this.hasError = false;
        this.updateDisplay();
    } catch (error) {
        this.showError("Ошибка");
    }
}
    safeEvaluate(expr) {
    if (!this.isValidExpression(expr)) {
        throw new Error("Invalid expression");
    }
    return eval(expr);
}
    isValidExpression(expr) {
    return !/[\+\-\*\/]{2,}/.test(expr) && 
           !/[\+\-\*\/]$/.test(expr);
}
    clear() {
    this.expression = "";
    this.hasError = false;
    this.updateDisplay();
}
    updateDisplay() {
    if (this.hasError) {
        this.display.value = "Ошибка";
    } else if (this.expression === "") {
        this.display.value = "0";
    } else {
        this.display.value = this.expression;
    }
}
    showError(message) {
    this.hasError = true;
    this.display.value = message;
    this.expression = "";
}
    isOperator(char) {
        return char === "+" ||  char === "-" || char === "*" || char === "/" 
    }
    isLastCharOperator() {
    if (this.expression.length === 0) return false;
    const lastChar = this.expression[this.expression.length - 1];
    return this.isOperator(lastChar);
}
    hasDuplicateDot() {
    const parts = this.expression.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    return lastPart.includes(".");
}
}
