// Write your code here.
import './index.css'

const BannerCardItem = props => {
  const {bannerCardsItem} = props
  const {headerText, description, className} = bannerCardsItem

  return (
    <li className={`${className} card`}>
      <div>
        <h1 className="title">{headerText}</h1>
        <p className="sub-title">{description}</p>
        <div>
          <button type="button" className="button">
            Show More
          </button>
        </div>
      </div>
    </li>
  )
}

export default BannerCardItem
