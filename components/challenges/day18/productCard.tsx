
// import { PersonRounded } from '@mui/icons-material'
import { UserCircleIcon } from '@heroicons/react/24/outline';
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import CustomRating from './ratingComponent';
// const CustomRating = dynamic<any>(() => import("./CustomComponents").then((comp) => comp.CustomRating));

export interface IProductData {
    "id": string | number,
    "title": string;
    "price": string | number,
    "description": string;
    "category": string;
    "image": string;
    "rating": {
        "rate": string | number,
        "count": string | number
    }
}


const ProductCard = ({ productData, dynamicRouteUrl }: { productData: IProductData, dynamicRouteUrl?: string }) => {
    return (
        <div className='bg-white p-3 rounded shadow-md'>
            <style>{`
            .imageCard{
            transition:all 0.25s ease;
            }

            .imageCard:hover{
             transform:scale(1.05);
             transition:all 0.25s ease;
            }
            `}</style>
            <h1 className='truncate text-lg text-slate-800 font-bold'>{productData.title}</h1>
            <div className='flex justify-end gap-0.5 items-center mt-1'>
                <div className='flex items-center'>
                    <CustomRating rate={parseInt(productData.rating.rate as any)} />
                    <span className='text-md text-green-600 font-medium mr-3'>{productData.rating.rate}</span>
                </div>
                <span className='flex items-center text-md text-slate-500 font-semibold'>{"("}
                    <UserCircleIcon className='size-4' />
                    <span>{`${productData.rating.count})`}</span>
                </span>
            </div>
            {dynamicRouteUrl ?
                <Link href={`${dynamicRouteUrl}/${productData.id}`} passHref>
                    <div className='group relative h-48 w-full my-4 imageCard'>
                        <Image
                            className="absolute inset-0 w-full h-full object-contain"
                            src={productData.image} alt={productData.title} sizes='' width={100} height={100} />
                    </div>
                </Link> :
                <div className='group relative h-48 w-full my-4 imageCard'>
                    <Image
                        className="absolute inset-0 w-full h-full object-contain"
                        src={productData.image} alt={productData.title} sizes='' width={100} height={100} />
                </div>
            }
            <div className='space-y-1.5'>
                <p className='bg-gray-200 text-gray-400 font-medium rounded-xl text-[12px] w-fit px-2 m-0 pt-0.5 pb-1 capitalize'>{productData.category}</p>
                <p className='line-clamp-2 text-sm text-slate-700 font-medium'>{productData.description}</p>
                <div className='flex justify-between items-center py-2'>
                    <p className='font-bold text-xl text-primary_green'>{`$${productData.price}`}</p>
                    <div className='bg-primary_green text-green-300  font-semibold rounded px-2 py-1 m-0 text-md'>Add to cart</div>
                </div>
            </div>

        </div>
    )
}

export default ProductCard