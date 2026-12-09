import { ProductContainerSingle } from "./ProductContainerSingle";
export function ProductContainer({ products ,loadCart}) {
  
  return (
    <>
      {products.map((product) => (
        <ProductContainerSingle product={product} loadCart={loadCart}/>
      ))}
    </>
  );
}
