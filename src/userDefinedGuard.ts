/* eslint-disable @typescript-eslint/no-unused-vars */
interface Fruit {
    name: string;
    sweetness: number;
    color: unknown;
}

// Add the necessary return types and implementation for these
// user-defined type guards
function isString(maybeString: unknown): maybeString is string {
    return typeof maybeString === "string";
}
function isFruit(maybeFruit: unknown): maybeFruit is Fruit {
    if (typeof maybeFruit !== "object") return false;
    if (maybeFruit === null) return false;
    if ("name" in maybeFruit && "sweetness" in maybeFruit) return true;
    return false;
}
function assertIsFruit(maybeFruit: unknown): asserts maybeFruit is Fruit {
    if (typeof maybeFruit !== "object") throw new Error();
    if (maybeFruit === null) throw new Error();
    if ("name" in maybeFruit && "sweetness" in maybeFruit) return;
    throw new Error();
}

// Don't change anything in this function
function checkFruit(fruit: unknown) {
    if (isFruit(fruit)) {
        if (isString(fruit.color)) {
            console.log(fruit.color.toUpperCase());
        }
    }
    assertIsFruit(fruit);

    console.log(`This fruit is ${fruit.name}`);
}


function isStringBool(val: unknown): boolean {
  return typeof val === "string";
}

// Using : val is string
function isStringGuard(val: unknown): val is string {
  return typeof val === "string";
}

const x: unknown = "hello";

if (isStringBool(x)) {
  x.toUpperCase(); // ❌ Error: Object is of type 'unknown'
}

if (isStringGuard(x)) {
  x.toUpperCase(); // ✅ No error
}