import { Data } from "./constants";

function Settings(props: any) {
  const settings = ["Dark", "Light"];
  const { data, setData } = props;
  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev: Data) => {
      return {
        ...prev,
        settings: e.target.value,
      };
    });
    console.log(e.target.name, e.target.value);
  };
  return (
    <div className="tab-content">
      {settings.map((option) => {
        return (
          <div className="form-field">
            <input
              type="radio"
              id={option}
              name={"settings"}
              value={option}
              checked={data.settings === option}
              onChange={(e) => handleChange(e)}
            />
            <label htmlFor={option}>{option}</label>
          </div>
        );
      })}
    </div>
  );
}

export default Settings;
