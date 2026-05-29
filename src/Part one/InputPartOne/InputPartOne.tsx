
import styles from './InputPartOne.module.css';
import {type ChangeEvent} from "react";


type InputPartOneType = {
    startValue: number,
    maxValue: number,
    setMaxValue: (maxValue: number)=> void,
    setStartValue: (startValue: number)=> void,
}

export const InputPartOne =(props: InputPartOneType)=> {


    const maxInputHandler = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        props.setMaxValue(Number(e.target.value))
    }


    const startInputHandler = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        props.setStartValue(Number(e.target.value))
    }

    return (
     <div>
            <div className={styles.divOne}>
                <p>max value: </p>
                <input type="number" value={props.maxValue} onChange={maxInputHandler}/>
            </div>

            <div className={styles.divOne}>
                <p>start value: </p>
                <input type="number" value={props.startValue} onChange={startInputHandler}/>
            </div>
     </div>
    )

}