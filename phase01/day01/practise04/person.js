export default class Person{
    constructor(fullName){
        
        if (this.constructor === Person){
            throw new Error('Abstract class person tidak bisa dibuat object')
        }

        this.fullName = fullName
    }

    displyaInfo(){
        throw new Error('Method displayinfo hanya bisa dipake di child class')
    }
}