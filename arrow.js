function doubleIt(num){
    return num*2;
}
console.log(doubleIt(10));

const doubleNum=function(num){
    return num*2;
}
console.log(doubleNum(100));

const doubleSum=num=>num*2;
console.log(doubleSum(20));

const d=(x,y)=>x+y;
console.log(d(10,100));

const give5=()=>5;
console.log(give5());

const bigNUms=(x,y)=>{
    const sum=x+y;
    const diff=x-y;
    return sum*diff;
}
console.log(bigNUms(3,3));