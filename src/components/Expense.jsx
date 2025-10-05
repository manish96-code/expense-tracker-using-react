import React, { useState } from 'react'
import { app } from '../../firebase';
import { addDoc, collection, getFirestore } from 'firebase/firestore';
import { useForm } from 'react-hook-form';

const Expense = () => {
    const dbexpense = getFirestore(app);

    let today = new Date();
    const formattedToday = today.toISOString().split("T")[0];
    
    const {register, handleSubmit, reset, formState:{errors}} = useForm({
        defaultValues:{
            title:"",
            amount:"",
            date:formattedToday
        }
    });

    
    const handleSubmitFn = async(data) => {
        await addDoc(collection(dbexpense, "expenses"), data);
        reset();
    }
    


  return (
    <div className='flex justify-center items-center h-[90vh]'>
        <div className="p-6 bg-white shadow-lg rounded-lg  w-4/12">
            <h2 className="text-2xl font-bold mb-4 text-center">Add Expense</h2>
            <form onSubmit={handleSubmit(handleSubmitFn)} action="" method="post" className='space-y-3'>
                <div className='flex flex-col'>
                    <label htmlFor="">Title</label>
                    <input type="text" placeholder='Enter title' {...register("title", {required:true, pattern:/^[A-z ]+$/i})} className={`px-3 py-2 border rounded ${errors.title && "border border-red-500 bg-red-50 "}`}/>
                    {errors.title?.type=='required' && <p className='text-red-500 text-sm'>Title is required</p>}
                    {errors.title?.type=='pattern' && <p className='text-red-500 text-sm'>Title is not valid</p>}
                </div>
                <div className='flex flex-col'>
                    <label htmlFor="">Amount</label>
                    <input type="text" {...register("amount", {required:true, pattern:/^[1-9]{1}[0-9]+$/i})} placeholder='Enter amount'  className={`px-3 py-2 border rounded ${errors.amount && "border border-red-500 bg-red-50 "}`}/>
                    {errors.amount?.type=='required' && <p className='text-red-500 text-sm'>Amount is required</p>}
                    {errors.amount?.type=='pattern' && <p className='text-red-500 text-sm'>Enter valid amount</p>}
                </div>
                <div className='flex flex-col'>
                    <label htmlFor="">Date</label>
                    <input type="date" {...register("date", {required:true})} className={`px-3 py-2 border rounded ${errors.date && "border border-red-500 bg-red-50 "}`}/>
                    {errors.date?.type=='required' && <p className='text-red-500 text-sm'>Please select date</p>}
                </div>
                <div className='flex'>
                    <button type='submit' className='w-full flex justify-center rounded py-2 flex bg-blue-600 hover:bg-blue-700 hover:cursor-pointer transition text-white'>Submit</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Expense