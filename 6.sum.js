const sum = (a) => {
    let s = 0;
    a.forEach(element => {
        s += element;
    });
    return s;
};

console.log(sum([1, 2, 3, 4]))
