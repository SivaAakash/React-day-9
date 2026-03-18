import './App.css'
import Counter from './Counter';
import FormHandling from './formhandling';
import Home from './Home.jsx';
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import About from './about.jsx';
import Logins from './Logins.jsx'
import Navbar from './Navbar.jsx'
import ButtonTailWind from './ButtonTailWind.jsx';
import Style from './style.jsx';
import CondStyleTail from './CondStyleTail.jsx';
import Props from './Props.jsx'

function App() {
  
  return (
    <>
    <Style/>
    <ButtonTailWind/>
    <CondStyleTail/>
   
    </>
    
    
    
  )
    
}

export default App;