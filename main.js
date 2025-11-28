const stringUtils = {
    // 1
    compareLength: (a, b) => {
        if (a.length > b.length) return 1;
        if (a.length < b.length) return -1;
        return 0;
    },

    // 2
    upperFirst: str => str ? str[0].toUpperCase() + str.slice(1) : str,

    // 3
    countVowels: str => {
        const vowels = "aeiouyAEIOUYаеёиоуыэюяАЕЁИОУЫЭЮЯ";
        return [...str].filter(c => vowels.includes(c)).length;
    },

    // 4
    checkSpam: str => {
        const spamWords = [
            "100% free",
            "more sales",
            "only today",
            "don't delete"
        ];
        const lowerStr = str.toLowerCase();
        return spamWords.some(word => lowerStr.includes(word.toLowerCase()));
    },

    // 5
    truncate: (str, maxLength) => {
        return str.length <= maxLength ? str : str.slice(0, maxLength - 3) + "...";
    },

    // 6
    isPalindrome: str => {
        const s = str.toLowerCase().replace(/[^a-zа-я0-9]/gi, '');
        return s === [...s].reverse().join('');
    },

    // 7
    wordCount: str => {
        return str.trim().split(/\s+/).filter(w => w).length;
    },

    // 8
    longestWord: str => {
        const words = str.trim().split(/\s+/);
        return words.reduce((longest, w) => w.length > longest.length ? w : longest, "");
    },

    // 9
    averageWordLength: str => {
        const words = str.trim().split(/\s+/).filter(w => w);
        if (!words.length) return 0;
        const total = words.reduce((sum, w) => sum + w.length, 0);
        return total / words.length;
    },

    // 10
    charIndexes: (str, char) => {
        const indexes = [];
        for (let i = 0; i < str.length; i++) if (str[i] === char) indexes.push(i);
        console.log(`index "${char}":`, indexes);
        console.log(`amount: ${indexes.length}`);
        return indexes.length;
    }
};
console.log(stringUtils.compareLength("Hello", "Hi")); 
console.log(stringUtils.upperFirst("hello")); 
console.log(stringUtils.countVowels("hi")); 
console.log(stringUtils.checkSpam("only today action")); 
console.log(stringUtils.truncate("Hello, world!", 8));
console.log(stringUtils.isPalindrome("madam")); 
console.log(stringUtils.wordCount("hello world!")); 
console.log(stringUtils.longestWord("sun moon stars"));
console.log(stringUtils.averageWordLength("Hello, world!")); 
stringUtils.charIndexes("hello world", "l"); 