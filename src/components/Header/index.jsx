import styles from './header.module.css'

const name = 'Suneetha'

const Header = () => {
    return (
        <header className={styles.header}>
            <h1 className={styles.pageTitle}>{name}'s react website</h1>
            <h4 className={styles.content}>It's the best website I've built today</h4>
        </header>
    )
}
export default Header