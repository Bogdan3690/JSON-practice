const film = {
    name: 'Harry Potter and the Chamber of Secrets',
    released: 'November 15, 2002',
    actors: ['Emma Watson', 'Rupert Grint', 'Daniel Radcliffe'],
}

console.log(JSON.stringify(film));



try {
  const json = '{"name": "apple", "color": "red","taste": "sweat"}'
  const fruit = JSON.parse(json)
  console.log(fruit);
  

} catch (error) {
  // Error handling
console.log('error parse');
}

