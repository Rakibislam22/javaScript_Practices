const countsVowels = (w) => {
        w = w.toLowerCase().split("");
        let c = 0;
        w.forEach(i => {
            if(i === 'a' || i === 'e' || i === 'i' || i === 'o' || i === 'u'){
                 c++;
            } 
           
        });
            
        return c;
};

console.log(countsVowels("programming"));
