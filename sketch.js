let unpackBtn;
let musicBtn;
let windowBtn;
let shelfBtn;
let treeBtn;
let topBtn;
let activeTime;
let imgs = {};
const NAMES = ['tree_floor','box_floor','night', 'day', 'sunset','storm','santa','window','stockings', 'gingerbread', 'candycane', 'shelf','boxes','tree','leaves','baubles', 'star1','star2','star3','purpleT', 'blueT','greenT','goldT','redT','silverT','purpleL', 'blueL','greenL','yellowL','whiteL','multiL','record','cookies', 'pudding', 'banner','gingerS','wreath','bows','pinkS','blueS','greenS','yellowS','whiteS','multiS']


async function setup(){
    createCanvas(600, 776);

    for (let name of NAMES){
        imgs[name]=(await loadImage(`assets/${name}.png`))
    }
    background(236, 215, 191);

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

    opening()
}

function draw(){
    fill(242, 235, 225)
    rectMode(CENTER);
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

function opening(){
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
    activeTime = imgs.night;
    unpackBtn.hide()
    background(236, 215, 191);
    image(imgs.box_floor, 0, 0, 600, 776)
    image(activeTime, 0, 0, 600, 776)
    image(imgs.window, 0, 0, 600, 776)
    image(imgs.shelf, 0, 0, 600, 776)
    image(imgs.tree, 0, 0, 600, 776)
    image(imgs.record, 0, 0, 600, 776)
}

function setMusic(){

}

function decorateTree(){

}

function decorateShelf(){

}

function decorateTop(){

}
