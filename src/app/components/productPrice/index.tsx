import { getSalePrice } from "../../../lib/config";
import { Product } from "../../../lib/types/product";

// $80 with a crossed out $100 when the product has a discount
export default function ProductPrice({ product }: { product: Product }) {
  return (
    <>
      ${getSalePrice(product).toLocaleString("en-US")}
      {Boolean(product.productDiscount) && (
        <s className="old-price">
          ${product.productPrice.toLocaleString("en-US")}
        </s>
      )}
    </>
  );
}
