if (!listing.geometry?.coordinates ||
    listing.geometry.coordinates.length !== 2) {
    console.log("Valid coordinates not found!");
} else {
    // Your existing map code here
    let mapToken2 = mapToken;
    const map = new mapboxgl.Map({
       accessToken: mapToken2, 
        container: 'map', // container ID
        style: 'mapbox://styles/mapbox/standard',
       center: listing.geometry.coordinates.map(Number), // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });

    const marker1 = new mapboxgl.Marker({color:"red"})
       .setLngLat(listing.geometry.coordinates.map(Number))
        .setPopup(new mapboxgl.Popup({offset: 25, })
        .setHTML(`<h5>${listing.location}</h5><p>Exact location after booking</p>`)
    )
        .addTo(map);
}
 


