let unpackBtn;
let musicBtn;
let windowBtn;
let shelfBtn;
let treeBtn;
let topBtn;
let doneBtn;
let activeTime;
let activeSanta = false;
let activeWreath = false;
let activeBows = false;
let activeTopLights;
let activeTopDecor;
let activeShelfDecor; 
let activeTreats;   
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

    musicBtn = createButton("Change music")
    musicBtn.parent(mainContainer);
    musicBtn.position(455, 530);
    musicBtn.mouseClicked(setMusic)

    windowBtn = createButton("Change time")
    windowBtn.parent(mainContainer);
    windowBtn.position(265, 288);
    windowBtn.mouseClicked(setTime)

    shelfBtn = createButton("Decorate")
    shelfBtn.parent(mainContainer);
    shelfBtn.position(300, 530);
    shelfBtn.mouseClicked(decorateShelf)

    treeBtn = createButton("Decorate")
    treeBtn.parent(mainContainer);
    treeBtn.position(60, 530);
    treeBtn.mouseClicked(decorateTree)

    topBtn = createButton("Decorate")
    topBtn.parent(mainContainer);
    topBtn.position(269, 60);
    topBtn.mouseClicked(decorateTop)

    doneBtn = createButton("Done")
    doneBtn.parent(mainContainer);
    doneBtn.position(285, 740);
    doneBtn.mouseClicked(done)

    opening()
}

function draw(){
    activeScene = "top"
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

function opening(){
    musicBtn.hide();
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
    unpackBtn.size(100, 40)
}


function unpack(){
    musicBtn.show();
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

function setMusic(){

}

function decorateTree(){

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


function mousePressed(){
    if (activeScene === "window"){
    activeTime = inBoundsWindow(mouseX, mouseY)
    } else if (activeScene === "top"){
        inBoundsTop(mouseX, mouseY)
    } else if (activeScene === "shelf"){
        inBoundsShelf(mouseX, mouseY)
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
        // Right box: treats (stacked top and bottom)
        if (x >= 385 && x < 565){
            if (y < 645){
                activeTreats = imgs.cookies;
            } else {
                activeTreats = imgs.pudding;
            }
        }
        // Left tray: shelf decor (stacked top to bottom)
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