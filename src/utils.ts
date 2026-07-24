const B = "\x1b[1m";
const O = "\x1b[0m";

export function errorPointer(
     input: string,
     line: number,
     index: number,
     from: string = "GLOBAL",
     msg: string = "ERROR at:",
     logtype: string = "ERROR",
     file: string = "_PARSER_TMP"
) {
     // User@DESKTOP-K3M3HOQ MINGW64 ~/Desktop/pro/js-interpreter/debug
     // $ gcc afile.c -Wall
     // afile.c: In function 'main':
     // afile.c:4:10: warning: unused variable 'unUseD' [-Wunused-variable]
     // 4 |      int unUseD = 0;
     //      |          ^~~~~~
     return `[${logtype}][${from}]:\n`
          +`${B}${file}:${O} In function ${B}'${from}${O}':\n`
          +`${B}${file}:${line}:${index}:${O} ${msg}\n`
          +`${" ".repeat(5-line.toString().length)}${line} | ${getLine(input,line)}\n`
          +`      | ${" ".repeat(index)}^`;
}

export function getLine(input: string, line: number) {
     return input.replaceAll(/\r/g,"").split("\n")[line];
}

export function theptr(input: string, line: number, index: number) {
     return `${" ".repeat(5-line.toString().length)}${line} | ${getLine(input,line)}\n`
          +`      | ${" ".repeat(index)}^`;
}

export function peekptr(input: string, line: number, index: number) {
     // `${" ".repeat(5-line.toString().length)}${line} | ${getLine(input,line)}\n`
     //      +`      | ${" ".repeat(index)}^`;

     return [
          getLine(input, line),
          `${" ".repeat(index)}^`
     ];
}


// let a = "a long stream of text wow I love this shit";
// let idx = a.indexOf("text");

// console.log(cheekSpreader(a, idx));

import chalk from 'chalk';

export function cheekSpreader(input: string, idx: number, leeway: number = 5) {
     let leftLeeway = idx > 0 ? (leeway > idx-1 ? idx-1 : leeway) : 0;
     let leftAtRight = input.length-(idx+1);
     let rightLeeway = leftAtRight > leeway ? leeway : leftAtRight;

     return (
          input.substring(idx-leftLeeway, idx)+
          chalk.red(input[idx])+
          (rightLeeway > 0 ? input.substring(idx+1, idx+rightLeeway+1) : "")
     );
}
