import PropertyCard from "./PropertyCard.jsx";
import property1 from "../assets/property1.jpg";
import property2 from "../assets/property2.jpg";
import property3 from "../assets/property3.jpg";

const properties = [
  {
    image: property1,
    title: "Manhattan Sky Penthouse",
    location: "Kokapet, Hyderabad",
    price: "\u20B94,850,000",
    tag: "Featured",
  },
  {
    image: property2,
    title: "Oceanfront Beach Villa",
    location: "Auroville, Puducherry",
    price: "\u20B97,200,000",
    tag: "New",
  },
  {
    image: property3,
    title: "Grand Heritage Estate",
    location: "Ooty, Tamil Nadu",
    price: "\u20B93,950,000",
  },
];

const FeaturedProperties = () => {
  return (
    <section id="properties" className="section-properties">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Our Portfolio</p>
          <h2 className="section-title">Featured Properties</h2>
          <div className="section-divider"></div>
          <p className="section-desc">Handpicked luxury residences that define sophisticated living</p>
        </div>

        <div className="properties-grid">
          {properties.map((property) => (
            <PropertyCard key={property.title} {...property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
