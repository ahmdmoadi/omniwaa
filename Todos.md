# BIG PLANS PLANS PLANS
mrzozen

# **1. FrontEnd**
- [ ] implement array comprehension
- [ ] implement defer kwd
- [ ] implement anon/lambda functions
- [ ] implement proper dynamic arrays and strings
- [ ] provide a pleasant and reliable module system

# **2. MiddleEnd?**
- [ ] memory..
- [ ] implement optional GC using Boehm-Demers-Weiser conservative C/C++ Garbage Collector: [repo](https://github.com/bdwgc/bdwgc/tree/master)
- [ ] implement a reliable way to do ffi for:
- - [ ] c
- - [ ] asm
- - [ ] jai (maybe, and if so, partial.)
- - [ ] js/ts (maybe, and if so, partial.)
- [ ] provide an abstraction layer for opengl and vulkan
- [ ] cross process messaging in c (like ERLang?)

# **3.BackEnd**
- [ ] post-parse (backend stage)
- - [ ] use [cuik, tb](https://github.com/RealNeGate/Cuik) tilde backend for.. not llvm?
- - [ ] just use llvm with bundled tools for IR gen.
- - [ ] transpile to c or cpp then use clang to skip llvm headache (stacktrace nightmare?)


### Debug
- [ ] implement a clean stack tracer

### Misc
- can mandelbrot fractals combined with a epoch time generate different values every time if security isn't a requirement? for example in game gen seeds