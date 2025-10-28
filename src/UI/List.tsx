import type { CardType } from "../Types/cardTypes";

const List = (props: CardType) => {
  return (
    <div className="flex gap-4 p-4 ">
      <div className="bg-[#F0EEED] rounded-lg w-[64px] h-[64px]">
        <img src={props.imgsrc} alt="" />
      </div>
      <div className="font-poppins text-xl">{props.name}</div>
      <div className="text-2xl">{props.price}</div>
      {props.role == "admin" && (
        <div className="text-white bg-black border rounded-2xl ">Edit</div>
      )}
    </div>
  );
};

export default List;
