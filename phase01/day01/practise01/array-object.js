

const emp1 = { id: 101, firstName: 'charlie', age: 26, hireDate: new Date(2021, 10, 1), dependents: [] }
const emp2 = { id: 102, firstName: 'susan', age: 25, hireDate: new Date(2021, 10, 1), dependents: [] }
const emp3 = { id: 103, firstName: 'jhonny', age: 29, hireDate: new Date(2021, 10, 1), dependents: [] }
const emp4 = { id: 103, firstName: 'celine', age: 30, hireDate: new Date(2021, 10, 1), dependents: [] }

const emplist = [emp1,emp2,emp3,emp4]

/* for (const emp of emplist) {
    console.log(emp)
} */

let firstName, age;

({firstName,age} = emp1)

console.log(`firstName : ${firstName} ${age}`)

console.log(JSON.stringify(emplist));
