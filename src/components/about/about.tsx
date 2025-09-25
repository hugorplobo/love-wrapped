import { useEffect, useState } from "react";
import classes from "./about.module.css";
import dayjs from "dayjs";
import range from "dayjs-precise-range";
import { motion } from "motion/react";
import couple from "../../assets/couple.jpg";

dayjs.extend(range);

export default function About() {
    const startDate = dayjs("2025-07-05 18:34:00");
    const today = dayjs();

    const [time, setTime] = useState(dayjs.preciseDiff(startDate, today, true));

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prevTime) => {
                const newTime = { ...prevTime, seconds: prevTime.seconds + 1 };

                if (newTime.seconds === 60) {
                    newTime.seconds = 0;
                    newTime.minutes += 1;
                }

                if (newTime.minutes === 60) {
                    newTime.minutes = 0;
                    newTime.hours += 1;
                }

                if (newTime.hours === 24) {
                    newTime.hours = 0;
                    newTime.days += 1;
                }

                if (newTime.days === 30) {
                    newTime.days = 0;
                    newTime.months += 1;
                }

                if (newTime.months === 12) {
                    newTime.months = 0;
                    newTime.years += 1;
                }

                return newTime;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className={classes.couple}>
            <img className={classes["couple-img"]} src={couple} alt="Couple image" />
            <div className={classes.since}>
                <div className={classes.names}>Hugo e Bianca</div>
                <div className={classes.year}>Juntos desde 2025</div>
                <div className={classes.timestamp}>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.years}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.years}
                        </motion.div>
                        <span>anos</span>
                    </div>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.months}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.months}
                        </motion.div>
                        <span>meses</span>
                    </div>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.days}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.days}
                        </motion.div>
                        <span>dias</span>
                    </div>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.hours}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.hours}
                        </motion.div>
                        <span>horas</span>
                    </div>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.minutes}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.minutes}
                        </motion.div>
                        <span>minutos</span>
                    </div>
                    <div className={classes["timestamp-item"]}>
                        <motion.div
                            key={time.seconds}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={classes["timestamp-value"]}
                        >
                            {time.seconds}
                        </motion.div>
                        <span>segundos</span>
                    </div>
                </div>
            </div>
        </div>
    );
}