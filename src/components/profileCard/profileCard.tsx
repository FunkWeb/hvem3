import styles from "./profileCard.module.css";
import defaultProfileIcon from "../../assets/icons/defaultProfile.svg";

type ProfileCardProps = {
    name: string;
    photo?: string;
    jobTitle?: string;
};

export function ProfileCard({ name, photo, jobTitle }: ProfileCardProps) {
   const imageSrc = photo || defaultProfileIcon; 
    return (
        <article className={styles.card}>
            <img className={styles.photo} src={imageSrc} alt=""/>
            <h2>{name}</h2>
            {jobTitle && <p className={styles.jobTitle}>{jobTitle}</p>}
        </article>
    );
}