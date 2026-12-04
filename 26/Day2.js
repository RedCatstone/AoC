function getVal(c) {
    return ['r', 'o', 'y', 'g', 'b', 'v'].findIndex(x => x == c)
}

function calcDistance(prog) {
    let distance = 0
    for (const c of prog) while (true) if (getVal(c) === ++distance % 6) break
    return distance
}

// Part 1
// let prog = "roygbvroygbvroygbv"
let prog = "ggyogrvoogvorryrvgogovvggrggogoogoyvgggyggyyvoorggogovgggoovyrgvgrgvygvggyggogrorrogovvovoyvgoogvogygovygovovrvgyvooyooggvrgvogvroovgoggooygygrogooyvooygygogyyoyoorgvvvggorygoogggogovvyroggoggoggyggogrggyvggvvggoorggogvggorvrgvvoogoyrggyyyyyorrrvvvogygyvrvgovrgygyvgoovorgoyggvoygyrgggggyggogvoyggrgyggvogooorgvyogyoorgygggovgrvyooygoyorogggygyroororroygroyroygoryyogooggyygggyovgggoygyvrovvgrvgovoooorgggyvogvvvorvooggovoyyovyvgovvggovgvooooogorogogooygyovyvorgvoooooyoygvyyggggyogrvoyogogvgyrrvggygggyvgvggyggvggyyorrrgogogogvyyvvogyvoygyvyvvoyrrgvgvgggrgoyyoyygooggorooyrgorvooyrrygoogyroogggrorgggygogyoovgyrgyovgrvgovogryyvgygvgyvoggyrygyrgvooyoygvyrorvyoogrooyvyogogyyoggvgoorovovrgggoggvgyrggoygyggyrrgygvyoyooygrgvvgovgygoogvyrrgoovgvgryoggoggrogoyyrrvggogogoogrorovoooooyoyooooogrvgororyvoggrovrooogyvggrgorgygryvogvgogvooovoovggrggvgyvgyvyogoyovgvgogorvgvyovyryyggyggvgrovrvgvrgroyyrvrgyggygoygyvggrygoygogoggyvroygvgooryrgyyygyroygyovgo"
let values = ['r', 'o', 'y', 'g', 'b', 'v']

console.log("part_1", calcDistance(prog))

// Part 2
// let counts = values.map(val => prog.split``.filter(x => x == val).length);
// let countsSumTimes7 = counts.reduce((tot, x) => tot + x * 6, 0);
// let extraSteps = counts.length - (counts.findLastIndex(x => x != 0) || counts.length);

// console.log("part_2", countsSumTimes7, extraSteps, countsSumTimes7 - extraSteps)
function shiftedGetVal(c) {
    return (getVal(c) + 5) % 6
}
let sortedProg = prog.split``.sort((a, b) => shiftedGetVal(b) - shiftedGetVal(a))
console.log("part_2", calcDistance(sortedProg))