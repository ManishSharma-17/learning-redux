import {
    USER_INIT,
    INCREMENT,
    DECREMENT,
    INCREMENT_BY,
    GET_USER_ACCOUNT_PENDING,
    GET_USER_ACCOUNT_SUCCESS,
    GET_USER_ACCOUNT_REJECT,
} from '../actions'

export function accountReducer(state = { amount: 0 }, action) {
    switch (action.type) {
        case GET_USER_ACCOUNT_PENDING:
            // immutable code
            return { ...state, pending: true }
        case GET_USER_ACCOUNT_SUCCESS:
            // immutable code
            return { amount: action.payload, pending: false }
        case GET_USER_ACCOUNT_REJECT:
            // immutable code
            return { ...state, error: action.error, pending: false };
        case USER_INIT:
            // immutable code
            return { amount: action.payload }
        case INCREMENT:
            // immutable code
            return { amount: state.amount + 1 }
        case DECREMENT:
            // immutable code
            return { amount: state.amount - 1 }
        case INCREMENT_BY:
            // immutable code
            return { amount: state.amount + action.payload }
        default:
            return state;
    }
}