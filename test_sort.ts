
import { sort } from "./sort";

function testStandardPackages(): void {
  // Small, light package
  console.assert(sort(10, 10, 10, 5) === "STANDARD", "Small light package");

  // Large dimensions but under 150 and low mass
  console.assert(sort(149, 149, 149, 19) === "STANDARD", "Large heavy package but under limits");

  console.log("STANDARD tests passed");
}

function testSpecialPackagesHeavy(): void {
  // Heavy but small volume
  console.assert(sort(10, 10, 10, 20) === "SPECIAL", "Heavy small volume");

  // Heavy and moderate size
  console.assert(sort(100, 100, 50, 30) === "SPECIAL", "Heavy below volume threshold");

  console.log("✓ SPECIAL (heavy) tests passed");
}

function testSpecialPackagesBulky(): void {
  // Bulky due to one dimension
  console.assert(sort(150, 10, 10, 5) === "SPECIAL", "Bulky dimension width");
  console.assert(sort(10, 150, 10, 10) === "SPECIAL", "Bulky dimension height");
  console.assert(sort(10, 10, 150, 15) === "SPECIAL", "Bulky dimension length");

  // Bulky due to volume
  console.assert(sort(100, 100, 100, 5) === "SPECIAL", "Bulky due to volume");

  console.log("✓ SPECIAL (bulky) tests passed");
}

function testRejectedPackages(): void {
  // Heavy and bulky due to dimension
  console.assert(sort(150, 10, 10, 20) === "REJECTED", "Bulky dimension + heavy");

  // Heavy and bulky due to volume
  console.assert(sort(100, 100, 100, 20) === "REJECTED", "Bulky volume + heavy");

  // Heavy and bulky due to both
  console.assert(sort(150, 150, 150, 25) === "REJECTED", "Bulky both + heavy");

  console.log("✓ REJECTED tests passed");
}

function testEdgeCases(): void {
  // Zero dimensions (minimal package)
  console.assert(sort(1, 1, 1, 1) === "STANDARD", "Minimal package");

  // Very large mass with small volume
  console.assert(sort(5, 5, 5, 100) === "SPECIAL", "Very large mass");

  // Large volume with minimal mass
  console.assert(sort(200, 200, 200, 1) === "SPECIAL", "Large volume minimal mass");

  // Floating point dimensions
  console.assert(sort(99.5, 99.5, 99.5, 10) === "STANDARD", "Floating point dims");

  // Floating point mass
  console.assert(sort(10, 10, 10, 19.9) === "STANDARD", "Floating point under 20");
  console.assert(sort(10, 10, 10, 20.1) === "SPECIAL", "Floating point over 20");

  console.log("✓ Edge case tests passed");
}

function runAllTests(): void {
  console.log("Running Package Dispatch System Tests...\n");
  testStandardPackages();
  testSpecialPackagesHeavy();
  testSpecialPackagesBulky();
  testRejectedPackages();
  testEdgeCases();
  console.log("\n All tests passed!");
}

runAllTests();
