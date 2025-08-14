
let basket;
let fallingObjects = [];
let enemyCircles = [];
let butterflies = [];
let score = 0;
let level = 1;
let gameFont;
let gameState = 'home'; // 'home', 'playing', 'gameOver', 'win', or 'levelTransition'
let loseReason = ''; // 'enemy' or 'butterfly'
let transitionLevel = 2; // Which level transition to show

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Initialize basket
  basket = {
    x: width / 2,
    y: height - 80,
    width: 100,
    height: 40,
    speed: 8
  };
}

function draw() {
  if (gameState === 'home') {
    drawHomeScreen();
  } else if (gameState === 'playing') {
    drawBackground();
    drawSun();
    drawClouds();
    updateBasket();
    drawBasket();
    updateFallingObjects();
    drawFallingObjects();
    
    // Level 2 features only
    if (level === 2) {
      updateEnemyCircles();
      drawEnemyCircles();
      checkEnemyCollisions();
    }
    
    // Level 3 features
    if (level >= 3) {
      updateButterflies();
      drawButterflies();
      checkButterflyCollisions();
    }
    
    checkCollisions();
    drawScore();
    drawLevel();
  } else if (gameState === 'gameOver') {
    drawGameOverScreen();
  } else if (gameState === 'win') {
    drawWinScreen();
  } else if (gameState === 'levelTransition') {
    drawLevelTransitionScreen();
  }
}

function drawHomeScreen() {
  // Light pink background
  background(255, 182, 193);
  
  // Draw decorative clouds
  drawHomeScreenClouds();
  
  // Draw decorative flowers
  drawHomeScreenFlowers();
  
  // Title
  fill(255);
  stroke(0);
  strokeWeight(3);
  textSize(64);
  textAlign(CENTER);
  text("Sky Catchers!", width / 2, height / 2 - 100);
  
  // Play button
  fill(255, 105, 180);
  stroke(255);
  strokeWeight(3);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 50, 200, 80, 20);
  
  // Play button text
  fill(255);
  noStroke();
  textSize(32);
  text("Play!", width / 2, height / 2 + 60);
  
  rectMode(CORNER);
}

function drawHomeScreenClouds() {
  fill(255, 255, 255);
  noStroke();
  
  // Top left clouds
  ellipse(120, 80, 60, 40);
  ellipse(140, 70, 70, 50);
  ellipse(160, 80, 60, 40);
  
  // Top right clouds
  ellipse(width - 160, 100, 50, 30);
  ellipse(width - 140, 90, 60, 40);
  ellipse(width - 120, 100, 50, 30);
  
  // Bottom left clouds
  ellipse(100, height - 120, 55, 35);
  ellipse(120, height - 130, 65, 45);
  ellipse(140, height - 120, 55, 35);
  
  // Bottom right clouds
  ellipse(width - 140, height - 100, 45, 25);
  ellipse(width - 120, height - 110, 55, 35);
  ellipse(width - 100, height - 100, 45, 25);
}

function drawHomeScreenFlowers() {
  // Left side flowers
  drawFlower(80, height / 2 - 60, 20, color(255, 100, 150));
  drawFlower(60, height / 2 + 40, 18, color(150, 100, 255));
  drawFlower(90, height / 2 + 120, 22, color(255, 200, 100));
  
  // Right side flowers
  drawFlower(width - 80, height / 2 - 80, 19, color(100, 255, 150));
  drawFlower(width - 60, height / 2 + 20, 21, color(255, 150, 200));
  drawFlower(width - 90, height / 2 + 100, 17, color(200, 150, 255));
  
  // Additional scattered flowers
  drawFlower(150, 150, 15, color(255, 180, 120));
  drawFlower(width - 150, 140, 16, color(120, 255, 180));
  drawFlower(120, height - 180, 14, color(255, 120, 180));
  drawFlower(width - 120, height - 160, 15, color(180, 120, 255));
}

function drawFlower(x, y, size, flowerColor) {
  push();
  translate(x, y);
  
  // Flower petals
  fill(flowerColor);
  noStroke();
  for (let i = 0; i < 6; i++) {
    push();
    rotate(radians(i * 60));
    ellipse(0, -size/2, size/2, size);
    pop();
  }
  
  // Flower center
  fill(255, 255, 100);
  ellipse(0, 0, size/2, size/2);
  
  pop();
}

