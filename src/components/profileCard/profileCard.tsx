import styles from "./profileCard.module.css";

type ProfileCardProps = {
    name: string;
    photo?: string;
};
export function ProfileCard({ name, photo }: ProfileCardProps) {
    return (
        <article className={styles.card}>
            {photo && (<img className={styles.photo} src={photo} alt=""/>)}
            <h2>{name}</h2>
        </article>
    );
}