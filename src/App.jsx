import React from "react";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    // <div>
    //   {isLogin ? (
    //     <Login setIsLogin={setIsLogin} />
    //   ) : (
    //     <SignUp setIsLogin={setIsLogin} />
    //   )}
    // </div>

    <div>
      <Profile />
    </div>
  );
}

function Login({ setIsLogin }) {
  return (
    <section className="flex">
      <section className="form-container">
        <div className="right">
          <h4 className="text-xl font-bold">Welcome Back!</h4>
          <p>To keep connected with us please login with your personal info </p>
          <form action="" className="login-form">
            <input
              type="email"
              placeholder="Email"
              className="form-control border border-gray-300"
            />
            <input
              type="password"
              placeholder="Password"
              className="form-control border border-gray-300"
            />
          </form>
          <button className="btn">SIGN IN</button>
        </div>
        <div className="left">
          <div>
            <h1 className="text-xl font-bold">Creat Account</h1>
            <p>Use your email for registration</p>
          </div>

          <button className="btn" onClick={() => setIsLogin(false)}>
            SIGN UP
          </button>
        </div>
      </section>
    </section>
  );
}

function SignUp({ setIsLogin }) {
  return (
    <section className="flex">
      <section className="form-container">
        <div className="left">
          <h4 className="text-xl font-bold">Welcome Back!</h4>
          <p>To keep connected with us please login with your personal info </p>
          <button className="btn" onClick={() => setIsLogin(true)}>
            SIGN IN
          </button>
        </div>
        <div className="right">
          <div>
            <h1 className="text-xl font-bold">Creat Account</h1>
            <p>Use your email for registration</p>
          </div>
          <form action="" className="login-form">
            <input
              type="text"
              placeholder="Name"
              className="form-control border border-gray-300"
            />
            <input
              type="email"
              placeholder="Email"
              className="form-control border border-gray-300"
            />
            <input
              type="password"
              placeholder="Password"
              className="form-control border border-gray-300"
            />
          </form>
          <button className="btn">SIGN UP</button>
        </div>
      </section>
    </section>
  );
}

function Profile() {
  const [isEdit, setIsEdit] = useState(false);

  const [profile, setProfile] = useState({
    name: "Bhone Pyae Ko",
    email: "bhonepyaeko@email.com",
    gender: "Male",
    nationality: "Myanmar",
    password: "password123",
  });

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <>
      <section className="profile-container">
        <section className="w-150 h-150  bg-white rounded-xl shadow-lg pf-container">
          <section className="pf-top-section">
            <div className="img">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7VxDe4wzr6eLzRrpRXsqUl1pgSst3Q1XytA&s"
                alt=""
                className="pf-img"
              />

              <div>
                <h2 value={profile.name} onChange={handleChange}>
                  {profile.name}
                </h2>
                <p value={profile.email} onChange={handleChange}>
                  {profile.email}
                </p>
              </div>
            </div>
            <div>
              <button
                className="w-20 h-10 rounded-xl bg-sky-500 hover:bg-sky-700"
                onClick={() => setIsEdit(true)}
              >
                Edit
              </button>
            </div>
          </section>
          <section className="pf-bottom-section">
            <div className="pf">
              <label htmlFor="">Name</label>
              {isEdit ? (
                <input
                  name="name"
                  type="text"
                  value={profile.name}
                  onChange={handleChange}
                  className="border-2 border-solid border-sky-500 rounded-lg"
                />
              ) : (
                <p>{profile.name}</p>
              )}
            </div>

            <div className="pf">
              <label htmlFor="">Email</label>
              {isEdit ? (
                <input
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleChange}
                  className="border-2 border-solid border-sky-500 rounded-lg"
                />
              ) : (
                <p>{profile.email}</p>
              )}
            </div>

            <div className="pf">
              <label htmlFor="">Gender</label>
              {isEdit ? (
                <input
                  name="gender"
                  type="text"
                  value={profile.gender}
                  onChange={handleChange}
                  className="border-2 border-solid border-sky-500 rounded-lg"
                />
              ) : (
                <p>{profile.gender}</p>
              )}
            </div>

            <div className="pf">
              <label htmlFor="">Nationality</label>
              {isEdit ? (
                <input
                  name="nationality"
                  type="text"
                  value={profile.nationality}
                  onChange={handleChange}
                  className="border-2 border-solid border-sky-500 rounded-lg"
                />
              ) : (
                <p>{profile.nationality}</p>
              )}
            </div>

            <div className="pf">
              <label htmlFor="">Password</label>
              {isEdit ? (
                <input
                  name="password"
                  type="password"
                  value={profile.password}
                  onChange={handleChange}
                  className="border-2 border-solid border-sky-500 rounded-lg"
                />
              ) : (
                <p>{profile.password}</p>
              )}
            </div>

            <div className="pf-btns">
              <button
                className="w-20 h-10 rounded-xl bg-sky-500 hover:bg-sky-700"
                onClick={() => setIsEdit(false)}
              >
                Save
              </button>
              <button
                className="w-20 h-10 rounded-xl bg-sky-500 hover:bg-sky-700"
                onClick={() => setIsEdit(false)}
              >
                Cancel
              </button>
            </div>
          </section>
        </section>
      </section>
    </>
  );
}

export default App;
