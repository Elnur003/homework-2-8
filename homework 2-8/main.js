function averageEvenNumbers(arr) {
    if (arr.length === 0) {
        console.log("Не передали числа");
    return;
    }
let sum = 0;
let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) { 
        sum += arr[i];
        count++;
    }
}

if (count === 0) {
    console.log("Нет чётных чисел");
    return;
}

    const average = sum / count;
    console.log("Среднее чётных чисел:", average);
}

averageEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);