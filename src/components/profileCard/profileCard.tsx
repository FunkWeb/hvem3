import styles from "./profileCard.module.css";
import defaultProfileIcon from "../../assets/icons/defaultProfile.svg";
import { useState } from "react";

type ProfileCardProps = {
    name: string;
    photo?: string;
    jobTitle?: string;
};

export function ProfileCard({ name, photo, jobTitle }: ProfileCardProps) {
    const [hasImageError, setHasImageError] = useState(false);
    const imageSrc = !photo || hasImageError ? defaultProfileIcon : photo; 

    return (
        <article className={styles.card}>
            <img className={styles.photo} src={imageSrc} alt="" onError={() => setHasImageError(true)}/>
            <h2>{name}</h2>
            {jobTitle && <p className={styles.jobTitle}>{jobTitle}</p>}
        </article>
    );
}