/**
 * Adapter pattern is structural pattern helps to combine incompatible interfaces
 * Ex: when we are working with external service which expects data in json 
 * but internal data is in xml
 * use when needs to utilize existing codebase to make it work with other classes and interfaces
 */

class NormalLanguage{
    public request(): String {
        return "This is normal string";
    }
}

class DifferentLanguage{
    public request(): String {
        return 'gnirts laiceps si sihT';
    }
}

class Adapter extends NormalLanguage {
    private differentLanguage: DifferentLanguage;

    constructor(adaptee: DifferentLanguage){
        super();
        this.differentLanguage = adaptee;
    }

    public request(): String {
        const result = this.differentLanguage.request().split('').reverse().join('');
        return result;
    }
}

const target = new NormalLanguage();
console.log(target.request());

const adaptee = new DifferentLanguage();
console.log(adaptee.request());

const adapter = new Adapter(adaptee);
console.log(adapter.request());