const ages=[10,20,30,40,50];
const ages2=[1,2,3,4,5,6,6];
const ages3=[5,6,7,4,3,3,4,5,6];
const total=ages.concat(ages2).concat(ages3).concat([6,7]);
const total2=[...ages,...ages2,5,...ages3];
console.log(total2);

const nums=[10,20,10,40,2];
console.log(Math.max(...nums));