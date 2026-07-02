// const arr = [1, 2, 3, 4, 5], sum = 6;
// const arr = [1, 0, 5], sum = 2;
// const arr = [1, 0], sum = 1;
// const arr = [1, 2, 3, 4, 5], sum = 0;

function getNumbersIdBySum(arrayOfNumbers, sum) {
    const length =  arrayOfNumbers.length;

    for(let i = 0; i < length; i++) {
        for(let j = i + 1; j < length; j++) {
            if(arrayOfNumbers[i] + arrayOfNumbers[j] === sum) {
                return [i, j];
            }
        }
    }

    return null;
}

// console.log(getNumbersIdBySum(arr, sum));