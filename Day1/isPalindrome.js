function isPalindrome(x) {
    if (x < 0) return false;

    let n = x;
    let reversed = 0;

    while (n > 0) {
        let lastDigit = n % 10;
        reversed = reversed * 10 + lastDigit;
        n = Math.floor(n / 10);
    }

    return x === reversed;
}

console.log(isPalindrome(121)); 
console.log(isPalindrome(123)); 
