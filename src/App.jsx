import { useState , useEffect,useRef,useCallback} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const[numbers,setNumbers]=useState(true)
  const[charAllowed,setCharAllowed]=useState(true)
  const[input,setInput]=useState('')
  const inputRef=useRef(null)
  const handlePassword =useCallback(()=>{
    
        let chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
        let password = ''
        if (numbers) {
            chars += '0123456789'
        }
        if (charAllowed) {
            chars += '!@#$%^&*()-+'
        }
        for (let i = 0; i < length; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        setInput(password)
    },[length,numbers,charAllowed,setInput])

    const copyPassword = useCallback(()=>{
      inputRef.current?.select()
      window.navigator.clipboard.writeText(input)
    },[inputRef,input])

    useEffect(()=>{
        handlePassword()
    },[length,numbers,charAllowed,handlePassword])

  return (
    <>
      <h1 className='text-4xl text-white text-center'> Password Generator</h1>
      <div className='flex flex-col items-center justify-center mt-10'>
        <div className='flex items-center mb-4'>
          <label htmlFor='length' className='text-white mr-2'>Password:</label>
          <input
          type='text'
          value={input}
          placeholder='Your password will appear here'
          readOnly
          className='bg-purple-800 text-white px-4 py-2 rounded-lg w-64'
          ref={inputRef}
          />
          
          <button className= 'bg-blue-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg ml-2' onClick={copyPassword}>Copy</button>
        </div>
        <div className='flex items-center mb-4'>
          <label htmlFor='length' className='text-white mr-2'>Length:</label>
          <input
            type='range'
            min= '4'
            max='80'
            value={length}
            onChange= {(e) => setLength(e.target.value)}/>
          <span className='text-white ml-2'>{length}</span>
        </div>
        <div className='flex items-center mb-4'>
          <input
            type='checkbox'
            id='numbers'
            checked={numbers}
            onChange={(e) => setNumbers(e.target.checked)}
            className='mr-2'
          />
          <label htmlFor='numbers' className='text-white'>Include Numbers</label>
        </div>
        <div className='flex items-center mb-4'>
          <input
            type='checkbox'
            id='charAllowed'
            checked={charAllowed}
            onChange={(e) => setCharAllowed(e.target.checked)}
            className='mr-2'
          />
          <label htmlFor='charAllowed' className='text-white'>Include Special Characters</label>
        </div>
      </div>
    </>
  )
}

export default App
