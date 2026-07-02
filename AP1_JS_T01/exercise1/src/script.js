// const start = 0, end = 5;
// const start = 3, end = 3;
// const start = 8, end = 0;
// const start = 0, end = 0;

function range(start, end) {
    const result = [];

    for(let i = start; i <= end; i++) {
        result.push(i);
    }

    return result;
}

// console.log(range(start, end));