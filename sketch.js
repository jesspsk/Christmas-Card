let imgs = {};
const NAMES = ['tree_floor','box_floor','night', 'day', 'sunset','storm','santa','window','stockings', 'gingerbread', 'candycane', 'shelf','boxes','tree','leaves','baubles', 'star1','star2','star3','purpleT', 'blueT','greenT','goldT','redT','silverT','purpleL', 'blueL','greenL','yellowL','whiteL','multiL','record','cookies', 'pudding', 'banner','gingerS','wreath','bows','pinkS','blueS','greenS','yellowS','whiteS','multiS']


async function setup(){
    createCanvas(600, 776);
    for (let name of NAMES){
        imgs[name]=(await loadImage(`assets/${name}.png`))
    }
    background(236, 215, 191);

}

function draw(){
    opening()
}

function opening(){
    background(236, 215, 191);
    image(imgs.tree_floor, 0, 0, 600, 776)
    image(imgs.day, 0, 0, 600, 776)
    image(imgs.window, 0, 0, 600, 776)
    image(imgs.shelf, 0, 0, 600, 776)
    image(imgs.boxes, 0, 0, 600, 776)
    image(imgs.tree, 0, 0, 600, 776)
}

function unpack(){

}

function setTime(){

}

function setMusic(){

}

function decorateTree(){

}

function decorateshelf(){

}

function decorateWindow(){

}

function addFood(){
    
}