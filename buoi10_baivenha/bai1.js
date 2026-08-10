function swapFirstLast(arr) {
    if (arr.length < 2) {
        return arr;
    }

    let newArr = [...arr];

    let temp = newArr[0];
    newArr[0] = newArr[newArr.length - 1];
    newArr[newArr.length - 1] = temp;

    return newArr;
}

console.log(swapFirstLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]

console.log(swapFirstLast(["a", "b", "c"]));
// ["c", "b", "a"]

console.log(swapFirstLast([10]));