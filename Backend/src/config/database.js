// used to invite the MongoDB to our into our projectt
const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://gelilasintayehu79_db_user:enzur@cluster0.5tbmeaf.mongodb.net/enzur-travel?retryWrites=true&w=majority';
//acts as a "storage container" for your database connection
let db;

const connectDB = async () => {
    try {
        //wait untill the confirmation sent from
        const client = await MongoClient.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB Atlas');
        // telling the mongoAtlas the progect name 
        db = client.db('enzur-Ethio-travel');
        console.log('📊 Using database: enzur-Ethio-travel');
        /* the return used to announce that database is connected well for other parts forthis reaon
        others can access or being updated database
        */
        return db;
    } catch (error) {
        console.error('❌ MongoDB Atlas connection failed:', error.message);
        console.log('💡 Check your password and network access in MongoDB Atlas');
        process.exit(1);
    }
};
// used to give the value of the db for other part of the app like route
const getDB = () => db;

module.exports = { connectDB, getDB };