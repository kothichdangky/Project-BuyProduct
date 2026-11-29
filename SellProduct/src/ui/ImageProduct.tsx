import type { ProductArray } from "../data/product";

interface ImageProductProps {
  data: ProductArray | undefined;
}

function ImageProduct({ data }: ImageProductProps) {
  return data?.map((product) => (
    <div className="img-box">
      <img src={product?.image} style={{ width: 875 } as React.CSSProperties} />
    </div>
  ));
}

export default ImageProduct;
