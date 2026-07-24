import fs from 'node:fs';
import chp from 'node:child_process';

process.stdin.setEncoding("utf8");
process.stdin.resume();

let listener = process.stdin.

let cmd = new Deno.Command(Deno.execPath(), {
     args: ["-A"]
});

process.stdin.on('data', d => {
     process.stdout.write(d.toString())
})