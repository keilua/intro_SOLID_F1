import { RaceEvent } from '../domain/types';
import { NotifierFactory } from '../notifications/TeamNotifier';
import { HighlightApi } from '../external/F1HighlightAdapter';


export function createOvertakeListener(drivers: any[], highlightApi: HighlightApi) {
    return (event: RaceEvent) => {
        const driver = drivers.find((d: any) => d.id === event.driverId);
        if (driver) {
            NotifierFactory.getNotifier(driver.team).notify(
            driver.team,
            driver.name + ' dépasse ' + event.targetDriverId
            );
        }
        highlightApi.send(event);
    };
}


export function createPitStopListener(drivers: any[]) {
    return (event: RaceEvent) => {
        const driver = drivers.find((d: any) => d.id === event.driverId);
        if (driver) {
            NotifierFactory.getNotifier(driver.team).notify(
                driver.team,
                driver.name + ' rentre au stand au tour ' + event.lapNumber
            );
        }
    };
}


export function createPenaltyListener(drivers: any[], highlightApi: HighlightApi) {
    return (event: RaceEvent) => {
        const driver = drivers.find((d: any) => d.id === event.driverId);
        if (driver) {
            NotifierFactory.getNotifier(driver.team).notify(
                driver.team,
                driver.name + ' reçoit une pénalité: ' + (event.penaltyReason || 'raison inconnue')
            );
        }
        highlightApi.send(event);
    };
}


export function createDnfListener(drivers: any[], highlightApi: HighlightApi) {
    return (event: RaceEvent) => {
        const driver = drivers.find((d: any) => d.id === event.driverId);
        if (driver) {
            NotifierFactory.getNotifier(driver.team).notify(driver.team, driver.name + ' abandonne la course !');
        }
        highlightApi.send(event);
    };
}


export function createLapListener(drivers: any[]) {
    return (event: RaceEvent) => {
        const driver = drivers.find((d: any) => d.id === event.driverId);
        if (driver) {
            console.log('[INFO]', new Date().toISOString(), driver.name + ' termine le tour ' + event.lapNumber);
        }
    };
}