import styles from './App.module.css'
import {MainDiv} from './components/MainDiv/MainDiv.tsx';
import {PartOne} from "./Part one/PartOne.tsx";
import {PartTwo} from "./Past Two/PartTwo.tsx";


function App() {


    return (
        <div className={styles.divBig}>
            <MainDiv>
                <PartOne/>
            </MainDiv>

            <MainDiv>
                <PartTwo/>
            </MainDiv>

        </div>
    )
}

export default App
