import { useQuery } from "@tanstack/react-query"
import { fetchRelatedProducts } from "../services/productsService"

const useRelatedProducts=(categorySlug , currentSlug)=>{
    return useQuery({
        queryKey: ["RelatedProducts", categorySlug, currentSlug],
        queryFn: ()=> fetchRelatedProducts(categorySlug , currentSlug),
        enabled: !!currentSlug &&!!categorySlug
    })
}
export {useRelatedProducts}