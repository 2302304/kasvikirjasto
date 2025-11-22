const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./plants.db');

function initDatabase() {
  db.serialize(() => {
    // Luo plants-taulu
    db.run(`
      CREATE TABLE IF NOT EXISTS plants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        location TEXT,
        watering_frequency TEXT,
        notes TEXT
      )
    `);

    // Tarkista onko plants-taulussa dataa
    db.get('SELECT COUNT(*) as count FROM plants', [], (err, row) => {
      if (err) {
        console.error('Virhe:', err);
        return;
      }

      // Jos taulu on tyhjä, lisää testidataa
      if (row.count === 0) {
        console.log('Lisätään testikasveja...');

        const plants = [
          ['Monstera', 'Monstera deliciosa', 'Olohuone ikkuna', 'Kerran viikossa', 'Kasvaa hyvin'],
          ['Rauhanlilja', 'Spathiphyllum', 'Makuuhuone', 'Kahdesti viikossa', 'Pitää varjosta'],
          ['Kaktus', 'Echinopsis', 'Keittiö', 'Kerran kuussa', 'Kastele harvoin'],
          ['Orkidea', 'Phalaenopsis', 'Kylpyhuone', 'Kerran viikossa', 'Vaatii kosteutta'],
          ['Joulutähti', 'Euphorbia pulcherrima', 'Olohuone pöytä', 'Kahdesti viikossa', 'Ei pidä vedosta'],
          ['Viherpöpö', 'Chlorophytum comosum', 'Kirjahylly', 'Kerran viikossa', 'Helppohoitoinen']
        ];

        const stmt = db.prepare('INSERT INTO plants (name, species, location, watering_frequency, notes) VALUES (?, ?, ?, ?, ?)');
        plants.forEach(plant => {
          stmt.run(plant);
        });
        stmt.finalize();

        console.log('Testikasvit lisätty! ✅');
      }
    });

    console.log('Tietokanta valmis 🌱');
  });
}

module.exports = { db, initDatabase };