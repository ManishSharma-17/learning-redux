import React, { useState } from 'react'
import Button from './common/Button'
/// actions creators
import { incrementBonus } from '../actions';
import { useDispatch, useSelector } from 'react-redux';

const Bonus = () => {
    const dispatch = useDispatch()
    const points = useSelector(state => state.bonus.points)
    return (
        <div className='border p-4 rounded-sm'>
            <h2>Bonus ${points}</h2>
            <div className="flex gap-2 flex-col">
                <Button text='increment' fun={() => dispatch(incrementBonus())} />
            </div>
        </div>
    )
}

export default Bonus