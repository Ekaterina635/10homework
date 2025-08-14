// 1
function isPalindrome(str) {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}

console.log(isPalindrome("madam"));   
console.log(isPalindrome("hello"));     

// 2
function findShortestWord(sentence) {
  if (!sentence || sentence.trim() === "") {
    return "";
  }

  const words = sentence.split(" ");
  let shortestWord = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length < shortestWord.length) {
      shortestWord = words[i];
    }
  }

  return shortestWord;
}
const sentence = "This is a simple sentence";
const shortest = findShortestWord(sentence);
console.log(shortest); 

// 3
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
function createPhoneNumber(numbers){
  let format = "8(xxx) xxx-xxxx";
  
  for(let i = 0; i < numbers.length; i++)
  {
    format = format.replace('x', numbers[i]);
  }
  
  return format;
}
console.log(createPhoneNumber(numbers))

// 4
function findMinMaxSpread(arr) {
  return {
    min: Math.min(...arr),
    max: Math.max(...arr),
  };
}
const arr = [4, 2, 6, 9, 1];
console.log(findMinMaxSpread(arr))

// 5
function bubbleSort(arr) {
  const n = arr.length;
  let swapped;
  const newArr = [...arr]; 

  do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
      if (newArr[i] > newArr[i + 1]) {
        const temp = newArr[i];
        newArr[i] = newArr[i + 1];
        newArr[i + 1] = temp;
        swapped = true;
      }
    }
  } while (swapped);

  return newArr;
}

const numbers2 = [8, 3, 1, 2, 6];
const sortedNumbers = bubbleSort(numbers2);
console.log(sortedNumbers); 