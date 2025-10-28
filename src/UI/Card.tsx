import type { UserRole } from "../API/User/user.types";
import type { CardType } from "../Types/cardTypes";

const Card = (props: CardType) => {
  return (
    <div className="flex flex-col gap-4 p-4 ">
      <div className="bg-[#F0EEED] rounded-lg w-[300px] h-[300px]">
        <img src={props.imgsrc} alt="" />
      </div>
      <div className="font-poppins text-xl">{props.name}</div>
      <div className="text-2xl">{props.price}</div>
    </div>
  );
};

export default Card;
