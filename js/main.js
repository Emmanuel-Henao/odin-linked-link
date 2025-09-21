import { LinkdList } from "./script.js";

let nombre= (string) =>{
    let hasCode= 0;
    
    let numero_primo= 31;

    for(let i=0; i < string.length; i++){
        hasCode= numero_primo * hasCode + string.charCodeAt(i);
    }
    return hasCode;
};


let list= new LinkdList();

list.append(nombre("Juan"))
list.append(nombre('Diego'))
list.append(nombre('Yeisson'))
list.append(nombre('Lucelly'))
list.append(nombre('Ruben'))
list.append(nombre('Emmanul'))
list.append(nombre('jose'))
list.append(nombre('deyairas'))

list.prepend(nombre('jose'))
console.log(list.toString());

console.log(list.getSize());
console.log(list.getHead().value);
console.log(list.getTail().value);
console.log(list.at(2).value);

list.pop()

console.log(list.getSize());

console.log(list.contains(2320088));

console.log(list.find(2320088));





