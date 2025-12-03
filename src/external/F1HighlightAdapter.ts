import { ExternalF1HighlightApi } from './ExternalF1HighlightApi';
import { RaceEvent } from '../domain/types';


export interface HighlightApi {
    send(event: RaceEvent): void;
}


export class F1HighlightAdapter implements HighlightApi {
    private api: ExternalF1HighlightApi;
    constructor(api: ExternalF1HighlightApi) {
        this.api = api;
    }
    send(event: RaceEvent) {
        const payload = JSON.stringify({
            type: event.type,
            raceId: event.raceId,
            driverId: event.driverId,
            lap: event.lapNumber,
            reason: event.penaltyReason,
            target: event.targetDriverId,
        });
        this.api.sendHighlight(payload);
    }
}