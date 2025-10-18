import React, { useState } from 'react';

const Calculator = () => {
    const [display, setDisplay] = useState('0');
    const [previousValue, setPreviousValue] = useState(null);
    const [operation, setOperation] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    const handleNumber = (num) => {
        if (waitingForOperand) {
            setDisplay(String(num));
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? String(num) : display + num);
        }
    };

    const handleDecimal = () => {
        if (waitingForOperand) {
            setDisplay('0.');
            setWaitingForOperand(false);
        } else if (display.indexOf('.') === -1) {
            setDisplay(display + '.');
        }
    };

    const handleOperation = (nextOperation) => {
        const inputValue = parseFloat(display);

        if (previousValue === null) {
            setPreviousValue(inputValue);
        } else if (operation) {
            const currentValue = previousValue || 0;
            const newValue = calculate(currentValue, inputValue, operation);

            setDisplay(String(newValue));
            setPreviousValue(newValue);
        }

        setWaitingForOperand(true);
        setOperation(nextOperation);
    };

    const calculate = (firstValue, secondValue, operation) => {
        switch (operation) {
            case '+':
                return firstValue + secondValue;
            case '-':
                return firstValue - secondValue;
            case '*':
                return firstValue * secondValue;
            case '/':
                return firstValue / secondValue;
            default:
                return secondValue;
        }
    };

    const handleEquals = () => {
        const inputValue = parseFloat(display);

        if (previousValue !== null && operation) {
            const newValue = calculate(previousValue, inputValue, operation);
            setDisplay(String(newValue));
            setPreviousValue(null);
            setOperation(null);
            setWaitingForOperand(true);
        }
    };

    const handleClear = () => {
        setDisplay('0');
        setPreviousValue(null);
        setOperation(null);
        setWaitingForOperand(false);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 p-8">
            <div
                className="w-full max-w-md p-11 rounded-3xl"
                style={{
                    background: '#dde1e7',
                    boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                }}
            >
                {/* Display */}
                <div className="mb-10">
                    <input
                        type="text"
                        value={display}
                        readOnly
                        className="w-full h-24 rounded-xl border-0 text-gray-600 text-4xl px-7 text-right"
                        style={{
                            background: '#dde1e7',
                            boxShadow: 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)'
                        }}
                    />
                </div>

                {/* Buttons */}
                <div className="space-y-7">
                    <div className="flex justify-between">
                        {[1, 2, 3].map(num => (
                            <button
                                key={num}
                                onClick={() => handleNumber(num)}
                                className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all active:shadow-inner"
                                style={{
                                    background: '#dde1e7',
                                    boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                                }}
                                onMouseDown={(e) => {
                                    e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                                onMouseUp={(e) => {
                                    e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                            >
                                {num}
                            </button>
                        ))}
                        <button
                            onClick={() => handleOperation('+')}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            +
                        </button>
                    </div>

                    <div className="flex justify-between">
                        {[4, 5, 6].map(num => (
                            <button
                                key={num}
                                onClick={() => handleNumber(num)}
                                className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                                style={{
                                    background: '#dde1e7',
                                    boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                                }}
                                onMouseDown={(e) => {
                                    e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                                onMouseUp={(e) => {
                                    e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                            >
                                {num}
                            </button>
                        ))}
                        <button
                            onClick={() => handleOperation('-')}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            -
                        </button>
                    </div>

                    <div className="flex justify-between">
                        {[7, 8, 9].map(num => (
                            <button
                                key={num}
                                onClick={() => handleNumber(num)}
                                className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                                style={{
                                    background: '#dde1e7',
                                    boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                                }}
                                onMouseDown={(e) => {
                                    e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                                onMouseUp={(e) => {
                                    e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                                }}
                            >
                                {num}
                            </button>
                        ))}
                        <button
                            onClick={() => handleOperation('*')}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            ×
                        </button>
                    </div>

                    <div className="flex justify-between">
                        <button
                            onClick={handleDecimal}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            .
                        </button>
                        <button
                            onClick={() => handleNumber(0)}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            0
                        </button>
                        <button
                            onClick={handleClear}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            C
                        </button>
                        <button
                            onClick={() => handleOperation('/')}
                            className="h-20 w-20 rounded-full text-2xl text-gray-600 transition-all"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            ÷
                        </button>
                    </div>

                    <div className="flex flex-col">
                        <button
                            onClick={handleEquals}
                            className="h-20 rounded-full text-2xl text-gray-600 transition-all px-16"
                            style={{
                                background: '#dde1e7',
                                boxShadow: '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)'
                            }}
                            onMouseDown={(e) => {
                                e.currentTarget.style.boxShadow = 'inset -5px -5px 9px rgba(255,255,255,0.45), inset 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                            onMouseUp={(e) => {
                                e.currentTarget.style.boxShadow = '-5px -5px 9px rgba(255,255,255,0.45), 5px 5px 9px rgba(94,104,121,0.3)';
                            }}
                        >
                            =
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calculator;