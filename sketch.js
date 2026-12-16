let unpackBtn;
let windowBtn;
let shelfBtn;
let treeBtn;
let topBtn;
let doneBtn;
let finishBtn;

let activeSanta = false;
let activeWreath = false;
let activeBows = false;

let activeTime;
let activeTopLights;
let activeTopDecor;
let activeShelfDecor; 
let activeTreats;
let activeTreeLights; 
let activeTreeTinsel;
let activeStar;        
let activeScene;

let imgs = {};
const NAMES = ['tree_floor','box_floor','night', 'day', 'sunset','storm','santa','window','stockings', 'gingerbread', 'candycane', 'shelf','boxes','tree','leaves','baubles', 'star1','star2','star3','purpleT', 'blueT','greenT','goldT','redT','silverT','purpleL', 'blueL','greenL','yellowL','whiteL','multiL','record','cookies', 'pudding', 'banner','gingerS','wreath','bows','pinkS','blueS','greenS','yellowS','whiteS','multiS']


async function setup(){
    createCanvas(600, 776);
    rectMode(CENTER);

    for (let name of NAMES){
        imgs[name]=(await loadImage(`assets/${name}.png`))
    }

    background(236, 215, 191);
    activeTime = imgs.day;

    const mainContainer = select("main");

    unpackBtn = createButton("Unpack")
    unpackBtn.parent(mainContainer);
    unpackBtn.position(400, 560);
    unpackBtn.mouseClicked(unpack);

    windowBtn = createButton("Change time")
    windowBtn.parent(mainContainer);
    windowBtn.position(265, 288);
    windowBtn.mouseClicked(setTime)

    shelfBtn = createButton("Decorate")
    shelfBtn.parent(mainContainer);
    shelfBtn.position(275, 500);
    shelfBtn.mouseClicked(decorateShelf)

    treeBtn = createButton("Decorate")
    treeBtn.parent(mainContainer);
    treeBtn.position(60, 500);
    treeBtn.mouseClicked(decorateTree)

    topBtn = createButton("Decorate")
    topBtn.parent(mainContainer);
    topBtn.position(269, 60);
    topBtn.mouseClicked(decorateTop)

    doneBtn = createButton("Done")
    doneBtn.parent(mainContainer);
    doneBtn.position(285, 740);
    doneBtn.mouseClicked(done)

    finishBtn = createButton("Finish")
    finishBtn.parent(mainContainer);
    finishBtn.position(20, 20);
    finishBtn.mouseClicked(finish)

    opening()
}

function opening(){
    windowBtn.hide();
    shelfBtn.hide();
    treeBtn.hide();
    topBtn.hide();
    doneBtn.hide();

    background(236, 215, 191);
    image(imgs.tree_floor, 0, 0, 600, 776)
    image(imgs.day, 0, 0, 600, 776)
    image(imgs.window, 0, 0, 600, 776)
    image(imgs.shelf, 0, 0, 600, 776)
    image(imgs.boxes, 0, 0, 600, 776)
    image(imgs.tree, 0, 0, 600, 776)

    unpackBtn.size(80, 30)
    windowBtn.size(100, 35)
    shelfBtn.size(90, 35)
    topBtn.size(90, 35)
    treeBtn.size(90, 35)
    finishBtn.size(90, 35)
}


function unpack(){
    windowBtn.show();
    shelfBtn.show();
    treeBtn.show();
    topBtn.show();
    unpackBtn.hide()

    background(236, 215, 191);
    image(imgs.box_floor, 0, 0, 600, 776)
    image(imgs.day, 0, 0, 600, 776)
    image(imgs.window, 0, 0, 600, 776)
    image(imgs.shelf, 0, 0, 600, 776)
    image(imgs.tree, 0, 0, 600, 776)
    image(imgs.baubles, 0, 0, 600, 776);
    image(imgs.record, 0, 0, 600, 776)
}

function setTime(){
    activeScene = "window"
    doneBtn.show()
    fill(242, 235, 225)
    rect(300, 660, 527, 140)
    image(imgs.day, 20, 575, 170, 220);
    image(imgs.window, 20, 575, 170, 220);
    image(imgs.storm, 125, 575, 170, 220);
    image(imgs.window, 125, 575, 170, 220);
    image(imgs.sunset, 230, 575, 170, 220);
    image(imgs.window, 230, 575, 170, 220);
    image(imgs.night, 335, 575, 170, 220);
    image(imgs.window, 335, 575, 170, 220);
    image(imgs.santa, 400, 560, 270, 350);
}

