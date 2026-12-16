const input = `
acc = acc + 623002676
acc = acc + 71655172684910 if acc < -44035935132570
acc = acc + -771
acc = -16859054516598 - acc
acc = acc + 896
acc = -16859054515252 - acc
acc = acc + -3370527183715 if acc < -6293258912886
acc = -20229581698465 - acc if acc < -10099728167251
acc = 17274374414939 - acc
acc = acc + 148
acc = acc + 2728416550286 if acc > 166410903850
acc = acc + 336
acc = acc + -450767207505 if acc < 19209871343435
acc = acc + -20043001670208 if acc > 9744490462583
acc = acc + 10029931690255 if acc < -279344224123
acc = acc + 782918489107 if acc > 514936832274
acc = acc + -5375355243732 if acc > 5164133420724
acc = 4946517024116 - acc if acc > 2482868987444
acc = 2272136865069 - acc
acc = acc + 577
acc = 2272136866577 - acc if acc > 1133316990860
acc = acc + 112043205215 if acc > 392533241635
acc = acc + -715646443972 if acc > 526316907779
acc = acc + -53935415114 if acc < 232099383104
acc = acc + 38033115297 if acc > 521042905732
acc = 292766857831 - acc
acc = acc + -388280324455 if acc > 145819810141
acc = acc + 7288905939 if acc > 138476684675
acc = acc + -8748211542 if acc < 140078290312
acc = acc + 37693033759 if acc > -233796001369
acc = -59279738326 - acc if acc < -29646974692
acc = 161045414421 - acc
acc = acc + 224
acc = acc + -17097365807 if acc < 82507364622
acc = acc + 3855475956 if acc > -15904815197
acc = acc + 836
acc = 147803527606 - acc if acc > 73742060339
acc = 27288078364 - acc
acc = 27288077830 - acc if acc > 13604785407
acc = -32626071007 - acc if acc < -16216410282
acc = acc + 1575923156 if acc > -10786079088
acc = acc + -759643162 if acc < 10648870848
acc = acc + -317
acc = acc + 3324474368 if acc > 15102890751
acc = acc + 555
acc = acc + -16941704047 if acc > 55933627
acc = -16825782027 - acc
acc = acc + -625667946 if acc < -16845734358
acc = -16983685262 - acc
acc = -16983684941 - acc if acc < -8512445398
acc = acc + 439631722 if acc > -5246134942
acc = acc + 80
acc = acc + 4460409845 if acc < -3993191255
acc = -3504077642 - acc
acc = acc + -221263699 if acc < -2627421900
acc = acc + 2332688686 if acc < -1854590649
acc = acc + 71997328 if acc > -1852237231
acc = acc + -465
acc = acc + 93191014 if acc > -244108691
acc = acc + 858
acc = -1161128630 - acc if acc < -583593266
acc = acc + -56359443 if acc < -266202922
acc = acc + 18668216 if acc > 290183293
acc = 16477109 - acc if acc > 8238554
acc = -618724906 - acc
acc = acc + 542
acc = acc + -29109906 if acc < -377539229
acc = acc + -378
acc = acc + 27928891 if acc > -656073203
acc = acc + 330556798 if acc < -295484823
acc = acc + -23814294 if acc < -209664016
acc = acc + 21496624 if acc > -88057488
acc = -263940701 - acc if acc < -131970350
acc = -74305806 - acc
acc = acc + 4139364 if acc > -73687764
acc = acc + 205
acc = -70165928 - acc
acc = acc + 96667265 if acc < -35024283
acc = acc + -48529601 if acc > 13263684
acc = acc + 24190576 if acc < -11034955
acc = acc + -823457 if acc < 3994773
acc = 1338993 - acc if acc < 669497
acc = acc + 116340 if acc > 2815273
acc = acc + -229
acc = acc + -672616 if acc < 4504129
acc = 13387413 - acc if acc > 6693706
acc = acc + -113
acc = 6689759 - acc
acc = acc + -554
acc = acc + -287952 if acc < 5937877
acc = acc + 78
acc = acc + -3460081 if acc > 3200187
acc = 2940401 - acc if acc > 1470200
acc = acc + 124533 if acc > 1470200
acc = acc + -125273 if acc < 1065603
acc = 1063123 - acc if acc > 531561
acc = acc + 65
acc = acc + 62429 if acc > 508623
acc = 176585 - acc if acc > 88292
acc = -329223 - acc
acc = acc + -717
acc = acc + 55875 if acc > -38802
acc = acc + -5006 if acc < -70046
acc = -279833 - acc if acc < -139916
acc = acc + 30920 if acc > 49847
acc = 34303 - acc
acc = acc + 14
acc = 33572 - acc
acc = 32919 - acc if acc < 16460
acc = acc + 133 if acc > 73611
acc = acc + -2162 if acc < 135225
acc = acc + -164
acc = acc + -16120 if acc < 89560
acc = acc + -87194 if acc > 85935
acc = acc + -574
acc = acc + -972 if acc < 28200
acc = acc + 7225 if acc > 4811
acc = acc + -549
acc = acc + -6596 if acc < 7120
acc = acc + -51171 if acc > 40872
acc = acc + -180
acc = acc + -4618 if acc < 31885
acc = acc + 3262 if acc > 22575
acc = acc + -919
acc = acc + -5692 if acc < 1892
acc = acc + -32768 if acc > 10681
acc = acc + -333
acc = acc + 16384 if acc < -6035
acc = acc + 8192 if acc < 2157
acc = 13456 - acc
acc = acc + 466
acc = 14921 - acc
acc = acc + -339
acc = acc + -4096 if acc > 6912
acc = 10706 - acc
acc = acc + -349
acc = 11975 - acc
acc = acc + -72
acc = 12821 - acc if acc < 6411
acc = acc + -1024 if acc > 7434
acc = 12980 - acc
acc = acc + -127
acc = 12113 - acc
acc = acc + 999
acc = 14363 - acc if acc > 7181
acc = 13851 - acc if acc > 6925
acc = acc + 128 if acc < 6798
acc = 12763 - acc
acc = acc + -64 if acc > 5901
acc = 11739 - acc if acc < 5870
acc = acc + 16 if acc < 5886
acc = acc + -815
acc = 9920 - acc
acc = acc + 606
acc = 11091 - acc
acc = acc + -124
acc = acc + 8 if acc < 5520
acc = acc + -4 if acc > 5523
acc = 10215 - acc
acc = acc + -254
acc = 8089 - acc
acc = acc + 853
acc = 8616 - acc
acc = 8227 - acc if acc > 4113
acc = acc + -808
acc = 6331 - acc
acc = acc + -299
acc = 5455 - acc if acc < 2728
acc = 5248 - acc
acc = acc + -16
acc = 4515 - acc
acc = acc + 15
`.split`\n`
    .filter(Boolean)
    .map(line => line.slice(6).split` if acc `)


