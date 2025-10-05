import React from 'react'
import Expense from './components/Expense'
import CallExpense from './components/CallExpense'
import Header from './components/Header'
import { Route, Routes } from 'react-router'

const App = () => {
  return (
    <div className=''>

    <Header/>

    <Routes>
      <Route path="/" element = {<Expense/>}/>
      <Route path="/see-expenses" element = {<CallExpense/>}/>
    </Routes>

    </div>
  )
}

export default App