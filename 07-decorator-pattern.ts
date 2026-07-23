/**
 * Decorator pattern is a structural pattern which allows you to attach new behaviours by 
 * passing objects inside special wrappers object that contains behavior
 * Ex. You want to send notification via different channels
 * Use you can wrap as much as you can resulting one will get stacking behaviour of all wrapper
 */

interface Component {
    operation(): string
}

class ConcreteComponent implements Component {
    public operation(): string {
        return 'Concrete Component';
    }
}

class Decorator implements Component {
    protected component: Component;

    constructor(component: Component) {
        this.component = component;
    }

    public operation(): string {
        return this.component.operation();
    }
}

class ConcreteDecoratorA extends Decorator {
    public operation(): string {
        return `ConcreteDecoratorA(${super.operation()})`;
    }
}

class ConcreteDecoratorB extends Decorator {
    public operation(): string {
        return `ConcreteDecoratorA(${super.operation()})`;
    }
}

const simple = new ConcreteComponent();
console.log('RESULT: ', simple.operation());

const decorator1 = new ConcreteDecoratorA(simple);
const decorator2 = new ConcreteDecoratorB(decorator1);

console.log('RESULT: ', decorator2.operation());