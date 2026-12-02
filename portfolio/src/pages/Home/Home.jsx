import styles from './Home.module.scss'

const Home = () => {
    return (
        <section className={styles.main_home}>
            <h2 className="hdn">Home</h2>
            <h3 className={styles.heading_msg}>
                <span>Deep Dive.</span>
            </h3>
            <p className={styles.heading_sub_msg}>Clear Context. Complete UI.</p>
            <p className={styles.heading_info_text}>From legacy code to modern UI, now accelerated by AI — I set the context, review every detail, and own the result.</p>
            <h4 className={styles.hero_point}>깊이 파고들어 UX의 맥락을 정리하고, UI 디자인부터 퍼블리싱까지 직접 완성하는 UX 엔지니어</h4>
            <p className={styles.heading_point_text}>오랜 기본기 위에 AI를 도구로 더해, 어떤 환경에서도 흔들리지 않는 구조를 설계하고 책임집니다.</p>
        </section>
    )
}
export default Home
