// методы регулярных выражений
// test() - ищет совпадение и возвращает true / false
// match() - ищет совпадени и возвращает в виде массива
// replace() - ищет совпадени и заменяет на новое значение
// search() - поиск совпадение и возвращает индекс совпадения

// Флаг   //Применение
// i - С этим флагом поиск не зависит от регистра: нет разницы между A и a 
// g - С этим флагом поиск ищет все совпадения, без него – только первое.
// m - Многострочный режим
// s - Включает режим «dotall», при котором точка . может соответствовать символу перевода строки \n (рассматривается в главе Символьные классы).
// u - Включает полную поддержку Юникода. Флаг разрешает корректную обработку суррогатных пар (подробнее об этом в главе Юникод: флаг "u" и класс \p{...}).
// y - Режим поиска на конкретной позиции в тексте (описан в главе Поиск на заданной позиции, флаг "y")

// console.log("ilez hello Ilez".match(/Ilez/ig));
// Основные символы 
// Классы символов 
//**
//  *\d - цифры [0-9]
// *\w - буква, цифра, - [A-Za-z0-9_]
// *\s - пробельный символ
// *\D, \W, \S - отрицание(Не цифра, Не буква, Не пробел)
// * . - ЛЮбой символ кроме перевода строки

// Квантифакторы (количество)
/**
 * + - один и больше
 * ? - ноль или один
 * * - ноль и больше
 * {3} - ровно 3
 * {2 , 5} - от 2 до 5
 * {2, } - 2 и больше
//  */

// // якоря 
// // ^ - начало строки
// // $ - конец строки

// // Группа и альтернация 
// /**
//  * (...) - группа
//  * | - или 
//  * [abc] - любой  из символов a,b,c
//  * [^abc] - любой кроме a,b,c
//  * [a-z] - диапозон
//  *  */ 

// // console.log(/\ d+/.test("123")); // true
// // console.log(/\ d+/.test("Мага 28 лет"));// true
// // console.log(/\ w+/.test("Мага 28 лет"));// true
// // console.log(/\ s+/.test("Мага 28 лет"));// true

// // const email = /^[\W.-]+@[\W.-]+\.w{2,}$/
// // console.log(email.test("magomed@mail.ru"));


//  const phoneNumber = /^\+?\d{11}$/
//  console.log(phoneNumber.test("+79969509395"));
 



//  const word2 = /^[а-аЯ-Я]$/
//  console.log(word2.test("Привет"));

//  // ЭКРАНИРОВАНИЕ СПЕЦСИМВОЛОВ (. , + , * , ?, ( , ), и т.д)

//  const spenChar = /\./
//  console.log(specChar.test("Maga.Changa")); // ищет точку

// //  const spenChar2 = /\+/
// //  console.log(specChar2.test("Maga+Changa")); // ищет точку

// //  const str19 = /100\*/
// //  console.log(str19.test("У меня есть 100$")); 

// //  const str20 = "abc"
// //  console.log(str20.search(/b/)); 

// //  const str21 = "Hello World Maga"
// //  console.log(str21.replace(/Maga/ , "JS"))


// //   const str22 = "I Love JavaScript"
// //  console.log(str22.replace("/Javascript/, Python")); 

// //  const str28 = /\d/g
// //  console.log(str28.test("123456")); 
// //  console.log(str28.match(/\d/)); 


// //  const str11 = /\./
// //  console.log(str11.test("привет.Как дела?")); // true

// //  const str55 = "У меня 2 яблоко, 10 груш и 150 рублей"
// //  console.log(str55.match(/\d+/g))
 

// //  const str56 = "Крутой день! №JavaScript #cooding #100days"
// //  console.log(str56.match(/\#/g))

//  const str22= /^[A-Za-z0-9]{6,12}$/
//  console.log(str22.test("pass1234"))
 

//  const str23= "Это     очень   длинная    строка"
//  console.log(str23.replace(/\s/g, " "))



//  const phone = "89991234567"
//  console.log(phone.replace(/^8(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 ($1) $2 $3 $4"));


//  let string = 'some text execute'
//  let result = string.substring(string.indexOf(' ', string.indexOf(' ')+1), string.indexOf(' ')+1)
//  console.log(result);

//  let string = 'Price 150$ for this'
//  let reg = /\d+/
//  let result = string.match(reg)
//  console.log(result[0]);

// let string = '890300080'
// let result = string.replace('8', '')
// console.log(result);

// let str2 = 'some text execute'
// let str = str2.lastIndexOf(' ')
// console.log(str);

// let string = 'Gandalf The Grey'
// let reg = /\w+$/
// let result = string.match(reg)
// console.log(result[0]);

// let date1 = new Date('2022-10-10')
// let date2 = new Date('2022-10-10')
// console.log(date1 == date2);






 
 


 



 


 
 
 

