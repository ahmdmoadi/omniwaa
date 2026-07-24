// deno-lint-ignore-file

import { tokenize } from "./lexer.ts";
import {
     TokenType,
     Token
} from './lexer.t.ts';

let expr = "a||b";

let tokens = tokenize(expr);

function parseExpr(tokens: any[]) {
     let expr_stack: any[] = [];

     let disp_tokens: any[] = tokens.map(t => {
          let copy = {...t} as any;
          copy.type = TokenType[copy.type];
          return copy;
     });

     console.log(expr);
     console.log(disp_tokens);
} parseExpr(tokens);