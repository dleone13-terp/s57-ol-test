import './style.css';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div id="map" class="map"></div>
`;

new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM(),
    }),
  ],
  view: new View({
    center: [0, 0],
    zoom: 2,
    projection: 'EPSG:3857',
  }),
});
