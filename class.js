class student{
   constructor(sId,sName){
    this.id=sId;
    this.name=sName;
    this.scholl='sust';
   }
}

const stu1=new student(1,'limon');
const stu2=new student(2,'emon');
console.log(stu1.scholl,stu2);