function decorateTree(){
    activeScene = "tree"; 
    doneBtn.show();
    
    fill(242, 235, 225);
    rect(300, 645, 527, 170); 
    rect(124, 645, 175, 170);
    rect(300, 645, 177, 170); 
    rect(476, 645, 175, 170); 

    // Left panel
    // Top row (y = 615)
    fill(100); // multi
    rect(74, 615, 42, 35);
    fill(255); // white
    rect(124, 615, 42, 35);
    fill(253, 198, 65); // yellow
    rect(174, 615, 42, 35);

    // Bottom row
    fill(229, 111, 247); // purple/pink
    rect(74, 675, 42, 35);
    fill(96, 191, 251); // blue
    rect(124, 675, 42, 35);
    fill(124, 218, 24); // green
    rect(174, 675, 42, 35);

    // Middle panel
    image(imgs.star1, 255, 465, 527, 550);
    image(imgs.star2, 255, 525, 527, 550);
    image(imgs.star3, 255, 580, 527, 550);

    // Right panel
    // Top row
    fill(235, 75, 75); // red
    rect(426, 615, 42, 35);
    fill(255); // white
    rect(476, 615, 42, 35);
    fill(253, 198, 65); // yellow
    rect(526, 615, 42, 35);

    // Bottom
    fill(229, 111, 247); // purple
    rect(426, 675, 42, 35);
    fill(96, 191, 251); // blue
    rect(476, 675, 42, 35);
    fill(124, 218, 24); // green
    rect(526, 675, 42, 35);
}



function decorateShelf(){
    activeScene = "shelf"
    doneBtn.show()
    fill(242, 235, 225)
    rect(300, 645, 527, 170)
    rect(475, 645, 180, 170)

    image(imgs.stockings, -100, 380, 420, 420);
    image(imgs.gingerbread, -150, 240, 527, 550);
    image(imgs.candycane, -160, 190, 527, 550);
    image(imgs.cookies, 120, 200, 600, 650);
    image(imgs.pudding, 120, 270, 600, 650); 
}


function decorateTop(){
    activeScene = "top"
    shelfBtn.hide()
    doneBtn.show()
    fill(242, 235, 225)
    rect(302, 508, 185, 95)
    rect(300, 645, 527, 170)

    fill(229, 111, 247); //pink
    rect(247, 527, 50, 30);
    fill(100); //multi
    rect(247, 490, 50, 30);
    fill(96, 191, 251); //blue
    rect(303, 527, 50, 30);
    fill(124, 218, 24); // green
    rect(360, 527, 50, 30);
    fill(255); //white
    rect(303, 490, 50, 30);
    fill(253, 198, 65); //yellow
    rect(360, 490, 50, 30);

    image(imgs.wreath, 37, 580, 527, 550);
    image(imgs.banner, 35, 610, 527, 550);
    image(imgs.gingerS, 37, 650, 527, 550);
    image(imgs.bows, 37, 560, 527, 550);
}



function done(){
    activeScene = "display"
    shelfBtn.show()
    doneBtn.hide()
    unpackBtn.hide()
    background(236, 215, 191);
    image(imgs.box_floor, 0, 0, 600, 776)
    image(activeTime, 0, 0, 600, 776)
    if (activeSanta === true){
        image(imgs.santa, 0, 0, 600, 776)
    }
    image(imgs.window, 0, 0, 600, 776)
    image(imgs.shelf, 0, 0, 600, 776);
    if (activeShelfDecor){
        image(activeShelfDecor, 0, 0, 600, 776);
    }
    if (activeTreats){
        image(activeTreats, 0, 0, 600, 776);
    }
    image(imgs.tree, 0, 0, 600, 776)
    image(imgs.baubles, 0, 0, 600, 776);
    if (activeTreeTinsel){
        image(activeTreeTinsel, 0, 0, 600, 776);
    }
    if (activeTreeLights){
        image(activeTreeLights, 0, 0, 600, 776);
    }
    if (activeStar){
        image(activeStar, 0, 0, 600, 776);
    }
    image(imgs.record, 0, 0, 600, 776)
    if (activeTopDecor){
        image(activeTopDecor, 0, 0, 600, 776);
    }
    if (activeTopLights && activeWreath){
        image(activeTopLights, 0, 0, 600, 776);
    }
    if (activeBows && activeWreath){
        image(imgs.bows, 0, 0, 600, 776);
    }
}

