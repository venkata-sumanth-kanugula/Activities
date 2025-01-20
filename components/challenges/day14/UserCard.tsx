import { EnvelopeIcon, HomeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { FC } from 'react';

const UserCard: FC<{ userData: any }> = ({ userData }) => {
    return (
        <div className='border rounded-xl relative flex gap-5 w-full max-w-full items-center border-slate-400 p-3 shadow-md shadow-slate-400'>
            <Image src={userData?.picture?.large} loading='lazy' alt={userData.name.first} className='w-[10rem] h-[10rem] rounded' width={100} height={100} />
            <div>
                <h1 className='text-2xl font-bold text-primary_green'>{`${userData.name.title}. ${userData.name.first} ${userData.name.last}`}</h1>
                <h6 className='text-lg text-blue-600 font-medium flex items-center gap-2'>
                    <EnvelopeIcon className='size-5' />
                    <span className='truncate overflow-hidden w-80'>{userData?.email}</span>
                </h6>
                <h6 className='text-lg text-green-600 font-medium flex items-center gap-2'>
                    <PhoneIcon className='size-5' />
                    <span className='truncate overflow-hidden w-80'>{userData?.phone}</span>
                </h6>
                <h6 className='text-lg text-yellow-600 font-medium flex items-center gap-2'>
                    <HomeIcon className='size-5' />
                    <span className='truncate overflow-hidden w-80'>{`${userData?.location?.street?.number} - ${userData?.location?.street?.name}`}</span>
                </h6>
                <h6 className='text-lg text-red-600 font-medium flex items-center gap-2'>
                    <MapPinIcon className='size-5' />
                    <span className='truncate overflow-hidden w-80'>{`${userData?.location?.city}, ${userData?.location?.state}, ${userData?.location?.country}-${userData?.location?.postcode}`}</span>
                </h6>
            </div>
        </div>
    )
}

export default UserCard;