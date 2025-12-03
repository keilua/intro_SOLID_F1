export interface Notifier {
    notify(team: string, message: string): void;
}


export class FerrariNotifier implements Notifier {
    notify(team: string, message: string) {
        console.log('🔥 [Ferrari] ' + message);
    }
}


export class MercedesNotifier implements Notifier {
    notify(team: string, message: string) {
        console.log('⭐ [Mercedes] ' + message);
    }
}


export class DefaultNotifier implements Notifier {
    notify(team: string, message: string) {
        console.log('[Autre équipe]', team, message);
    }
}


export class NotifierFactory {
    static getNotifier(team: string): Notifier {
        if (team === 'Ferrari') return new FerrariNotifier();
        if (team === 'Mercedes') return new MercedesNotifier();
        return new DefaultNotifier();
    }
}