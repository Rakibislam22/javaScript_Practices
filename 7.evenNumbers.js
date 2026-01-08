const evenNumbers = (a) => {
    let evenNum = [];
    a.forEach(n => {
        if(n%2==0){
            evenNum.push(n);
        }
    });
    return evenNum;
};

console.log(evenNumbers([1, 2, 3, 4, 5, 6]));
