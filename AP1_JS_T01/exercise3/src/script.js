// const first = 3, second = 6;
// const first = 0, second = 2;
// const first = 5, second = 5;
// const first = 1, second = 3;
// const first = 0, second = 0;

function getNOD(first, second) {
    while(second) {
        [first, second] = [second, first % second];
    }

    return first;
}

// console.log(getNOD(first, second));