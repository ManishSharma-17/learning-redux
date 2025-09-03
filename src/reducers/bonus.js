import {
    INCREMENT,
    INCREMENT_BY,
    INC_BONUS,
} from '../actions'

export function bonusReducer(state = { points: 0 }, action) {
    switch (action.type) {
        case INC_BONUS:
            return { points: state.points + 1 };
        case INCREMENT:
            return { points: state.points + 1 };
        case INCREMENT_BY:
            if (action.payload >= 100)
                return { points: state.points + 1 };
        default:
            return state;
    }
}
