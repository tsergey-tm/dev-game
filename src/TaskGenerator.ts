import {Task} from "./GameResultContext";
import {getRandomElementAndRemove} from "./GlobalFunctions";

export const startConsumption = 215000;

export const licenses = [10000, 5000, 1000];

export const taskGeneratorData = [
    [8, 2, 3, 420, 0, 10000],
    [5, 2, 2, 410, 0, 10000],
    [9, 4, 2, 400, 0, 10000],
    [11, 6, 4, 400, 0, 10000],
    [10, 8, 3, 390, 0, 10000],
    [7, 1, 2, 380, 0, 10000],
    [6, 2, 8, 320, 20, 10000],
    [9, 4, 1, 310, 20, 10000],
    [10, 6, 2, 300, 20, 10000],
    [8, 8, 4, 300, 20, 10000],
    [11, 1, 3, 300, 20, 10000],
    [6, 2, 2, 290, 20, 10000],
    [5, 4, 8, 280, 20, 10000],
    [8, 6, 1, 220, 20, 8000],
    [5, 8, 2, 210, 20, 8000],
    [9, 1, 4, 200, 20, 8000],
    [11, 2, 3, 200, 20, 8000],
    [10, 4, 2, 190, 20, 8000],
    [7, 6, 8, 180, 20, 8000],
    [6, 8, 1, 190, 50, 10000],
    [9, 1, 2, 180, 50, 10000],
    [10, 2, 4, 170, 50, 10000],
    [8, 4, 3, 170, 50, 10000],
    [11, 6, 2, 170, 50, 10000],
    [6, 8, 8, 160, 50, 10000],
    [5, 1, 1, 150, 50, 10000],
    [8, 2, 2, 120, 80, 8000],
    [5, 4, 4, 110, 80, 8000],
    [9, 6, 3, 100, 80, 8000],
    [11, 8, 2, 100, 80, 8000],
    [10, 1, 8, 90, 80, 8000],
    [7, 2, 1, 80, 80, 8000],
    [6, 4, 2, 100, 100, 8000],
    [9, 6, 4, 90, 100, 8000],
    [10, 8, 3, 80, 100, 8000],
    [8, 1, 2, 80, 100, 8000],
    [11, 2, 8, 70, 100, 8000],
    [6, 4, 1, 60, 100, 8000],
    [5, 6, 2, 60, 200, 10000],
    [8, 8, 4, 55, 200, 10000],
    [5, 1, 3, 50, 200, 10000],
    [9, 2, 2, 50, 200, 10000],
    [11, 4, 8, 50, 200, 10000],
    [10, 6, 1, 45, 200, 10000],
    [7, 8, 2, 40, 200, 10000],
    [6, 1, 4, 45, 200, 15000],
    [9, 2, 3, 40, 200, 15000],
    [10, 1, 2, 35, 200, 15000],
    [8, 4, 2, 30, 200, 15000],
    [11, 6, 8, 30, 200, 15000],
    [6, 8, 1, 25, 200, 15000],
    [5, 2, 4, 20, 200, 15000],
];


const blocks: number[][] = [
    [0, 0],
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [1, 6],
    [1, 7],
    [1, 8],
    [1, 9],
    [1, 10],
    [1, 11],
    [6, 12],
    [2, 13],
    [2, 14],
    [2, 15],
    [2, 16],
    [2, 17],
    [2, 18],
    [2, 19],
    [2, 20],
    [2, 21],
    [2, 22],
    [2, 23],
    [2, 24],
    [6, 25],
    [3, 26],
    [3, 27],
    [3, 28],
    [3, 29],
    [3, 30],
    [3, 31],
    [4, 32],
    [4, 33],
    [4, 34],
    [4, 35],
    [4, 36],
    [4, 37],
    [4, 38],
    [4, 39],
    [4, 40],
    [4, 41],
    [4, 42],
    [4, 43],
    [6, 44],
    [5, 45],
    [5, 46],
    [5, 47],
    [5, 48],
    [5, 49],
    [5, 50],
    [6, 51],
];


const firstDeal: number[] = [51, 44, 25, 12];

const generateLicense = (isHard: boolean): number => {
    return isHard ? licenses[Math.floor(Math.random() * licenses.length)] : 0;
};

const makeTask = (index: number, data: number[], isHard: boolean): Task => {
    const randomLicense = generateLicense(isHard);
    return new Task(index, data[0], data[1], data[2], data[3], data[4], data[5], randomLicense);
}

const taskGenerator = (isHard: boolean): Task[][] => {

    const res: Task[][] = [];

    const firstDealData: number[] = [...firstDeal];
    const blocksData: number[][] = [];
    const maxB = blocks.map(b => b[0]).reduce((a, b) => Math.max(a, b), 0);
    for (let i = 0; i <= maxB; i++) {
        blocksData.push([]);
    }
    blocks.forEach(block => blocksData[block[0]].push(block[1]));

    let index = 0;

    res.push([
        makeTask(index++, taskGeneratorData[getRandomElementAndRemove(firstDealData)!], isHard),
        makeTask(index++, taskGeneratorData[getRandomElementAndRemove(firstDealData)!], isHard),
        makeTask(index++, taskGeneratorData[getRandomElementAndRemove(firstDealData)!], isHard),
        makeTask(index++, taskGeneratorData[getRandomElementAndRemove(firstDealData)!], isHard)
    ]);

    for (let i = 1; i < 26; i++) {
        if (i % 2 === 0) {
            const d = [
                (i % 4 === 0) ? getRandomElementAndRemove(blocksData[1])! : getRandomElementAndRemove(blocksData[0])!,
                getRandomElementAndRemove(blocksData[2])!,
                (i % 4 === 0) ? getRandomElementAndRemove(blocksData[3])! : getRandomElementAndRemove(blocksData[5])!,
                getRandomElementAndRemove(blocksData[4])!
            ];

            res.push([
                makeTask(index++, taskGeneratorData[getRandomElementAndRemove(d)!], isHard),
                makeTask(index++, taskGeneratorData[getRandomElementAndRemove(d)!], isHard),
                makeTask(index++, taskGeneratorData[getRandomElementAndRemove(d)!], isHard),
                makeTask(index++, taskGeneratorData[getRandomElementAndRemove(d)!], isHard)
            ]);
        } else {
            res.push([]);
        }
    }

    return res;
};

export default taskGenerator;
