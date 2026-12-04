(() => {
  "use strict";
  const lines=window.UNDERGROUND_LINES;
  const container=document.getElementById("lines");
  const search=document.getElementById("search");
  const counter=document.getElementById("counter");
  const dialog=document.getElementById("station-dialog");
  const positions=new Map();
  const normalized=s=>s.toLocaleLowerCase("en").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"");
  const stationToLines=new Map();
  lines.forEach(line=>line.stations.forEach(station=>{
    const key=normalized(station);
    if(!stationToLines.has(key))stationToLines.set(key,new Set());
    stationToLines.get(key).add(line.name);
  }));
  function stationDetails(station){
    document.getElementById("station-name").textContent=station;
    document.getElementById("station-lines").textContent="Also on these displayed routes: "+[...(stationToLines.get(normalized(station))||[])].join(", ");
    const link=document.getElementById("station-link");
    link.href="https://tfl.gov.uk/search/?q="+encodeURIComponent(station+" station");
    dialog.showModal();
  }
  function render(){
    for(const element of container.querySelectorAll(".track-scroller"))positions.set(element.dataset.line,element.scrollLeft);
    const q=normalized(search.value.trim());
    container.replaceChildren();
    let count=0;
    for(const line of lines){
      const lineMatch=normalized(line.name).includes(q);
      const matchingStations=line.stations.filter(st=>normalized(st).includes(q));
      if(q&&!lineMatch&&!matchingStations.length)continue;
      count++;
      const card=document.createElement("article");
      card.className="line-card";
      card.style.setProperty("--line-color",line.color);
      card.style.setProperty("--symbol-text",line.dark?"#172338":"#ffffff");
      const head=document.createElement("div");head.className="line-head";
      const symbol=document.createElement("span");symbol.className="line-symbol";symbol.textContent=line.name.split(" ").map(p=>p[0]).join("").slice(0,3);
      const title=document.createElement("span");title.className="line-title";title.textContent=line.name;
      const meta=document.createElement("span");meta.className="line-meta";meta.textContent=line.stations.length+" stops · ↔";
      head.append(symbol,title,meta);
      const scroller=document.createElement("div");scroller.className="track-scroller";scroller.dataset.line=line.id;scroller.setAttribute("role","region");scroller.setAttribute("aria-label",line.name+" route, scroll horizontally");scroller.tabIndex=0;
      const track=document.createElement("div");track.className="track";
      for(const station of line.stations){
        const button=document.createElement("button");button.className="station"+(q&&normalized(station).includes(q)?" match":"");button.type="button";button.setAttribute("aria-label",station+", "+line.name);button.innerHTML='<span class="dot" aria-hidden="true"></span>';
        const label=document.createElement("span");label.className="name";label.textContent=station;button.append(label);
        button.addEventListener("click",()=>stationDetails(station));track.append(button);
      }
      scroller.append(track);card.append(head,scroller);container.append(card);
      scroller.scrollLeft=positions.get(line.id)||0;
      if(q&&matchingStations.length&&!positions.has(line.id)){
        const idx=line.stations.findIndex(s=>normalized(s).includes(q));
        scroller.scrollLeft=Math.max(0,idx*126-85);
      }
      scroller.addEventListener("scroll",()=>positions.set(line.id,scroller.scrollLeft),{passive:true});
    }
    counter.textContent=count+" / "+lines.length+" lines";
    if(!count){const empty=document.createElement("p");empty.className="empty";empty.textContent="No matching lines or stations.";container.append(empty);}
  }
  search.addEventListener("input",()=>{positions.clear();render();});
  document.getElementById("reset").addEventListener("click",()=>{search.value="";positions.clear();render();});
  document.getElementById("close-dialog").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  render();
})();