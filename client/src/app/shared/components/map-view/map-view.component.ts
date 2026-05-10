import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild, PLATFORM_ID, Inject, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import * as L from 'leaflet';
import { ReportService, Issue } from '../../../core/services/report.service';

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
    { name: 'Global View', lat: 20, lng: 77, zoom: 4 }
  ];

  selectedCity: City = this.cities[0];
  isLoading = true;
  currentLayer: string = 'Civic';
  currentCity: string = 'Global View';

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
  
  liveIncidents: Issue[] = [];
  selectedIssue: Issue | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef,
    private reportService: ReportService
  ) {}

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
      if (!this.mapContainer || this.map) {
        return;
      }
      
      this.map = L.map(this.mapContainer.nativeElement, {
        center: [this.selectedCity.lat, this.selectedCity.lng],
        zoom: this.selectedCity.zoom,
        zoomControl: false 
      });

      this.setMapStyle(this.selectedStyle);

      L.control.zoom({
        position: 'bottomright'
      }).addTo(this.map);

      // Fetch live data instead of immediate update
      this.loadLiveIncidents();

      // Ensure loading state is cleared and map is resized
      setTimeout(() => {
        this.isLoading = false;
        if (this.map) {
          this.map.invalidateSize();
        }
        this.cdr.detectChanges();
      }, 300);

    } catch (error) {
      console.error('Map Init Error:', error);
      this.isLoading = false;
    }
  }

  private loadLiveIncidents() {
    this.reportService.getAllReports().subscribe({
      next: async (issues) => {
        // Filter out issues that don't have valid locations
        this.liveIncidents = issues.filter(i => i.location && i.location.lat && i.location.lng);
        
        // Dynamically build cities based on live issues
        const uniqueCities = new Map<string, City>();
        uniqueCities.set('Global View', { name: 'Global View', lat: 20, lng: 77, zoom: 4 });

        for (const inc of this.liveIncidents) {
           let found = false;
           for (const city of uniqueCities.values()) {
              if (city.name !== 'Global View') {
                 const dLat = Math.abs(city.lat - inc.location!.lat);
                 const dLng = Math.abs(city.lng - inc.location!.lng);
                 if (dLat < 0.5 && dLng < 0.5) {
                    found = true;
                    break;
                 }
              }
           }
           if (!found) {
              try {
                // Reverse geocode to get the real city name automatically
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${inc.location!.lat}&lon=${inc.location!.lng}`);
                const data = await res.json();
                const cityName = data.address?.city || data.address?.town || data.address?.state_district || 'Unknown Region';
                if (cityName && !uniqueCities.has(cityName)) {
                   uniqueCities.set(cityName, {
                      name: cityName,
                      lat: inc.location!.lat,
                      lng: inc.location!.lng,
                      zoom: 12
                   });
                }
              } catch (e) {
                console.error('Reverse geocoding error', e);
              }
           }
        }
        
        this.cities = Array.from(uniqueCities.values());
        
        // If current selected city is not in the new list, reset to Global View
        if (!this.cities.find(c => c.name === this.selectedCity.name)) {
           this.selectedCity = this.cities[0];
           this.currentCity = this.selectedCity.name;
           if (this.map) {
             this.map.flyTo([this.selectedCity.lat, this.selectedCity.lng], this.selectedCity.zoom);
           }
        }

        this.updateMarkers();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load incidents', err);
      }
    });
  }

  getSelectedCity(): City {
    return this.selectedCity;
  }

  onCityChange(event: Event): void {
    const cityName = (event.target as HTMLSelectElement).value;
    const city = this.cities.find(c => c.name === cityName);
    if (city && this.map) {
      this.selectedCity = city;
      this.currentCity = city.name;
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
      ? this.liveIncidents 
      : this.liveIncidents.filter(inc => 
          inc.location && 
          Math.abs(inc.location.lat - this.selectedCity.lat) < 1 && 
          Math.abs(inc.location.lng - this.selectedCity.lng) < 1
        );

    activeIncidents.forEach(inc => {
      const color = this.getIncidentColor(inc.category);
      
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

      const marker = L.marker([inc.location!.lat, inc.location!.lng], { icon: customIcon }).addTo(this.map!);

      marker.on('click', () => {
        this.selectedIssue = inc;
        this.cdr.detectChanges();
        // Slightly pan to the marker so it's not hidden by the side panel
        this.map?.setView([inc.location!.lat, inc.location!.lng], this.map.getZoom(), {
          animate: true,
          duration: 0.5
        });
      });

      this.markers.push(marker as L.Layer);
    });
  }

  closeIssueCard() {
    this.selectedIssue = null;
    this.cdr.detectChanges();
  }

  private getIncidentColor(category: string): string {
    switch (category) {
      case 'Infrastructure': return '#ef4444'; // red-500
      case 'Utilities': return '#3b82f6'; // blue-500
      case 'Sanitation': return '#10b981'; // emerald-500
      case 'Public Safety': return '#f59e0b'; // amber-500
      case 'Green Spaces': return '#84cc16'; // lime-500
      default: return '#8b5cf6'; // violet-500
    }
  }
}
