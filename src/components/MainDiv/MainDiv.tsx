import styles from "./MainDiv.module.css";


type MainDivProps = {
    children: React.ReactNode;  // children обязателен для обертки
}

export const MainDiv = (props : MainDivProps)=>{
    return (
        <div className={styles.mainDiv}>
            {props.children}
        </div>
    )
}