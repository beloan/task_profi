export interface NotificationEvent {
    eventId: string;
    type: string;
    payload: Record<string, unknown>;
    timestamp: string;
}
