import { Data } from "./constants";

function Profile(props: any) {
  const { data, setData, errors } = props;

  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev: Data) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });
    console.log(e.target.name, e.target.value);
  };

  return (
    <div className="tab-content">
      <div className="form-field">
        <label htmlFor="name"> Name: </label>
        <input
          type="text"
          id="name"
          name="name"
          value={data.name}
          onChange={(e) => handleChange(e)}
        />
        {errors.name && <div className='error-field'> {errors.name}</div>}
      </div>
      <div className="form-field">
        <label htmlFor="age"> Age: </label>
        <input
          type="number"
          id="age"
          name="age"
          value={data.age}
          onChange={(e) => handleChange(e)}
        />
        {errors.age && <div className='error-field'> {errors.age}</div>}
      </div>
      <div className="form-field">
        <label htmlFor="email"> Email: </label>
        <input
          type="email"
          id="email"
          name="email"
          value={data.email}
          onChange={(e) => handleChange(e)}
        />
        {errors.email && <div className='error-field'> {errors.email}</div>}
      </div>
    </div>
  );
}

export default Profile;
