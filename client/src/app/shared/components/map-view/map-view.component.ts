import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import * as L from 'leaflet';

interface City {
  name: string;
  lat: number;
  lng: number;
  zoom: number;
}

interface Incident {
  type: 'emergency' | 'traffic' | 'resolved';
  lat: number;
  lng: number;
  description: string;
  timestamp: string;
}

interface MapStyle {
  id: string;
  name: string;
  url: string;
  attribution: string;
}

@Component({
  selector: 'app-map-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-view.component.html',
  styleUrls: ['./map-view.component.scss']
})
export class MapViewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;
  
  private map?: L.Map;
  private markers: L.Layer[] = [];
  private currentTileLayer?: L.TileLayer;
  
  cities: City[] = [
    { name: 'Global View', lat: 20, lng: 77, zoom: 4 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777, zoom: 12 },
    { name: 'Delhi', lat: 28.7041, lng: 77.1025, zoom: 12 },
    { name: 'Pune', lat: 18.5204, lng: 73.8567, zoom: 12 },
    { name: 'Bangalore', lat: 12.9716, lng: 77.5946, zoom: 12 },
    { name: 'Hyderabad', lat: 17.3850, lng: 78.4867, zoom: 12 }
  ];

  selectedCity: City = this.cities[0];
  isLoading = true;

  mapStyles: MapStyle[] = [
    { 
      id: 'streets', 
      name: 'Street View', 
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '© OpenStreetMap contributors'
    },
    { 
      id: 'satellite', 
      name: 'Satellite', 
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EBP, and the GIS User Community'
    },
    { 
      id: 'dark', 
      name: 'Dark Mode', 
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    },
    { 
      id: 'terrain', 
      name: 'Terrain', 
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
    }
  ];

  selectedStyle: MapStyle = this.mapStyles[2];
  
  mockIncidents: Incident[] = [
    { type: 'emergency', lat: 19.08, lng: 72.88, description: 'Water main burst at Andheri', timestamp: '10 mins ago' },
    { type: 'traffic', lat: 19.07, lng: 72.86, description: 'Heavy congestion on Western Express Highway', timestamp: '25 mins ago' },
    { type: 'resolved', lat: 19.10, lng: 72.85, description: 'Street light repair completed in Juhu', timestamp: '1 hour ago' },
    { type: 'emergency', lat: 28.71, lng: 77.11, description: 'Power outage in Sector 5', timestamp: '5 mins ago' },
    { type: 'traffic', lat: 28.69, lng: 77.09, description: 'Accident reported on Outer Ring Road', timestamp: '15 mins ago' },
    { type: 'emergency', lat: 12.98, lng: 77.60, description: 'Building fire reported in Indiranagar', timestamp: 'Just now' }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initMap();
    }
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap(): void {
    try {
      if (!this.mapContainer) {
        return;
      }
      
      this.map = L.map(this.mapContainer.nativeElement, {
        center: [this.selectedCity.lat, this.selectedCity.lng],
        zoom: this.selectedCity.zoom,
        zoomControl: false 
      });

      this.setMapStyle(this.selectedStyle);

      this.isLoading = false;

      L.control.zoom({
        position: 'bottomright'
      }).addTo(this.map);

      this.updateMarkers();
    } catch (error) {
      this.isLoading = false;
    }
  }

  onCityChange(event: Event): void {
    const cityName = (event.target as HTMLSelectElement).value;
    const city = this.cities.find(c => c.name === cityName);
    if (city && this.map) {
      this.selectedCity = city;
      this.map.flyTo([city.lat, city.lng], city.zoom, {
        duration: 1.5
      });
      this.updateMarkers();
    }
  }

  onStyleChange(styleId: string): void {
    const style = this.mapStyles.find(s => s.id === styleId);
    if (style && this.map) {
      this.selectedStyle = style;
      this.setMapStyle(style);
    }
  }

  private setMapStyle(style: MapStyle): void {
    if (!this.map) return;

    if (this.currentTileLayer) {
      this.map.removeLayer(this.currentTileLayer);
    }

    this.currentTileLayer = L.tileLayer(style.url, {
      maxZoom: 19,
      attribution: style.attribution
    }).addTo(this.map);
  }

  private updateMarkers(): void {
    if (!this.map) return;

    // Clear existing markers
    this.markers.forEach(m => m.remove());
    this.markers = [];

    // Filter incidents based on city (within 1 degree for dummy logic)
    const activeIncidents = this.selectedCity.name === 'Global View' 
      ? this.mockIncidents 
      : this.mockIncidents.filter(inc => 
          Math.abs(inc.lat - this.selectedCity.lat) < 1 && 
          Math.abs(inc.lng - this.selectedCity.lng) < 1
        );

    activeIncidents.forEach(inc => {
      const color = this.getIncidentColor(inc.type);
      
      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div class="marker-container">
            <div class="marker-ripple" style="background-color: ${color}"></div>
            <div class="marker-dot" style="background-color: ${color}"></div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker([inc.lat, inc.lng], { icon: customIcon }).addTo(this.map!);

      const popupContent = `
        <div class="p-2 min-w-[150px]">
          <div class="flex items-center mb-1">
            <span class="w-2 h-2 rounded-full mr-2" style="background-color: ${color}"></span>
            <span class="text-xs font-bold uppercase text-gray-500">${inc.type}</span>
          </div>
          <p class="text-sm font-semibold text-gray-800 mb-1">${inc.description}</p>
          <p class="text-[10px] text-gray-400">${inc.timestamp}</p>
        </div>
      `;

      marker.bindPopup(popupContent);
      this.markers.push(marker as L.Layer);
    });
  }

  private getIncidentColor(type: string): string {
    switch (type) {
      case 'emergency': return '#ef4444'; // red-500
      case 'traffic': return '#f59e0b'; // amber-500
      case 'resolved': return '#10b981'; // emerald-500
      default: return '#3b82f6'; // blue-500
    }
  }
}
