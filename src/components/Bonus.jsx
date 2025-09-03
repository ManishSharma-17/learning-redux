import React, { useState } from 'react'
import Button from './common/Button'
import { incrementBonus } from '../actions';

const points = ({ store }) => {
    const [bonus, setBonus] = useState();
    const increment = () => setBonus({ points: bonus.points + 1 });
    return (
        <div className='border p-4'>
            <h2>Bonus ${store.getState().bonus.points}</h2>
            <div className="flex gap-2 flex-col">
                <Button text='increment' fun={() => store.dispatch(incrementBonus())} />
            </div>
        </div>
    )
}

export default points