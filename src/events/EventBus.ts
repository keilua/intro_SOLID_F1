import { RaceEvent, EventType } from '../domain/types';


type Listener = (event: RaceEvent) => void;


export class EventBus {
    private listeners: Map<EventType, Listener[]> = new Map();


    on(eventType: EventType, listener: Listener) {
        const arr = this.listeners.get(eventType) || [];
        arr.push(listener);
        this.listeners.set(eventType, arr);
    }


    emit(event: RaceEvent) {
        const arr = this.listeners.get(event.type) || [];
        for (const l of arr) l(event);
    }
}