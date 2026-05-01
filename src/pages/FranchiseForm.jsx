import React, { useState, useEffect } from "react";

import "./FranchiseForm.css";


// ✅ Reusable hook for screen size detection
function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    listener(); // run once on mount
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

function FranchiseForm() {
  const [step, setStep] = useState(1);
  const isMobile = useMediaQuery("(max-width: 768px)"); // adjust breakpoint as per design

  const nextStep = () => {
    if (step < steps.length) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const steps = [
    { label: "Personal", width: 5 },
    { label: "Education", width: 17 },
    { label: "Occupation", width: 20 },
    { label: "Financials", width: 21 },
    { label: "General", width: 19 },
    { label: "Submit", width: 19 },
  ];

  const svg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="#e3e3e3"
    >
      <path d="M400-304 240-464l56-56 104 104 264-264 56 56-320 320Z" />
    </svg>
  );

  return (
    <>

    
     <section className='contact-banner-section'>
                <div className="contact-banner-container">
                    <img
                        src="/tp pg banners 1920x600 franchise.jpg"
                        alt="Contact Taco Pros"
                        className="contact-banner-img"
                    />
                    {/* <div className="contact-banner-overlay">
                        <h1>Franchise</h1>
                    </div> */}
                </div>
            </section>

           
      <div className='Heading-main'>
                 <h1>WE ARE HIRING</h1>
            </div>


      <div className="container bhjk my-5">
        {/* Step Progress */}
        <div className="progress position-relative" style={{ height: "6px" }}>
          <div
            className="progress-bar bg-primary"
            role="progressbar"
            style={{
              width: `${steps
                .slice(0, step)
                .reduce((acc, s) => acc + s.width, 0)}%`,
            }}
          />
        </div>

        {/* Step Circles */}
        <div
          className="d-flex justify-content-between position-relative ProGress"
          
        >
          {steps.map((s, i) => {
            let circleClass = "circle";
            if (i + 1 < step) circleClass += " completed";
            else if (i + 1 === step) circleClass += " active";

            return (
              <div key={i} className="text-center">
                <div className={circleClass}>
                  

                  <span className="">
                    {i + 1 < step ? svg : i + 1}
                  </span>
                </div>
                <small
                  className={
                    i + 1 <= step ? "fw-bold text-primary mnone" : "text-muted mnone"
                  }
                >
                  {s.label}
                </small>
              </div>
            );
          })}
        </div>

        {/* Step Forms */}
        <form style={{ marginTop: "20px" }}>
          {/* Step 1 */}
          {step === 1 && (
            <>
              <h4 className="mb-3">Personal Information</h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Full Name</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Home Address</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>City</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4 mb-3">
                  <label>Province</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4 mb-3">
                  <label>Postal Code</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4 mb-3">
                  <label>Phone</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Email</label>
                  <input type="email" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Country of Citizen?</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-12 mb-3">
                  <label>Country of Legal Residents?</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-12 mb-4">
                  <label>
                    Why are you interested in the Tacopros Franchise?
                  </label>
                  <textarea className="form-control" rows="3"></textarea>
                </div>
              </div>
            </>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <>
              <h4 className="mb-3">Education</h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>High School</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Did you graduate?</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="graduate"
                        className="form-check-input"
                      />
                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="graduate"
                        className="form-check-input"
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 mb-3">
                  <label>Diploma</label>
                  <input type="text" className="form-control" />
                </div>
              </div>
            </>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <>
              <h4 className="mb-3">Occupation</h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Occupation</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Position</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Name of Employer</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Phone</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-12 mb-3">
                  <label>Address</label>
                  <input type="text" className="form-control" />
                </div>
              </div>
            </>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <>
              <h4 className="mb-3">Financial Information</h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Total Liquid Assets</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Total Tangible Assets</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Total Liabilities</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Total Net Worth</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Total capital available</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Will you need financing?</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="financing"
                        className="form-check-input"
                      />
                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="financing"
                        className="form-check-input"
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 5 */}
          {step === 5 && (
            <>
              <h4 className="mb-3">General Information</h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Do you have experience in restaurant management?</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="experience"
                        className="form-check-input"
                      />
                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        name="experience"
                        className="form-check-input"
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <label>If "Yes", please describe</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Who will manage operations?</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Preferred City/Area</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-12 mb-3">
                  <label>Which of the following are you interested in?</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input type="checkbox" className="form-check-input" />
                      <label className="form-check-label">Single Location</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input type="checkbox" className="form-check-input" />
                      <label className="form-check-label">Multiple Location</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input type="checkbox" className="form-check-input" />
                      <label className="form-check-label">Area Development</label>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <label>Do you already have a site selected?</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input type="radio" name="site" className="form-check-input" />
                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input type="radio" name="site" className="form-check-input" />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <label>If "Yes", what's the address?</label>
                  <input type="text" className="form-control" />
                </div>
              </div>
            </>
          )}

          {/* Step 6 */}
          {step === 6 && (
            <>
              <h4 className="mb-3">Review & Submit</h4>
              <p className="text-muted">
                ✅ Please review your details before submitting the application.
              </p>
              <button type="submit" className="btn btn-success mt-3">
                Submit Application
              </button>
            </>
          )}

          {/* Navigation */}
          <div className="d-flex justify-content-between mt-4">
            {step > 1 ? (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={prevStep}
              >
                Previous
              </button>
            ) : (
              <div></div>
            )}
            {step < steps.length ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={nextStep}
              >
                Next
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </>
  );
}

export default FranchiseForm;
