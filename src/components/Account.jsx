import React, { useState } from 'react'
import Button from './common/Button';
import Input from './common/Input';
/// action creators
import {
    increment,
    decrement,
    incrementByAmount
} from '../actions'
import { useDispatch, useSelector } from 'react-redux';

const Account = () => {
    const [value, setValue] = useState(0);
    const dispatch = useDispatch();
    const amount = useSelector(state => state.account.amount);
    const account = useSelector(state => state.account);

    return (
        <div className='border p-4 rounded-sm'>
            {account.pending ?
                (<p className='text-blue-800'>loading...</p>) :
                account.error ?
                    <p className='text-red-400'>Error: {account.error}</p> :
                    <p>Amount ${amount}</p>
            }
            <div className="flex gap-2 flex-col">
                <Input type="number" value={value} onChange={(e) => setValue(+e.target.value)} />
                <Button
                    text={`increment by ${value}`}
                    fun={() => dispatch(incrementByAmount(value))}
                    className=''
                />
                <Button text='increment' className='' fun={() => dispatch(increment())} />
                <Button text='decrement' className='' fun={() => dispatch(decrement())} />
            </div>
        </div >
    )
}

export default Account