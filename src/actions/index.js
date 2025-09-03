/// Action name export constants
export const USER_INIT = 'account/userInit';
export const INCREMENT = 'account/increment';
export const DECREMENT = 'account/decrement';
export const INCREMENT_BY = 'account/incrementBy';
export const INC_BONUS = 'bonus/increment';
export const GET_USER_ACCOUNT_PENDING = 'account/getUser/pending';
export const GET_USER_ACCOUNT_SUCCESS = 'account/getUser/success';
export const GET_USER_ACCOUNT_REJECT = 'account/getUser/reject';

///------------------Action creators------------------// 

// /// Asycn API Call ///
export function getUserAccount(id) {
    return async (dispatch, getState) => {
        try {
            dispatch(getUserAccountPending());
            const data = await fetch(`http://localhost:3000/acsdfcounts/${id}`)
                .then(res => res.json());
            dispatch(getUserAccountSuccess(data.amount));
        } catch (err) {
            dispatch(getUserAccountReject(err.message))
        }
    }
}

export function userInit(value) {
    return { type: USER_INIT, payload: value };
};
export function increment() {
    return { type: INCREMENT }
}
export function incrementBonus() {
    return { type: INC_BONUS }
}
export function decrement() {
    return { type: DECREMENT }
}
export function incrementByAmount(value) {
    return { type: INCREMENT_BY, payload: value }
}
// GET_USER_ACCOUNT_PENDING
export function getUserAccountPending() {
    return { type: GET_USER_ACCOUNT_PENDING }
}
// GET_USER_ACCOUNT_SUCCESS
export function getUserAccountSuccess(value) {
    return { type: GET_USER_ACCOUNT_SUCCESS, payload: value }
}
// GET_USER_ACCOUNT_REJECT
export function getUserAccountReject(value) {
    return { type: GET_USER_ACCOUNT_REJECT, error: value }
}