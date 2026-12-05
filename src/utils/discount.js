export const getDiscountedPrice=(product)=>{
    const price=Number(product.price || 0)
    const discount=Number(product.discount || 0)
    if(discount>0){
        return Number((price-(price*discount)/100).toFixed(2))
    }
    return Number(price.toFixed(2))
}
export const hasProductDiscount =(product)=>{
    return Number(product?.discount)>0;
}