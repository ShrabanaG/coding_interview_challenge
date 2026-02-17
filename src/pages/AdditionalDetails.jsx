const AdditionalDetails = ({ content }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      {content.map((each) => {
        return (
          <div
            style={{
              padding: "10px",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
            key={each.id}
          >
            <span>{each.header}</span>
            {each.options && (
              <select
                onChange={each.onchange}
                name={each.name}
                value={each.value}
              >
                <option></option>
                {each.options.map((option) => {
                  return <option key={option}>{option}</option>;
                })}
              </select>
            )}
            {each.type && (
              <input
                type="checkbox"
                value={each.value}
                name={each.name}
                onClick={each.onchange}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AdditionalDetails;
