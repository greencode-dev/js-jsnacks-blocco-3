const names = ['pippo', 'PLUTO', 'Paperino'];

const formattedNames = names.map(name => {
    const lowerCaseName = name.toLowerCase();
    return lowerCaseName.charAt(0).toUpperCase() + lowerCaseName.slice(1);
});

console.log(formattedNames);