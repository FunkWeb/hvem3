import styles from "./profileCard.module.css";

type ProfileCardProps = {
    name: string;
    photo?: string;
    jobTitle?: string;
};
export function ProfileCard({ name, photo, jobTitle }: ProfileCardProps) {
    return (
        <article className={styles.card}>
            {photo && (<img className={styles.photo} src={photo} alt=""/>)}
            <h2>{name}</h2>
            {jobTitle && <p className={styles.jobTitle}>{jobTitle}</p>}
        </article>
    );
}