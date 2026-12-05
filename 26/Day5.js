function execButton(val, button) {
    let newVal;
    if (button[0] === '*') newVal = val * parseInt(button.slice(1))
    else if (button[0] === '/') newVal = Math.floor(val / parseInt(button.slice(1)))
    else if (button.includes('->')) newVal = parseInt(val.toString().replaceAll(...button.split('->')))
    else if (button === "oct") newVal = parseInt(val.toString(8))
    else if (button === "bksp") newVal = Math.floor(val / 10)
    else newVal = 10 * val + parseInt(button)

    // must be 4 characters or less
    return newVal.toString().length > 4 ? val : newVal
}

function addAllPossibilities(val, stepsLeft) {
    for (const butt of buttons) {
        const newVal = execButton(val, butt)
        reached.add(newVal)
        if (stepsLeft > 1) addAllPossibilities(newVal, stepsLeft - 1)
    }
}

function keepTryingAllPossibilities() {
    let beforeSize = 0
    while (reached.size > beforeSize) {
        beforeSize = reached.size

        for (const val of reached)
            for (const butt of buttons)
                reached.add(execButton(val, butt))
    }
}


let buttons = `[9] [bksp] [oct] [1->9] [4] [/3] [*7] [*9] [0->7]`
    .split` `.map(x => x.slice(1, -1));

let reached = new Set()
addAllPossibilities(0, 3)
console.log("part_1", [...reached].reduce((tot, x) => tot + x))

reached = new Set([0])
keepTryingAllPossibilities()
console.log("part_2", [...reached].reduce((tot, x) => tot + x))