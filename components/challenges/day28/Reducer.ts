export const CounterActions = {
    "INCREMENT": "INCREMENT",
    "DECREMENT": "DECREMENT",
}

export const CounterInitialState: { count: number } = {
    count: new Date().getFullYear(),
}

const CounterReducer = (state: { count: number }, action: { type: string, payload?: any }) => {
    switch (action.type) {
        case CounterActions.INCREMENT:
            return {
                ...state, count: state.count + (action?.payload ? action.payload : 1)
            };
        case CounterActions.DECREMENT:
            return Object.assign({}, state, {
                ...state, count: state.count - (action?.payload ? action?.payload : 1)
            });
        default: return state;
    }
}

export default CounterReducer;