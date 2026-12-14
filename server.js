import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let albums = [
    { id: 1, title: 'The Dark Side of the Moon', artist: 'Pink Floyd', year: 1973 },
    { id: 2, title: 'Abbey Road', artist: 'The Beatles', year: 1969 },
    { id: 3, title: 'The Grateful Dead', artist: 'Grateful Dead', year: 1967 },
    { id: 4, title: "Sgt. Pepper's Lonely Hearts Club Band", artist: 'The Beatles', year: 1967 }
];
let nextId = 5;

function isValidYear(year) {
    return Number.isInteger(year) && year >= 1900 && year <= new Date().getFullYear();
}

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

app.get('/albums/:id', (req, res) => {
    const id = Number(req.params.id);
    const album = albums.find(a => a.id === id);

    if (!album) {
        return res.status(404).json({ error: `Albumul cu id ${id} nu există` });
    }

    res.json(album);
});

app.post('/albums', (req, res) => {
    const { title, artist, year } = req.body ?? {};

    if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Câmpul "title" este obligatoriu' });
    }
    if (typeof artist !== 'string' || artist.trim() === '') {
        return res.status(400).json({ error: 'Câmpul "artist" este obligatoriu' });
    }
    if (!isValidYear(year)) {
        return res.status(400).json({ error: 'Anul trebuie să fie un număr întreg între 1900 și anul curent' });
    }

    const album = {
        id: nextId++,
        title: title.trim(),
        artist: artist.trim(),
        year: year
    };

    albums.push(album);
    res.status(201).json(album);
});

app.patch('/albums/:id', (req, res) => {
    const id = Number(req.params.id);
    const album = albums.find(a => a.id === id);

    if (!album) {
        return res.status(404).json({ error: `Albumul cu id ${id} nu există` });
    }

    const { title, artist, year } = req.body ?? {};

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
        return res.status(400).json({ error: 'Titlu invalid' });
    }
    if (artist !== undefined && (typeof artist !== 'string' || artist.trim() === '')) {
        return res.status(400).json({ error: 'Artist invalid' });
    }
    if (year !== undefined && !isValidYear(year)) {
        return res.status(400).json({ error: 'An invalid' });
    }

    if (title !== undefined) {
        album.title = title.trim();
    }
    if (artist !== undefined) {
        album.artist = artist.trim();
    }
    if (year !== undefined) {
        album.year = year;
    }

    res.json(album);
});

app.delete('/albums/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = albums.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Albumul cu id ${id} nu există` });
    }

    albums.splice(index, 1);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log(`Serverul rulează pe http://localhost:${PORT}`);
});
