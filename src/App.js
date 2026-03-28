
import { BrowserRouter , Routes , Link , Route } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import Signup from './components/Signup';
import Signin from './components/Signin';
import AddProduct from './components/AddProduct';
import GetProducts from './components/GetProducts';
import MpesaPayment from './components/MpesaPayment';
import Navbar from './components/Navbar';


function App() {
  return (<BrowserRouter>
    <div className="App">

      {/* navbar goes here  */}
      <Navbar/>


      <header className="App-header">
       <h1>Welcome to Bespoke Suit Enterprise</h1>
      
        
      </header>
       <nav>
        <Link to="/signup" className='btn btn-warning m-1'>Signup</Link>
        <Link to="/signin" className='btn btn-warning m-2'>Signin</Link>
        <Link to="/addproducts" className='btn btn-warning m-3'>AddProducts</Link>
        <Link to="/" className='btn btn-warning'>GetProducts</Link>
  
       </nav>
       <Routes>
        <Route path='/' element ={<GetProducts/>}/>
        <Route path='/signup' element ={<Signup/>}/>
        <Route path='/signin' element ={<Signin/>}/>
        <Route path='/addproducts' element ={<AddProduct/>}/>
        <Route path='/makepayment' element ={<MpesaPayment/>}/>

       </Routes>
    </div>
  </BrowserRouter>
  );
}

export default App;
