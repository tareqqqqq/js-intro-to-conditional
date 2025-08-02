const age=19;
if(age>18){
    console.log("vote dau")
}
else{
    console.log("ghumau")
}
age>18 ? console.log("vote dau") :  console.log("ghumau")

let price= 500;
const isLeader= false;
if(isLeader === true){
    price = 0
}
else{
    price=price+100
}
console.log(price)

price=isLeader === true ? 0 : price+100;

// semi -advance 

 if(isLeader === true){
    if(price>1000){
        price=price/2;

    }
    else{
        price=0
    }
 }
 else{
    price=price+100
 }


//  price=isLeader === true ? price>1000 ? price=price/2: 0 : price+100;
 price=isLeader === true ? 
                 price>1000 ? 
                     price/2: 0 
                     : price+100;


