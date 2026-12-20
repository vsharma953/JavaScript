class Human {
    //properties
    age =20;  //public
    #wt = 60; //private
    ht = 178;

    //behaviour
    walking(){
        console.log("I am Walking" , this.#wt)
    }
    running(){
        console.log("i am running")
    }
}
let obj = new Human();
console.log(obj.age);

obj.walking();