function lastWordLength(str) {
    str = str.trim()
    let stringLength = str.length
    // console.log(stringLength)

    if (!stringLength || stringLength == 0) return null
    let wordLength = 0
    for (let i = stringLength - 1; i >= 0; i--) {
        // console.log(str[i],"====================>>>>")
        if (str[i].trim() == "") {
            return wordLength
        }
        wordLength += 1
    }
    return wordLength
}

function onePasslastWordLength(str) {
    let lastWordLength = 0
    let encounteredNonSpaceElement = false

    for (let i = str.length - 1; i >= 0; i--) {
        if (str[i] == " " && !encounteredNonSpaceElement) {
            continue
        }

        encounteredNonSpaceElement = true

        if (str[i] == " ") {
            return lastWordLength
        }
        lastWordLength += 1
    }
    return lastWordLength


}

function wordsConrainer(arr, x) {
    let containerArray = []
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            console.log(arr[i][j])
            if (arr[i][j] == x) {
                containerArray.push(i)
                break
            }
        }
    }
    return containerArray
}

function stonesAndJewells(jewels, stones) {
    let count = 0;
    let jewelsSet = new Set(jewels)
    for (let j = 0; j <= stones.length - 1; j++) {
        if (jewelsSet.has(stones[j])) {
            count++
        }
    }
    return count
}

function getVovelsAndConsonants(str) {
    let vowelsArray = ["a", "e", "i", "o", "u"]
    let vowelsObj = {}
    let consonantsObj = {}
    let maxVowels = 0
    let maxConsonants = 0
    for (let i = 0; i <= str.length - 1; i++) {
        if (vowelsArray.includes(str[i])) {
            if (!vowelsObj[str[i]]) {
                vowelsObj[str[i]] = 1
            } else {
                vowelsObj[str[i]] = vowelsObj[str[i]] + 1
            }
            if (maxVowels < vowelsObj[str[i]]) {
                maxVowels = vowelsObj[str[i]]
            }
        } else {
            if (!consonantsObj[str[i]]) {
                consonantsObj[str[i]] = 1
            } else {
                consonantsObj[str[i]] = consonantsObj[str[i]] + 1
            }
            if (maxConsonants < consonantsObj[str[i]]) {
                maxConsonants = consonantsObj[str[i]]
            }
        }


    }

    return maxConsonants + maxVowels
}

export { lastWordLength, onePasslastWordLength, wordsConrainer, stonesAndJewells , getVovelsAndConsonants}

 