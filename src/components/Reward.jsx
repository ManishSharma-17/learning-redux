import Button from './common/Button'
import { useDispatch, useSelector } from 'react-redux';
import { increment, incrementByAmount } from '../reducers/reward';

const Reward = () => {
    const dispatch = useDispatch();
    const reward = useSelector(state => state.reward.points);
    return (
        <div className='border p-4 rounded-sm'>
            <h2>Reward ${reward}</h2>
            <div className="flex gap-2 flex-col">
                <Button text='increment' fun={() => dispatch(increment())} />
                <Button text='increment by 2' fun={() => dispatch(incrementByAmount(2))} />
            </div>
        </div>
    )
}

export default Reward