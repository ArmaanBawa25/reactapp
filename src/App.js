import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  return (
    <>
      <Navbar title = "TextUtils" aboutName = "About"/>
      <div className='container my-3'>
      <TextForm title = "Please enter you text:"/>
      </div>
      
    </>
  );
}

export default App;
