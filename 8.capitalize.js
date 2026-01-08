const capitalize = (sen) => {
    wordArray = sen.split(" ");
    for(let i = 0; i<wordArray.length; i++){
        let word = wordArray[i];
        word = word.charAt(0).toUpperCase() + word.slice(1);
        wordArray[i] = word;
    }
    return wordArray.join(" ");
};

console.log(capitalize("hello world"))
