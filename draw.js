let draw=false;
let firstmousecoordinate=0;
let secondmousecoordinate=0;
let canvas=document.querySelector('.canvas');
let clear=document.querySelector('.clear');
let mousecoordinate=document.createElement('div');
let ctx=canvas.getContext('2d');
let canvaspoints=canvas.getBoundingClientRect();
let removebg=document.querySelector('.removebg');

document.querySelector('body').appendChild(mousecoordinate);

// document.querySelector('body').onload=(e)=>{
//     e.preventDefault();
//     const imgsrc=localStorage.getItem('canvasImg');
//     canvas.innerHTML=`<img src=${imgsrc}/>`;
//     console.log(canvas);
// }


canvas.addEventListener('mousedown',(e)=>{
    firstmousecoordinate=(e.clientX - canvaspoints.x) * (canvas.width / canvaspoints.width);
    secondmousecoordinate=(e.clientY - canvaspoints.y) * (canvas.height / canvaspoints.height);
    mousecoordinate.innerText=`x:${firstmousecoordinate}, y:${secondmousecoordinate}`;
    draw=true;
 
})
canvas.addEventListener('mousemove',(e)=>{
    if(!draw){
        return;
    }
   
    mousecoordinate.innerText=`x:${firstmousecoordinate}, y:${secondmousecoordinate}`;
    ctx.beginPath();
    ctx.moveTo(firstmousecoordinate, secondmousecoordinate);
    console.log('firstmove1:',firstmousecoordinate,'secondmove1',secondmousecoordinate);
    ctx.lineTo((e.clientX - canvaspoints.x) * (canvas.width / canvaspoints.width) , (e.clientY - canvaspoints.y) * (canvas.height / canvaspoints.height));
    ctx.strokeStyle = "black";  
    ctx.lineWidth = 1; 
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    firstmousecoordinate=(e.clientX - canvaspoints.x) * (canvas.width / canvaspoints.width);
    secondmousecoordinate=(e.clientY - canvaspoints.y) * (canvas.height / canvaspoints.height);
    console.log("Canvas actual width:", canvas.width);
console.log("Canvas actual height:", canvas.height);

console.log("Canvas displayed width:", canvas.getBoundingClientRect().width);
console.log("Canvas displayed height:", canvas.getBoundingClientRect().height);
})

canvas.addEventListener('mouseup',(e)=>{
    draw=false;
})
clear.addEventListener('click',()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);
})
const image=document.querySelector('#img');
//event trigger when an image is chosen or changed
image.addEventListener('change',(e)=>{
    
    const name=e.target.files[0].name; //name of the uploaded file
    const file=e.target.files[0];  //array of file uploaded with their metadata
    const blob=new Blob([file]);
    const url=URL.createObjectURL(blob);
    const img = new Image();
    
    
    img.src = url; // Replace with your image path or URL
    img.style.objectFit='contain';
    // Draw the image only after it finishes loading
    localStorage.setItem('canvasImg',url);
   img.onload = () => {
       const scale = Math.min(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
    );

  const drawWidth = img.naturalWidth * scale;
  const drawHeight = img.naturalHeight * scale;


  // Center the image on the canvas
  const offsetX = (canvas.width - drawWidth) / 2;
  const offsetY = (canvas.height - drawHeight) / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(
    img,
    offsetX,
    offsetY,
    drawWidth,
    drawHeight
);//   sharpen(ctx,canvas.width,canvas.height,0.5);
};


})
removebg.addEventListener('click',(e)=>{
    console.log(e);
})
// Source - https://stackoverflow.com/a/19235791
// Posted by user1693593, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-06, License - CC BY-SA 4.0

function sharpen(ctx, w, h, mix) {
    var x;
    var weights =  [0, -1, 0,  -1, 5, -1,  0, -1, 0],
        katet = Math.round(Math.sqrt(weights.length)),
        half = (katet * 0.5) |0,
        dstData = ctx.createImageData(w, h),
        dstBuff = dstData.data,
        srcBuff = ctx.getImageData(0, 0, w, h).data,
        y = h;
        
    while(y--) {

        x = w;

        while(x--) {

            var sy = y,
                sx = x,
                dstOff = (y * w + x) * 4,
                r = 0, g = 0, b = 0, a = 0;

            for (var cy = 0; cy < katet; cy++) {
                for (var cx = 0; cx < katet; cx++) {

                    var scy = sy + cy - half;
                    var scx = sx + cx - half;

                    if (scy >= 0 && scy < h && scx >= 0 && scx < w) {

                        var srcOff = (scy * w + scx) * 4;
                        var wt = weights[cy * katet + cx];

                        r += srcBuff[srcOff] * wt;
                        g += srcBuff[srcOff + 1] * wt;
                        b += srcBuff[srcOff + 2] * wt;
                        a += srcBuff[srcOff + 3] * wt;
                    }
                }
            }

            dstBuff[dstOff] = r * mix + srcBuff[dstOff] * (1 - mix);
            dstBuff[dstOff + 1] = g * mix + srcBuff[dstOff + 1] * (1 - mix);
            dstBuff[dstOff + 2] = b * mix + srcBuff[dstOff + 2] * (1 - mix)
            dstBuff[dstOff + 3] = srcBuff[dstOff + 3];
        }
    }

    ctx.putImageData(dstData, 0, 0);
}

document.addEventListener('DOMContentLoaded',()=>{
  const imgsrc=localStorage.getItem('canvasImg');
 if (imgsrc) {
 const img = new Image();
 img.onload = function () {
   const scale = Math.min(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
    );

  const drawWidth = img.naturalWidth * scale;
  const drawHeight = img.naturalHeight * scale;


  // Center the image on the canvas
  const offsetX = (canvas.width - drawWidth) / 2;
  const offsetY = (canvas.height - drawHeight) / 2;

//   ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
 };
 img.src = imgsrc;
}
})  