function runCodePart1(acc) {
    for (const [inst, cond] of input) {
        if (conditionMatches(cond, acc)) {
            if (inst.startsWith('acc +')) acc = acc + parseInt(inst.slice(5))
            else acc = parseInt(inst) - acc
        }
    }
    return acc
}
function conditionMatches(cond, n) {
    return !cond
    || cond.startsWith('<') && n < parseInt(cond.slice(1))
    || cond.startsWith('>') && n > parseInt(cond.slice(1))
}

function conditionMatchesRange(cond, s, e) {
    if (!cond) return { start: s, end: e }
    let num = parseInt(cond.slice(1));
    if (cond.startsWith('<') && s < num) return { start: s, end: Math.min(e, num - 1) }
    if (cond.startsWith('>') && e > num) return { start: Math.max(s, num + 1), end: e }
}

function getAnswersPart2(result, verify) {
    let answers = [{ start: result, end: result }]

    for (const [inst, cond] of [...input].reverse()) {
        const newAnswers = []

        for (const { start, end } of answers) {
            let accStartBefore, accEndBefore

            if (inst.startsWith('acc +')) {
                accStartBefore = start - parseInt(inst.slice(5))
                accEndBefore = end - parseInt(inst.slice(5))
            } else {
                accStartBefore = parseInt(inst) - end
                accEndBefore = parseInt(inst) - start
            }

            let firstRange = conditionMatchesRange(cond, accStartBefore, accEndBefore);
            if (firstRange) addToRanges(newAnswers, firstRange);

            let secondRange = conditionMatchesRange(cond, start, end);
            let rangeDidntCover
            if (!secondRange) rangeDidntCover = { start, end }
            else if (secondRange.start > start) rangeDidntCover = { start, end: secondRange.start - 1 }
            else if (secondRange.end < end) rangeDidntCover = { start: secondRange.end + 1, end }

            if (rangeDidntCover) addToRanges(newAnswers, rangeDidntCover)
        }
        answers = newAnswers
    }

    if (verify) {
        for (const { start, end } of answers) {
            for (let i = start; i <= end; i++) {
                if (runCodePart1(i) !== result) throw new Error(`wrong... running with ${i} => ${runCodePart1(i)}, expected: ${result}`)
            }
        }
    }

    return answers
}

function addToRanges(rangeArr, { start: s, end: e }) {
    let low = 0
    let high = rangeArr.length - 1

    while (low <= high) {
        let mid = Math.floor((low + high) / 2)
        let { start, end } = rangeArr[mid]
        let added = false

        // already added, do nothing
        if (s >= start && e <= end) return

        // expand existing ranges
        if (s <= start - 1 && e >= start - 1) {
            rangeArr[mid].start = s
            added = true
        }
        if (s <= end + 1 && e >= end + 1) {
            rangeArr[mid].end = e
            added = true
        }

        // merge ranges after adding (if possible)
        if (rangeArr[mid + 1]?.start - 1 <= rangeArr[mid].end) {
            rangeArr[mid].end = rangeArr[mid + 1].end
            rangeArr.splice(mid + 1, 1)
        }
        if (rangeArr[mid - 1]?.end + 1 >= rangeArr[mid].start) {
            rangeArr[mid].start = rangeArr[mid - 1].start
            rangeArr.splice(mid - 1, 1)
        }

        if (added) return

        if (s > start) low = mid + 1
        if (s < end) high = mid - 1
    }

    // add the new range
    rangeArr.splice(low, 0, { start: s, end: e })
}

console.log("part_1", runCodePart1(2026))
let answers = getAnswersPart2(2026);
let amount = answers.reduce((tot, x) => tot + 1 + x.end - x.start, 0)
console.log("part_2", amount)



//  just to test ranges
// let ranges = []
// addToRanges(ranges, 1, 5)
// addToRanges(ranges, 19, 21)
// addToRanges(ranges, 15, 17)
// addToRanges(ranges, 18, 18)
// addToRanges(ranges, 13, 23)
// addToRanges(ranges, 6, 12)
// console.log(ranges)