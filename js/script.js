const numbers = [1, 2, 3];
console.log(
  `Друге число з масиву ${numbers} змінено на ${(numbers[1] = 10)}. Останній результат: ${numbers}`
);

console.log("------------------------");

const strings = ["Hello", "World", "!!!"];
strings[strings.length] = "Lorem";
console.log(
  `До массиву рядків доданий ще один рядок. Останній результат: ${strings}`
);

console.log("------------------------");

const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;
for (const num of numbersArray) {
  if (num < 0) {
    continue;
  } else {
    sum += num;
  }
}
console.log(`Сумма чисел масиву ${numbersArray} = ${sum}`);

console.log("------------------------");

const newNumbersArray = [11, 12, 13, 14, 15];
console.log(`Массив чисел ${newNumbersArray} виводиться:`);

for (const num of newNumbersArray) {
  console.log(num);
}

console.log("------------------------");

const stringsArray = ["Lorem", "ipsum", "consectetur", "tempor", "magna"];
console.log(`Массив ${stringsArray}. Виводяться слова, які більше 5 символів:`);
for (const text of stringsArray) {
  if (text.length <= 5) {
    continue;
  } else {
    console.log(text);
  }
}

console.log("------------------------");

const newBigNumberArray = [21, 22, 23, 24, 25, 126, 27, 278, 89, 30];
let bigNumber = newBigNumberArray[0];
for (const newNumber of newBigNumberArray) {
  if (bigNumber < newNumber) bigNumber = newNumber;
}
console.log(bigNumber);

console.log("------------------------");

const otherNumbers = [20, 35, 67, 88, 102, 98, 11, 2, 25, 36];
console.log(`В массиві ${otherNumbers} парні числа:`);

for (let i = 0; i < otherNumbers.length; i += 1) {
  if (otherNumbers[i] % 2 === 1) {
    continue;
  } else {
    console.log(otherNumbers[i]);
  }
}
