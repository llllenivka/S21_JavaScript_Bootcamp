// const arrayOfNumbers = [1, 2, 3], period = 3;
// const arrayOfNumbers = [1, 2, 3], period = 1;
// const arrayOfNumbers = [1, 2, 3], period = 2;

function sma(arrayOfNumbers, period) {
    const smaValues = [];
    let sum = 0;

    for(let i = 0; i < arrayOfNumbers.length; i++) {
        sum +=arrayOfNumbers[i];

        if(i >= period) {
            sum -= arrayOfNumbers[i - period];
        }

        smaValues.push(sum / period);
    }

    return smaValues;
}


// console.log(sma(arrayOfNumbers, period));