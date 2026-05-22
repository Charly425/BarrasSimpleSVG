let svg = null // Aqui definimos la variable donde cimentamos la creación de la gráfica completa 
let anchura = 50; // Esta variable será la que defina el ancho de cada barra 
let n = 22;
let m = 42;

const width = 1200; 
const height = 800;
const yBott = 0.10;
const yTop = 0.90;
const xBott = 0.15;
const xTop = 0.90; 
const escala = Math.round((width*(xTop-xBott))/m);
const empty = ((height*(yTop-yBott)-(n*anchura))/n);
const safeMty = Math.max(0, empty);     

function initialize (){
    svg = d3
        .select("#contenedor")
        .append("svg")
        .attr("width", width)
        .attr("height", height)

    // Cada objeto dentro de 'barras' contendrá únicamente el dato a representar como referencia directa
    const barras = [
        { //1
            valor: 21
        },
        { //2
            valor: 19
        },
        { //3
            valor: 24
        },
        { //4
            valor: 20
        },
        { //5
            valor: 21
        },
        { //6
            valor: 22
        },
        { //7
            valor: 20
        },
        { //8
            valor: 19
        },
        { //9
            valor: 20
        },
        { //10
            valor: 22
        },
        { //11
            valor: 19
        },
        { //12
            valor: 21
        },
        { //13
            valor: 28
        },
        { //14
            valor: 19
        },
        { //15
            valor: 22
        },
        { //16
            valor: 21
        },
        { //17
            valor: 24
        },
        { //18
            valor: 21
        },
        { //19
            valor: 42
        },
        { //20
            valor: 17
        },
        { //21
            valor: 20
        },
        { //22
            valor: 25
        },
    ]
    
    /**
     * Ahora creamos el eje de referencia, permitiendo que sea adapte a cualquier tamaño del contenedor, añadiendo 
     * dimensiones porcentuales de cada atributo.  
     */
    svg 
        .append("polyline")
        .attr("points", `${width*xBott},${height*yBott} ${width*xBott},${height*yTop} ${width},${height*yTop}`)
        .attr("fill", "Transparent")
        .attr("stroke", "black")
        .attr("stroke-width", "3");

    for(const [i, obj] of barras.entries()){
        dibujaBarra(i, obj);
    }
}

function dibujaBarra(indice, objeto){
    let fill; 
    if(objeto.valor==21){
        fill = "#873509"
    } else {
        fill = "#0689a3"
    }
    svg 
        .append("rect")
        .attr("height", anchura)
        .attr("width", objeto.valor*escala)
        .attr("x", (width*xBott)+10)
        .attr("y", (indice*(anchura+(safeMty))) + (height*yBott))
        .attr("fill", fill)
        .attr("stroke", "#152647")
        .attr("stroke-width", "3"); 
}

initialize();

/**
 * De momento esta implementación me permite realizar una gráfica confinaada en un espacio determinado. Sin embargo, cabe la
 * posibilidad de que la cantidad de datos a representar sobre pase los limites de la dimensión establecida. Por ello, sería 
 * conveniente que la implementación sea capas de adaptarse de forma dinámica a cualquier cantidad de datos. 
 * 
 * Lo que trae consigo la complejidad de resolver como indicarle al código que recalcule las dimenciones del contenedor...
 */