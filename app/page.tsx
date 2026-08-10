
import styles from "@/app/style/homepage.module.css"
import Amazonsim from "@/app/components/Amazonsim";

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      <Amazonsim />
    </main>
  );
}
