import classes from "./stories.module.css";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const allImages = import.meta.glob("/src/assets/**/*", { eager: true, as: "url" });

export default function Stories() {
    const { stories } = useParams();
    const navigate = useNavigate();
    const images = Object.entries(allImages)
        .filter(([path]) => path.includes(`/assets/${stories}/`))
        .map(([_, url]) => url as string)
        .sort();

    const [index, setIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    const DURATION = 5000;

    useEffect(() => {
        let start: number;
        let frame: number;

        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const elapsed = timestamp - start;

            setProgress(Math.min((elapsed / DURATION) * 100, 100));

            if (elapsed >= DURATION) {
                setIndex((prev) => (prev + 1) % images.length);
                start = timestamp;
                setProgress(0);
            }

            frame = requestAnimationFrame(step);
        };

        frame = requestAnimationFrame(step);

        return () => cancelAnimationFrame(frame);
    }, [index]);

    const back = () => {
        navigate(-1);
    }

    return (
        <div className={classes.app}>
            <div className={classes.screen}>
                <div className={classes["top-bar"]}>
                    <div className={classes.progress}>
                        {images.map((_, i) => (
                            <div
                                key={i}
                                className={classes["progress-item"]}
                                style={{ backgroundColor: i < index ? "white" : "rgba(255, 255, 255, .5)" }}
                            >
                                {i === index && (
                                    <motion.div
                                        className={classes["progress-item-inner"]}
                                        style={{ width: progress + "%" }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className={classes.title}>
                        <i className="fa-solid fa-chevron-left" onClick={back}></i>
                        <div>{stories}</div>
                        <i className="fa-solid fa-ellipsis-vertical"></i>
                    </div>
                </div>
                <AnimatePresence>
                    <motion.div
                        key={index}
                        style={{ backgroundImage: `url(${images[index]})` }}
                        className={classes.background}
                        initial={{ x: "100%" }}
                        animate={{ x: "0%" }}
                        exit={{ x: "-100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                </AnimatePresence>
            </div>
        </div>
    );
}