function drawGameOverScreen() {
  // Red background
  background(255, 0, 0);
  
  // Game over text
  fill(255);
  stroke(0);
  strokeWeight(3);
  textSize(64);
  textAlign(CENTER);
  text("YOU LOSE ):", width / 2, height / 2 - 80);
  
  // Additional message for butterfly loss
  if (loseReason === 'butterfly') {
    textSize(32);
    text("You were so close", width / 2, height / 2 - 20);
  }
  
  // Play again button
  fill(139, 0, 0);
  stroke(255);
  strokeWeight(3);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 50, 250, 80, 20);
  
  // Play again button text
  fill(255);
  noStroke();
  textSize(24);
  text("Play Again", width / 2, height / 2 + 60);
  
  rectMode(CORNER);
}

function drawWinScreen() {
  // Green background
  background(0, 255, 0);
  
  // Win text
  fill(255);
  stroke(0);
  strokeWeight(3);
  textSize(64);
  textAlign(CENTER);
  text("YOU WIN!", width / 2, height / 2 - 50);
  
  // Play again button
  fill(0, 139, 0);
  stroke(255);
  strokeWeight(3);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 50, 250, 80, 20);
  
  // Play again button text
  fill(255);
  noStroke();
  textSize(24);
  text("Play Again", width / 2, height / 2 + 60);
  
  rectMode(CORNER);
}

function drawLevelTransitionScreen() {
  if (transitionLevel === 2) {
    // Light blue background for level 2
    background(173, 216, 230);
    
    // Draw decorative flowers on left side
    drawFlower(80, height / 2 - 120, 25, color(255, 100, 150));
    drawFlower(60, height / 2 - 40, 22, color(150, 100, 255));
    drawFlower(90, height / 2 + 40, 28, color(255, 200, 100));
    
    // Draw decorative flowers on right side
    drawFlower(width - 80, height / 2 - 100, 24, color(100, 255, 150));
    drawFlower(width - 60, height / 2 - 20, 26, color(255, 150, 200));
    drawFlower(width - 90, height / 2 + 60, 23, color(200, 150, 255));
    
    // Level text
    fill(255);
    stroke(0);
    strokeWeight(3);
    textSize(72);
    textAlign(CENTER);
    text("LEVEL " + transitionLevel, width / 2, height / 2 - 80);
    
    // Instructions text
    fill(255, 0, 0);
    stroke(0);
    strokeWeight(2);
    textSize(32);
    text("AVOID THE RED SMALL CIRCLES", width / 2, height / 2 - 20);
    
    // Click to continue text
    fill(0);
    noStroke();
    textSize(24);
    text("Click to continue", width / 2, height / 2 + 60);
  } else if (transitionLevel === 3) {
    // Purple background for level 3
    background(128, 0, 128);
    
    // Level text
    fill(255, 255, 0);
    stroke(0);
    strokeWeight(3);
    textSize(72);
    textAlign(CENTER);
    text("LEVEL " + transitionLevel, width / 2, height / 2 - 80);
    
    // Instructions text
    fill(255, 182, 193);
    textSize(32);
    text("Butterflies are eating your flowers! Collect faster!", width / 2, height / 2 - 20);
    
    // Click to continue text
    fill(255);
    textSize(24);
    text("Click to continue", width / 2, height / 2 + 60);
  }
}

function drawBackground() {
  // Light blue sky
  background(173, 216, 230);
}

function drawSun() {
  // Sun
  fill(255, 255, 0);
  noStroke();
  ellipse(width - 100, 100, 80, 80);
  
  // Sun rays
  stroke(255, 255, 0);
  strokeWeight(3);
  for (let angle = 0; angle < 360; angle += 45) {
    let x1 = (width - 100) + cos(radians(angle)) * 50;
    let y1 = 100 + sin(radians(angle)) * 50;
    let x2 = (width - 100) + cos(radians(angle)) * 70;
    let y2 = 100 + sin(radians(angle)) * 70;
    line(x1, y1, x2, y2);
  }
}

function drawClouds() {
  fill(255, 255, 255);
  noStroke();
  
  // Cloud 1
  ellipse(150, 120, 60, 40);
  ellipse(170, 110, 70, 50);
  ellipse(190, 120, 60, 40);
  
  // Cloud 2
  ellipse(400, 80, 50, 30);
  ellipse(420, 70, 60, 40);
  ellipse(440, 80, 50, 30);
}

function updateBasket() {
  // Move basket with arrow keys
  if (keyIsDown(LEFT_ARROW) && basket.x > basket.width / 2) {
    basket.x -= basket.speed;
  }
  if (keyIsDown(RIGHT_ARROW) && basket.x < width - basket.width / 2) {
    basket.x += basket.speed;
  }
}

function drawBasket() {
  // Basket
  fill(139, 69, 19);
  stroke(101, 67, 33);
  strokeWeight(2);
  rect(basket.x - basket.width / 2, basket.y, basket.width, basket.height);
  
  // Basket handle
  noFill();
  strokeWeight(3);
  arc(basket.x, basket.y, basket.width * 0.8, 30, 0, PI, OPEN);
}

