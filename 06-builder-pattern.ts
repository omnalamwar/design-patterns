/**
 * Builder pattern is creational pattern which helps us complex object creation step by step
 * Ex. Creating house with garden, swiming pool, rooftop etc
 * Use when there are lot of parameters in constructor can be default values if not provided
 */

interface Builder {
    producePartA(): void;
    producePartB(): void;
    producePartC(): void;
}

class ConcreteBuilderOnce implements Builder {
    private product: Product1;

    constructor() {
        this.reset();
    }

    public reset(): void{
        this.product = new Product1();
    }

    public producePartA(): void {
        this.product.parts.push('PartA1');
    }

    public producePartB(): void {
        this.product.parts.push('PartB1');
    }

    public producePartC(): void {
        this.product.parts.push('PartC1');
    }

    public getProduct(): Product1 {
        const result = this.product;
        this.reset();
        return result;
    }
}

class Product1 {
    public parts: string[] = [];

    public listParts(): void {
        console.log('Product Parts: ', this.parts.join(', '));
    }
}

class Director {
    private builder: Builder;

    public setBuilder(builder: Builder): void{
        this.builder = builder;
    }

    public buildMVP(): void{
        this.builder.producePartA();
    }

    public buildFullyFeaturedProduct(): void{
        this.builder.producePartA();
        this.builder.producePartB();
        this.builder.producePartC();
    }
}

const concBuilder = new ConcreteBuilderOnce();
const director = new Director();

director.setBuilder(concBuilder);

console.log('\nStandard basic product: ');
director.buildMVP();
concBuilder.getProduct().listParts();

console.log('\nFull Featured Product');
director.buildFullyFeaturedProduct();
concBuilder.getProduct().listParts();

console.log('\nCustom product using direct builder'); // no director needed
concBuilder.producePartA();
concBuilder.producePartC();
concBuilder.getProduct().listParts();