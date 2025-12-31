import Profile from "./Profile";
import Interests from "./Interests";
import Settings from "./Settings";
import { useState } from "react";
import { Data } from "./constants";

function TabForm() {
  const [activeTab, setActiveTab] = useState(0);

  const [data, setData] = useState<Data>({
    name: "",
    age: null,
    email: "",
    interests: [],
    settings: "",
  });

  const [errors, setErrors] = useState({});

  const tabs = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        const err: any = {};
        if (!data.name || data.name.length < 2) {
          err.name = "Name is not valid";
        }
        if (!data.age || data.age < 18) {
          err.age = "Age is not valid";
        }
        if (!data.email || data.email.length < 2) {
          err.email = "Email is not valid";
        }

        setErrors(err);
        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      name: "Interests",
      component: Interests,
      validate: () => {
        const err: any = {};
        if (data.interests.length < 1) {
          err.interests = "Select atleast 1 interest";
        }
        setErrors(err);
        return err.interests ? false : true;
      },
    },
    {
      name: "Settings",
      component: Settings,
      validate: () => {
        const err: any = {};
        if (data.settings === "") {
          err.settings = "Select atleast 1 Setting";
        }
        setErrors(err);

        return err.settings ? false : true;
      },
    },
  ];

  const ActiveComponent = tabs[activeTab].component;
  console.log("Data", data);

  const handleNext = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setActiveTab((prev) => prev - 1);
  };

  return (
    <div>
      <div className="heading-container">
        {tabs.map((tab, index) => {
          return (
            <div
              key={index}
              className="heading"
              onClick={() => setActiveTab(index)}
            >
              {tab.name}
            </div>
          );
        })}
      </div>
      <div className="tab-body">
        <ActiveComponent setData={setData} data={data} errors={errors} />
      </div>
      <div className="tab-action">
        {activeTab !== 0 && (
          <button id="prev-tab" onClick={() => handlePrev()}>
            Prev
          </button>
        )}
        {activeTab === 2 ? (
          <button id="submit">Submit</button>
        ) : (
          <button id="next-tab" onClick={() => handleNext()}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default TabForm;
