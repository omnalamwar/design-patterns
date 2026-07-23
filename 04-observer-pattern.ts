/**
 * Observer pattern is behavioural pattern which notify multiple objects about events that happen 
 * to the object they are observing
 * Ex: You have subscribed to magazine of newspaper company
 * whenever it launches new magazine it sends notification to your mailbox that its new version 
 * is launched and you can use
 * Use when you need to notify all the subscriber that event has been published
 */

interface Subject {
    attach(observer: Observer): void;
    detach(observer: Observer): void;
    notify(): void;
}

class ConcreteSubject implements Subject{
    public state: number;

    private observers: Observer[] = []; // Generally kept in db
    
    public attach(observer: Observer): void {
        if(this.observers.includes(observer)){
            return console.log('Subject Observer exists already');
        }
        console.log('Subject Observer attached to subject');
        this.observers.push(observer);
    }

    public detach(observer: Observer): void {
        const index = this.observers.indexOf(observer)
        if(index === -1) {
            return console.log('Subject Observer does not attached to the subjext');
        }
        console.log('Subject Removed this observer from this subject');
        this.observers.splice(index, 1);
    }

    public notify(): void {
        console.log('Subject Notifying all the observers');
        for(const observer of this.observers) {
            observer.update(this);
        }
    }

    public businessLogic(): void {
        console.log('Subject is doing something important');
        this.state = Math.floor(Math.random()*(10+1));

        console.log('Subject my state is in', this.state);
        this.notify();
    }
}

interface Observer {
    update(subject: Subject): void;
}

class ObserverOne implements Observer {
    public update(subject: Subject): void{
        if(subject instanceof ConcreteSubject && subject.state < 3) {
            console.log('ObserverOne: Reacted to event');
        }
    }
}

class ObserverTwo implements Observer {
    public update(subject: Subject): void {
        if(subject instanceof ConcreteSubject && (subject.state === 0 || subject.state >= 2)) {
            console.log('ObserverTwo: Reacted to event');
        }
    }
}

const subject = new ConcreteSubject();

const observer1 = new ObserverOne();
subject.attach(observer1);

const observer2 = new ObserverTwo();
subject.attach(observer2);

subject.businessLogic();
subject.businessLogic();

subject.detach(observer1);

subject.businessLogic();