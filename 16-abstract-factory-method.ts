/**
 * In Abstract Factory method our goal is to do abstraction over the 
 * object creation of the factory creator
 * Ex: Client only says he want office chair. Under the hood abstract factory calls the corresponding factory 
 * Useful at runtime what is creator pattern is needed to be used 
 * Helpful when creating the families of products
 */

// Product 1
interface Chair {
    getLegs(): number;
}

class ClassicChair implements Chair {
    getLegs(): number{
        return 4;
    }
}

class ModernChair implements Chair {
    getLegs(): number {
        return 2;
    }
}

// Product 2
interface Sofa {
    getLegs(): number;
    anotherLegs(collaborator: Chair): number;
}

class ClassicSofa implements Sofa {
    getLegs(): number {
        return 6;
    }
    anotherLegs(collaborator: Chair): number {
        const result = collaborator.getLegs();
        return result;       
    }
}

class ModernSofa implements Sofa {
    getLegs(): number {
        return 8;
    }
    anotherLegs(collaborator: Chair): number {
        const result = collaborator.getLegs();
        return result;
    }
}

// Abstract factory
interface FurnitureFactory {
    type: string;
    createChair(): Chair;
    createSofa(): Sofa;
}

class ClassicFactory implements FurnitureFactory {
    type = 'CLASSIC';
    createChair(): Chair {
        return new ClassicChair();
    }
    createSofa(): Sofa {
        return new ClassicSofa();
    }
}

class ModernFactory implements FurnitureFactory {
    type = 'MODERN';
    createChair(): Chair {
        return new ModernChair();
    }
    createSofa(): Sofa {
        return new ModernSofa();
    }
}

function clientCode(factory: FurnitureFactory) {
    const type = factory.type;
    const chair = factory.createChair();
    const sofa = factory.createSofa();

    console.log(`${type} sofa has ${sofa.getLegs()}`);
    console.log(`${type} chair has ${sofa.anotherLegs(chair)}`);
}

console.log('CLASSIC');
clientCode(new ClassicFactory());
console.log(`\n`);

console.log('MODERN')
clientCode(new ModernFactory());