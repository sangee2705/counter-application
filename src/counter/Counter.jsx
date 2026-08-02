import { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="container">
            <h1>Counter Application</h1>

            <h2>{count}</h2>

            <div className="buttons">
                <button onClick={() => setCount(count + 1)}>Increment</button>

                <button
                    onClick={() => {
                        if (count > 0) {
                            setCount(count - 1);
                        }
                    }}
                >
                    Decrement
                </button>

                <button onClick={() => setCount(0)}>Reset</button>
            </div>

            {count === 0 && (
                <p className="message">Minimum limit reached</p>
            )}
        </div>
    );
}

export default Counter;