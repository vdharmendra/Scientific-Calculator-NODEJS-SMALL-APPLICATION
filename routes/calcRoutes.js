const express = require("express");
const router = express.Router();

// GET route → show calculator page
router.get("/", (req, res) => {
    res.render("index", { result: null });
});

// POST route → calculate result
router.post("/calculate", (req, res) => {
    const { num1, num2, operation } = req.body;
    let result;

    switch (operation) {
        case "sqrt":
            result = Math.sqrt(Number(num1));
            break;

        case "power":
            result = Math.pow(Number(num1), Number(num2));
            break;

        case "factorial":
            let n = Number(num1);
            if (n < 0) result = "Invalid input";
            else {
                result = 1;
                for (let i = 1; i <= n; i++) result *= i;
            }
            break;

        case "sin":
            result = Math.sin(Number(num1));
            break;

        case "cos":
            result = Math.cos(Number(num1));
            break;

        case "tan":
            result = Math.tan(Number(num1));
            break;

        default:
            result = "Invalid Operation";
    }

    res.render("index", { result });
});

module.exports = router;
