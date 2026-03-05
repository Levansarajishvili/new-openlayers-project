import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import {Style, Icon} from 'ol/style';
import Overlay from 'ol/Overlay';
import {fromLonLat} from 'ol/proj';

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

// CyclOSM ფენა (ველოსიპედის ბილიკების რუკა)
const cyclOSM = new TileLayer({
  source: new XYZ({
    url: 'https://{a-c}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png',
    attributions: '<a href="https://github.com/cyclosm/cyclosm-cartocss-style/releases" title="CyclOSM - Open Bicycle render">CyclOSM</a> | Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 20
  }),
  visible: false
});

// მარკერების შექმნა
const cities = [
  { name: 'თბილისი', coords: [44.8271, 41.7151], description: 'საქართველოს დედაქალაქი' },
  { name: 'თელავი', coords: [45.4733, 41.9189], description: 'კახეთის რეგიონის ცენტრი' },
  { name: 'ბათუმი', coords: [41.6168, 41.6168], description: 'აჭარის დედაქალაქი' },
  { name: 'ქუთაისი', coords: [42.6989, 42.2679], description: 'იმერეთის რეგიონის ცენტრი' },
  { name: 'ბაკურიანი', coords: [43.5322, 41.7503], description: 'მთისწინა კურორტი' },
  { name: 'გუდაური', coords: [44.4708, 42.4786], description: 'სათხილამურო კურორტი' }
];

// მარკერების სტილი
const markerStyle = new Style({
  image: new Icon({
    anchor: [0.5, 1],
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="green" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
    scale: 1
  })
});

// ყველა მარკერის Feature-ების შექმნა
const markerFeatures = cities.map(city => {
  const feature = new Feature({
    geometry: new Point(fromLonLat(city.coords)),
    name: city.name,
    description: city.description
  });
  feature.setStyle(markerStyle);
  return feature;
});

// ვექტორული ფენა მარკერებისთვის
const markersLayer = new VectorLayer({
  source: new VectorSource({
    features: markerFeatures
  })
});

const map = new Map({
  target: 'map',
  layers: [osmLayer, googleStandardMap, googleSatelliteMap, nasaGIBSViirsEarthAtNight2012, googleStandardMapWithTraffic, cyclOSM, markersLayer],
  view: new View({
    center: fromLonLat([43.5, 42.0]),
    zoom: 7,
    maxZoom: 25,
    minZoom: 5,
  })
});

// Popup-ის შექმნა
const popupContainer = document.createElement('div');
popupContainer.className = 'ol-popup';
popupContainer.innerHTML = `
  <a href="#" class="ol-popup-closer"></a>
  <div class="ol-popup-content"></div>
`;
document.body.appendChild(popupContainer);

const popupCloser = popupContainer.querySelector('.ol-popup-closer');
const popupContent = popupContainer.querySelector('.ol-popup-content');

const overlay = new Overlay({
  element: popupContainer,
  autoPan: {
    animation: {
      duration: 250
    }
  }
});

map.addOverlay(overlay);

// Popup-ის დახურვა
popupCloser.onclick = function() {
  overlay.setPosition(undefined);
  popupCloser.blur();
  return false;
};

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
  <div class="layer-item">
    <label>
      <input type="radio" name="base-layer" value="cyclosm">
      CyclOSM (ველოსიპედი)
    </label>
  </div>
  <div class="layer-item" style="border-top: 1px solid #ddd; margin-top: 10px; padding-top: 10px;">
    <label>
      <input type="checkbox" id="markers-toggle" checked>
      მარკერები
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
    cyclOSM.setVisible(false);
    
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
    } else if (e.target.value === 'cyclosm') {
      cyclOSM.setVisible(true);
    }
  });
});

// მარკერების ჩართვა/გამორთვა
document.getElementById('markers-toggle').addEventListener('change', (e) => {
  markersLayer.setVisible(e.target.checked);
});

// მარკერზე კლიკისას popup-ის გახსნა
map.on('click', (evt) => {
  const feature = map.forEachFeatureAtPixel(evt.pixel, (feature) => feature);
  if (feature && feature.get('name')) {
    const coordinate = evt.coordinate;
    popupContent.innerHTML = `
      <div style="font-family: Arial, sans-serif;">
        <strong style="font-size: 16px; color: #2c3e50;">${feature.get('name')}</strong>
        <p style="margin: 5px 0 0 0; color: #7f8c8d;">${feature.get('description')}</p>
      </div>
    `;
    overlay.setPosition(coordinate);
  } else {
    overlay.setPosition(undefined);
  }
});

// კურსორის შეცვლა მარკერზე
map.on('pointermove', (evt) => {
  const pixel = map.getEventPixel(evt.originalEvent);
  const hit = map.hasFeatureAtPixel(pixel);
  map.getTarget().style.cursor = hit ? 'pointer' : '';
});