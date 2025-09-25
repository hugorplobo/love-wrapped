import About from "../../components/about/about";
import Message from "../../components/message/message";
import Moments from "../../components/moments/moments";
import Player from "../../components/player/player";
import classes from "./dashboard.module.css";

export default function Dashboard() { 
    return (
        <div className={classes.app}>
            <div className={classes.screen}>
                <Player />
                <About />
                <Message />
                <Moments />
            </div>
        </div>
    );
}