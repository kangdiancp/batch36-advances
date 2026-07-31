import  Person  from "./person.js";

export default class Customer  extends Person{
    constructor(fullName,totalOrder){
        super(fullName,totalOrder);
        this.totalOrder = totalOrder
    }

    //override
    displyaInfo(){
        return `
            fullName : ${this.fullName}
            totalOrder : ${this.totalOrder}
        `
    }
}