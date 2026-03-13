export class Fruit {
  name: string;
  protected sweetness:number = 50;
  private isEdible: boolean = true;
  static cook(fruit: Fruit): string {
    return `Cooked Fruit`;
  }

  constructor(name: string, sweetness?: number) {
    this.name = name;
    if (sweetness) {
      this.sweetness = sweetness;
    }
  }

  get tasty():boolean {
    return this.sweetness > 60;
  }
}

export class Apple extends Fruit {
  variety: string;

  constructor(variety: string) {
    super("Apple");
    this.variety = variety;
  }
}
