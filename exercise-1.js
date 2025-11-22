const cars = [
    { marca: 'Fiat', modello: 'Panda', alimentazione: 'benzina' },
    { marca: 'Renault', modello: 'Clio', alimentazione: 'diesel' },
    { marca: 'Tesla', modello: 'Model S', alimentazione: 'elettrico' },
    { marca: 'BMW', modello: 'X5', alimentazione: 'diesel' },
    { marca: 'Ford', modello: 'Fiesta', alimentazione: 'benzina' },
    { marca: 'Audi', modello: 'A3', alimentazione: 'diesel' },
    { marca: 'Volkswagen', modello: 'Golf', alimentazione: 'benzina' },
    { marca: 'Toyota', modello: 'Yaris', alimentazione: 'gpl' },
    { marca: 'Hyundai', modello: 'Kona', alimentazione: 'elettrico' },
    { marca: 'Fiat', modello: '500', alimentazione: 'metano' }
];

const petrolCars = cars.filter(car => car.alimentazione === 'benzina');
const dieselCars = cars.filter(car => car.alimentazione === 'diesel');
const otherCars = cars.filter(car => car.alimentazione !== 'benzina' && car.alimentazione !== 'diesel');

console.log('Auto a benzina:', petrolCars);
console.log('Auto a diesel:', dieselCars);
console.log('Altre auto:', otherCars);