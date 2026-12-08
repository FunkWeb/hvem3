import styles from "./profileCard.module.css";

type ProfileCardProps = {
    photo?: string;
    name: string;
};
export function ProfileCard({ name }: ProfileCardProps) {
    return (
        <article className={styles.card}>
            <h2>{name}</h2>
        </article>
    );
}