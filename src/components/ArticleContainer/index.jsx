import Article from "../Article";
import styles from './article-container.module.css'

const ArticleContainer = () => {
  return (
    <div className={styles.articleContainer}>
      <Article />
      <Article />
      <Article />
      <Article />
    </div>
  );
};

export default ArticleContainer;
