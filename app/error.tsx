"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";

export default function ErrorPage() {
  return (
    <div className="page-wrapper">
      <section className="section">
        <div className="container">
          <div className="sermon-error-state">
            <FontAwesomeIcon icon={faExclamationTriangle} />
            <h3>Unable to Load This Page</h3>
            <p>Something went wrong. Please try again later.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
