// const touple = [2, 10];
// const touple = [2, 2];

function getSimpleNumbers(touple) {
    let IsSimpleNum = new Array(touple[1] + 1).fill(true);

    IsSimpleNum[0] = false;
    IsSimpleNum[1] = false;

    for(let i = 0; i < IsSimpleNum.length; i++){
    
        if(IsSimpleNum[i] === false) {
            continue;
        }

        for(let j = i + 1; j < IsSimpleNum.length; j++) {

            if(IsSimpleNum[j] === false) {
                continue;
            }

            if(j % i === 0) {
                IsSimpleNum[j] = false;
            }
        }
    }

    let result = [];

    for(let i = 0; i < IsSimpleNum.length; i++) {
        if(IsSimpleNum[i] === true) {
            result.push(i);
        }
    }

    return result;
}

// console.log(getSimpleNumbers(touple));
