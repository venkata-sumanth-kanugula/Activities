import ProductCard from '@/components/challenges/challenge18/productCard';
import { GoBackButton } from '@/components/StyledComponents';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

const getAllProducts = async () => {
    const res = await fetch(`https://fakestoreapi.com/products?limit=12`, { cache: "force-cache" });
    const result = await res.json();
    return result;
}


const getProductData = async (id: any) => {
    try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`, { cache: "force-cache" });
        if (!res.ok) return null;
        const result = await res?.json();
        return result;
    } catch (error: any) {
        return null;
    }

}


export async function generateStaticParams() {
    const productsData = await getAllProducts();
    return productsData.map((product: any) => ({
        id: `${product.id}`,
    }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const productData = await getProductData(id);
    return {
        title: productData?.title || "not-found",
        description: productData?.description || "not-found",
        openGraph: {
            title: productData?.title || "not-found",
            description: productData?.description || "not-found",
            images: [productData.image]
        }
    }
}

const DynamicIdPage = async ({ params }: { params: Promise<{ id: any }> }) => {
    const { id } = await params;
    const productData = await getProductData(id);

    if (productData) {
        return (
            <div className='flex gap-5 flex-col'>
                <ProductCard productData={productData} />
                <div className='flex justify-center'>
                    <GoBackButton />
                </div>
            </div>
        )

    } else return notFound();
}

export default DynamicIdPage