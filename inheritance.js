class Parent{
    constructor(){
       this.faterName='abul kalam';
    }
}
class Child extends Parent{
    constructor(name){
        super();
        this.name=name;
    }
    getFullName(){
        return this.name+' '+this.faterName;
    }
}

const obj1=new Child('limon');
console.log(obj1.getFullName());