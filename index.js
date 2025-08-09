const fs = require('fs');

// Step 1: Read and parse JSON file
const rawData = fs.readFileSync('input.json', 'utf8');
const data = JSON.parse(rawData);

// Step 2: Extract n and k
const { n, k } = data.keys;

// Step 3: Decode the points
let decodedPoints = [];
for (let key in data) {
    if (key === 'keys') continue; // skip metadata
    const base = parseInt(data[key].base);
    const value = data[key].value;
    const y = parseInt(value, base);
    decodedPoints.push({ x: parseInt(key), y });
}

console.log("Decoded Points:", decodedPoints);

// Step 4: Lagrange interpolation to find secret C at x=0
function lagrangeInterpolation(points, x0) {
    let result = 0;
    const m = points.length;
    for (let i = 0; i < m; i++) {
        let term = points[i].y;
        for (let j = 0; j < m; j++) {
            if (i !== j) {
                term *= (x0 - points[j].x) / (points[i].x - points[j].x);
            }
        }
        result += term;
    }
    return result;
}

// Use first k points only
const selectedPoints = decodedPoints.slice(0, k);
const secret = lagrangeInterpolation(selectedPoints, 0);

console.log("Secret (C) =", secret);
