import React, { useState } from 'react'
import Button from './common/Button';
import Input from './common/Input';

const Account = () => {
    const [account, setAccount] = useState({ amount: 0 });
    const increment = () => setAccount({ amount: account.amount + 1 });
    const dencrement = () => account.amount > 0 && setAccount({ amount: account.amount - 1 });
    const [value, setValue] = useState(0);
    const incrementByAmount = (value) => {
        if (typeof value !== 'number' || value <= 0) return alert('Add positive numarical value');
        setAccount({ amount: account.amount + value });
        setValue(0);
    };
    return (
        <div className='border p-4'>
            <p>Amount ${account.amount}</p>
            <div className="flex gap-2 flex-col">
                <Button text='increment' className='' fun={() => increment()} />
                <Button text='dencrement' className='' fun={() => dencrement()} />
                <Input type="number" value={value} onChange={(e) => setValue(+e.target.value)} />
                <Button
                    text={`increment by ${value}`}
                    fun={() => incrementByAmount(value)}
                    className=''
                />
            </div>
        </div>
    )
}

export default Account