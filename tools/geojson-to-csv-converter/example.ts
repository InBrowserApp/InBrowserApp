const example = `{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": { "type": "Point", "coordinates": [-122.485, 37.767] },
      "properties": {
        "name": "Lakeside Garden",
        "district": "West",
        "site_id": 9007199254740993,
        "public_access": true,
        "amenities": ["trails", "picnic tables"]
      }
    },
    {
      "type": "Feature",
      "geometry": { "type": "Point", "coordinates": [-122.404, 37.793] },
      "properties": {
        "name": "Harbor, East Promenade",
        "district": "Waterfront",
        "site_id": 9007199254740995,
        "public_access": true,
        "note": "Accessible from the ferry terminal"
      }
    },
    {
      "type": "Feature",
      "geometry": null,
      "properties": { "name": "Café Courtyard", "district": "Central", "public_access": false }
    }
  ]
}`

export default example
