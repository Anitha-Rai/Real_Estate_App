import { Link } from "react-router-dom";

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const PropertyCard = ({ image, title, location, price, tag }) => {
  return (
    <Link to="/properties" className="featured-card">
      <div className="featured-card-img-wrap">
        <img src={image} alt={title} loading="lazy" width={640} height={512} />
        {tag && <span className="featured-card-tag">{tag}</span>}
      </div>

      <div className="featured-card-body">
        <div className="featured-card-topline">
          <p className="featured-card-price">{price}</p>
          <span className="featured-card-arrow" aria-label={`View ${title}`}>
            <ArrowIcon />
          </span>
        </div>

        <h3 className="featured-card-title">{title}</h3>

        <div className="featured-card-location">
          <MapPinIcon />
          {location}
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
