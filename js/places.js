// Content data. ok:1 = appears in the project documents received (Confirmado). No ok = Por verificar.
const PLACES=[
{n:"Cristo del Consuelo",d:"cCris",ok:1},{n:{es:"Ruta de las Iglesias / Santiago Apóstol",en:"Church Route / Santiago Apóstol"},d:"cIgl",ok:1},
{n:"Parque Xochipilli"},{n:"Callejón del Diablo"},{n:"La Ermita",d:"cErm"}];
const STOPS=[
{id:"chi",x:340,y:45,n:"Chicago, Illinois",s:"Chicago",d:"sChi",ok:1},
{id:"pn",x:130,y:195,n:"Piedras Negras, Coahuila",s:"Piedras Negras",d:"sPn",ok:1},
{id:"lar",x:215,y:245,n:"Laredo",s:"Laredo",d:"sLar"},
{id:"mon",x:200,y:300,n:"Monclova, Coahuila",s:"Monclova",d:"sMon",m:1,ok:1},
{id:"cua",x:120,y:355,n:"Cuatro Ciénegas, Coahuila",s:"Cuatro Ciénegas",d:"sCua",ok:1},
{id:"par",x:140,y:410,n:"Parras, Coahuila",s:"Parras",d:"sPend"},
{id:"zac",x:190,y:455,n:"Zacatecas, Zacatecas",s:"Zacatecas",d:"sPend"},
{id:"slp",x:250,y:500,n:"San Luis Potosí, San Luis Potosí",s:"San Luis Potosí",d:"sPend"},
{id:"gua",x:215,y:545,n:"Guanajuato, Guanajuato",s:"Guanajuato",d:"sPend"},
{id:"que",x:260,y:585,n:"Querétaro, Querétaro",s:"Querétaro",d:"sPend"},
{id:"bas",x:310,y:625,n:{es:"Basílica de Guadalupe, Ciudad de México",en:"Basilica of Guadalupe, Mexico City"},s:{es:"Basílica de Guadalupe",en:"Basilica of Guadalupe"},d:"sBas",ok:1}];
const CHURCHES=["Cueva de los Milagros, Cristo del Consuelo (Monclova)","Iglesia de Santiago Apóstol (Iglesia Ermita)","Iglesia de San Francisco de Asís","Cristo de la Bartola","Iglesia de San Buenaventura","Iglesia de Nadadores","Iglesia de Sacramento","Iglesia de La Madrid","Iglesia de San José (Cuatro Ciénegas)"];
