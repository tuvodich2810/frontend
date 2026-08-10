function separateEvenOdd(arr) {
    let even = [];
    let odd = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even.push(arr[i]);
        } else {
            odd.push(arr[i]);
        }
    }

    return [even, odd];
}

console.log(separateEvenOdd([1, 2, 3, 4, 5, 6]));
// [[2, 4, 6], [1, 3, 5]]

console.log(separateEvenOdd([10, 15, 22, 7]));