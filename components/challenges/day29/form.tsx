"use client";
import { useToast } from '@/hooks/use-toast';
import { Fragment, useState } from 'react';
import { ValidateFields } from './serverAction';

const UserDetailsForm = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [age, setAge] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const { toast } = useToast();

    async function handleValidateFields() {
        const response = await ValidateFields({
            fullName,
            email,
            phoneNumber,
            age,
            dob,
            gender,
        });
        toast({
            title: response.message,
            variant: response.isError ? "error" : "success",
            duration: 2000
        })
    }

    const handleClearFields = () => {
        setFullName("")
        setEmail("")
        setPhoneNumber("")
        setAge("")
        setDob("")
        setGender("")
    }

    return (
        <Fragment>
            <div className='grid grid-cols-2 gap-6'>
                <div>
                    <label className='text-xl font-medium text-slate-800'>Full Name<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <input
                        name='Full Name' id='Full Name'
                        placeholder='Enter your full name'
                        className='rounded border-2 w-full border-slate-500 px-4 py-2 text-lg font-medium placeholder:font-normal'
                        value={fullName}
                        onChange={(e: any) => setFullName(e.target.value)}
                    />
                </div>

                <div>
                    <label className='text-xl font-medium text-slate-800'>Email ID<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <input
                        name='Email' id='Email'
                        placeholder='Enter your email'
                        type="email"
                        className='rounded border-2 w-full border-slate-500 px-4 py-2 text-lg font-medium placeholder:font-normal'
                        value={email}
                        onChange={(e: any) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className='text-xl font-medium text-slate-800'>Phone Number<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <input
                        name='Phone Number' id='Phone Number'
                        placeholder='Enter your phone number'
                        type="tel"
                        className='rounded border-2 w-full border-slate-500 px-4 py-2 text-lg font-medium placeholder:font-normal'
                        value={phoneNumber}
                        onChange={(e: any) => setPhoneNumber(e.target.value)}
                    />
                </div>

                <div>
                    <label className='text-xl font-medium text-slate-800'>Age<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <input
                        name='Age' id='Age'
                        placeholder='Enter your Age'
                        type='number'
                        className='rounded border-2 w-full border-slate-500 px-4 py-2 text-lg font-medium placeholder:font-normal'
                        value={age}
                        onChange={(e: any) => setAge(e.target.value)}
                    />
                </div>

                <div>
                    <label className='text-xl font-medium text-slate-800'>Date of Birth<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <input
                        name='Date of Birth'
                        placeholder='Enter your DOB'
                        type='date'
                        className='rounded border-2 w-full border-slate-500 px-4 py-2 text-lg font-medium placeholder:font-normal'
                        value={dob}
                        onChange={(e: any) => setDob(e.target.value)}
                    />
                </div>

                <div>
                    <label className='text-xl font-medium text-slate-800'>Gender<span className='text-red-500 pl-1 pt-1'>{"*"}</span></label>
                    <select
                        id='Gender' name='Gender'
                        className='rounded border-2 w-full border-slate-500 px-4 py-2.5 text-lg font-medium placeholder:font-normal'
                        value={gender}
                        onChange={(e: any) => setGender(e.target.value)}>
                        <option value={""}>{"Select Gender"}</option>
                        <option value={"male"}>{"Male"}</option>
                        <option value={"female"}>{"Female"}</option>
                        <option value={"others"}>{"Others"}</option>
                    </select>
                </div>
            </div>

            <div className='flex justify-center items-center mt-8 gap-4'>
                <form action={handleValidateFields}>
                    <button type='submit' className='text-lg font-medium px-4 py-2 rounded w-full bg-blue-600 tracking-wide text-white'>Validate</button>
                </form>
                <div>
                    <button onClick={handleClearFields} className='text-lg font-medium px-4 py-2 rounded w-full bg-red-600 tracking-wide text-white'>Clear</button>
                </div>
            </div>
        </Fragment>
    )
}

export default UserDetailsForm