// 1-
function convertString(inputString){return +inputString}
console.log(convertString('123'));
// =========================
// 2-
const checkFalse = (myInput)=>{
if((myInput)){
console.log('valid');
}else{console.log("invalid");
}
}
checkFalse(null)
// =================================
// 3-
const printOdd = ()=>{
    for(let i=0; i<=10;i++){
        if(i%2==0){continue;}
        else{console.log(i);
        }
    }
}
printOdd()
// ===========================/
// 4-
const myRandomNums = [1,2,43345,5,6,444,,43294876,7,44,]
const newArr = myRandomNums.filter((num)=>{
            return num%2==0
    })
    console.log(newArr);
// ================================
// 5-
arr1=[1,2,3]; arr2=[4,5,6]
mergeArr = [...arr1,...arr2]
console.log(mergeArr);
// =============================
// 6-
function switchDay(day){
    switch(day){
        case 'saturday':
            return 7;
        case 'sunday':
            return 1;
        case 'monday':
            return 2;
        case 'tuesday':
            return 3;
        case 'wensday':
            return 4;
        case 'thursday':
            return 5;
        case 'friday':
            return 6;
    }
}
console.log(switchDay('monday'));

// =============================
// 7-
function getStrLength(arrStr){
    const newArr = arrStr.map((arrStr)=>{
        return (arrStr.length)
    })
    return (newArr)
}
console.log(getStrLength(["aaah", "ab", "abc", "h"]));

// ------------------------------
// 8
const divisible=(num)=>{
    if(num%3==0 && num%5==0){
        console.log('Divisible by both'); 
    }
    else if(num%3==0 || num%5==0){
        console.log('Divisible by one only number'); 
    }
}
divisible(25)
// ============================
// 9
const squareNum = (num)=>{
return num*num
}
console.log(squareNum(5));
// =========================================
// 10-
const person = {name: 'John', age: 25}
const destructObject = (obj)=>{
    const {name, age}= obj
    console.log(`${name} is ${age} years old`);
}
destructObject(person)
// ====================
// 11-
const sumAll = (...params)=>{
    sum = 0
    params.forEach((num)=>{
        sum+= num
    })    
console.log(sum);
}
sumAll(1, 2, 3, 4, 5,98)
// ======================================
// 12-
function returnSuccess(){
    return new Promise((reslove, reject)=>{
        setTimeout(()=>{
            reslove('success')
            reject('error!')
        },3000)
    })
}
returnSuccess().then(()=>console.log('success!')).catch((err)=>console.log(err))

// ===============================
// 13-
const largeNum = (numArr)=>{
temp = 0
// numArr.forEach((num)=>{
//     temp = num
//     console.log(num);
// })
for(let i=0; i < numArr.length ;i++){
    
    if(numArr[i]>numArr[i+1]){temp = numArr[i]
        
    }    
}
    console.log(temp);

}
largeNum([1, 3, 7, 2, 4, 9,7])
// =======================
// 14-
myobj = {name: "John", age: 30};

const objArr = (myobj)=>{
    const objarr=[]
    for(ele in myobj){
        objarr.push(ele)
}
    return objarr
}
console.log(objArr(myobj));

// =================
// 15-
function splitWord(word){
    return word.split(' ');
}
console.log(splitWord("The quick brown fox"));

// =================================
/*
essay Questions:
1- 
for(key in object){console.log(object[key]}
=> adjust array to be object and return key = index  
--------------
for(user of users){console.log(user)}
=> returns elements 
2- hoisting is moving declarations up to the start of the js file,
ex : console.log(x); => gives undefined because var is hoisted but don't know its value
var x = 10;
const and let aren't hoisted but stay in temporal dead zone thill declaration line
console.log(x); => gives rfefrence error
let x = 10

3- "===" strict comparison, compares value and type
"==" comparison, compare values only and convert type if needed
ex: ('123'==123)=> true/ ('123'===123)=>false
4-
5- type conversion: explicityly converting types
ex: let num = Number("123")
console.log(num)=>123
type coercion: implicit conversion ex: console.log("5" + 3) => 8
*/








