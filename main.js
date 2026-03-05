import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';

// OpenStreetMap ფენა
const osmLayer = new TileLayer({
  source: new OSM()
});

// Google Standard Map ფენა
const googleStandardMap = new TileLayer({
  source: new XYZ({
    url: 'https://mt{0-3}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=en',
    attributions: 'Map data ©2026 Google',
    maxZoom: 22
  }),
  visible: false
});

// Google Satellite Map ფენა
const googleSatelliteMap = new TileLayer({
  source: new XYZ({
    url: 'https://mt{0-3}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}&hl=en',
    attributions: 'Map data ©2026 Google',
    maxZoom: 22
  }),
  visible: false
});

// NASA GIBS VIIRS Earth at Night 2012 ფენა
const nasaGIBSViirsEarthAtNight2012 = new TileLayer({
  source: new XYZ({
    url: 'https://map1.vis.earthdata.nasa.gov/wmts-webmerc/VIIRS_CityLights_2012/default//GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpg',
    attributions: 'Imagery provided by services from the Global Imagery Browse Services (GIBS), operated by the NASA/GSFC/Earth Science Data and Information System (<a href="https://earthdata.nasa.gov">ESDIS</a>) with funding provided by NASA/HQ.',
    minZoom: 1,
    maxZoom: 8
  }),
  visible: false
});

// Google Standard Map with Traffic ფენა
const googleStandardMapWithTraffic = new TileLayer({
  source: new XYZ({
    url: 'https://mt{0-3}.google.com/vt/lyrs=m,traffic&x={x}&y={y}&z={z}&hl=en',
    attributions: 'Map data ©2026 Google',
    maxZoom: 22
  }),
  visible: false
});

const map = new Map({
  target: 'map',
  layers: [osmLayer, googleStandardMap, googleSatelliteMap, nasaGIBSViirsEarthAtNight2012, googleStandardMapWithTraffic],
  view: new View({
    center: [4795906, 5188289],
    zoom: 7,
    maxZoom: 25,
    minZoom: 5,
  })
});

// ფენის გადამრთველის შექმნა
const layerSwitcher = document.createElement('div');
layerSwitcher.className = 'layer-switcher';
layerSwitcher.innerHTML = `
  <div class="layer-switcher-header">რუკის ფენები</div>
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="osm" checked>
      OpenStreetMap
    </label>
  </div>
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="google">
      Google Maps
    </label>
  </div>
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="satellite">
      Google Satellite
    </label>
  </div>
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="nasa-night">
      NASA Earth at Night
    </label>
  </div>
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="google-traffic">
      Google Maps (Traffic)
    </label>
  </div>
`;

// დაელოდეთ map-ის ელემენტს და მერე დაამატეთ switcher
const mapElement = map.getTargetElement();
if (mapElement) {
  mapElement.appendChild(layerSwitcher);
}

// ფენების გადართვა
layerSwitcher.querySelectorAll('input[name="base-layer"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    // ყველა ფენის გამორთვა
    osmLayer.setVisible(false);
    googleStandardMap.setVisible(false);
    googleSatelliteMap.setVisible(false);
    nasaGIBSViirsEarthAtNight2012.setVisible(false);
    googleStandardMapWithTraffic.setVisible(false);
    
    // არჩეული ფენის ჩართვა
    if (e.target.value === 'osm') {
      osmLayer.setVisible(true);
    } else if (e.target.value === 'google') {
      googleStandardMap.setVisible(true);
    } else if (e.target.value === 'satellite') {
      googleSatelliteMap.setVisible(true);
    } else if (e.target.value === 'nasa-night') {
      nasaGIBSViirsEarthAtNight2012.setVisible(true);
    } else if (e.target.value === 'google-traffic') {
      googleStandardMapWithTraffic.setVisible(true);
    }
  });
});