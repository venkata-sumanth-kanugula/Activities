import React from "react";
import { useDrop } from "react-dnd";
import { IDiscData, ItemTypes, ITowerlabel, ITowerProps } from "./Constants";
import Disc from "./Disc";

const Tower: React.FC<ITowerProps> = ({ tower, towersArray, moveDisc }) => {
    const [, drop] = useDrop(() => ({
        accept: ItemTypes.DISC,
        drop: (item: { disc: IDiscData, fromTower: ITowerlabel }) => {
            moveDisc(item.fromTower, tower.label);
        },
    }), [towersArray]);

    return (
        <div ref={drop as any} className="relative">
            {/* Discs map */}
            <div className="flex flex-col items-center gap-1 absolute left-0 right-0 bottom-[4.5rem]">
                {tower.discArray.map((disc, discIndex) => (
                    <Disc key={discIndex} disc={disc} fromTower={tower.label} towersArray={towersArray} />
                ))}
            </div>
            {/* Tower rod */}
            <div className="h-44 w-3 bg-amber-800 rounded-t flex flex-row justify-self-center" />
            {/* Tower bottom disc */}
            <div className="h-3 w-52 bg-amber-800 rounded" />
            <h6 className="my-4 text-center font-bold text-secondary_green text-xl">
                Tower - {tower.label}
            </h6>
        </div>
    );
};

export default Tower;