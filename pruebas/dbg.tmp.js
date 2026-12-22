const { chromium } = require("playwright");
(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto("http://localhost:8810/#bolsa");await p.waitForTimeout(800);
await p.evaluate(()=>localStorage.setItem("cesarVictorCV",JSON.stringify({v:1,nombre:"Kevin",modo:"crear",step:"f_proy:0",hist:["menu"],req:{},donde:{},cv:{nombreCompleto:"Kevin Martinez Uc",proyectos:[{}],experiencias:[],blandas:[],skills:[],idiomas:[],certs:[],estudios:[]},terminado:false})));await p.reload();await p.waitForTimeout(600);
await p.click("#cvFab");await p.waitForTimeout(1500);
const bs=await p.$$eval("#cvCtl button",x=>x.map(y=>y.innerText));if(bs.some(t=>/Seguir/.test(t))){await p.locator("#cvCtl button",{hasText:"Seguir"}).click();await p.waitForTimeout(1200);}
await p.fill("#cvCtl [name=nombre]","Contabilidad de una cafetería escolar");
await p.fill("#cvCtl [name=desc]","Proyecto integrador: llevamos la contabilidad de un negocio real durante un cuatrimestre");
await p.fill("#cvCtl [name=logro]","Armé el estado de resultados y encontramos gastos duplicados por 4,000 pesos");
await p.waitForTimeout(500);await p.click("#cvDock [data-nav=sig]");await p.waitForTimeout(1500);
console.log((await p.$eval("#cvCtl",x=>x.innerText)).slice(0,900));await b.close();})();
