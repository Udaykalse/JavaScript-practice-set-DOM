function removeDuplicates(arr) {
    const newArr = [...new Set(arr)];
    return newArr;
}
console.log(removeDuplicates([1, 2, 1, 2]));