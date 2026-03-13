function getItem<T>(input: T[]): T {
    return input[0];
}

class Fruit {
    name: string;
    isFruit: true = true;
    constructor(name: string) {
        this.name = name;
    }
}

const firstString = getItem(["hello", "world"]);
const firstNumber = getItem([1, 2, 3]);

const firstFruit = getItem([new Fruit("Apple"), new Fruit("Banana")]);

type Tree<T> = {
    value: T;
    left?: Tree<T>;
    right?: Tree<T>;
}

const numberTree: Tree<number> = {
    value: 1,
    left: {
        value: 2
    },
    right: {
        value: 3
    }
}

const fruitTree: Tree<Fruit> = {
    value: new Fruit("Apple"),
    left: {
        value: new Fruit("Banana"),
        right: {
            value: new Fruit("Cherry")
        }
    },
    right: {
        value: new Fruit("Cherry"),
        left: {
            value: new Fruit("Date")
        }
    }
}

class Apple extends Fruit {
    type: "Apple" = "Apple";
    constructor() {
        super("Apple");
    }
}
class Banana extends Fruit {
    type: "Banana" = "Banana";
    constructor() {
        super("Banana");
    }
}
//Step1
// class FruitBasket<T> {
//     constructor(public fruits: T[] = []) { }
//     add(fruit: T) {
//         this.fruits.push(fruit);
//     }
//     eat() {
//         this.fruits.pop();
//     }
// }
// Step 2
// class FruitBasket<T = Banana> {
//     constructor(public fruits: T[] = []) { }
//     add(fruit: T) {
//         this.fruits.push(fruit);
//     }
//     eat() {
//         this.fruits.pop();
//     }
// }
class FruitBasket<T extends Fruit=Banana> {
    constructor(public fruits: T[] = []) { }
    add(fruit: T) {
        this.fruits.push(fruit);
    }
    eat() {
        this.fruits.pop();
    }
}

const appleBasket = new FruitBasket<Apple>();
appleBasket.add(new Apple());
//appleBasket.add(new Banana()); throws ts error

const bananaBasket = new FruitBasket();
bananaBasket.add(new Banana());
//bananaBasket.add(new Apple()); throws ts error

class Vegetable {
  isFruit = false;
  constructor(public name: string) {}
}

//const carrotBasket = new FruitBasket<Vegetable>(); throws error because Vegetable does not extend Fruit

//Multiple Type Parameters separated by commas
class Pair<T, U> {
    constructor(public first: T, public second: U) { }
}

const stringNumberPair = new Pair<string, number>("hello", 42);
const fruitVegetablePair = new Pair<Fruit, Vegetable>(new Apple(), new Vegetable("Carrot"));

function getObjectProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const myname = getObjectProperty({ name: "Alice", age: 30 }, "name"); // returns string
const mynum = getObjectProperty([2, 4, 6], 2); // returns number

const fruit = {
  name: "Apple",
  sweetness: 70,
};

const fruitName = getObjectProperty(fruit, "name");