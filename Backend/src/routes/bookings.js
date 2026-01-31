// handshake between database configuration and server logic 
const { getDB } = require('../config/database');

let bookingCounter = 1;
const handleBookings = async (req, res, method, parsedUrl) => {

    if (parsedUrl.pathname === '/api/bookings' && method === 'POST') {
        let body = '';
        //data is delivered as chunk then loaded to body
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                // parsing the string to json form
                const booking = JSON.parse(body);
                booking.createdAt = new Date();
                booking.id = bookingCounter++;
                
                const db = getDB();
                //inserting booking(json) to the booking folder inside the mongodb Atlas 
                await db.collection('bookings').insertOne(booking);
                
                console.log('Booking saved with ID:', booking.id);
                //succes message for the fronend
                res.writeHead(201, { 'Content-Type': 'application/json' });
                // then the axios take this response to react 
                res.end(JSON.stringify({ success: true, booking }));
            } catch (error) {
                console.error('Booking error:', error);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Database error' }));
            }
        });
        return true;
    }
    
    console.log('Checking pathname:', parsedUrl.pathname);
    console.log('Starts with /api/bookings/receipt?', parsedUrl.pathname.startsWith('/api/bookings/receipt'));
    
    if (parsedUrl.pathname === '/api/bookings/receipt' && method === 'GET') {
        try {
            console.log('Full URL:', req.url);
            console.log('Parsed URL query:', parsedUrl.query);
            // query is a built in object used to search specific data from url
            const email = parsedUrl.query.email;
            
            if (!email) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Email parameter required' }));
                return true;
            }
            
            console.log('Searching for email:', email);
            const db = getDB();
            // this is used to retrieve every thing inside the booking folder in mongodb Atlas 
            const allBookings = await db.collection('bookings').find({}).toArray();
            console.log('All bookings in database:', allBookings.length);
            // look at every booking(b), grap only the email
            console.log('Booking emails:', allBookings.map(b => b.email));
            const booking = await db.collection('bookings').findOne({ email: email });
            console.log('Found booking:', booking);
            
            if (booking) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, booking }));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'No booking found for this email' }));
            }
        } catch (error) {
            console.error('Receipt retrieval error:', error);
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Database error' }));
        }
        return true;
    }
    return false;
};

module.exports = { handleBookings };