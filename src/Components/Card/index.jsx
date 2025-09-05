import BotaoComprar from "../BotaoComprar"
import styles from './style.module.css'

export default function Card(props) {
    return (
        <div className={styles.card}>
            <section className={styles.sectionImage}>
                <img className={styles.img} src={props.img} alt="Imagem Livro"/>
            </section>
            <section className={styles.sectionText}>
                <h1 className={styles.title}>{props.titulo}</h1>
                <p className={styles.autor}>por {props.autor}</p>
                <p className={styles.paragraph}>
                {props.descricao}
                </p>
                <p className={styles.paragraph}>
                Quantidade de exemplares: {props.qtdExemplares} unidades
                </p>
                <BotaoComprar />
            </section>
        </div>
    )
}
