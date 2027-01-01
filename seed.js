const {MongoClient} = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function seedDatabase(){
  try{
    await client.connect();
    const db = client.db('nosql_lab');
    const users = db.collection('users');

    await users.deleteMany({});
    await users.insertMany([
      { username: 'admin', password: 'SuperSecretPassword123', role: 'administrator' },
      { username: 'student', password: 'bcaPassword2026', role: 'user' }
    ]);

    console.log('Dummy users inserted successfully!');
  } finally{
    await client.close();
  }
}

seedDatabase().catch(console.error);
