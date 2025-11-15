const arr = [1, 2, [3, 4, [5]]];

const flattenArr = (arr) => {
    return arr.reduce((a, n) => {
        return a.concat(
            Array.isArray(n) ? flattenArr(n) : n
        )
    }, []);
}

console.log(flattenArr(arr));