import './App.css'
import Account from './components/Account'
import Bonus from './components/Bonus'

function App({ store }) {

  return (
    <section className='container mx-auto px-3'>
      <h1 className='text-center'>redux</h1>
      <h2>Amount: {store.getState().account.amount}</h2>
      <h2>Bonus: {store.getState().bonus.points}</h2>
      <div className="flex flex-col gap-4">
        <Account />
        <Bonus store={store} />
      </div>
    </section>
  )
}

export default App
