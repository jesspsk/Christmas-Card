let unpackBtn;
let musicBtn;
let windowBtn;
let shelfBtn;
let treeBtn;
let topBtn;
let doneBtn;
let activeTime;
let activeSanta = false;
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
    doneBtn.show()
    fill(242, 235, 225)
    rect(302, 508, 185, 95)
    rect(300, 645, 527, 170)

    fill(229, 111, 247);
    rect(247, 527, 50, 30);
    fill(100);
    rect(247, 490, 50, 30);
    fill(96, 191, 251);
    rect(303, 527, 50, 30);
    fill(124, 218, 24);
    rect(360, 527, 50, 30);
    fill(255);
    rect(303, 490, 50, 30);
    fill(253, 198, 65);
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



}



function decorateTop(){
    activeScene = "top";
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
    image(imgs.shelf, 0, 0, 600, 776)
    image(imgs.tree, 0, 0, 600, 776)
    image(imgs.record, 0, 0, 600, 776)
}


function mousePressed(){
    if (activeScene === "window"){
    activeTime = inBoundsWindow(mouseX, mouseY)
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
            activeSanta = false
        }
    }
    return activeTime;
}