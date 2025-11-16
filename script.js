//             🔥 Slice Practice Questions(non - destructive)

// Q1:

// Ek array hai: [5, 10, 15, 20, 25, 30] Isme se sirf 3rd se 5th element tak ka new array banao.

var arr_1 = [5, 10, 15, 20, 25, 30] 

console.log(arr_1);

var newEle_1 = arr_1.slice(2, 5)

console.log(newEle_1);

//     Q2:

// Ek array: ["a", "b", "c", "d", "e"] Isme se "b", "c", "d" ko slice karke naya array banao.

var arr_2 = ["a", "b", "c", "d", "e"]

console.log(arr_2);

var newEle_2 = arr_2.slice(1, 4)

console.log(newEle_2);

//     Q3:

// Array: [1, 2, 3, 4, 5] Isme se last 2 elements ko slice karke new array banao.

var arr_3 = [1, 2, 3, 4, 5]

console.log(arr_3);

var newEle_3 = arr_3.slice(3, )

console.log(newEle_3);

//     Q4:

// Array: ["red", "blue", "green", "yellow"] Isme se index 1 se end tak ka slice banao.

var arr_4 = ["red", "blue", "green", "yellow"]

console.log(arr_4);

var newEle_4 = arr_4.slice(1, )

console.log(newEle_4);

//     Q5:

// Array: [100, 200, 300, 400, 500] Is array ko copy karo using slice().

var arr_5 = [100, 200, 300, 400, 500]

console.log(arr_5);

var newEle_5 = arr_5.slice()

console.log(newEle_5);



//                 🔥 Splice Practice Questions(destructive)

//     Q6:

// Array: [10, 20, 30, 40, 50] Isme se 20 aur 30 ko splice karke remove karo.

var arr_6 = [10, 20, 30, 40, 50]

var newEle_6 = arr_6.splice(1, 2)

console.log(arr_6);

console.log(newEle_6);

//     Q7:

// Array: ["Ali", "Bilal", "Hassan"] "Bilal" ko hatake uski jagah "Umer", "Usman" insert karo.

var arr_7 = ["Ali", "Bilal", "Hassan"]

var newEle_7 = arr_7.splice(1,1, "Umer", "Usman")

console.log(arr_7);

console.log(newEle_7);

//     Q8:

// Array: [1, 2, 3, 4, 5] Isme se 3rd element delete karo using splice.

var arr_8 = [1, 2, 3, 4, 5]

var newEle_8 = arr_8.splice(2,1)

console.log(arr_8);

console.log(newEle_8);

//     Q9:

// Array: ["car", "bike", "bus"] Index 1 per "train" add karo using splice.

var arr_9 = ["car", "bike", "bus"] 

var newEle_9 = arr_9.splice(1,1, "Train")

console.log(arr_9);

console.log(newEle_9);

//     Q10:

// Array: [2, 4, 6, 8, 10] Isme se middle ke 6, 8 remove kar ke ek hi value 99 insert karo.

var arr_10 = [2, 4, 6, 8, 10]

var newEle_10 = arr_10.splice(2,2, 99)

console.log(arr_10);

console.log(newEle_10);

