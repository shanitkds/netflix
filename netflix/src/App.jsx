import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './component/NavBar/NavBar'
import Banner from './component/Banner/Banner'
import RowPost from './component/RowPost/RowPost'
import { actions, orginals,comady,horror,family} from './constants/urls'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <Banner />
      <RowPost url={orginals} title="Netflix Originals" />
      <RowPost url={actions} title="Action" isSmall />
      <RowPost url={comady} title="comady" isSmall />
      <RowPost url={horror} title="horror" isSmall />
      <RowPost url={family} title="family" isSmall />

    </>
  )
}

export default App
