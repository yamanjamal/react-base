import { NavigateFunction } from "react-router-dom";
import { EventEmitterEnums, eventEmitter } from "services/eventEmitter";

/**
 * emit an imperative method for changing the location, but
 * may also be used by other elements to change the location.
 *
 * @see https://reactrouter.com/hooks/use-navigate
 */
export const emitNavigate: NavigateFunction = (...arg) => eventEmitter.emit(EventEmitterEnums.NAVIGATE, ...arg)

