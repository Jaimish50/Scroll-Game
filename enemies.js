class Enemy {
    constructor(game){
        this.game = game;
        this.frameX = 0;
        this.frameY = 0;
        this.fps = 20;
        this.frameInterval = 1000/this.fps;
        this.frameTimer = 0;
        this.markedForDeletion = false;
    }

    update(deltaTime){
        this.x -= this.speedX;
        this.y += this.speedY;
        if(this.frameTimer > this.frameInterval){
            this.frameTimer = 0;
            if(this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        }else this.frameTimer += deltaTime;

        if(this.x+this.width < 0) this.markedForDeletion = true;
    }

    draw(context){
        context.strokeStyle = 'white';
        context.lineWidth = 3;
        if(this.game.debug > 0) context.strokeRect(this.x, this.y, this.width, this.height);
        context.drawImage(this.image, this.frameX*this.width, this.frameY * this.height, this.width, this.height, this.x, this.y, this.width, this.height);
    }
}

export class FlyingEnemy extends Enemy {
    constructor(game){
        super(game);
        this.game = game;
        this.width = 60;
        this.height = 44;
        this.x = this.game.width;
        this.y = Math.random() * this.game.height*0.5;
        this.speedX = 2;
        this.speedY = 0;
        this.maxFrame = 5;
        this.image = document.getElementById('enemy_fly');
        this.angle = 0;
        this.va = Math.random() * 0.1 + 0.1;
    }

    update(deltaTime){
        super.update(deltaTime);
        this.angle += this.va;
        this.y += Math.sin(this.angle);
    }

    draw(context){
        super.draw(context);
    }
}

export class GroundEnemy extends Enemy {
    constructor(game){
        super(game);
        this.game = game;
        this.width = 60;
        this.height = 87;
        this.x = this.game.width - this.width;
        this.y = this.game.height - this.height - this.game.groundMargin;
        this.image = document.getElementById('enemy_plant');
        this.speedX = this.game.speed * Math.random();
        this.speedY = 0;
        this.maxFrame = 1;
        this.timer = 0;
        this.dieyingInterval = Math.random()*10000;
        this.markedForDeletion = false;
    }

    update(deltaTime){
        super.update(deltaTime);
        if(this.timer > this.dieyingInterval){
            this.markedForDeletion = true;
        }else this.timer += deltaTime;
    }

    draw(context){
        super.draw(context);
    }
}


export class ClimbingEnemy extends Enemy {
    constructor(game){
        super(game);
        this.game = game;
        this.image = document.getElementById('enemy_spider_big');
        this.width = 120;
        this.height = 144;
        this.x = Math.random() * (this.game.width - this.width);
        this.y = Math.random() * this.game.height*0.5;
        this.speedX = 0;
        this.speedY = Math.random() > 0.5 ? 1 : -1;
        this.maxFrame = 5;
        this.markedForDeletion = false;
    }

    update(deltaTime){
        super.update(deltaTime);
        if(this.y > this.game.height-this.height-this.game.groundMargin) this.speedY *= -1;
        if(this.y < - this.height) this.markedForDeletion = true;
    }

    draw(context){
        super.draw(context);
        context.beginPath();
        context.moveTo(this.x + this.width/2,0);
        context.lineTo(this.x + this.width/2,this.y + 45);
        context.strokeStyle = 'white';
        context.lineWidth = 2;
        context.stroke();
    }
}