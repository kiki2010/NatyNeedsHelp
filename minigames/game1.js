const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

const momImg = new Image();
momImg.src = "assets/mom.png";

const carImg = new Image();
carImg.src = "assets/car.jpg";

const player = {
    x: WIDTH / 2 - 16,
    y: HEIGHT - 50,
    width: 32,
    height: 32,
    speed: 4
};

const lanes = [
    {y: 400, speed: 2},
    {y: 320, speed: -3}
];