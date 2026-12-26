import { onMounted, onUnmounted, ref, toValue, watch, type MaybeRefOrGetter } from "vue";
import type { Submission } from "@/Pages/Pengajuan/presentation";

export interface StatusUpdateEvent {
    pengajuan_id: number;
    pengajuan_uuid: string;
    nomor_surat: string | null;
    jenis_surat: string | null;
    old_status: string;
    new_status: string;
    old_status_label: string;
    new_status_label: string;
    catatan_admin: string | null;
    timestamp: string;
}

export function useApplicationRealtime(applicationSource?: MaybeRefOrGetter<Submission | undefined>) {
    const latestUpdate = ref<StatusUpdateEvent | null>(null);
    const isConnected = ref(false);
    const error = ref<string | null>(null);

    let activeChannelName: string | null = null;
    let activeChannel: {
        listen: (event: string, callback: (payload: StatusUpdateEvent) => void) => typeof activeChannel;
        error: (callback: (err: unknown) => void) => typeof activeChannel;
    } | null = null;

    const handleConnected = () => {
        isConnected.value = true;
        error.value = null;
    };

    const handleDisconnected = () => {
        isConnected.value = false;
    };

    const getPusherConnection = () => {
        if (typeof window === "undefined") {
            return undefined;
        }
        return window.Echo?.connector?.pusher?.connection;
    };

    const disconnect = () => {
        if (typeof window === "undefined") {
            return;
        }

        const connection = getPusherConnection();
        if (connection) {
            connection.unbind?.("connected", handleConnected);
            connection.unbind?.("disconnected", handleDisconnected);
        }

        if (activeChannelName && window.Echo?.leave) {
            try {
                window.Echo.leave(activeChannelName);
            } catch (leaveError) {
                console.error("Failed to leave realtime channel:", leaveError);
            }
        }

        activeChannelName = null;
        activeChannel = null;
        isConnected.value = false;
    };

    const connect = (overrideApplication?: Submission) => {
        if (typeof window === "undefined" || !window.Echo?.private) {
            isConnected.value = false;
            error.value = null;
            return;
        }

        const targetApplication = overrideApplication ?? toValue(applicationSource);
        if (!targetApplication?.user_id) {
            return;
        }

        disconnect();

        activeChannelName = `pengajuan.${targetApplication.user_id}`;
        const applicationId = targetApplication.id;

        try {
            activeChannel = window.Echo.private(activeChannelName)
                .listen(".pengajuan.status.changed", (event: StatusUpdateEvent) => {
                    if (event.pengajuan_id === applicationId) {
                        latestUpdate.value = event;
                        isConnected.value = true;
                        error.value = null;
                    }
                })
                .error(() => {
                    error.value = "Koneksi real-time tidak aktif";
                    isConnected.value = false;
                });

            const connection = getPusherConnection();
            if (connection) {
                isConnected.value = connection.state === "connected";
                if (isConnected.value) {
                    error.value = null;
                }
                connection.bind?.("connected", handleConnected);
                connection.bind?.("disconnected", handleDisconnected);
            }
        } catch (connectError) {
            console.error("Failed to initialize realtime channel:", connectError);
            activeChannelName = null;
            activeChannel = null;
            isConnected.value = false;
            error.value = null;
        }
    };

    onMounted(() => {
        connect();
    });

    onUnmounted(() => {
        disconnect();
    });

    watch(
        () => {
            const current = toValue(applicationSource);
            return current ? `${current.id}:${current.user_id ?? ""}` : "";
        },
        (nextKey, previousKey) => {
            if (nextKey && nextKey !== previousKey) {
                connect();
            } else if (!nextKey && previousKey) {
                disconnect();
            }
        },
    );

    return {
        latestUpdate,
        isConnected,
        error,
        connect,
        disconnect,
    };
}
