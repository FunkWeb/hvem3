import styles from "./profileCard.module.css";
import defaultProfileIcon from "../../assets/icons/defaultProfile.svg";

type ProfileCardProps = {
    name: string;
    photo?: string;
};

export function ProfileCard({ name, photo }: ProfileCardProps) {
   const imageSrc = photo || defaultProfileIcon; 
    return (
        <article className={styles.card}>
            <img className={styles.photo} src={imageSrc} alt=""/>
            <h2>{name}</h2>
        </article>
    );
}