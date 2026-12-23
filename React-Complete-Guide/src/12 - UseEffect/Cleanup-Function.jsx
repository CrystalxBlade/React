import { useEffect, useState } from "react";

function CleanupFunction() {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {

        console.log("Timer started");

        const intervalId = setInterval(() => {
            setSeconds(previousSeconds => previousSeconds + 1);
        }, 1000);

        // Cleanup function
        return () => {
            console.log("Timer stopped");
            clearInterval(intervalId);
        };

    }, []);

    return (
        <div>
            <h2>Cleanup Function</h2>

            <h3>Timer: {seconds} seconds</h3>
        </div>
    );
}

export default CleanupFunction;