var mydate = new Date();
var year = mydate.getFullYear();

if (year < 1000) {
    year += 1900;
}

var dia = mydate.getDay();
var mes = mydate.getMonth();
var diam = mydate.getDate();

if (diam < 10) {
    diam = "0" + diam;
}

var diarray = new Array(
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado"
);

var mesarray = new Array(
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
);

document.write(diarray[dia] + ", " + diam + " de " + mesarray[mes] + " de " + year);