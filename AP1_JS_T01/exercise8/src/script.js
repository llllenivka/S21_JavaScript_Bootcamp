// const arrayOfNumbers = [38, 27, 43, 3, 9, 82];
// const arrayOfNumbers = [13, 45, 2, 11, 23, 17];
// const arrayOfNumbers = [90, 24, 15, 2, 7, 40];

function mergeSort(arrayOfNumbers) {

    if (arrayOfNumbers.length <= 1) {
        return arrayOfNumbers;
    }

    const mid = Math.floor(arrayOfNumbers.length / 2);

    return merge(
        mergeSort(arrayOfNumbers.slice(0, mid)),
        mergeSort(arrayOfNumbers.slice(mid))
    );
}

function merge(left, right) {
    const result = [];

    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }

    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }

    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }

    return result;
}


// console.log(mergeSort(arrayOfNumbers));

