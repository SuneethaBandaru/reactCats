import styles from "./article.module.css";
import CatImage from "../../assets/cat.jpg";

const Article = () => {
  return (
    <div className={styles.article}>
      <h3 className={styles.title}>Article</h3>
      <img src={CatImage} alt="A cute cat" height="auto" width="100%"/>
      <p className={styles.content}>
        Article content goes here, and I hope this line is long enough!
      </p>
    </div>
  );
};
export default Article;
