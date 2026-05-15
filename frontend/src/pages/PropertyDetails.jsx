import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/PropertyList.css";
import "../styles/PropertyDetails.css";
import PayNow from "../components/PayNow";
import propertyFallback from "../assets/property1.jpg";

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [busyActions, setBusyActions] = useState({});
  const [loadError, setLoadError] = useState(false);
  const [reportReason, setReportReason] = useState("FRAUD");
  const [reportDescription, setReportDescription] = useState("");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    let ignore = false;

    const loadProperty = async () => {
      try {
        const propertyResponse = await fetch(`http://localhost:8080/properties/${id}`);

        if (!propertyResponse.ok) {
          throw new Error("Property load failed");
        }

        const propertyData = await propertyResponse.json();

        if (ignore) return;

        setProperty(propertyData);
        setLoadError(false);
      } catch {
        if (!ignore) {
          setLoadError(true);
          setProperty(null);
        }
      }
    };

    loadProperty();

    return () => {
      ignore = true;
    };
  }, [id]);

  const formatPrice = (price) => {
    const amount = Number(price);

    return Number.isFinite(amount) ? amount.toLocaleString("en-IN") : "0";
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = propertyFallback;
  };

  const setActionBusy = (key, value) => {
    setBusyActions((current) => {
      const next = { ...current };

      if (value) {
        next[key] = true;
      } else {
        delete next[key];
      }

      return next;
    });
  };

  const handleReportProperty = async () => {
    if (!userId) {
      alert("Please login before reporting a property.");
      return;
    }

    if (!property?.id) {
      return;
    }

    setActionBusy("report", true);

    try {
      await axios.post("http://localhost:8080/reports", {
        userId: Number(userId),
        propertyId: property.id,
        reason: reportReason,
        description: reportDescription.trim(),
      });

      setReportDescription("");
      alert("Property reported successfully. Admin has been notified.");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Could not submit the report. Please try again.";
      alert(message);
    } finally {
      setActionBusy("report", false);
    }
  };

  if (loadError) {
    return (
      <div className="property-page loading-page">
        <h1 className="property-title">Unavailable</h1>
        <p className="empty-state">We could not load this property right now.</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="property-page loading-page">
        <h1 className="property-title">Loading</h1>
        <p className="empty-state">Loading property details...</p>
      </div>
    );
  }

  return (
    <div className="property-page details-page">
      <div className="detail-shell">
        <div className="detail-image-panel">
          <div className="detail-image">
            <img
              src={property.imageUrl || propertyFallback}
              alt={property.title}
              onError={handleImageError}
            />
          </div>
        </div>

        <div className="detail-content">
          <div className="detail-header">
            <h1 className="detail-name">{property.title}</h1>
            <p className="detail-location-text">{property.location || "Location unavailable"}</p>
          </div>

          <p className="detail-price">
            <span className="rupee" aria-hidden="true">&#8377;</span>
            {formatPrice(property.price)}
          </p>

          <div className="detail-description">
            <h2>Description</h2>
            <p>{property.description || "No description available."}</p>
          </div>

          <div className="detail-meta">
            <div className="detail-meta-card">
              <span>Type</span>
              <strong>{property.type || "Not set"}</strong>
            </div>
            <div className="detail-meta-card">
              <span>Status</span>
              <strong>{property.status || "Pending"}</strong>
            </div>
          </div>

          <div className="detail-actions">
            <div className="detail-primary-actions">
              <Link to="/properties" className="detail-action-btn detail-back-btn">
                Back
              </Link>
              <PayNow propertyId={property.id} className="detail-action-btn detail-pay-btn" />
            </div>

            <div className="detail-secondary-actions">
              <div className="detail-report-panel">
                <div className="detail-report-fields">
                  <select
                    className="detail-report-select"
                    value={reportReason}
                    onChange={(event) => setReportReason(event.target.value)}
                  >
                    <option value="FAKE">Fake Listing</option>
                    <option value="FRAUD">Fraud</option>
                    <option value="ABUSE">Abuse</option>
                  </select>

                  <textarea
                    className="detail-report-input"
                    rows="3"
                    value={reportDescription}
                    onChange={(event) => setReportDescription(event.target.value)}
                    placeholder="Add a short note for admin"
                  />
                </div>

                <button
                  type="button"
                  className="detail-action-btn detail-report-btn"
                  onClick={handleReportProperty}
                  disabled={busyActions.report}
                >
                  {busyActions.report ? "Reporting..." : "Report Property"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;
