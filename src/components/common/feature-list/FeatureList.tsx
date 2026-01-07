import * as styles from './FeatureList.css'

type FeatureListProps = {
  features: string[]
}

export const FeatureList = ({ features }: FeatureListProps) => {
  return (
    <div className={styles.featureList}>
      <p className={styles.featureText}>
        {features.map((feature, index) => (
          <span key={index}>
            ✅ {feature}
            {index < features.length - 1 && <br />}
          </span>
        ))}
      </p>
    </div>
  )
}
