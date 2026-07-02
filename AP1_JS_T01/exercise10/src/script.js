// const raw = "1010010001";
// const raw = "100100100";
// const raw = "11111";

function getMaxZeroCount(raw) {
    let maxLenght = 0;
    let currLength = 0;

    for(let i = 0; i < raw.length; i++){
        if(raw[i] === "0") {
            currLength++;
        } else {
            maxLenght = Math.max(maxLenght, currLength);
            currLength = 0;
        }
    }

    return Math.max(maxLenght, currLength);
}


// console.log(getMaxZeroCount(raw));