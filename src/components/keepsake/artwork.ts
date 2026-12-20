export const papers = {
  bamboo: {
    label: 'Бамбук · 竹纸',
    tint: '#f3ebd8',
    opacity: 0.82,
    description: 'Бамбуковая бумага ручного отлива',
  },
  hemp: {
    label: 'Конопля · 麻纸',
    tint: '#ebe0c8',
    opacity: 0.94,
    description: 'Конопляная бумага ручного отлива',
  },
  mulberry: {
    label: 'Бруссонетия · 楮纸',
    tint: '#f8f3e8',
    opacity: 0.68,
    description: 'Бумага из коры бруссонетии',
  },
};

export type Paper = keyof typeof papers;
type Point = {x:number; y:number};
const paperKeys=Object.keys(papers) as Paper[];
const inkColor='#221c16';
const font='"Exhibition PT Serif", Georgia, "Noto Serif CJK SC", SimSun, serif';

function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

export function createArtwork(canvas: HTMLCanvasElement, beginWriting: () => void) {
  const ctx = canvas.getContext('2d')!;
  const w=canvas.width, h=canvas.height;
  const scale=w/912;
  const sheetBottom=h/scale;
  const createSurface=()=>{
    const layer=document.createElement('canvas');
    layer.width=w;
    layer.height=h;
    return layer;
  };
  const strokes=createSurface();
  const ink=strokes.getContext('2d')!;
  const oldPaper=createSurface();
  const old=oldPaper.getContext('2d')!;
  const bases=new Map<Paper,HTMLCanvasElement>();
  let stamp: HTMLImageElement | undefined;
  let current: Paper='bamboo';
  let signature='';
  let stamped=false;
  let imported: HTMLImageElement | undefined;
  let importVersion=0;
  let pointer: number | null=null;
  let last: Point | undefined;
  let lastTime=0;
  let lastWidth=4.2;
  let transitionStart: number | undefined;
  let frame=0;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');

  function base(key: Paper) {
    if (bases.has(key)) return bases.get(key)!;
    const paper=createSurface();
    const surface=paper.getContext('2d')!;
    surface.fillStyle=papers[key].tint;
    surface.fillRect(0,0,w,h);
    bases.set(key,paper);
    return paper;
  }

  const ready=Promise.all([
    loadImage('./assets/keepsake/paper-grain.webp'),
    loadImage('./assets/keepsake/stamp.svg'),
    document.fonts.load('12px "Exhibition PT Serif"'),
  ]).then(([texture,seal])=>{
    stamp=seal;
    const zoom=Math.max(w/texture.naturalWidth,h/texture.naturalHeight);
    const width=texture.naturalWidth*zoom,height=texture.naturalHeight*zoom;
    paperKeys.forEach(key=>{
      const surface=base(key).getContext('2d')!;
      surface.globalCompositeOperation='multiply';
      surface.globalAlpha=papers[key].opacity;
      surface.drawImage(texture,(w-width)/2,(h-height)/2,width,height);
    });
    redraw();
  });
  // Export waits for the same artwork; a missing resource can never produce a silent partial PNG.
  void ready.catch(()=>{});

  function paintPaper(target: CanvasRenderingContext2D, time: number) {
    target.drawImage(base(current),0,0);
    if (transitionStart!==undefined) {
      const t=Math.min(1,(time-transitionStart)/250);
      if (t>=1) transitionStart=undefined;
      else {
        target.save();
        target.globalAlpha=1-(t*t*(3-2*t));
        target.drawImage(oldPaper,0,0);
        target.restore();
      }
    }
  }

  function redraw(time=performance.now()) {
    cancelAnimationFrame(frame);
    paintPaper(ctx,time);
    if (imported) {
      const zoom=Math.min(w*.92/imported.naturalWidth,h*.73/imported.naturalHeight);
      const width=imported.naturalWidth*zoom;
      const height=imported.naturalHeight*zoom;
      ctx.drawImage(imported,(w-width)/2,(h*.86-height)/2,width,height);
    }
    ctx.drawImage(strokes,0,0);
    ctx.save();
    ctx.scale(scale,scale);
    ctx.fillStyle='#5c4e3c73';
    ctx.font='11.5px '+font;
    ctx.textBaseline='top';
    ctx.fillText('Искусство изготовления бумаги · 2026',21,sheetBottom-26);
    if (signature) {
      ctx.fillStyle='#221c16db';
      ctx.font='italic 22px '+font;
      ctx.textAlign='right';
      const lines=signature.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
      const inscription=[...lines.slice(0,2),lines.slice(2).join(' ')].filter(Boolean);
      inscription.forEach((line,index)=>{
        const y=sheetBottom-45-25*(inscription.length-1-index);
        ctx.fillText(line,stamped?807:883,y,stamped?774:850);
      });
    }
    if (stamped && stamp) {
      ctx.globalCompositeOperation='multiply';
      ctx.drawImage(stamp,823,sheetBottom-83.46);
    }
    ctx.restore();
    if (transitionStart!==undefined && canvas.isConnected) frame=requestAnimationFrame(redraw);
  }

  function setPaper(key: Paper) {
    if (key===current) return;
    const now=performance.now();
    if (!reduceMotion.matches) {
      // Preserve the displayed color even when another swatch is selected mid-transition.
      const snapshot=createSurface();
      paintPaper(snapshot.getContext('2d')!,now);
      old.drawImage(snapshot,0,0);
      transitionStart=now;
    }
    current=key;
    redraw(now);
  }

  function point(event: PointerEvent): Point {
    const r=canvas.getBoundingClientRect();
    return {x:(event.clientX-r.left)*w/r.width,y:(event.clientY-r.top)*h/r.height};
  }

  function draw(from:Point,to:Point,width:number) {
    ink.lineCap='round';
    ink.lineJoin='round';
    ink.beginPath();
    ink.moveTo(from.x,from.y);
    ink.lineTo(to.x,to.y);
    ink.strokeStyle='#221c1626';
    ink.lineWidth=width+3.2;
    ink.stroke();
    ink.strokeStyle=inkColor+'e1';
    ink.lineWidth=width;
    ink.stroke();
  }

  canvas.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0 || pointer!==null) return;
    canvas.setPointerCapture(event.pointerId);
    pointer=event.pointerId;
    last=point(event);
    lastTime=event.timeStamp;
    lastWidth=5.2;
    draw(last,{x:last.x+0.2,y:last.y+0.2},lastWidth);
    beginWriting();
    redraw();
  });
  canvas.addEventListener('pointermove',event=>{
    if (event.pointerId!==pointer || !last) return;
    const batch=event.getCoalescedEvents?.();
    for (const sample of batch?.length?batch:[event]) {
      const next=point(sample);
      const speed=Math.hypot(next.x-last.x,next.y-last.y)/Math.max(1,sample.timeStamp-lastTime);
      const weight=sample.pointerType==='pen' && sample.pressure ? 2+9*sample.pressure
        : Math.max(2.8,Math.min(8.6,8.4-speed*1.75));
      lastWidth=lastWidth*0.6+weight*0.4;
      draw(last,next,lastWidth);
      last=next;
      lastTime=sample.timeStamp;
    }
    redraw();
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) {
    canvas.addEventListener(type,event=>{
      if (event.pointerId!==pointer) return;
      pointer=null;
      last=undefined;
    });
  }

  redraw();
  return {
    setPaper,
    setSignature(value: string) { signature=value; redraw(); },
    setStamp(value: boolean) { stamped=value; redraw(); },
    async importPng(file: File) {
      const version=++importVersion;
      const currentImport=()=>version===importVersion && canvas.isConnected;
      const url=URL.createObjectURL(file);
      try {
        const header=new Uint8Array(await file.slice(0,8).arrayBuffer());
        if (![137,80,78,71,13,10,26,10].every((value,i)=>header[i]===value)) throw Error('Invalid PNG');
        const image=await loadImage(url);
        if (!currentImport()) return false;
        imported=image;
        redraw();
        return true;
      } catch (error) {
        if (!currentImport()) return false;
        throw error;
      } finally {
        URL.revokeObjectURL(url);
      }
    },
    clear() {
      importVersion++;
      imported=undefined;
      pointer=null;
      last=undefined;
      ink.clearRect(0,0,w,h);
      signature='';
      stamped=false;
      redraw();
    },
    async png() {
      await ready;
      transitionStart=undefined;
      redraw();
      return new Promise<Blob>((resolve,reject)=>canvas.toBlob(
        result=>result?resolve(result):reject(Error('PNG encoding failed')), 'image/png',
      ));
    },
  };
}
