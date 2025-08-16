import React,{useState,useEffect} from 'react'
import Link from 'next/link'
import {BsFillBasketFill} from 'react-icons/bs'
import { useStateContext } from '../context/StateContext'
import { runFireworks } from '../lib/utils'


const Success = () => {

    const {setCartItems,setTotalPrice,setTotalQuantities}=useStateContext();
    const [order, setOrder] = useState(null)

        useEffect(() => {
            
            localStorage.clear();
            setCartItems([]);
            setTotalPrice(0)
            setTotalQuantities(0);
            runFireworks()
        }, [])



  return (
    <div className='success-wrapper' >
        <div  className='success' >
            <p className='icon'>
                 <BsFillBasketFill/>
            </p>
            <h2>Thank you for your order!</h2>
            <p className='email-msg'>A confirmation email has been sent to you.</p>
            <p className='description'>
                For any queries, feel free to reach out at:
                <a className='email' href="mailto:rahulsamanta8250@gmail.com">
             rahulsamanta8250@gmail.com
            </a>
            </p>
            <Link href={'/'} >
                <button type='button' width='300' className='btn' >
                    Continue Shopping!
                </button>
            </Link>

        </div>
    </div>
  )
}

export default Success