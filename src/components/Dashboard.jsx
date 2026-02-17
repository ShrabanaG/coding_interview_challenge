import { useState, useEffect, useCallback } from "react";
import BasicInfo from "../pages/BasicInfo";
import AdditionalDetails from "../pages/AdditionalDetails";

const Dashboard = () => {
  const [steps, setSteps] = useState(0);
  const [userInput, setUserInput] = useState({
    email: "",
    userName: "",
  });

  const [additionalInfo, setAdditionalInfo] = useState({
    role: "",
    termsCondition: false,
  });
  const [finalValue, setFinalValue] = useState(null);

  const handleUserInputChange = (event) => {
    const { name, value } = event.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOptionsChange = (event) => {
    setAdditionalInfo((prev) => ({
      ...prev,
      role: event.target.value,
    }));
  };

  const handleCheckboxChange = (event) => {
    setAdditionalInfo((prev) => ({
      ...prev,
      termsCondition: event.target.checked,
    }));
  };

  const AdditionalContent = [
    {
      id: 0,
      name: "role",
      header: "Select Your Roles",
      value: additionalInfo.role,
      options: ["Developer", "Designer", "Manager"],
      onchange: handleOptionsChange,
    },
    {
      id: 1,
      type: "checkbox",
      name: "termsCondition",
      header: "Please Accept Terms & Conditions",
      value: additionalInfo.termsCondition,
      onchange: handleCheckboxChange,
    },
  ];
  const Content = [
    {
      id: 0,
      header: "Your Email",
      name: "email",
      placeHolder: "Please Enter Your Email...",
      type: "email",
      value: userInput.email,
      onchange: handleUserInputChange,
    },
    {
      id: 1,
      name: "userName",
      header: "Your Name",
      placeHolder: "Please Enter Your Name",
      type: "name",
      value: userInput.userName,
      onchange: handleUserInputChange,
    },
  ];

  const STEPEER_CONTENT = [
    {
      id: 0,
      header: "Step-1",
    },
    {
      id: 1,
      header: "Step-2",
    },
  ];

  const handleNextClick = () => {
    setSteps((prev) => prev + 1);
  };

  const handlePrevClick = () => {
    setSteps((prev) => prev - 1);
  };

  const handleSubmit = () => {
    setFinalValue((prev) => ({
      ...prev,
      name: userInput.userName,
      email: userInput.email,
      role: additionalInfo.role,
      termsCondition: additionalInfo.termsCondition,
    }));
  };

  const handleCleanUp = useCallback(() => {
    if (steps === 0) {
      setFinalValue(null);
    }
  }, [steps]);

  useEffect(() => {
    handleCleanUp();
  }, [handleCleanUp]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",

        flexDirection: "column",
        gap: "20px",
        border: "1px solid #F1E9E9",
      }}
    >
      <h1
        style={{
          color: "#BFC9D1",
        }}
      >
        Stepper Form
      </h1>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        {STEPEER_CONTENT.map((each) => {
          return (
            <>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",

                  gap: "10px",
                }}
                key={each.id}
              >
                <span
                  style={{
                    fontSize: "1rem",
                    fontWeight: "bold",
                    color: `${steps === each.id ? "red" : "black"}`,
                  }}
                >
                  {each.header}
                </span>
              </div>
            </>
          );
        })}
      </div>
      {steps === 0 && <BasicInfo content={Content} />}
      {steps === 1 && <AdditionalDetails content={AdditionalContent} />}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        {steps === 0 && (
          <button
            onClick={handleNextClick}
            disabled={!userInput.email || !userInput.userName}
          >
            Next
          </button>
        )}
        {STEPEER_CONTENT.length - 1 === steps && (
          <>
            <button onClick={handlePrevClick} disabled={steps === 0}>
              Prev
            </button>
            <button
              onClick={handleSubmit}
              disabled={!additionalInfo.role || !additionalInfo.termsCondition}
            >
              Submit
            </button>
          </>
        )}
      </div>
      {finalValue && (
        <div>
          <div>
            <span>Your Entered Name:</span>
            <span>{finalValue.name}</span>
          </div>
          <div>
            <span>Your Entered Email:</span>
            <span>{finalValue.email}</span>
          </div>
          <div>
            <span>Your Entered Role:</span>
            <span>{finalValue.role}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
