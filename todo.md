# lexer part
- [x] ignore space and tab
- [x] strip carrige return and handle newlines correctly
- [x] handle string literals
- [ ] ignore comments
- [x] handle numbers, including underscore in: 1_000_000
- [x] handle wordss.. identifiers and types
- [ ] handle regexp
- [x] handle long symbols
- [x] fallback to symbols

# chars, strings and compressables
- single quote string with a single character is `char`: like `'a'` for example.
- single quote string with more than a single character is a `string`
- `c"eight000"` is compressed to a `uint64_t`.