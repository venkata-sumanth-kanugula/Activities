"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DiscData, GameRules, IPreviousMoves, ITowerlabel, ITowersData } from "./Constants";
import Tower from "./Tower";

const TowersOfHanoi = () => {
    const [isStartGame, setIsStartGame] = useState(false);
    const [totalDiscs, setTotalDiscs] = useState(3);
    const totalMoves = useRef(0);
    const [towersArray, setTowersArray] = useState<ITowersData[]>([
        { label: "A", discArray: [] },
        { label: "B", discArray: [] },
        { label: "C", discArray: [] },
    ]);
    const [previousMoves, setPreviousMoves] = useState<IPreviousMoves[]>([]);

    useEffect(() => {
        initializeDiscs();
    }, [totalDiscs]);

    const initializeDiscs = () => {
        totalMoves.current = 0;

        let newTowerData: ITowersData[] = [
            { label: "A", discArray: [] },
            { label: "B", discArray: [] },
            { label: "C", discArray: [] },
        ];

        newTowerData[0].discArray = DiscData.slice(0, totalDiscs);

        setTowersArray([...newTowerData]);
        setPreviousMoves([])
    }

    const storePreviousMove = (moveCount: number, moveData: any) => {
        setPreviousMoves((prev) => [
            ...prev,
            {
                moveCount: moveCount,
                moveData: JSON.stringify(moveData)
            }
        ]);
    };

    const moveDisc = (fromTower: ITowerlabel, toTower: ITowerlabel) => {
        let newTowersData = [...towersArray];

        const fromTowerIndex = newTowersData.findIndex((tower) => tower.label === fromTower);
        const toTowerIndex = newTowersData.findIndex((tower) => tower.label === toTower);

        let fromTowerData = newTowersData.find((tower) => tower.label === fromTower) as ITowersData;
        let toTowerData = newTowersData.find((tower) => tower.label === toTower) as ITowersData;

        let isValidMove = false;
        const movingDisc = fromTowerData.discArray[0];

        if (!!toTowerData?.discArray?.length) {
            if (toTowerData?.discArray[0]?.label > fromTowerData?.discArray[0]?.label) isValidMove = true;
            else isValidMove = false;
        } else isValidMove = true;

        if (isValidMove) {
            fromTowerData.discArray = fromTowerData.discArray.slice(1);
            toTowerData.discArray = [movingDisc, ...toTowerData.discArray];

            newTowersData[fromTowerIndex] = fromTowerData;
            newTowersData[toTowerIndex] = toTowerData;

            totalMoves.current += 1;
            setTowersArray([...newTowersData]);
            storePreviousMove(totalMoves.current, newTowersData);
        }
    };

    const undoMove = () => {
        if ((totalMoves.current - 1) === 0) {
            initializeDiscs();
        } else {
            const prevMoveIndex = previousMoves.findIndex((move) => move.moveCount === (totalMoves.current - 1));
            const curMoveIndex = previousMoves.findIndex((move) => move.moveCount === totalMoves.current);
            setTowersArray(() => [...JSON.parse(previousMoves[prevMoveIndex].moveData)]);
            setPreviousMoves((prev) => {
                prev.splice(curMoveIndex, 1);
                return [...prev];
            })
            totalMoves.current -= 1;
        }
    }

    const isGameEnded = useMemo(() => {
        if (isStartGame) {
            let newTowersArray = [...towersArray];
            newTowersArray = newTowersArray.filter((each) => each.label === "C");
            return newTowersArray.every((each) => each.discArray.length === totalDiscs);
        } else return false;
    }, [isStartGame, towersArray, totalDiscs])

    return (
        <div className="bg-[#181816] text-white w-screen h-screen ">
            <div className="w-full h-full flex-col items-center justify-center py-12 hidden lg:flex xl:flex">
                <h1 className="text-center font-extrabold header-title animate-gradient_x tracking-widest">Tower Of Hanoi</h1>
                <div className="w-[50vw] h-[70vh] bg-slate-950 rounded-xl p-10 shadow-lg shadow-slate-600 border border-slate-600 relative">
                    {isStartGame && <div className="absolute left-0 top-0 bg-blue-200 rounded-tl-xl px-2 py-1">
                        <div className="flex flex-row items-center border border-cyan-700 rounded-md ">
                            <button onClick={() => { setTotalDiscs((prev) => prev - 1); }} disabled={totalDiscs === 3 ? true : false} className="text-xl  px-1.5 disabled:grayscale">{"⬇️"}</button>
                            <p className="text-xl font-medium text-cyan-200 bg-cyan-700 px-4 py-0.5">{totalDiscs}</p>
                            <button onClick={() => { setTotalDiscs((prev) => prev + 1) }} disabled={totalDiscs === 6 ? true : false} className="text-xl  px-1.5 disabled:grayscale">{"⬆️"}</button>
                        </div>
                    </div>}

                    {isStartGame && <div className="absolute right-0 top-0 bg-blue-200 rounded-tr-xl px-2 py-1">
                        <button onClick={() => { setIsStartGame(false); }} className="text-lg font-medium px-1.5 text-cyan-800">{"⬅️Instructions"}</button>
                    </div>}
                    <div className="h-full w-full">
                        <div className="h-full w-full flex flex-row items-center justify-center">
                            {isStartGame ?
                                <div>
                                    <DndProvider backend={HTML5Backend}>
                                        <div className="flex flex-row justify-between space-x-20 mt-10" style={{ pointerEvents: isGameEnded ? "none" : "auto", cursor: isGameEnded ? "not-allowed" : "auto" }}>
                                            {towersArray.map((tower, index) => (
                                                <Tower key={index} tower={tower} towersArray={towersArray} moveDisc={moveDisc} />
                                            ))}
                                        </div>
                                    </DndProvider>
                                    <div className="mt-8 bg-green-200 p-6 rounded flex flex-col gap-y-4 items-center">
                                        <p className="text-center text-lg font-bold text-cyan-950">Total Moves: <span className="font-bold text-lg text-purple-800">{totalMoves.current}</span></p>
                                        <div className="flex flex-row gap-x-6 items-center">
                                            {!isGameEnded && <button
                                                disabled={totalMoves.current >= 1 ? false : true}
                                                onClick={() => undoMove()}
                                                className={`
                                                bg-yellow-300 text-yellow-900 text-lg font-medium px-4 py-1.5 rounded border border-yellow-900
                                                 active:scale-90 active:transition-all
                                                  disabled:bg-slate-300 disabled:text-slate-600 disabled:border-slate-600 disabled:scale-100 disabled:cursor-not-allowed
                                                  `}
                                            >Undo Move</button>}
                                            <button
                                                disabled={totalMoves.current >= 1 ? false : true}
                                                onClick={() => initializeDiscs()}
                                                className={`
                                                bg-red-300 text-red-900 text-lg font-medium px-4 py-1.5 rounded border border-red-900
                                                 active:scale-90 active:transition-all
                                                  disabled:bg-slate-300 disabled:text-slate-600 disabled:border-slate-600 disabled:scale-100 disabled:cursor-not-allowed
                                                  `}
                                            >Reset</button>
                                        </div>
                                        {isGameEnded &&
                                            <div>
                                                <h1 className="text-3xl text-primary_green font-bold animate-text_pulse">Well Done! - Game Ended</h1>
                                            </div>}
                                    </div>
                                </div>
                                :
                                <div className="flex flex-col justify-center">
                                    <h5 className="text-2xl text-center mb-2 text-secondary_green font-bold tracking-wide">{"Game Rules & Instructions"}</h5>
                                    <div className="max-h-[20rem] overflow-y-auto mb-4 border border-cyan-600 rounded-md p-3 pl-8">
                                        {GameRules.map((rule, index) => (
                                            <div key={index} className="my-3">
                                                <h6 className="text-cyan-400 text-lg font-medium tracking-wide">{rule.title}</h6>
                                                <ul className="list-disc pl-7">
                                                    {rule.contents.map((content, cntIndex) => (
                                                        <li key={cntIndex} className="mb-0.5 tracking-wide text-lg font-semibold text-purple-400">{content}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                    <button onClick={() => {
                                        initializeDiscs();
                                        setIsStartGame(true);
                                    }} className="bg-secondary_green text-2xl px-5 py-3 tracking-wide text-primary_green shadow-sm shadow-primary_green border-2 border-primary_green font-medium rounded-lg">Start Game</button>
                                </div>
                            }
                        </div>
                    </div>
                </div>
                <style jsx>{`
                .header-title{
                    font-size:4rem;
                    margin: auto;
                    text-transform: uppercase;
                    background: linear-gradient(219deg, 
                    maroon 19%, 
                    transparent 19%,transparent 20%, 
                    blue 20%, blue  39%,
                    transparent 39%,transparent 40%, 
                    yellow 40%,yellow 59% ,
                    transparent 59%,transparent 60%, 
                    green 60%, green 79%,
                    transparent 79%, transparent 80%, 
                    cyan 80%);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }
            `}</style>
            </div>

            <div className="w-full h-full flex flex-col items-center justify-center lg:hidden xl:hidden px-8">
                <p className="text-center text-lg text-gray-300 font-medium">
                    For the best experience, Please use a <span className="font-semibold text-cyan-600">desktop browser</span> to enjoy the legendary game, <span className="font-bold text-yellow-400">Tower of Hanoi</span>.
                </p>
            </div>
        </div>
    );
};

export default TowersOfHanoi;
