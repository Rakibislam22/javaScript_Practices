const removeDuplicates = (numbers) => {
    let newNumbers = [];
    numbers.forEach(n => {
        if (!newNumbers.includes(n)) {
            newNumbers.push(n);
        }
    })
    return newNumbers;
};

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))
