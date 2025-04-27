export const DiscData = [
    { label: 1, size: 10, color: "purple" },
    { label: 2, size: 15, color: "blue" },
    { label: 3, size: 20, color: "maroon" },
    { label: 4, size: 25, color: "green" },
    { label: 5, size: 30, color: "cyan" },
    { label: 6, size: 35, color: "yellow" },
];

export const GameRules = [
    {
        "title": "Problem Setup",
        "contents": [
            "You have three towers (rods) and n discs of different sizes.",
            "All discs start stacked on the first tower, largest at the bottom, smallest on top."
        ]
    },
    {
        "title": "Rules",
        "contents": [
            "Only one disc can be moved at a time.",
            "Only the top disc of any tower can be moved.",
            "A disc cannot be placed on top of a smaller disc."
        ]
    },
    {
        "title": "Objective",
        "contents": [
            "Move all discs from the first tower to the last tower following the rules."
        ]
    },
    {
        "title": "Minimum Moves",
        "contents": [
            "The minimum number of moves required is (2ⁿ) - 1, where n = number of discs.",
            "Example: For 3 discs → (2³) - 1 = 7 moves."
        ]
    },
    {
        "title": "Strategy",
        "contents": [
            "Move n-1 discs to Tower B.",
            "Move the largest disc directly to Tower C.",
            "Move the n-1 discs from Tower B to Tower C."
        ]
    },
    {
        "title": "Recursive Nature",
        "contents": [
            "Tower of Hanoi is a classic example of a recursive problem.",
            "Solving a larger problem involves solving smaller versions of the same problem."
        ]
    },
    {
        "title": "Time Complexity",
        "contents": [
            "O(2ⁿ) — exponential growth with number of discs."
        ]
    },
    {
        "title": "Applications",
        "contents": [
            "Teaching recursion and problem-solving.",
            "Computer algorithms (e.g., recursive sorting).",
            "Understanding algorithm complexity."
        ]
    },
    {
        "title": "Fun Fact",
        "contents": [
            "There's a legend that monks are solving a 64-disc Tower of Hanoi, and when they finish, the world will end!"
        ]
    }
]


export const ItemTypes = {
    DISC: "disc",
};

export type ITowerlabel = "A" | "B" | "C";

export interface IDiscData {
    label: number; size: number, color: string
}

export interface ITowersData {
    label: ITowerlabel,
    discArray: IDiscData[]
}


export interface ITowerProps {
    tower: ITowersData,
    towersArray: ITowersData[],
    moveDisc: (fromTower: ITowerlabel, toTower: ITowerlabel) => void
}

export interface IDiscProps {
    disc: IDiscData,
    fromTower: ITowerlabel,
    towersArray: ITowersData[]
}

export interface IPreviousMoves {
    moveCount: number;
    moveData: string;
}