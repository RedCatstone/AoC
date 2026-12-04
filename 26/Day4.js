let barcodes = `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`.split`\n`.filter(Boolean)

function calc_instructions(barcode) {
    outer:
    for (let size = 1; size <= barcode.length; size++) {
        let groups = Array(size).fill('?')

        // try to split the barcode chars into `size` groups, each group holds one char.
        // chars don't match => sad, try a larger size
        // '?'s can't mismatch
        for (let i = 0; i < barcode.length; i++) {
            if (barcode[i] === '?') {}
            else if (groups[i % size] === '?') groups[i % size] = barcode[i]
            else if (groups[i % size] !== barcode[i]) continue outer
        }

        // default char is 'o', but it doesn't actually
        // matter for the puzzle so its commented out - '?'s are cooler ;p
        return groups//.map(x => x === '?' ? 'o' : x)
            .join``
    }
}

// part 1
let instructions = barcodes.map(code => calc_instructions(code))
let sum = instructions.reduce((tot, x) => tot + x.length, 0)

console.log("part_1", sum, instructions);

// part 2
let instruction = calc_instructions(barcodes.join``)
console.log("part_2", instruction.length, instruction)