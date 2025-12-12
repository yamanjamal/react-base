import EventEmitter from "events";

export const eventEmitter = new EventEmitter();

export enum EventEmitterEnums {
    NAVIGATE = 'navigate',
}
