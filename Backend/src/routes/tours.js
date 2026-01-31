const handleTours = (req, res, method, parsedUrl) => {
    if (parsedUrl.pathname === '/api/tours' && method === 'GET') {
        const destinations = [
            { id: 'mekele', title: 'Mekele, Tigray', tag: 'Historical', desc: 'Discover rich history, ancient rock churches, and vibrant markets.', days: '3-5 Days', type: 'Cultural' },
            { id: 'gonder', title: 'Gondar, Amhara', tag: 'UNESCO', desc: 'Explore the "Camelot of Africa" with magnificent castles.', days: '2-4 Days', type: 'Architecture' },
            { id: 'wenchi', title: 'Wenchi Crater Lake', tag: 'Nature', desc: "Hike around Ethiopia's most beautiful crater lake.", days: '1-2 Days', type: 'Hiking' },
            { id: 'arbaminch', title: 'Arba Minch', tag: 'Scenic', desc: 'Marvel at the twin lakes and the natural Bridge of God.', days: '2-3 Days', type: 'Nature' },
            { id: 'hawassa', title: 'Hawassa, Sidama', tag: 'Lakeside', desc: 'Enjoy the vibrant fish market and stunning lake sunsets.', days: '2-3 Days', type: 'Relaxation' },
            { id: 'ziway', title: 'Lake Ziway, Oromia', tag: 'Wildlife', desc: 'Famous for bird watching and hippopotamus sightings.', days: '1-2 Days', type: 'Nature' }
        ];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(destinations));
        return true;
    }
    return false;
};

module.exports = { handleTours };