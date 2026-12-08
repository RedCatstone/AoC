function part1(seed, pwStart, pwLength) {
    for (let n = 1; seed.length < pwStart + pwLength; n++) {
        seed += seed.slice(n - 1, 2 * n - 1).split``.reverse().join``
    }
    return seed.slice(pwStart - 1, pwStart + pwLength - 1)
}

// same function but *✧・ﾟOpTimIZeD・ﾟ✧*
function part2(seed, pwStart, pwLength) {
    let neededSteps = Math.sqrt(2 * (pwStart + pwLength))

    let seedLen = seed.length
    let pw = "";

    for (let n = 1;; n++) {
        if (seed.length < 2 * neededSteps) {
            let section = seed.slice(n - 1, 2*n - 1).split``.reverse().join``
            seed += section
        }
        seedLen += n;

        if (seedLen > pwStart - 1) {
            let section = seed.slice(n - 1, 2*n - 1).split``.reverse().join``
            let neededChars = seedLen - (pwStart - 1);
            pw += section.slice(-neededChars)
        }
        if (pw.length >= pwLength) {
            return pw.slice(0, pwLength)
        }
    }
}


console.log("example part_1", part1("abcde", 60, 8))
console.log("example part_2", part2("abcde", 60 + 100_000_000_000_000, 8))

console.log("part_1", part1("wjckrnfd", 1676, 16))
console.log("part_2", part2("wjckrnfd", 1676 + 100_000_000_000_000, 16))