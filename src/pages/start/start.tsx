import { NavLink } from "react-router";
import classes from "./start.module.css";

export default function Start() {
    return (
        <div className={classes.app}>
            <div className={classes["top-bar"]}>
                <div className={classes.close}>
                    <i className="fa-solid fa-close"></i>
                </div>
                <div className={classes.wrapped}>Wrapped</div>
            </div>
            <div className={classes.screen}>
                <div className={classes.title}>Hugo preparou um <span>presente</span> especial!</div>
                <div className={classes.description}>
                    Um momento único feito com carinho para celebrar a jornada de vocês
                </div>
                <NavLink to="/dashboard" viewTransition>
                    <button className={classes.show}>Ver Presente</button>
                </NavLink>
            </div>
        </div>
    );
}