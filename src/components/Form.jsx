import { useState } from 'react';
import arrow from '../assets/icon-arrow.svg'
const Form = ({setData}) => {
    const [ispAddress, setIspAddress] = useState('')
    return ( 
        <>
            <form onSubmit={(e) => e.preventDefault()}>
                <div className='flex justify-center items-center'>
                    <input type="text" className="p-3 text-gray-400 rounded-s-2xl bg-white w-[80%] md:w-[40%]" placeholder="Search for any IP address or domain" onChange={(e) => setIspAddress(e.target.value)}/>
                    <div className='cursor-pointer' onClick={() => setData(ispAddress)}>
                        <img src={arrow} alt="arrow" className='p-4 bg-black rounded-e-2xl'/>            
                    </div>
                </div>
            </form>
        
        </>
     );
}
 
export default Form;