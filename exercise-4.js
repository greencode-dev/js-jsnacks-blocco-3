const people = [
    { nome: 'Mario', cognome: 'Rossi', eta: 25 },
    { nome: 'Luca', cognome: 'Verdi', eta: 17 },
    { nome: 'Giulia', cognome: 'Bianchi', eta: 30 },
    { nome: 'Anna', cognome: 'Neri', eta: 16 }
];

const drivingInfo = people.map(person => {
    const canDrive = person.eta >= 18 ? 'può guidare' : 'non può guidare';
    return `${person.nome} ${person.cognome} ${canDrive}.`;
});

console.log(drivingInfo);