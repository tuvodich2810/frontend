function findIndex(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}

console.log(findIndex([10, 20, 30, 40], 30));
// 2

console.log(findIndex(["apple", "banana", "orange"], "banana"));
// 1

console.log(findIndex([5, 8, 2, 9], 7));
// -1