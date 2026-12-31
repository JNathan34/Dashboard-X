import {clamp,gridFor} from './board-layout.js';

// These are editing coordinates, independent of CSS pixels, DPI and browser
// zoom. Older pages sometimes have only a tablet or phone arrangement.
// Never pick a different arrangement just because the window got smaller.
const dimensions={desktop:[1920,920],tablet:[960,720],phone:[390,844]};
export function arrangement(view) {
  const saved=['desktop','tablet','phone'].filter(key=>view[key] && Object.keys(view[key]).length);
  if (view.arrangement==='desktop' || saved.includes(view.arrangement)) return view.arrangement;
  // A layout can have a complete desktop design and a custom phone map,
  // but no desktop map until somebody moves a desktop card. Keep the design.
  if (view.preset || view.rows?.length || view.legacy || view.columns) return 'desktop';
  return saved[0]||'desktop';
}

export function canvasGrid(view={},groups=false) {
  const slice=arrangement(view);
  const [width,height]=dimensions[slice];
  const g=gridFor(width,view);
  // Leave room in the design for the Simple apps controls and the edit bar.
  if (view.simple) g.edge=(slice==='phone'?114:106)+(groups?48:0);
  g.height=height;
  g.room=Math.floor((height-g.edge-84+g.gap)/g.dy*1000)/1000;
  return g;
}

// Every card, including its contents, receives the same scale and translation.
// Respect the edges of the window even during a temporary zero-size resize.
export function frame(g,width,height) {
  const scale=Math.min(Math.max(width,1)/g.width,Math.max(height,1)/g.height);
  return {scale,offsetX:(width-g.width*scale)/2,offsetY:(height-g.height*scale)/2};
}

export function projectRect({x,y,w,h},{scale,offsetX,offsetY}) {
  return {x:offsetX+x*scale,y:offsetY+y*scale,w:w*scale,h:h*scale};
}

export function gridPoint(x,y,g) {
  return {x:((x-g.offsetX)/g.scale-g.left)/g.dx,y:((y-g.offsetY)/g.scale-g.edge)/g.dy};
}

// Reserve space for the scaled controls, including minimum click areas.
export function fitCanvas(g,rects,view,{width,height,multiple,groups,editing,profileWidth=53,banner=0,editingHeight=0,gutter=0}) {
  const w=Math.max(1,width-clamp(gutter,0,32)), h=Math.max(1,height);
  const narrow=w<620,short=h<=360;
  const shelf=view.simple?short?(editing?0:50+(groups?42:0)):(narrow?114:106)+(groups?48:0):0;
  const top=Math.min(h-1,banner+shelf);
  let {scale}=frame(g,w,h);
  // offsetHeight is untransformed. Reserve the bar and its bottom gap
  // in design coordinates, independently of the last rendered size.
  const tools=editing?((editingHeight || (g.slice==='phone'?96:60))+24)*scale:0;
  const bottom=Math.max(top+1,h-tools);
  // Bound the controls at the largest possible scale. Any reduction below
  // this also shrinks the buttons and never pushes an individual card.
  // Keep account chrome independent of page content and legacy arrangements.
  const profileScale=Math.min(w/1920,h/920);
  const profile=profileWidth?Math.max(39,86*profileScale):0;
  const profileRight=profile+Math.max(0,profileWidth-53)*profileScale;
  const dockWidth=Math.max(47,126*scale);
  const dockHeight=Math.max(62,125*scale);
  const half=g.width/2;
  // A 37 × 58 arrow sits 6px from the edge at full size. Include its
  // hover effect and the 26px minimum hit area when reserving space.
  const side=multiple?Math.max(32,48*scale):0;
  const arrowHalf=Math.max(13,29*scale)*1.04;
  // On tall screens keep arrows in the spare space below the wide grid.
  // In short windows respect the actual height of the wrapped toolbar.
  const tall=w<=800 && h>w;
  const desiredY=short && editing?(top+bottom)/2:tall?h/2+w*.39:h/2;
  const limit=(editing?bottom:h-dockHeight-4)-arrowHalf;
  const arrowY=Math.max(arrowHalf,Math.min(desiredY,limit));
  const end=Math.max(g.edge+1,g.height-84);
  scale=Math.min(scale,(bottom-top)/(end-g.edge));
  const vertical=s=>clamp((h-g.height*s)/2,top-g.edge*s,bottom-end*s);
  if (multiple || !editing) {
    // With the canvas centred horizontally, a corner can be cleared by
    // reducing scale. Recheck vertical alignment after reserving a header.
    for (let i=0;i<3;i++) {
      const before=scale, y=vertical(scale);
      for (const r of rects) {
        // A corner clock or weather card can use the space above an
        // arrow. Reserve its gutter only alongside the button itself.
        if (side && y+r.y*scale<arrowY+arrowHalf+3 && y+(r.y+r.h)*scale>arrowY-arrowHalf-3) {
          const extent=Math.max(half-r.x,r.x+r.w-half);
          if (extent>0) scale=Math.min(scale,Math.max(.5,w/2-side)/extent);
        }
        if (editing) continue;
        if (r.x<half && y+r.y*scale<profile)
          scale=Math.min(scale,Math.max(.5,w/2-profileRight)/(half-r.x));
        const right=r.x+r.w-half;
        if (right>0 && y+(r.y+r.h)*scale>h-dockHeight)
          scale=Math.min(scale,Math.max(.5,w/2-dockWidth)/right);
      }
      if (scale===before) break;
    }
  }
  return {scale,profileScale,offsetX:w/2-half*scale,offsetY:vertical(scale),arrowY,
    windowWidth:width,windowHeight:height};
}
