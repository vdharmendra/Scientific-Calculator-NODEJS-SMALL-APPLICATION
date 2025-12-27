
function sqrt(num) {
    return Math.sqrt(num);
}

function power(base, exp) {
    return Math.pow(base, exp);
}

function factorial(num) {
    if (num < 0) return "Invalid input";
    if (num === 0 || num === 1) return 1;

    let fact = 1;
    for (let i = 2; i <= num; i++) {
        fact *= i;
    }
    return fact;
}

function sin(num) {
    return Math.sin(num); // radians
}

function cos(num) {
    return Math.cos(num);
}

function tan(num) {
    return Math.tan(num);
}

module.exports = {
    sqrt,
    power,
    factorial,
    sin,
    cos,
    tan
};
