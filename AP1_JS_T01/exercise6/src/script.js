// const rawString = "abcdef", mapCount = 1;
// const rawString = "aa", mapCount = 2;
// const rawString = "bad", mapCount = 1;

function alphabetMap(rawString, mapCount) {
    let currString = rawString;
    
    const map = {
        a: "def",
        b: "efc",
        c: "abe",
        d: "cba",
        e: "fba",
        f: "dcb"
    };

    while(mapCount--) {
        let temp = "";

        for(const sym of currString) {
            temp += map[sym];
        }

        currString = temp;
    }

    return currString;
}

// console.log(alphabetMap(rawString, mapCount));