export type Driver = {
    id: string;
    name: string;
    team: string;
};


export type Race = {
    id: string;
    name: string;
    circuit: string;
    totalLaps: number;
};


export type EventType = "lapCompleted" | "pitStop" | "overtake" | "penalty" | "dnf";


export type RaceEvent = {
    id: string;
    raceId: string;
    type: EventType;
    driverId: string;
    lapNumber?: number;
    targetDriverId?: string;
    penaltyReason?: string;
};