function multiplyArray(arr) {
    let result = 1;

    for (let i = 0; i < arr.length; i++) {
        result = result * arr[i];
    }

    return result;
}

console.log(multiplyArray([2, 3, 4]));
// 24

console.log(multiplyArray([5, 2, 3]));
// 30

console.log(multiplyArray([]));
// 1