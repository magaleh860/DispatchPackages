
type Stack = "STANDARD" | "SPECIAL" | "REJECTED";

/**
 * Sorts packages into stacks based on their dimensions and mass.
 *
 * A package is bulky if:
 * - Its volume (width × height × length) is >= 1,000,000 cm³, OR
 * - Any dimension is >= 150 cm
 *
 * A package is heavy if:
 * - Its mass is >= 20 kg
 *
 * Dispatch rules:
 * - REJECTED: Package is both bulky AND heavy
 * - SPECIAL: Package is either bulky OR heavy (but not both)
 * - STANDARD: Package is neither bulky nor heavy
 *
 * @param width - Package width in centimeters
 * @param height - Package height in centimeters
 * @param length - Package length in centimeters
 * @param mass - Package mass in kilograms
 * @returns Stack name - "STANDARD", "SPECIAL", or "REJECTED"
 */
function sort(width: number, height: number, length: number, mass: number): Stack {

    const volume = width * height * length;

    const isBulky = (
        volume >= 1000000 ||
        width >= 150 ||
        height >= 150 ||
        length >= 150
    );

    const isHeavy = mass >= 20;

    // Apply dispatch rules
    if (isBulky && isHeavy) {
        return "REJECTED";
    } else if (isBulky || isHeavy) {
        return "SPECIAL";
    } else {
        return "STANDARD";
    }
}

export { sort };
