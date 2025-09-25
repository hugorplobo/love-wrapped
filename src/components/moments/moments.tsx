import { Link, NavLink } from "react-router";
import classes from "./moments.module.css";

export default function Moments() {
    return (
        <div className={classes.memories}>
            <div>Relembre momentos</div>
            <div className={classes.stories}>
                <Link to="/stories/dates">
                    <div className={classes.dates}><span>dates</span></div>
                </Link>
                <NavLink to="/stories/random">
                    <div className={classes.random}><span>#random</span></div>
                </NavLink>
                <NavLink to="/stories/trips">
                    <div className={classes.trips}><span>viagens</span></div>
                </NavLink>
            </div>
        </div>
    )
}