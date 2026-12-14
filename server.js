import express from 'express'; 
const app = express();
const PORT  = 3000;

app.use(express.json());

let albums  = [ 
    {id: 1, title: 'The Dark Side Of The Moon', artist : 'Pink Floyd', genre: 'Progressive Rock', year: 1973, quantity: 10, type: 'Vinyl', price: 29.99 },
    {id: 2, title: 'Abbey Road', artist: 'The Beatles', genre: 'Rock', year: 1969, quantity: 15, type: 'Vinyl', price: 24.99 },
    {id: 3, title: 'The Greatefull Dead', artist: 'The Greatefull Dead', genre: 'Folk Rock', year: 1967, quantity: 20, type: 'Vinyl', price: 22.99 },
    {id: 4, title: "Sgt Pepper's  Lonelly Hearts  Club Band" , artist:'The Beatles', genre: 'Rock', year: 1967, quantity: 25, type: 'Vinyl', price: 26.99 }
];

let nextId = 5;
 
app.get('/albums', (req, res) => {
    const artist = req.query.artist;
    let result = [...albums];

    if (typeof artist === 'string') {
        result = result.filter(a =>
            String(a.artist).toLowerCase().includes(artist.toLowerCase())
        );
    }

    result.sort((a, b) => a.year - b.year);
    res.json(result);
});

app.get('/albums/:id', (req , res) => {
    const id = Number(req.params.id);
    const album = albums.find((p) => p.id === id );
   
    if (!album) {
        return res.status(404).json({ error: `Albumul cu ${id} nu existǎ`});
    }

    res.json(album);
})

app.post('/albums', (req , res ) => {
    const { title , artist, year, quantity, type, price } = req.body ?? {};

    if (typeof title !== 'string'|| title.trim () ===  '' ) {
        return res.status(400).json({error: 'Câmpul "title" este obligatoriu' });
    }
    if (typeof artist !== 'string' || artist.trim() === '') {
    return res.status(400).json({
        error: 'Câmpul "artist" este obligatoriu'
    });
    }
    if (!Number.isInteger(year) || year <= 0) {
    return res.status(400).json({
        error: 'Anul trebuie să fie un număr întreg pozitiv'
    });
}

    const album  = { 
        id: nextId++, 
        title: title.trim(),
        artist: artist, 
        year: year,
        quantity: quantity,
        type: type,
        price: price
    }

    albums.push(album);
    res.status(201).json(album);
});

app.patch('/albums/:id', (req, res ) => {
    const id =  Number(req.params.id);
    const album = albums.find(a => a.id === id );
if (!album) {
    return res.status(404).json({
        error: 'Albumul nu existǎ'
    });
}
const {title , artist, year, quantity, type, price } = req.body ?? {};
if (title !== undefined &&
    (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({
        error: 'Titlu invalid'
    });
}

if (artist !== undefined &&
    (typeof artist !== 'string' || artist.trim() === '')) {
    return res.status(400).json({
        error: 'Artist invalid'
    });
}

if (year !== undefined &&
    (!Number.isInteger(year) || year <= 0)) {
    return res.status(400).json({
        error: 'An invalid'
    });
}

if (title !== undefined) {
    album.title = title; 
}
if (artist  !== undefined) {
    album.artist= artist;
}
if (year !== undefined) {
    album.year= year;
}
if (quantity !== undefined) {
    album.quantity = quantity;
}
if (type !== undefined) {
    album.type = type;
}
if (price !== undefined) {
    album.price = price;
}
res.json(album);

});

app.delete('/albums/:id', (req , res) => {
    const id  = Number(req.params.id);
    const index = albums.findIndex(a => a.id === id );
    if (index === -1 ) {
        return res.tatus(404).json({
            error:'Albumul nu existǎ'
        });
    }
    albums.splice(index, 1);
    res.status(204).end();

});


app.listen(PORT, () => {
    console.log(`Serverul rulează pe http://localhost:${PORT}`);
});


