//task1
const paragraph = document.querySelector('p');
const randomSizeEvent = new Event('randomsize');
paragraph.addEventListener('randomsize', () => {
    const randomFontSize = Math.floor(Math.random() * 20) + 10;
    paragraph.style.fontSize = `${randomFontSize}px`;
});
setInterval(() => {
    paragraph.dispatchEvent(randomSizeEvent);
}, 1000);
//task2
const Person = {
    name: "ahmed",
    age: 22,
    gender: "Male"
};
const frozenPerson = Object.freeze(Person);
const sealedPerson = Object.seal(Person);
//task3
//differ between assifn and create
//task4
const pearson2={}
var name=Object.assign(pearson2,Person);
const var3= Object.create(Person);
console.log(name);
console.log(var3);
const device = {};
Object.defineProperty(device, 'model', {
    value: 'Galaxy S21',
    writable: false,
    enumerable: true,
    configurable: false
});

Object.defineProperties(device, {
    type: {
        value: 'Smartphone',
        writable: true,
        enumerable: true,
        configurable: true
    },
    price: {
        value: 799,
        writable: true,
        enumerable: true,
        configurable: true
    }
});

console.log(device);
