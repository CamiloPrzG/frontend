import { Link } from 'react-router-dom'
import styles from './Nosotros.module.css'

const AXES = [
    {
        number: '01',
        color: '#c45f52',
        title: 'Cultura y memoria local',
        text: 'Damos espacio a ferias, celebraciones, oficios y expresiones que mantienen viva la identidad de cada localidad.',
    },
    {
        number: '02',
        color: '#b08d3b',
        title: 'Participación comunitaria',
        text: 'Diseñamos una agenda pensada para conectar vecinas, vecinos, organizaciones y municipios en torno a lo que ocurre cerca.',
    },
    {
        number: '03',
        color: '#5a9ca8',
        title: 'Territorio y difusión',
        text: 'Ayudamos a que las actividades rurales tengan visibilidad digital, alcance real y una presentación clara para su comunidad.',
    },
    {
        number: '04',
        color: '#8a7c9b',
        title: 'Educación y aprendizaje',
        text: 'Promovemos iniciativas que abren oportunidades de formación, intercambio de saberes y encuentro entre generaciones.',
    },
    {
        number: '05',
        color: '#6f849a',
        title: 'Bienestar y redes de apoyo',
        text: 'Impulsamos actividades que fortalecen el cuidado, la colaboración y los vínculos que sostienen la vida en comunidad.',
    },
    {
        number: '06',
        color: '#7f907c',
        title: 'Tecnología al servicio del mundo rural',
        text: 'Usamos herramientas simples para que publicar, encontrar y compartir actividades sea más fácil para todas las personas.',
    },
]

const STORY = [
    {
        title: 'Nuestro propósito',
        text: 'AlmaNatura nace para que lo rural no quede al margen. Queremos que cada actividad tenga un lugar visible, cercano y útil para la comunidad.',
    },
    {
        title: 'Cómo trabajamos',
        text: 'Combinamos diseño, difusión y cercanía territorial para construir una agenda que refleje la diversidad de culturas, localidades y ritmos de vida.',
    },
]

const STATS = [
    { value: '100%', label: 'enfocado en territorio' },
    { value: '6', label: 'ejes de acción' },
    { value: '1', label: 'agenda compartida' },
    { value: '∞', label: 'posibilidades de colaboración' },
]

const Nosotros = () => (
    <section className={styles.container}>
        <div className={styles.shell}>
            <span className={styles.sectionKicker}>AlmaNatura · Cultura Rural</span>
            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <h1 className={styles.title}>Impulsamos una agenda cultural rural viva desde el territorio.</h1>
                    <p className={styles.lead}>
                        Fundación AlmaNatura trabaja para visibilizar la vida cultural de las comunidades rurales,
                        facilitar la participación y poner en valor las iniciativas que nacen lejos de los centros urbanos.
                    </p>
                    <div className={styles.heroNote}>
                        <h2 className={styles.heroNoteTitle}>Una mirada inspirada en AlmaNatura</h2>
                        <p>
                            Tomamos como referencia su forma de trabajar: territorio, colaboración, propósito claro y una
                            comunicación cercana que conecta personas, organizaciones e ideas con impacto real.
                        </p>
                    </div>
                </div>

                <aside className={styles.heroPanel}>
                    <h2 className={styles.panelTitle}>Lo que defendemos</h2>
                    <p className={styles.panelText}>
                        Que la cultura rural no sea vista como algo periférico, sino como una fuerza viva que organiza
                        comunidad, identidad y futuro.
                    </p>
                    <div className={styles.panelStats}>
                        {STATS.map((stat) => (
                            <div key={stat.label} className={styles.statCard}>
                                <span className={styles.statValue}>{stat.value}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </aside>
            </header>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Nuestros ejes de trabajo</h2>
                    <p className={styles.sectionDesc}>
                        Nos inspiramos en la lógica de intervención territorial de AlmaNatura, pero la adaptamos a una agenda
                        cultural que prioriza encuentro, visibilidad y participación comunitaria.
                    </p>
                </div>

                <div className={styles.axesGrid}>
                    {AXES.map((axis) => (
                        <article
                            key={axis.number}
                            className={styles.axisCard}
                            style={{
                                '--axis-color': axis.color,
                                '--axis-color-soft': `${axis.color}1a`,
                            }}
                        >
                            <span className={styles.axisIndex}>{axis.number}</span>
                            <h3 className={styles.axisTitle}>{axis.title}</h3>
                            <p className={styles.axisText}>{axis.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Cómo entendemos este proyecto</h2>
                    <p className={styles.sectionDesc}>
                        No somos solo una vitrina de eventos. Queremos ser una herramienta útil para quienes organizan,
                        participan y sostienen la vida cultural de sus localidades.
                    </p>
                </div>

                <div className={styles.storyGrid}>
                    {STORY.map((item) => (
                        <article key={item.title} className={styles.storyCard}>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.ctaBlock}>
                <div className={styles.ctaText}>
                    <h2 className={styles.ctaTitle}>Si tienes una actividad, una comunidad o una idea, este espacio también es tuyo.</h2>
                    <p>
                        Comparte tu evento, haz visible tu territorio y súmate a una agenda que busca mantener viva la cultura rural.
                    </p>
                </div>
                <Link to="/contacto" className={styles.ctaLink}>Hablemos</Link>
            </section>
        </div>
    </section>
)

export default Nosotros
