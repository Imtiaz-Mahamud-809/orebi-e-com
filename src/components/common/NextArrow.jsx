
import { FaArrowCircleRight } from "react-icons/fa";
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className={"text-[#262626] text-4xl absolute right-5 top-1/2"} onClick={onClick}>
      <FaArrowCircleRight/>
    </div>
  );
};

export default NextArrow;
