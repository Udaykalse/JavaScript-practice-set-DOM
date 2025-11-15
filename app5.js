// function multiply(a, b) {
//     console.log(a * b);
// };

// multiply(2, 3);

function nums() {
    let ans = 0;
    for (let i = 0; i < arguments.length; i++) {
        ans = ans + arguments[i];
    }
    return ans;
};

function numsV2(...numbers) {
    let ans = 0;
    for (let i = 0; i < numbers.length; i++) {
        ans = ans + numbers[i];
    }
    return ans;
};

let Tatal = numsV2(1, 2, 3, 4, 5, 6, 9, 0, 9, 0, 0, 0, 3, 2, 1, 3, 4);
console.log(Tatal);