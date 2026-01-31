
const http = require('http');
const url = require('url');
const { connectDB } = require('./config/database');
const { handleTours } = require('./routes/tours');
const { handleBookings } = require('./routes/bookings');
const { handleContact } = require('./routes/contact');

const PORT = 3000;
// http.createServer:used to open the port and listen for incoming traffic from the internet
const server = http.createServer(async (req, res) => {
    // parse url and which routes is needed 
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    
    console.log(`${method} ${parsedUrl.pathname}`);
    
    // CORS(cross-origin Resource sharing) headers
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    // what action the guest is allowed 
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
//the browser to ask a server which communication options are available.
    if (method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        //return for browser to announce the permision is allowed 
        return;
    }

    // Route handling
    if (handleTours(req, res, method, parsedUrl)) return;
    if (await handleBookings(req, res, method, parsedUrl)) return;
    if (await handleContact(req, res, method, parsedUrl)) return;
    
    // 404 handler
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
});

// Start server
const startServer = async () => {
    await connectDB();
    
    server.listen(PORT, () => {
        console.log(`✅ Server running on http://localhost:${PORT}`);
        console.log('📋 Available endpoints:');
        console.log('   GET  /api/tours');
        console.log('   GET  /api/bookings/receipt');
        console.log('   POST /api/bookings');
        console.log('   POST /api/contact');
    });
};

startServer();