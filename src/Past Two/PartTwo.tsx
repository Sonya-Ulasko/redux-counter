import {Button} from "../components/Button/Button.tsx";
import {MainDiv} from "../components/MainDiv/MainDiv.tsx";
import {useDispatch, useSelector} from "react-redux";
import {decrement, increment, reset} from "../store/counterSlice.ts";
import type {RootState} from "../store/store.ts";


export const PartTwo = () => {

    const count = useSelector((state: RootState) => state.counterReducer.value)
    const dispatch = useDispatch()

    return (
        <>
            <div>
                {count}
            </div>


            <MainDiv>
                <Button
                    onClick={()=> dispatch(increment())}
                    title={"inc"}/>
                <Button
                    onClick={()=> dispatch(decrement())}
                    title={"dec"}/>
                <Button
                    onClick={()=> dispatch(reset())}
                    title={"res"}/>
            </MainDiv>


        </>
    )
}