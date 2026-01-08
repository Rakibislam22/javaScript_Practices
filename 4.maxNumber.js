const maxNumber = (num) => {
   return num.sort((a,b) => b-a)[0];
};
console.log(maxNumber([5, 1, 9, 3]));
