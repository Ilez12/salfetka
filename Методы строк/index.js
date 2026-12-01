let guestList = "Guests:\n  John\n  Pete\n  \tMary";
console.log(guestList);







alert( "\u00A9" ); // ©
alert( "\u{20331}" ); // 佫, редкий китайский иероглиф (длинный Юникод)
alert( "\u{1F60D}" );// 😍



// let str = 'Widget with id';
// alert( str.indexOf('Widget') ); // 0, потому что подстрока 'Widget' найдена в начале
// alert( str.indexOf('widget') ); // -1, совпадений нет, поиск чувствителен к регистру
// alert( str.indexOf("id") ); // 1, подстрока "id" найдена на позиции 1 (..idget with id)

let str = 'Widget with id';
//         012345678910111213
alert( str.indexOf('id' , 2) ) // 12