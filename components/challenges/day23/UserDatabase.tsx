"use client";
import { useToast } from '@/hooks/use-toast';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createRecord, deleteRecord, IUserDatabase, updateReord } from './reducers';


const UserDatabase = () => {
    const { toast } = useToast();
    const { user_database } = useSelector((state: any) => state.user_database);
    const dispatch = useDispatch();
    const [userName, setUserName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [isEdit, setIsEdit] = useState(false);
    const [userId, setUserId] = useState("");

    async function handleformSubmit(e: any) {
        e.preventDefault();
        if (userName && age && gender) {
            dispatch(isEdit ? updateReord({
                user_name: userName,
                age: age as any,
                gender: gender as any,
                user_id: userId
            }) : createRecord({
                user_name: userName,
                age: age as any,
                gender: gender as any,
            }));
            setUserName("");
            setAge("");
            setGender("");
            setIsEdit(false);
            setUserId("")
            toast({
                title: isEdit ? "Record Updated Successfully" : "Record Created Successfully",
                variant: "success",
                duration: 2000,
            })
        } else {
            toast({
                title: "All fields are required",
                variant: "error",
                duration: 2000,
            })
        }
    }

    const handleUserEdit = (data: IUserDatabase) => {
        const { user_name, user_id, age, gender } = data;
        setUserId(user_id as string);
        setUserName(user_name);
        setAge(age as any);
        setGender(gender);
        setIsEdit(true);
    }

    return (
        <div>
            <form onSubmit={handleformSubmit} className='flex flex-row justify-center items-center gap-6 rounded bg-slate-200 p-3'>
                <input
                    placeholder='Enter User Name'
                    id="User Name"
                    name="User Name"

                    value={userName} onChange={(e: any) => setUserName(e.target.value)}
                    className='border border-slate-500 rounded px-4 py-2 font-medium placeholder:font-normal'
                />
                <input
                    placeholder='Enter Age'
                    id="Age"
                    name="Age"
                    type='tel'

                    value={age} onChange={(e: any) => setAge(e.target.value)}
                    className='border border-slate-500 rounded px-4 py-2 font-medium placeholder:font-normal w-28'
                />
                <select
                    aria-placeholder='Select Gender'

                    id='Gender'
                    name='Gender'
                    value={gender} onChange={(e: any) => setGender(e.target.value)}
                    className='border border-slate-500 rounded px-4 py-2 font-medium placeholder:font-normal'
                >
                    <option value={""}>Select Gender</option>
                    <option value={"male"}>Male</option>
                    <option value={"female"}>Female</option>
                    <option value={"others"}>Others</option>
                </select>
                <button type='submit' className='border border-slate-800 px-4 py-1 rounded hover:text-secondary_green hover:bg-primary_green text-primary_green bg-secondary_green transition-all font-medium'>{isEdit ? "Update" : "Save"}</button>
            </form>
            <div className="max-h-64 overflow-y-auto border border-gray-300 bg-blue-300 my-4">
                <table className="min-w-full table-auto border-collapse "
                    style={isEdit ? { pointerEvents: "none", cursor: "not-allowed", opacity: 0.5 } : undefined}
                >
                    <thead className="sticky top-0 bg-blue-300 z-10">
                        <tr>
                            {["S.No", "User Name", "Age", "Gender", "Actions"].map((each) => (
                                <th key={each} className="border border-gray-200 p-2 bg-blue-300 font-bold text-lg">
                                    {each}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300 bg-white max-h-full">
                        {!!user_database?.length ? (
                            user_database?.map((each: IUserDatabase, index: number) => (
                                <tr key={index} className="hover:bg-blue-50">
                                    <td width={75} className="border border-gray-300 p-2 text-center font-medium bg-blue-100 text-lg">{index + 1}</td>
                                    <td className="border border-gray-300 p-2 text-left font-medium bg-blue-100 text-lg">{each.user_name}</td>
                                    <td width={75} className="border border-gray-300 p-2 text-center font-medium bg-blue-100 text-lg">{each.age}</td>
                                    <td width={100} className="border border-gray-300 p-2 text-center font-medium bg-blue-100 text-lg">{each.gender}</td>
                                    <td width={120} className="border border-gray-300 p-2 text-center font-medium bg-blue-100 text-lg">
                                        <div className='flex flex-row items-center justify-center gap-2'>
                                            <PencilSquareIcon className='size-5 text-yellow-600 cursor-pointer' onClick={() => handleUserEdit(each)} />
                                            <TrashIcon className='size-5 text-red-600 cursor-pointer' onClick={() => {
                                                dispatch(deleteRecord({ user_id: each.user_id as string }));
                                                toast({
                                                    title: "Record deleted",
                                                    variant: "error",
                                                    duration: 2000,
                                                })
                                            }} />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="text-center py-4 font-semibold text-gray-600">No Records Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default UserDatabase