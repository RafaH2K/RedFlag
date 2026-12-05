const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;
const dbName = 'redFlag'; 

let db;

async function connectDB() {
  if (db) {
    return db;
  }

  try {
    const client = new MongoClient(uri);
    await client.connect();
    console.log('Conectado a MongoDB');
    db = client.db(dbName);
    return db;
  } catch (err) {
    console.error('Error al conectar a MongoDB:', err);
    throw err;
  }
}

module.exports = connectDB;
