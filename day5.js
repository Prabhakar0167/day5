//Basic Operations on JavaScript Strings

// Finding the length of a String
let str = "Hello, World!";
console.log(str.length); 

//String Concatenation
let str1 = "Hello";
let str2 = "World";
let result = str1 + " " + str2;
console.log(result);

//3. Escape Characters
let str3 = "He said, \"Hello!\"";
let str4 = 'It\'s a nice day!';
console.log(str3);
console.log(str4);

//  Breaking Long Strings
let longStr = "This is a very long string that needs to be broken into multiple lines for better readability.";
console.log(longStr);

//Find Substring of a String
let mainStr = "Hello, World!";
let subStr = "World";
console.log(mainStr.includes(subStr));

//Convert String to Uppercase and Lowercase
let text = "JavaScript is little complex.";
console.log(text.toUpperCase());

let text2 = "JAVASCRIPT IS LITTLE COMPLEX.";
console.log(text2.toLowerCase());

//String Search in JavaScript
let searchStr = "JavaScript is a programming language.";
let i = searchStr.indexOf("programming");
console.log(i);

//String Replace in JavaScript
let s1 = "JavaScript is a little complex.But it is easy to learn.";
let s2 =s1.replace("JavaScript", "Python");
let s3 =s1.replace("little complex", "hard");
let s4 =s1.replace("easy", "very easy");
console.log(s2);
console.log(s3);
console.log(s4);

//Trimming Whitespace from String
let s5 = "    JavaScript is a programming language  ";
let s6 = s5.trim();
console.log(s6);

//Access Characters from String
let s7 = "Python is a programming Language,";
let char1 = s7.charAt(2);
let char2 = s7.charAt(4);
let char3 = s7.charAt(7);
let char4 = s7.charAt(12);
console.log(char1);
console.log(char2);
console.log(char3);
console.log(char4);

//String Comparison in JavaScript
let s8 = "Prabhakar";
let s9 = "Prabhakar";
console.log(s8 === s9);

//Passing JavaScript String as Objects
let s10 = new String("Hello, World!");
console.log(s10);


///JavaScript String Methods

//slice()
let text1 = "JavaScript is a programming language";
let result1 = text1.slice(0, 10);
let result2 = text1.slice(7,11);
let result3 = text1.slice(14);
console.log(result1);
console.log(result2);
console.log(result3);

//substring()
let text3 = "Javascript";
let result4 = text3.substring(0, 4);
let result5 = text3.substring(4, 7);
console.log(result4);
console.log(result5);

//substr()
let text4 = "JavaScript is a programming language";
let result6 = text4.substr(0, 10);
let result7 = text4.substr(7, 4);
let result8 = text4.substr(14, 11);
console.log(result6);
console.log(result7);
console.log(result8);

//replace()
let text5 = "JavaScript is a little complex.But JavaScript is easy to learn.";
let result9 = text5.replace("JavaScript", "Python");
let result10 = text5.replace("little complex", "hard");
console.log(text5);
console.log(result9);
console.log(result10);

//replaceAll()
let text6 = "JavaScript is a little complex.But JavaScript is easy to learn.";
let result11 = text6.replaceAll("JavaScript", "Python");
let result12 = text6.replaceAll("little complex", "hard");
console.log(text6);
console.log(result11);
console.log(result12);

//toUpperCase()
let text7 = "JavaScript is a little complex.";
let resultt = text7.toUpperCase();
console.log(resultt);

//toLowerCase()
let text8 = "JAVASCRIPT IS LITTLE COMPLEX.";
let resultt2 = text8.toLowerCase();
console.log(resultt2);

//concat()
let a ="java";
let b = a.concat("script", " is",  " a",  " programming",  " language");
console.log(b);

//trim()
let passwordInput = "      mypassword123        ";
let password = passwordInput.trim();
console.log(password);

//TrimStart()

let passwordInput2 = "      mypassword123        ";
let password2 = passwordInput2.trimStart();
console.log(password2);

//TrimEnd()
let passwordInput3 = "      mypassword123        ";
let password3 = passwordInput3.trimEnd();
console.log(password3);

//padStart()
let str5 = "5";
let paddedStr = str5.padStart(5, "0");
console.log(paddedStr);

let str6 = "Java";
let resultt3 = str6.padStart(10, "script");
console.log(resultt3);

//padEnd()
let str7 = "JavaScript";
let resultt4 = str7.padEnd(45, "  is a programming language");
console.log(resultt4);

//charAt()
let char = "Programmimg Language";
let charAtIndex = char.charAt(5);
let charAtIndex2 = char.charAt(10);
console.log(charAtIndex);
console.log(charAtIndex2);

//split
let text9 = "JavaScript-is-a-programming-language";
let words = text9.split("-",3);
let words2 = text9.split("-",4);
console.log(words);
console.log(words2);