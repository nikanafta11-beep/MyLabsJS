 // Функція перевірки на ціле число
function isInteger(num) {
    return Number.isInteger(num);
}

// Перевірка роботи isInteger
console.log(isInteger(1));     // true
console.log(isInteger(1.5));   // false
console.log(isInteger(-0.5));  // false



// Функція пошуку простих чисел на інтервалі [a, b]
function findPrimes(a, b) {
    for (let i = a; i <= b; i++) {

        if (i < 2) continue; // прості числа починаються з 2

        let isPrime = true;

        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            console.log(i);
        }
    }
}

// Приклад використання findPrimes
findPrimes(1, 20);
