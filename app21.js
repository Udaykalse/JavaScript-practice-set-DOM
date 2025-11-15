function secondLargest(arr) {
    const uni = [...new Set(arr)];
    uni.sort((a, b) => b - a);
    return uni[1];
};

console.log(secondLargest([10, 5, 8, 20, 20]));
console.log('------------------------------------------------------------------')


function secondLargest1(arr) {
    let f = -Infinity, s = -Infinity;
    for (let num of arr) {
        if (num > f) {
            s = f;
            f = num;
        } else if (num > s && num !== f) {
            s = num;
        }
    }
    return s;
}














console.log(secondLargest1([10, 5, 8, 20, 20])); 