function spawnObject() {
  // Increase object limit for level 2 and above, more for level 3
  let objectLimit = level >= 3 ? 8 : (level >= 2 ? 5 : 3);
  if (fallingObjects.length < objectLimit) {
    let obj = {
      x: random(50, width - 50),
      y: -50,
      size: random(25, 45),
      speed: random(1, 3),
      type: 'flower',
      color: random([color(255, 100, 150), color(150, 100, 255), color(255, 200, 100), 
                     color(100, 255, 150), color(255, 150, 200), color(200, 150, 255)])
    };
    fallingObjects.push(obj);
  }
}

function updateFallingObjects() {
  for (let i = fallingObjects.length - 1; i >= 0; i--) {
    // Increase speed for both levels, with level 2 being faster
    let speedMultiplier = level >= 2 ? 3.5 : 2;
    fallingObjects[i].y += fallingObjects[i].speed * speedMultiplier;
    
    // Remove objects that fall off screen
    if (fallingObjects[i].y > height + 50) {
      fallingObjects.splice(i, 1);
    }
  }
}

function drawFallingObjects() {
  for (let obj of fallingObjects) {
    if (obj.type === 'flower') {
      drawFlower(obj.x, obj.y, obj.size, obj.color);
    }
  }
}

function checkCollisions() {
  for (let i = fallingObjects.length - 1; i >= 0; i--) {
    let obj = fallingObjects[i];
    
    // Check if object hits basket
    if (obj.x > basket.x - basket.width / 2 && 
        obj.x < basket.x + basket.width / 2 &&
        obj.y + obj.size / 2 > basket.y &&
        obj.y - obj.size / 2 < basket.y + basket.height) {
      
      // Object caught!
      score += 1;
      fallingObjects.splice(i, 1);
      
      // Check for level progression
      if (score >= 20 && level === 1) {
        transitionLevel = 2;
        gameState = 'levelTransition';
      } else if (score >= 30 && level === 2) {
        transitionLevel = 3;
        gameState = 'levelTransition';
      } else if (score >= 40) {
        gameState = 'win';
      }
    }
  }
}

function spawnEnemyCircle() {
  if (enemyCircles.length < 6) {
    let enemy = {
      x: random(50, width - 50),
      y: -20,
      size: random(15, 25),
      speed: random(3, 6),
      color: 'red'
    };
    enemyCircles.push(enemy);
  }
}

function updateEnemyCircles() {
  for (let i = enemyCircles.length - 1; i >= 0; i--) {
    enemyCircles[i].y += enemyCircles[i].speed;
    
    // Remove enemy circles that fall off screen
    if (enemyCircles[i].y > height + 50) {
      enemyCircles.splice(i, 1);
    }
  }
}

function drawEnemyCircles() {
  fill(255, 0, 0);
  noStroke();
  for (let enemy of enemyCircles) {
    ellipse(enemy.x, enemy.y, enemy.size, enemy.size);
  }
}

function checkEnemyCollisions() {
  for (let i = enemyCircles.length - 1; i >= 0; i--) {
    let enemy = enemyCircles[i];
    
    // Check if enemy hits basket
    if (enemy.x > basket.x - basket.width / 2 && 
        enemy.x < basket.x + basket.width / 2 &&
        enemy.y + enemy.size / 2 > basket.y &&
        enemy.y - enemy.size / 2 < basket.y + basket.height) {
      
      // Game over! Switch to game over screen
      loseReason = 'enemy';
      gameState = 'gameOver';
      enemyCircles.splice(i, 1);
    }
  }
}

function spawnButterfly() {
  if (butterflies.length < 4) {
    let butterfly = {
      x: random(100, width - 100),
      y: -50,
      targetX: basket.x,
      targetY: basket.y,
      speed: random(1.5, 2.2),
      size: 30
    };
    butterflies.push(butterfly);
  }
}

function updateButterflies() {
  for (let i = butterflies.length - 1; i >= 0; i--) {
    let butterfly = butterflies[i];
    
    // Find closest falling object to target
    let closestObject = null;
    let closestDistance = Infinity;
    
    for (let obj of fallingObjects) {
      let dx = obj.x - butterfly.x;
      let dy = obj.y - butterfly.y;
      let distance = sqrt(dx * dx + dy * dy);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestObject = obj;
      }
    }
    
    // Move towards closest falling object if one exists
    if (closestObject) {
      butterfly.targetX = closestObject.x;
      butterfly.targetY = closestObject.y;
      
      let dx = butterfly.targetX - butterfly.x;
      let dy = butterfly.targetY - butterfly.y;
      let distance = sqrt(dx * dx + dy * dy);
      
      if (distance > 0) {
        butterfly.x += (dx / distance) * butterfly.speed;
        butterfly.y += (dy / distance) * butterfly.speed;
      }
    }
  }
}

