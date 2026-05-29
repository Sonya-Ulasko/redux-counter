import styles from "./Button.module.css"


type ButtonProps = {
    title: string,
    onClick: () => void
}

export const Button = (props: ButtonProps) => {

    const onClickHandler = () => {
        props.onClick() // вызвать функцию, которую передали
    }

    return (
        <>
            <button onClick={onClickHandler}
                    className={styles.button}>
                {props.title}
            </button>
        </>
    )
}