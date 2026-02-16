# Package Dispatch Sorting System

A TypeScript solution for dispatching packages to the correct stack based on their dimensions and mass.

## Rules

Sort the packages using the following criteria:

- A package is **bulky** if its volume (Width x Height x Length) is greater than or equal to 1,000,000 cm³ or when one of its dimensions is greater or equal to 150 cm.
- A package is **heavy** when its mass is greater or equal to 20 kg.

You must dispatch the packages in the following stacks:

- **STANDARD**: standard packages (those that are not bulky or heavy) can be handled normally.
- **SPECIAL**: packages that are either heavy or bulky can't be handled automatically.
- **REJECTED**: packages that are **both** heavy and bulky are rejected.

## Implementation

### Function Signature

```typescript
function sort(width: number, height: number, length: number, mass: number): "STANDARD" | "SPECIAL" | "REJECTED"
```

### Parameters

- `width`: Package width in centimeters
- `height`: Package height in centimeters
- `length`: Package length in centimeters
- `mass`: Package mass in kilograms

### Return Value

A string indicating the stack: `"STANDARD"`, `"SPECIAL"`, or `"REJECTED"`

## Example Usage

```typescript
import { sort } from "./sort";

// STANDARD: small and light
sort(10, 10, 10, 5);

// SPECIAL: heavy
sort(10, 10, 10, 20);

// SPECIAL: bulky
sort(100, 100, 100, 5);       

// REJECTED: heavy and bulky
sort(100, 100, 100, 20);
```

## Test Coverage

The test suite includes:
- **Standard packages**: Small, light packages that pass through normally
- **Heavy packages**: Packages ≥ 20 kg but not bulky
- **Bulky packages**: Large volume or dimensions but not heavy
- **Rejected packages**: Packages that are both heavy and bulky
- **Edge cases**: Floating-point values, boundary conditions, minimal packages

Run tests with:
```bash
npx ts-node test_sort.ts
```