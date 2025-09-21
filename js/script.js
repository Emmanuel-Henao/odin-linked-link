class Node {
    constructor(value){
        this.value= value;
        this.nextNode= null;
    }
}

export class LinkdList {
    constructor(){
        this.head= null;
        this.size= 0;
    }

    append(value){
        let newNode= new Node(value);
        if (!this.head){
            this.head= newNode;
        } else{
            let current= this.head;
            while(current.nextNode){
                current = current.nextNode;
            }
            current.nextNode= newNode;
        }
        this.size++;
    }
    prepend(value){
        let newNode= new Node(value);
        newNode.nextNode= this.head;
        this.head = newNode;
        this.size++;
    }
    getSize(){
        return this.size;
    }

    getHead(){
        return this.head;
    }

    getTail(){
        if(!this.head) return null;
        let current = this.head;
        while (current.nextNode) {
            current = current.nextNode;
        }
        return current;
    }
    at(index){
        if(index < 0 || index >= this) return null;
        let current = this.head;
        for(let i= 0; i < index; i++){
            current= current.nextNode;
        }
        return current;
    }

    pop() {
        if(!this.head) return null;
        if(this.head.nextNode){
            this.head= null;
        } else {
            let current= this.head;
            while (current.nextNode.nextNode){
                current= current.nextNode;
            }
            current.nextNode= null;
        }
        this.size--;
    }
    contains(value){
        let current= this.head;
        while(current) {
            if(current.value == value){
                return true; 
            } 
            current= current.nextNode;
        }
        return false;
    }
    find(value){
        let current= this.head;
        let index = 0;
        while(current !== null){
            if(current.value == value){
                return index; 
            }  
            current= current.nextNode;
            index++;
        }
        return null;
    }
    toString() {
        let current = this.head;
        let result= "";
        while(current) {
            result += `( ${current.value}) -> `;
            current = current.nextNode;
        }
        return result + 'null';
    }
}

let list= new LinkdList();

list.append(10)
list.append(20)
list.append(30)

// console.log(list.toString());

list.prepend(5)
// console.log(list.toString());


// console.log("tamaño",list.getSize());
// console.log("cabeza",list.getHead());
// console.log("cola",list.getTail());
// console.log("nodo en indice 2",list.at(2).value);

// list.pop()
// console.log(list.toString());

console.log('contiene?',list.contains(5));
console.log('indice de 5',list.find(5));
console.log(list.toString());




