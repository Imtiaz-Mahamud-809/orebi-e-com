import { useState } from "react";
import Badge from "./Badge";
import Image from "./Image";


const Product = ({ productImg, badgeName }) => {
    
  return (
    <div className="relative">
      <Image src={productImg} className={"w-full"} />
      <Badge badgeName={badgeName} className={"absolute top-3 left-3"} />
    </div>
  );
};

export default Product;
