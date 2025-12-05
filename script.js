//1
const containsChar = (str, char) => {
    return str.includes(char)
}
//2
const reverse = (str) => {
    return str.split('').reverse().join('')
}
//3
const wordsToRegister = (str) => {
	let result = ''
	for (let i = 0; i < str.length; i++) {
		if (i % 2 === 0) {
			result += str[i].toLowerCase()
		} else {
			result += str[i].toUpperCase()
		}
	}
	return result
}
//4
const sumOfDigitsInString = (str) => {
	let sum = 0
	for (let i = 0; i < str.length; i++) {
		if (str[i] >= '0' && str[i] <= '9') {
			sum += Number(str[i])
		}
	}
	return sum
}
//5
const checkChars = (str, old, newChar) => {
    let strNew = str
    if (str.indexOf(old) === -1) {
        return 'Error'
    }
	for (let i = 0; i < str.length; i++) {
        strNew = strNew.replace(old, newChar)
    }
    return strNew
}