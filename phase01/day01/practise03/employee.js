//4 pilar oop :
// encapsulation, abstraciton, polymophirms, inheritance
export default class Employee{
    #salary //set private

    constructor(fullName, age, salary){
        this.fullName= fullName;
        this.age = age;
        this.salary =salary;
    }

    get salary(){
        return this.#salary
    }

    set salary(newSalary){
        if (newSalary < 0){
            throw new Error('Salary tidak boleh negatif')
        }

        if (newSalary > 10_000_000){
            throw new Error('salary tdak boleh > 10_000_000')
        }

        this.#salary=newSalary
    }

    info(){
        return `${this.fullName} ${this.age} ${this.salary}`
    }
}

