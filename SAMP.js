// Function to convert a number from a given base to a BigInt in base 10.
// This function can handle large numbers and various bases.
const convertToBase10 = (value, base) => {
  const parsedValue = String(value).toLowerCase();
  const parsedBase = parseInt(base, 10);
  let result = 0n; // Use BigInt to handle large numbers.
  let power = 1n;

  for (let i = parsedValue.length - 1; i >= 0; i--) {
    let digit = 0n;
    const char = parsedValue[i];

    if (char >= '0' && char <= '9') {
      digit = BigInt(char);
    } else if (char >= 'a' && char <= 'f') {
      digit = BigInt(char.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
    } else {
      throw new Error(`Invalid character '${char}' for base ${parsedBase}`);
    }

    if (digit >= parsedBase) {
      throw new Error(`Invalid digit '${char}' for base ${parsedBase}`);
    }

    result += digit * power;
    power *= BigInt(parsedBase);
  }
  return result;
};

// Test Case 1
const testCase1 = {
  "keys": {
    "n": 4,
    "k": 3
  },
  "1": {
    "base": "10",
    "value": "4"
  },
  "2": {
    "base": "2",
    "value": "111"
  },
  "3": {
    "base": "10",
    "value": "12"
  },
  "6": {
    "base": "4",
    "value": "213"
  }
};

let c1 = 0n;
console.log("--- Calculating 'c' for Test Case 1 ---");
for (const key in testCase1) {
  if (key !== "keys") {
    const root = testCase1[key];
    const decimalValue = convertToBase10(root.value, root.base);
    console.log(`Root ${key}: value "${root.value}" in base ${root.base} is ${decimalValue} in base 10.`);
    c1 += decimalValue;
  }
}
console.log(`The calculated constant 'c' for Test Case 1 is: ${c1}`);

console.log("\n-------------------------------------\n");

// Test Case 2
const testCase2 = {
  "keys": {
    "n": 10,
    "k": 7
  },
  "1": {
    "base": "6",
    "value": "13444211440455345511"
  },
  "2": {
    "base": "15",
    "value": "aed7015a346d635"
  },
  "3": {
    "base": "15",
    "value": "6aeeb69631c227c"
  },
  "4": {
    "base": "16",
    "value": "e1b5e05623d881f"
  },
  "5": {
    "base": "8",
    "value": "316034514573652620673"
  },
  "6": {
    "base": "3",
    "value": "2122212201122002221120200210011020220200"
  },
  "7": {
    "base": "3",
    "value": "20120221122211000100210021102001201112121"
  },
  "8": {
    "base": "6",
    "value": "20220554335330240002224253"
  },
  "9": {
    "base": "12",
    "value": "45153788322a1255483"
  },
  "10": {
    "base": "7",
    "value": "1101613130313526312514143"
  }
};

let c2 = 0n;
console.log("--- Calculating 'c' for Test Case 2 ---");
for (const key in testCase2) {
  if (key !== "keys") {
    const root = testCase2[key];
    try {
      const decimalValue = convertToBase10(root.value, root.base);
      console.log(`Root ${key}: value "${root.value}" in base ${root.base} is ${decimalValue} in base 10.`);
      c2 += decimalValue;
    } catch (error) {
      console.error(`Error processing root ${key}: ${error.message}`);
    }
  }
}
console.log(`The calculated constant 'c' for Test Case 2 is: ${c2}`);