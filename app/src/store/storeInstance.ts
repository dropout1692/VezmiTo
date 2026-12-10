import { legacy_createStore as createStore } from "redux";
import allReducers from "./redux/reducers";

const store = createStore(allReducers);
export const dispatchType = <P>(type: string, payload?: P): void => {
  store.dispatch({
    type,
    payload,
  });
};

export type RootState = ReturnType<typeof store.getState>;

export default store;
