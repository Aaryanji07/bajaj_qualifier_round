
// Fibonacci series: returns an array of length n 
exports.getFibonacci = (n) => {
    if (n <= 0) return [];
    if (n === 1) return [0];
    const series = [0, 1];
    for (let i = 2; i < n; i++) {
        series.push(series[i - 1] + series[i - 2]);
    }
    return series;
};

// Prime numbers: filters an array to return only primes 
exports.isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

// Greatest Common Divisor (for HCF) 
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
exports.gcd = gcd;

exports.lcm = (a, b) => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));