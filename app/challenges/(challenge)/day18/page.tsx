import UserCard from '@/components/challenges/day14/UserCard';
import ProductCard, { IProductData } from '@/components/challenges/day18/productCard';
import { GoBackButton } from '@/components/StyledComponents';
import { Metadata } from 'next';

const getAllProducts = async () => {
    const res = await fetch(`https://fakestoreapi.com/products?limit=12`, { cache: "force-cache" });
    const result = await res.json();
    return result;
}

export const metadata: Metadata = {
    title: "Products for dynamic routes",
    description: "Fetch data of products conditionally based on dynamic routes in server components."
}


const Day18Page = async () => {
    const results = await getAllProducts()
    return (
        <div>
            <h1 className='text-xl text-center mb-4 font-semibold'>Day 18 - For Dynamic routing</h1>
            <div className='grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4 mb-6'>
                {!!results?.length ? results.map((each: IProductData, index: number) => (
                    <ProductCard productData={each} key={index} dynamicRouteUrl='/challenges/day18' />
                )) : <p className='text-lg text-slate-400 font-medium'>No Records found</p>}
            </div>
        </div>
    )
}

export default Day18Page