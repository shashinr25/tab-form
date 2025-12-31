import { Data } from "./constants";

function Interest(props: any) {
  const { data, setData } = props;
  const hobbies = ["Reading", "Travelling", "Coding"];
  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;

    setData((prev: Data) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, value] // add
        : prev.interests.filter((item) => item !== value), // remove
    }));
    console.log(e.target.name, e.target.value);
  };

  return (
    <div className="tab-content">
      {hobbies.map((hobby) => {
        return (
          <div className="form-field">
            <input
              type="checkbox"
              id={hobby}
              name={"interests"}
              value={hobby}
              checked={data.interests.includes(hobby)}
              onChange={(e) => handleChange(e)}
            />
            <label htmlFor={hobby}>{hobby}</label>
          </div>
        );
      })}
    </div>
  );
}

export default Interest;
