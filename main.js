// 101

// function summa(son){
//     sum = 0
//     for(let i= 0;i <= son;i++){
//         sum += i
//     }
//     return sum
// }

// console.log(summa(10));

// ========================= 102 =================================

// function isTrue(son,obj){
//     return son <= obj.max && son >= obj.min;
// }

// let obj = {max : 10,min : 5}

// console.log(isTrue(10,obj));

// ========================= 103 =================================

// function isTrue(son){
//     let = kvd = son * son;
//     kvd = String(kvd)
//     son = String(son)
//     return kvd.endsWith(son);
// }

// console.log(isTrue(6));

// ========================= 104 =================================

// function main(arr){
//     let arr2 = []
//     for(let i=0;i < arr.length;i++){
//         arr2[i] = arr[i] += i;
//     }
//     return arr2
// }

// console.log(main([0,0,0,0,0]));

// ========================= 105 =================================

// function main(arr){
//     let arr2 = []
//     for(let i=0;i < arr.length;i++){
//         if(arr[i] !== "fanta" && arr[i] !== "cola"){
//             arr2.push(arr[i])
//         }
//     }
//     return arr2
// }

// console.log(main(["fanta","cola","water"]));

// ========================= 106 =================================

// function count_son(son){
//     let count = 1
//     for(let i =0;son > 10;i++){
//         son = son / 10 
//         count ++
//     }
//     return count
// }

// console.log(count_son(1111110));

// ========================= 107 =================================


// function eng_katta_holat(son) {
//     if (son >= 0 && son < 1000) {
//         let result;

//         let bir = son % 10;
//         let ikki = Math.trunc(son / 10) % 10;
//         let uch = Math.trunc(son / 100);

//         if (bir >= ikki && bir >= uch && ikki >= uch) {
//             result = String(bir) + ikki + uch;
//             return Number(result);
//         }

//         if (bir >= ikki && bir >= uch && uch >= ikki) {
//             result = String(bir) + uch + ikki;
//             return Number(result);
//         }

//         if (ikki >= bir && ikki >= uch && bir >= uch) {
//             result = String(ikki) + bir + uch;
//             return Number(result);
//         }

//         if (ikki >= bir && ikki >= uch && uch >= bir) {
//             result = String(ikki) + uch + bir;
//             return Number(result);
//         }

//         if (uch >= ikki && uch >= bir && bir >= ikki) {
//             result = String(uch) + bir + ikki;
//             return Number(result);
//         }

//         if (uch >= ikki && uch >= bir && ikki >= bir) {
//             result = String(uch) + ikki + bir;
//             return Number(result);
//         }
//     }
// }

// console.log(eng_katta_holat(123))
// console.log(eng_katta_holat(456))
// console.log(eng_katta_holat(999))
// console.log(eng_katta_holat(201))

// ========================= 108 =================================


// function random(son1, son2) {
//     while (true) {
//         let son = Math.random() * (son2 - son1) + son1;

//         if (son > son1 && son < son2) {
//             return Math.floor(son);
//         }
//     }
// }

// console.log(random(1, 4));

// ========================= 109 =================================


// function Narstatic(son) {
//     let aslSon = son;
//     son = String(son).split("");

//     let summa = 0;

//     for (let i of son) {
//         summa += Number(i) ** son.length;
//     }

//     return summa == aslSon;
// }

// console.log(Narstatic(153))
// console.log(Narstatic(123))
// console.log(Narstatic(370))
// console.log(Narstatic(9474))

// ========================= 110 =================================


function katta_harf(text){
    let count = 0
    for(let i of text){
        if( i >= "A" && i <= "Z"){
            count ++;
        }
    }
    return count
}

console.log(katta_harf("jxkjvdvbJXKJVBIDVBUDCozxnodfnvdf"));
