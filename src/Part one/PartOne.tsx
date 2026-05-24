import {Button} from "../components/Button/Button.tsx";
import {MainDiv} from "../components/MainDiv/MainDiv.tsx";
import {useDispatch} from "react-redux";
import {setValues} from "../store/counterSlice.ts";
import {InputPartOne} from "./InputPartOne/InputPartOne.tsx";
import {useState} from "react";



export const PartOne = () => {


    const dispatch = useDispatch()

    const [startValue, setStartValue] = useState<number>(0)
    const [maxValue, setMaxValue] = useState<number>(0)

    const handleSetClick = (startValue: number, maxValue: number) => {
       if (startValue <= maxValue) {
           dispatch(setValues({ startValue: startValue, maxValue: maxValue }))
       }
    }

    return (
        <>
            <div>
                <MainDiv>

                   <InputPartOne
                       maxValue={maxValue}
                       startValue={startValue}
                       setMaxValue={setMaxValue}
                       setStartValue={setStartValue}
                   />

                </MainDiv>


                <MainDiv>

                    <Button
                        onClick={()=> handleSetClick(startValue, maxValue)}
                        title={"set"}/>

                </MainDiv>


            </div>
        </>
    )
}