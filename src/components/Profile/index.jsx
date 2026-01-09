import styles from "./Profile.module.css";

const Profile = ({ usuario }) => {
	return (
		<header className={styles.header}>
			<img
				className={styles.avatar}
				src={`https://github.com/${usuario}.png`}
				alt="Avatar logo"
			/>
			<h3 className={styles.name}>{usuario}</h3>
		</header>
	);
};

export default Profile;
