const BasicInfo = ({ content }) => {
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
          >
            <span>{each.header}</span>
            <span>
              <input
                type={each.type}
                value={each.value}
                name={each.name}
                placeholder={each.placeHolder}
                onChange={each.onchange}
              />
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default BasicInfo;
