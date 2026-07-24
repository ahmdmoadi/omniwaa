import {
     TokenType,
     Token
} from './lexer.t.ts';
import {
     tokenize
} from './lexer.ts';
import fs from 'node:fs';
import { peekptr, cheekSpreader } from './utils.ts';

let fileName = './labsubjects/strings.ow';

let s = fs.readFileSync(fileName).toString();

let tokens = tokenize(s);

// function printTokens(tokens: any[]) {
//      let disp_tokens: any[] = tokens.map(t => {
//           let copy = {...t} as any;
//           copy.type = TokenType[copy.type];
//           return copy;
//      });

//      console.log(s);
//      console.log(disp_tokens);
// } printTokens(tokens);


// let a = "a long stream of text wow I love this shit";
// let idx = a.indexOf("text");

// console.log(cheekSpreader(a, idx));