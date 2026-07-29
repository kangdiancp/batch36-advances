import Employee from "./employee.js";


class Manager extends Employee {
    constructor(fullName, age, salary, allowance) {
        super(fullName, age, salary) //manager bisa akses constructor punya employee
        this.allowance = allowance
    }

    //override
    info() {
        return `${super.info()} ${this.allowance}`
    }

    //overloading
    info(param) {
        return 'hello'
    }

}

class Sales extends Employee {
    constructor(fullName, age, salary, totalSales) {
        super(fullName, age, salary) //manager bisa akses constructor punya employee
        this.totalSales = totalSales
    }

    //override
    info() {
        return `${super.info()} ${this.totalSales}`
    }
}

export { Manager, Sales }