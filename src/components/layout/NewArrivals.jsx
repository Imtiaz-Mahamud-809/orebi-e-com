import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Product from "../common/Product";
import catProduct from "/src/assets/catProduct.png";
import watchProduct from "/src/assets/watch.png";
import bagProduct1 from "/src/assets/bagProduct1.png";
import smrtWatch from "/src/assets/smrtWatch.png";


const NewArrivals = () => {
  return (
    <Container>
      
        <h2 className="text-[#262626] text-5xl min-w-1/6 py-9  ">New Arrivals</h2>
      <Flex className={"justify-between gap-x-6"}>
        <Product productImg={watchProduct} badgeName={"New"} />
        <Product productImg={smrtWatch} badgeName={"-10%"} />
        <Product productImg={bagProduct1} badgeName={"Hot"} />
        <Product productImg={catProduct} badgeName={"New"} />
      </Flex>
    </Container>
  );
};

export default NewArrivals;
