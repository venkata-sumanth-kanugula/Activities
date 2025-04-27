import React from "react";
import { DragPreviewImage, useDrag } from "react-dnd";
import { IDiscProps, ItemTypes } from "./Constants";


const Disc: React.FC<IDiscProps> = ({ disc, fromTower, towersArray }) => {
    const getIsDraggable = () => {
        const towerData = towersArray.find((each) => each.label === fromTower);
        if (towerData?.discArray[0].label === disc.label) {
            return true;
        } else return false;
    }
    const [{ isDragging }, drag] = useDrag(() => ({
        type: ItemTypes.DISC,
        item: { disc, fromTower },
        collect: (monitor) => ({
            isDragging: !!monitor.isDragging(),
        }),
        previewOptions: { captureDraggingState: true },
        canDrag: getIsDraggable()
    }), [towersArray]);

    return (
        <div
            ref={drag as any}
            className={`h-6 rounded-lg text-center cursor-pointer`}
            style={{
                backgroundColor: disc.color,
                width: `${disc.size * 5}px`,
                opacity: isDragging ? 0.75 : 1,
                cursor: getIsDraggable() ? (isDragging ? "grabbing" : "grab") : "default"
            }}
        >
            <DragPreviewImage
                connect={() => <div className={`h-6 rounded-lg text-center cursor-pointer`}
                    style={{
                        backgroundColor: disc.color,
                        width: `${disc.size * 5}px`,
                        opacity: isDragging ? 0.75 : 1,
                        cursor: getIsDraggable() ? (isDragging ? "grabbing" : "grab") : "default"
                    }}
                />}
                src={""}
            />
        </div>
    );
};

export default Disc;