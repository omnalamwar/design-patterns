/**
 * strategy pattern is behavioral pattern help defining the family of algorithm
 * put them in separate class make objects interchangeable
 * Example: route builder algo for maps it can be by road, air, walk and bicycle
 * use when you need to change the algo at runtime, also if you have lot of logic conditionals like switch
 */

class RouteContext {
    private strategy: Strategy;

    constructor(strategy: Strategy){
        this.strategy = strategy;
    }

    public setStrategy(strategy: Strategy) {
        this.strategy = strategy;
    }

    public computeRoute(startPosition: Array<number>, destinationPosition: Array<number>):number {
        const ans = this.strategy.findRoute(startPosition, destinationPosition);
        return ans;
    }
}

interface Strategy {
    findRoute(startPosition: Array<number>, destinationPosition: Array<number>): number;
}

class RoadStrategy implements Strategy{
    findRoute(startPosition: Array<number>, destinationPosition: Array<number>): number {
        // implementation of route finding by road db etc
        const ans = 12;
        return ans;
    }
}

class AirStrategy implements Strategy{
    findRoute(startPosition: Array<number>, destinationPosition: Array<number>): number {
        // do some air computation
        const ans = 13;
        return ans;
    }
}

const ctx = new RouteContext(new RoadStrategy());
console.log(ctx.computeRoute([1,2], [2,3]));

ctx.setStrategy(new AirStrategy());
console.log(ctx.computeRoute([2,3], [4,5]));