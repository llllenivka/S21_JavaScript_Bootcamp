// const arrayOfNumbers = [1, 2, 3, 4, 5, 6], num = 4;
// const arrayOfNumbers = [2, 4, 6, 8, 10], num = 8;
// const arrayOfNumbers = [-10, -5, 0, 5, 10], num = 0;	

function binarySearch(arrayOfNumbers, num) {
    let left = 0;
    let right = arrayOfNumbers.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arrayOfNumbers[mid] === num) {
            return mid;
        }

        if (arrayOfNumbers[mid] < num) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

// console.log(binarySearch(arrayOfNumbers, num));