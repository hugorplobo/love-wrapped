import classes from "./player.module.css";
import cover from "../../assets/cover.png";
import { useEffect } from "react";
import { usePlayer } from "./playerContext";

export default function Player() {
    const { setTrack, setIsPlaying, isPlaying, currentTime, duration } = usePlayer();

    useEffect(() => {
        setTrack("/song.mp3");
    }, []);

    return (
        <div className={classes.player}>
            <div className={classes["top-bar"]}>
                <div className={classes.playlist}>
                    <div className={classes["playing-from"]}>TOCANDO DA PLAYLIST</div>
                    <div className={classes["playlist-name"]}>hugo & bianca</div>
                </div>
                <div className={classes.options}>...</div>
            </div>
            <img className={classes.cover} src={cover} alt="Album cover" />
            <div className={classes.info}>
                <div>
                    <div className={classes.song}>
                        <span>o amor habita os mais inconcebíveis dos lugares</span>
                        <span>o amor habita os mais inconcebíveis dos lugares</span>
                    </div>
                    <div className={classes.singer}>ANAVITÓRIA</div> 
                </div>
                <div className={classes.saved}>
                    <i className="fa-solid fa-check"></i>
                </div>
            </div>
            <div className={classes.progress} style={{ background: `linear-gradient(to right, white 0 ${percent(duration, currentTime)}%, rgba(255, 255, 255, 0.2) ${percent(duration, currentTime)}%)` }}>
                <div className={classes.seek} style={{ left: `${percent(duration, currentTime)}%` }}></div>
            </div>
            <div className={classes.pos}>
                <div>{formatTime(currentTime)}</div>
                <div>{formatTime(duration)}</div>
            </div>
            <div className={classes.controls}>
                <i className="fa-solid fa-shuffle"></i>
                <div className={classes.flow}>
                    <i className="fa-solid fa-backward-step"></i>
                    <div className={classes.play} onClick={() => setIsPlaying(!isPlaying)}>
                        <i
                            className={"fa-solid " + (isPlaying ? "fa-pause" : "fa-play")}
                            style={{ marginLeft: isPlaying ? "0px" : "5px" }}
                        />
                    </div>
                    <i className="fa-solid fa-forward-step"></i>
                </div>
                <i className="fa-solid fa-repeat"></i>
            </div>
        </div>
    );
}

function formatTime(seconds: number): string {
  if (isNaN(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${secs}`;
}

function percent(max: number, curr: number): number {
    return Math.min(curr / max * 100, 99);
}