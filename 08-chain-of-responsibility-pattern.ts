/**
 * Chain of responsibility pattern is a behavioral pattern in which you pass request along a chain 
 * of handlers. Upon receiving the request each handler decide whether to process or pass
 * Ex in backend app you perform authentication authorization then validation then business logic
 * Use when need to call the handlers in particular order
 */

interface Handler<Request = string, Result = string> {
    setNext(handler: Handler<Request, Result>): Handler<Request, Result>;

    handle(request: Request): Result;
}

abstract class AbstractHandler implements Handler {
    private nextHandler: Handler;

    public setNext(handler: Handler): Handler {
        this.nextHandler = handler;
        return handler;
    }

    public handle(request: string): string {
        if(this.nextHandler) {
            return this.nextHandler.handle(request);
        }
        return null;
    }
}

class MonkeyHandler extends AbstractHandler {
    public handle(request: string): string{
        if(request === 'banana') {
            return `Monkey: Will eat ${request}`;
        }
        return super.handle(request);
    }
}

class SquirellHandler extends AbstractHandler {
    public handle(request: string): string {
        if(request === 'nut') {
            return `Squirrel: will eat ${request}`;
        }
        return super.handle(request);
    }
}

const monkey = new MonkeyHandler();
const squirrel = new SquirellHandler();

monkey.setNext(squirrel);

const foods = ['nut', 'banana', 'apple'];

for(const food of foods) {
    const data = monkey.handle(food);
    (data)? console.log(data): console.log('No food touched');
}