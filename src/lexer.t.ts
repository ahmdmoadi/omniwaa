// deno-lint-ignore-file

export enum TokenType {
     SYMBOL,
     NEWLINE,
     NUMBER,
     STRING,
     KEYWORD,
     IDENTIFIER,
}

export interface Token {
     type: TokenType,
     value: string,
     line: number,
     char: number
}

export const keywords = [
     "import", "export",
     "public", "private",
     "let", "var",
     "int", "char", "bool", "boolean",
     "byte",
     "u8", "u16", "u32", "u64",
     "i8", "i16", "i32", "i64",
     "s8", "s16", "s32", "s64", // inspired by jai (i do still prefer uXX).
     "if", "else", "for", "do", "while"
];

export const multichar_ops = [
     "<<<=", ">>>=",
     "===", "<<<", ">>>", "**=", ">>=", "<<=",
     "||=", "&&=",
     "**",
     "==", "<<", ">>", "+=", "-=", "++", "--",
     "*=", "/=", "%=", "!=",
     "||", "&&",
     "|=", "&=", "^=",
];

export const escapable = new Map(Object.entries({
     "n": "\n", "t": "\t",
     "r": "\r", "\\": "\\",
     '"': '"', "'": "'",
     "0": "\0", "b": "\b",
     "f": "\f", "v": "\v", "a": "\a"
}));