function drawButterflies() {
  for (let butterfly of butterflies) {
    push();
    translate(butterfly.x, butterfly.y);
    
    // Body
    fill(139, 69, 19);
    noStroke();
    ellipse(0, 0, 4, 20);
    
    // Wings
    fill(255, 182, 193);
    stroke(0);
    strokeWeight(1);
    
    // Left wings (static)
    push();
    rotate(-PI/6);
    ellipse(-8, -5, 12, 8);
    ellipse(-6, 2, 8, 6);
    pop();
    
    // Right wings (static)
    push();
    rotate(PI/6);
    ellipse(8, -5, 12, 8);
    ellipse(6, 2, 8, 6);
    pop();
    
    pop();
  }
}

function checkButterflyCollisions() {
  for (let i = butterflies.length - 1; i >= 0; i--) {
    let butterfly = butterflies[i];
    
    // Check if butterfly touches any falling objects
    for (let j = fallingObjects.length - 1; j >= 0; j--) {
      let obj = fallingObjects[j];
      let dx = butterfly.x - obj.x;
      let dy = butterfly.y - obj.y;
      let distance = sqrt(dx * dx + dy * dy);
      
      if (distance < butterfly.size / 2 + obj.size / 2) {
        // Butterfly "eats" the falling object
        fallingObjects.splice(j, 1);
        break; // Move to next butterfly after eating one object
      }
    }
    
    // Check if butterfly touches basket (still causes game over)
    let dx = butterfly.x - basket.x;
    let dy = butterfly.y - basket.y;
    let distance = sqrt(dx * dx + dy * dy);
    
    if (distance < butterfly.size / 2 + basket.width / 4) {
      // Game over! Switch to game over screen
      loseReason = 'butterfly';
      gameState = 'gameOver';
      butterflies.splice(i, 1);
    }
  }
}

function drawScore() {
  fill(255);
  stroke(0);
  strokeWeight(2);
  textSize(32);
  textAlign(LEFT);
  text("Score: " + score, 20, 40);
}

function drawLevel() {
  fill(255);
  stroke(0);
  strokeWeight(2);
  textSize(24);
  textAlign(LEFT);
  text("Level: " + level, 20, 75);
  
  // Show level 2 message
  if (level >= 2 && level < 3) {
    fill(255, 100, 100);
    textSize(18);
    text("Avoid SMALL red circles!", 20, 100);
  }
  
  // Show level 3 message
  if (level >= 3) {
    fill(255, 182, 193);
    textSize(18);
    text("Butterflies are eating your flowers! Collect faster!", 20, 100);
  }
  
  // Show requirements in corner
  if (level === 1) {
    fill(0);
    noStroke();
    textSize(16);
    textAlign(RIGHT);
    text("Need 20 to reach Level 2", width - 20, 30);
  } else if (level === 2) {
    fill(0);
    noStroke();
    textSize(16);
    textAlign(LEFT);
    text("Reach score 30 to get to level 3", 20, 30);
  }
}

function mousePressed() {
  if (gameState === 'home') {
    // Check if click is on play button
    if (mouseX > width / 2 - 100 && mouseX < width / 2 + 100 &&
        mouseY > height / 2 + 10 && mouseY < height / 2 + 90) {
      startGame();
    }
  } else if (gameState === 'gameOver') {
    // Check if click is on play again button
    if (mouseX > width / 2 - 125 && mouseX < width / 2 + 125 &&
        mouseY > height / 2 + 10 && mouseY < height / 2 + 90) {
      startGame();
    }
  } else if (gameState === 'win') {
    // Check if click is on play again button
    if (mouseX > width / 2 - 125 && mouseX < width / 2 + 125 &&
        mouseY > height / 2 + 10 && mouseY < height / 2 + 90) {
      startGame();
    }
  } else if (gameState === 'levelTransition') {
    // Any click continues to the next level
    level = transitionLevel;
    gameState = 'playing';
  }
}

function startGame() {
  gameState = 'playing';
  // Reset game state
  score = 0;
  level = 1;
  fallingObjects = [];
  enemyCircles = [];
  butterflies = [];
  loseReason = '';
  // Start spawning objects
  setInterval(spawnObject, 1800);
  // Start spawning enemies for level 2 only
  setInterval(() => {
    if (level === 2) {
      spawnEnemyCircle();
    }
  }, 1000);
  // Start spawning butterflies for level 3
  setInterval(() => {
    if (level >= 3) {
      spawnButterfly();
    }
  }, 3000);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  basket.x = min(basket.x, width - basket.width / 2);
}
