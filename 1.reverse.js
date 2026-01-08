const reverseString = (s) => {
    if(typeof s !== "string") return "Please Provide Sting value."
    return s.split("").reverse().join("");
}

console.log(reverseString("hello"));