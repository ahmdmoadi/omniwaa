// deno-lint-ignore-file


const DEBUG = true;
const DEV_owfile = "./labsubjects/strings.ow";

import fs from "node:fs";

import {
     TokenType,
     Token,
     keywords,
     multichar_ops,
     escapable,
} from "./lexer.t.ts"
import { errorPointer, cheekSpreader, peekptr } from "./utils.ts";

export function tokenize(s: string) {
     let i = 0;

     let tokens = [];

     let line = 0, char = 0;

     // strip CR from CRLF
     s = s.replace(/\r/g, "");

     /////////////////////
     // lexer main loop //
     /////////////////////
     while(i < s.length) {

          // console.log(">", s[i]);

          /**Current Token */ // jsdoc in ts OMegalul
          let c = s[i];

          // skip spaces, tabs
          if(/[ \t]/.test(c)) {
               i++; char++;
               continue;
          }

          // handle single line comments
          if(
               /\//.test(s[i+0]) &&
               /\//.test(s[i+1])
          ) {
               i+=2;
               char+=2;
               do {
                    i++;
                    char++;
               } while(i < s.length && s[i] !== "\n");

               // takeover newline and skip it.
               // if(s[i] === "\n"){
               //      i++;
               //      char++;
               // }
               continue;
          }

          // handle strings
          if(/["']/.test(c)) {

               
               let start = char;
               let accum = "";

               let INSIDE = true;

               // check for empty string
               let openedWith = s[i]; // either ' or "
               if(s[i+1] === openedWith) {
                    INSIDE = false;
                    tokens.push({
                         type: TokenType.STRING,
                         value: "",
                         line,
                         char
                    });
                    i+=2;
                    char+=2;
                    continue;
               }

               let dummy = s[i];

               // skip opening quote
               i++;
               char++;

               // LOOK HERE ok ._. here starts actual string content.. eating... We be doing fyne 2nite huh
               do {
                    if(!INSIDE) throw EvalError("Critical!");
                    if(s[i] === "\\") { // HANDLE ESCAPES
                         // skip the bkslash
                         i++; char++;

                         if(!escapable.has(s[i])) throw new SyntaxError(`Hey! invalid escape sequence: \\${s[i]}!`);
                         else {
                              accum += escapable.get(s[i]);
                              i++; char++;
                         }
                    } else if(s[i] === "\n") {
                              throw new SyntaxError(`[ERROR][lexer][strLtrl] standard string literals don't support line breaks in-literal. Use \`\` strings instead!`);
                    } else {
                         // ALL IS FINE - NORMAL, then GO
                         accum += s[i];
                         i++; char++;
                    }
               } while (i < s.length && !(s[i] === openedWith));

               if (s[i] === openedWith) {
                    INSIDE = false;
                    tokens.push({
                         type: TokenType.STRING,
                         value: accum,
                         line,
                         char: start
                    });
                    
                    // skip closing quote
                    i++;
                    char++;
               };

               // panic on unclosed quotes 
               if (i >= s.length && INSIDE) {
                    // throw new SyntaxError(`Unterminated string literal at ${start}`);
                    throw new SyntaxError(errorPointer(s, line, start, "strLtrlCheck",`Unterminated string literal starting at ${line}:${start}`, "ERROR: OUT_OF_BOUNDS")+"\nNOW AT\n"+peekptr(s, line, char).join('\n'));
               } else {
                    // tokens.push({
                    //      type: TokenType.STRING,
                    //      value: accum,
                    //      line,
                    //      char: start
                    // });
                    
                    // // skip closing quote
                    // i++;
                    // char++;
               }

               

               continue;
          }

          // newlines are thier own token (for ASI)
          if(/\n/.test(c)) {
               tokens.push({
                    type: TokenType.NEWLINE,
                    value: '\n',
                    line,
                    char
               });
               char = 0;
               line++;
               i++;
               continue;
          }

          // handle numbers including underscore-seperated, octal, and hexadecimal.
          if(/^[0-9]/.test(c)) {
               let start = char;
               let accum = "";
               let dot = false;
               do {
                    if(s[i] === "." && !dot) dot = true;
                    else if(s[i] === "." && dot) break;
                    accum += s[i];
                    char++;
                    i++;
               } while(i < s.length && /[0-9_xoa-fA-F\.]/.test(s[i]));
               tokens.push({
                    type: TokenType.NUMBER,
                    value: accum,
                    line,
                    char: start
               });
               continue;
          }

          // handle keywords and identifiers
          if(/^[a-zA-Z_]/.test(c)) {
               let accum = "";
               let start = char;
               do {
                    accum += s[i];
                    i++;
                    char++;
               } while(i < s.length && /[a-zA-Z_0-9]/.test(s[i]));
               const iskwd = keywords.includes(accum) || /\b[usi]([0-9]?[0-9]|1[0-1][0-9]|12[0-8])\b/.test(accum);
               tokens.push({
                    type: iskwd ? TokenType.KEYWORD : TokenType.IDENTIFIER,
                    value: accum,
                    line,
                    char: start
               });
               continue;
          }

          // handle multichar symbols
          let found = multichar_ops.find((v) => {
               return s.startsWith(v, i);
          }) ?? "";
          if (found.length) {
               let len = found.length;
               console.log("[lexr][MCs] Found multichar symbol:", found, "at index:", i, "of length:", len);
               tokens.push({
                    type: TokenType.SYMBOL,
                    value: found,
                    line,
                    char
               });
               char+=len;
               i+=len;
               continue;
          }

          // handle single-char symbols
          tokens.push({
               type: TokenType.SYMBOL,
               value: c,
               line,
               char
          });

          i++; char++;
     }

     return tokens;
}

// let str = `let a = 99;
// // comment!
// let b = "test";
// `;

if (DEBUG) {
     let str = fs.readFileSync(DEV_owfile).toString();

     let tokens = tokenize(str);
     let arr: any[] = [];

     tokens.forEach(token => {
          arr.push({"Value": token.value, "Type": TokenType[token.type]});
     });

     console.log("\tToken List");
     console.table(arr);
}