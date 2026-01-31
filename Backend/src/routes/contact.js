const { getDB } = require('../config/database');

const handleContact = async (req, res, method, parsedUrl) => {
    if (parsedUrl.pathname === '/api/contact' && method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                //the string body will e convert to jason form and stored inside contact
                const contact = JSON.parse(body);
                contact.createdAt = new Date();
                //getDB is connected to database file
                const db = getDB();
                // used to route inside the database which folder gone be used, insert the contact which is jason form
                await db.collection('contacts').insertOne(contact);
                
                console.log('Contact saved to MongoDB');
                //success message
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Message sent successfully!' }));
            } catch (error) {
                console.error('Contact error:', error);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Database error' }));
            }
        });
        return true;
    }
    return false;
};

module.exports = { handleContact };