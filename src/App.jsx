import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import Account from './components/Account'
import Bonus from './components/Bonus'
import Button from './components/common/Button';
import Reward from './components/Reward';
import { getUserAccount } from './slices/accountsSlice';

function App() {
  const dispatch = useDispatch();
  const amount = useSelector(state => state.account.amount);
  const points = useSelector(state => state.bonus.points);

  return (
    <section className='max-w-[440px] mx-auto px-3'>
      <h1 className='text-center'>redux</h1>
      <div className="flex justify-between mb-3 flex-wrap">
        <div className="">
          <h2>Amount: {amount}</h2>
          <h2>Bonus: {points}</h2>
        </div>
        <Button
          text={`init user`}
          fun={() => dispatch(getUserAccount(1))}
        />
      </div>

      <div className="flex flex-col gap-4">
        <Account />
        <Bonus />
        <Reward />
      </div>
    </section>
  )
}

export default App
