import React, {
    createContext,
    useContext,
    useRef,
    useState,
    useEffect,
    type ReactNode,
} from "react";

type PlayerContextType = {
    track: string | null;
    setTrack: (track: string | null) => void;
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
    audioRef: React.RefObject<HTMLAudioElement | null>;
    currentTime: number;
    duration: number;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [track, setTrack] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.play();
        } else {
            audio.pause();
        }
    }, [isPlaying]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (track) {
            audio.src = track;

        } else {
            audio.pause();
            audio.src = "";
        }
    }, [track]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => setDuration(audio.duration || 0);

        audio.addEventListener("timeupdate", updateTime);
        audio.addEventListener("loadedmetadata", updateDuration);

        return () => {
            audio.removeEventListener("timeupdate", updateTime);
            audio.removeEventListener("loadedmetadata", updateDuration);
        };
    }, []);

    return (
        <PlayerContext.Provider
            value={{ track, setTrack, isPlaying, setIsPlaying, audioRef, currentTime, duration }}
        >
            {children}
            <audio ref={audioRef} loop />
        </PlayerContext.Provider>
    );
}

export function usePlayer(): PlayerContextType {
    const context = useContext(PlayerContext);
    if (!context) {
        throw new Error("usePlayer deve ser usado dentro de um PlayerProvider");
    }
    return context;
}
