import Employee from "./employee.js";
import {Manager} from "./manager.js";

const emp1 = new Employee('erika',25,10_000_000);
const mgr = new Manager('widi',25,5_000_000,500);

console.log(emp1.info());
console.log(mgr.info())