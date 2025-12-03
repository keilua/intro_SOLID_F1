import { Driver, Race, RaceEvent } from './domain/types';
import { ExternalF1HighlightApi } from './external/ExternalF1HighlightApi';
import { F1HighlightAdapter } from './external/F1HighlightAdapter';
import { EventBus } from './events/EventBus';
import {createOvertakeListener, createPitStopListener, createPenaltyListener, createDnfListener, createLapListener,} from './listeners/StandardListeners';


const drivers: Driver[] = [
    { id: 'leclerc', name: 'Charles Leclerc', team: 'Ferrari' },
    { id: 'sainz', name: 'Carlos Sainz', team: 'Ferrari' },
    { id: 'hamilton', name: 'Lewis Hamilton', team: 'Mercedes' },
    { id: 'russell', name: 'George Russell', team: 'Mercedes' },
];


const race: Race = { id: 'monaco-2025', name: 'Grand Prix de Monaco 2025', circuit: 'Monaco', totalLaps: 5 };


const externalApi = new ExternalF1HighlightApi();
const highlightAdapter = new F1HighlightAdapter(externalApi);
const bus = new EventBus();


bus.on('overtake', createOvertakeListener(drivers, highlightAdapter));
bus.on('pitStop', createPitStopListener(drivers));
bus.on('penalty', createPenaltyListener(drivers, highlightAdapter));
bus.on('dnf', createDnfListener(drivers, highlightAdapter));
bus.on('lapCompleted', createLapListener(drivers));


const events: RaceEvent[] = [];
let overtakesCount = 0;
let pitStopsCount = 0;
let penaltiesCount = 0;
let dnfCount = 0;


function registerEvent(event: RaceEvent) {
    events.push(event);
    console.log('[INFO]', new Date().toISOString(), 'Event registered: ' + JSON.stringify(event));
    if (event.type === 'overtake') overtakesCount++;
    if (event.type === 'pitStop') pitStopsCount++;
    if (event.type === 'penalty') penaltiesCount++;
    if (event.type === 'dnf') dnfCount++;
    bus.emit(event);
}


function printStats() {
    console.log('=== STATS COURSE ===');
    console.log('Nombre de tours simulés:', race.totalLaps);
    console.log('Nombre total d\'événements:', events.length);
    console.log('Dépassements:', overtakesCount);
    console.log('Passages aux stands:', pitStopsCount);
    console.log('Pénalités:', penaltiesCount);
    console.log('Abandons:', dnfCount);
    console.log('=== EVENTS RAW ===');
    for (const e of events) console.log(e.id, e.type, e.driverId, e.lapNumber || '-');
}


function simulateRace() {
    console.log('[INFO]', new Date().toISOString(), 'Début de la course ' + race.name);
    for (let lap = 1; lap <= race.totalLaps; lap++) {
        console.log('[INFO]', new Date().toISOString(), '=== Tour ' + lap + ' ===');
        for (const driver of drivers) {
            registerEvent({ id: 'lap-' + lap + '-' + driver.id, raceId: race.id, type: 'lapCompleted', driverId: driver.id, lapNumber: lap });
        }
        if (lap === 2)
            registerEvent({ id: 'ov-1', raceId: race.id, type: 'overtake', driverId: 'leclerc', targetDriverId: 'hamilton', lapNumber: lap });
        if (lap === 3) 
            registerEvent({ id: 'pit-1', raceId: race.id, type: 'pitStop', driverId: 'sainz', lapNumber: lap });
        if (lap === 4)
            registerEvent({ id: 'pen-1', raceId: race.id, type: 'penalty', driverId: 'hamilton', penaltyReason: 'Track limits', lapNumber: lap });
        if (lap === 5) 
            registerEvent({ id: 'dnf-1', raceId: race.id, type: 'dnf', driverId: 'russell', lapNumber: lap });
    }
    console.log('[INFO]', new Date().toISOString(), 'Fin de la course ' + race.name);
    printStats();
}


simulateRace();