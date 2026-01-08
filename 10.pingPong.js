const pingPong = () => {
    let list = [];
    for(let i=1; i<=20; i++){
        if(i%3 === 0 && i%5 === 0){
            list.push("PingPong")
        }
        else if(i%3===0){
            list.push("Ping");
        }
        else if(i%5 === 0){
            list.push("Pong");
        }
        else list.push(i);
    }
    console.log(list.join(","));
};

pingPong();
