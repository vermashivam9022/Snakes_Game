const board=document.querySelector('.board');
const startbutton=document.querySelector('.btn-start');
const modal=document.querySelector('.modal');
const startGameModal=document.querySelector('.start-game');
const gameOverModal=document.querySelector('.game-over');
const restartbutton=document.querySelector('.btn-restart');


const blockHeight=30;
const blockWidth=30;


const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);

let score=0;

let highscore=localStorage.getItem('highscore') || 0;
document.querySelector('#highscore').textContent=`${highscore}`;

let time=document.querySelector('#time');
let seconds=0;
let minutes=0;

let timeinterval=null; 

let gameStarted = false;


const blocks=[];
let snake=[
    {
        x:1,
        y:3
    },
    {
        x:1,
        y:2
    },
    {
        x:1,
        y:1
    }
]

let food={
    x:Math.floor(Math.random()*rows),
    y:Math.floor(Math.random()*cols)
};

let direction='right';

let intervalId=null;

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        const block=document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);

        blocks[`${row},${col}`]=block;
    }
}

function generateFood() {
    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
    } while (snake.some(seg => seg.x === newFood.x && seg.y === newFood.y));

    return newFood;
}

function render()
{
    document.querySelectorAll('.food')
    .forEach(el => el.classList.remove('food'));

    let head=null;

    blocks[`${food.x},${food.y}`].classList.add('food');

    if(direction==='right'){
        head={
            x:snake[0].x,
            y:snake[0].y+1
        }
    }
    else if(direction==='left')
    {
        head={
            x:snake[0].x,       
            y:snake[0].y-1
        }
    }   
    else if(direction==='down')
    {
        head={
            x:snake[0].x+1,       
            y:snake[0].y
        }
    }   
    else if(direction==='up')
    {
        head={
            x:snake[0].x-1,       
            y:snake[0].y
        }
    }
    
    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols || blocks[`${head.x},${head.y}`].classList.contains('fill'))
    {
        resetGame();


        snake.forEach((segment)=>{
            const block=blocks[`${segment.x},${segment.y}`];
            block.classList.remove('fill');
        });

        snake = [
            { x:1, y:3 },
            { x:1, y:2 },
            { x:1, y:1 }
        ];

        direction = 'right';

        if(score > highscore){
            highscore = score;
            localStorage.setItem('highscore', highscore);
            document.querySelector('#highscore').textContent = `${highscore}`;
        }

        document.querySelector('.modal-score').textContent = `Score: ${score}`;

        score = 0;
        document.querySelector('#score').textContent = `${score}`;

        render();   

        return;
    }

    snake.forEach((segment)=>{
        const block=blocks[`${segment.x},${segment.y}`];
        block.classList.remove('fill');
    });

    snake.unshift(head);


    if(head.x===food.x && head.y===food.y)
    {
        blocks[`${food.x},${food.y}`].classList.remove('food');
        
        food=generateFood();
        score++;
        document.querySelector('#score').textContent = `Score: ${score}`;

    }
    else
    snake.pop();

    

    snake.forEach((segment)=>{
        const block=blocks[`${segment.x},${segment.y}`];
        block.classList.add('fill');
    })
}




function startGame()
{
    
   if(intervalId) return;
    intervalId = setInterval(render, 200);



    if(timeinterval) return;
    timeinterval=setInterval(()=>{
        seconds++;
        if(seconds===60){
            seconds=0;
            minutes++;
        }
        time.textContent=`${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
    },1000);
   
}

function resetGame()
{
    clearInterval(intervalId);
    intervalId = null;
    clearInterval(timeinterval);
    timeinterval = null;
    seconds = 0;
    minutes = 0;
    time.textContent = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
    gameStarted = false;

    modal.style.display = 'flex';
    startGameModal.style.display = 'none';
    gameOverModal.style.display = 'flex';

    
}

window.addEventListener('keydown', (e) => {
    if(gameStarted){
        startGame();
        gameStarted = true;
    }

     if(e.key==='ArrowRight' && direction!=='left')
    {
        direction='right';
    }       
    else if(e.key==='ArrowLeft' && direction!=='right')
    {
        direction='left';
    }
    else if(e.key==='ArrowDown' && direction!=='up')
    {
        direction='down';
    }
    else if(e.key==='ArrowUp' && direction!=='down')
    {
        direction='up';
    }
});

startbutton.addEventListener('click', () => {
    modal.style.display = 'none';
    if(!gameStarted){
        startGame();
        gameStarted = true;
    }
});

restartbutton.addEventListener('click', () => {
    modal.style.display = 'none';
        gameStarted = true;
        startGame();
        
    }
);





