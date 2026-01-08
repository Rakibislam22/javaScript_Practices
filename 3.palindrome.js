
const palindrome = (s) => {
    s2 = s.split("").reverse().join("");

    if(s === s2) return true;
    else return false;
};

console.log(palindrome("madam"));
console.log(palindrome("hello"));