function finish(){
    unpackBtn.hide();
    windowBtn.hide();
    shelfBtn.hide();
    treeBtn.hide();
    topBtn.hide();
    doneBtn.hide();
    finishBtn.hide();
}


function mousePressed(){
    if (activeScene === "window"){
    activeTime = inBoundsWindow(mouseX, mouseY)
    } else if (activeScene === "top"){
        inBoundsTop(mouseX, mouseY)
    } else if (activeScene === "shelf"){
        inBoundsShelf(mouseX, mouseY)
    } else if (activeScene === "tree"){
        inBoundsTree(mouseX, mouseY);
    }
}

function inBoundsWindow(x, y) {
    if (y > 575 && y < 735) {
        if (x > 20 && x < 125) {
            return imgs.day;
        } else if (x >= 125 && x < 230) {
            return imgs.storm;
        } else if (x >= 230 && x < 335) {
            return imgs.sunset;
        } else if (x >= 335 && x < 440) {
            return imgs.night;
        } else if (x >= 440 && x < 570 && activeSanta === false) {
            activeSanta = true;
        } else if (x >= 440 && x < 570 && activeSanta === true) {
            activeSanta = false;
        }
    }
    return activeTime;
}

function inBoundsTop(x, y){
    if (x > 37 && x < 563){
        if (y > 560 && y < 600){
            activeBows = !activeBows;
        } else if (y >= 600 && y < 640){
            activeWreath = true;
            activeTopDecor = imgs.wreath;
        } else if (y >= 640 && y < 685){
            activeWreath = false;
            activeTopDecor = imgs.banner;
        } else if (y >= 685 && y < 730){
            activeWreath = false;
            activeTopDecor = imgs.gingerS;
        }
    }
    if (activeWreath === true){
        if (y > 512 && y < 542){
            if (x > 222 && x < 272) {
                activeTopLights = imgs.pinkS;
            } else if (x > 278 && x < 328) {
                activeTopLights = imgs.blueS;
            } else if (x > 335 && x < 385) {
                activeTopLights = imgs.greenS;
            }    
        } else if (y > 475 && y < 505){
            if (x > 222 && x < 272) {
                activeTopLights = imgs.multiS;
            } else if (x > 278 && x < 328) {
                activeTopLights = imgs.whiteS;
            } else if (x > 335 && x < 385) {
                activeTopLights = imgs.yellowS;
            }
        }
    }
}

function inBoundsShelf(x, y){
    if (y > 560 && y < 730){
        if (x >= 385 && x < 565){
            if (y < 645){
                activeTreats = imgs.cookies;
            } else {
                activeTreats = imgs.pudding;
            }
        }
        else if (x > 37 && x < 385){
            if (y < 616){
                activeShelfDecor = imgs.candycane;
            } else if (y < 673){
                activeShelfDecor = imgs.gingerbread;
            } else {
                activeShelfDecor = imgs.stockings;
            }
        }
    }
}

function inBoundsTree(x, y){
    if (y > 597 && y < 633){
        if (x > 53 && x < 95) {
            activeTreeLights = imgs.multiL;
        } else if (x > 103 && x < 145) {
            activeTreeLights = imgs.whiteL;
        } else if (x > 153 && x < 195) {
            activeTreeLights = imgs.yellowL;
        }   
    } else if (y > 657 && y < 693){
        if (x > 53 && x < 95) {
            activeTreeLights = imgs.purpleL;
        } else if (x > 103 && x < 145) {
            activeTreeLights = imgs.blueL;
        } else if (x > 153 && x < 195) {
            activeTreeLights = imgs.greenL;
        }   
    }

    if (x > 212 && x < 388 && y > 560 && y < 730){
        if (y < 616){
            activeStar = imgs.star1;
        } else if (y < 673){
            activeStar = imgs.star2;
        } else {
            activeStar = imgs.star3;
        }
    }

    if (y > 597 && y < 633){ 
        if (x > 405 && x < 447) {
            activeTreeTinsel = imgs.redT;         
        } else if (x > 455 && x < 497) {
            activeTreeTinsel = imgs.silverT; 
        } else if (x > 505 && x < 547) {
            activeTreeTinsel = imgs.goldT;
        }   
    } else if (y > 657 && y < 693){ 
        if (x > 405 && x < 447) {
            activeTreeTinsel = imgs.purpleT;      
        } else if (x > 455 && x < 497) {
            activeTreeTinsel = imgs.blueT;   
        } else if (x > 505 && x < 547) {
            activeTreeTinsel = imgs.greenT;  
        }
    }
}
