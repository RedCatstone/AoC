let list = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

function mostCommon(rev) {
    return list.split`\n`
	    .map(x => parseInt(x))
	    .reduce((tot, x) => { tot[x] = (tot[x] ?? 0) + 1; return tot }, [])
	    .map((x, i) => [i, x])
	    .sort((a, b) => rev ? a[1] - b[1] : b[1] - a[1])
	    .slice(0, 3)
	    .reduce((tot, x) => tot * x[0], 1)
}

console.log("part_1", mostCommon())
console.log("part_2", mostCommon(true))