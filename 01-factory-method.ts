/**
 * Factory pattern is a creational pattern in which we have factory abstract class
 * which creates the specific object based on the input. 
 * Ex. If we want to create burgers types whopper and premium Burger
 * 
 * Burger is and interface
 */
// Abstract class can not create the objects it only allows to inherit
abstract class BurgerCreator {
    public abstract burgerFactory(): Burger;
    burger = this.burgerFactory();
    public order(): string {
        return 'Ordering burger';
    }
    public getBurger(): Burger {
        return this.burger;
    }
}

class WhopperBurgerCreator extends BurgerCreator {
    public burgerFactory(): Burger {
        return new WhopperBurger();
    }
}

class PremiumBurgerCreator extends BurgerCreator {
    public burgerFactory(): Burger {
        return new PremiumBurger();        
    }
}

interface Burger {
    operation(): string;
}

class WhopperBurger implements Burger {
    operation(): string {
        return 'Preparing whopper burger';    
    }
}

class PremiumBurger implements Burger {
    operation(): string {
        return 'Preparing premium burger';
    }
}


const whopper = new WhopperBurgerCreator();
console.log(whopper.burger.operation());

const premium = new PremiumBurgerCreator();
console.log(premium.burger.operation());