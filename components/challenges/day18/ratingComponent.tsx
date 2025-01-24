import React, { FC } from 'react'
import { StarIcon } from '@heroicons/react/24/solid'

const CustomRating = ({ rate }: { rate: number }) => {
    const fullStars = Math.floor(rate);
    const partialFill = rate % 1;
    const totalStars = 5;
    return (
        <div className='flex items-center gap-0.5 mr-2 relative'>
            {new Array(totalStars).fill("").map((_, index) => {
                if (index < fullStars) return <StarIcon key={index} className='size-5 fill-yellow-400' />;
                else if (index === fullStars && partialFill > 0)
                    return (
                        <div key={index} className='relative '>
                            <StarIcon className='size-5 fill-gray-300 absolute inset-0' />
                            <StarIcon key={index} className='size-5 fill-yellow-400'
                                style={{
                                    clipPath: `inset(0 ${100 - partialFill * 100}% 0 0)`,
                                }}
                            />
                        </div>
                    );
                else return <StarIcon key={index} className='size-5 fill-gray-300' />;
            })}

        </div>
    )
}

export default CustomRating