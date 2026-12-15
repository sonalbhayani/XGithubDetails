
import { useState } from 'react';
import axios from 'axios';
import { IoLocationOutline } from "react-icons/io5";
import { BsBuildingFill } from "react-icons/bs";
import { RxGithubLogo } from "react-icons/rx";
import { PiGithubLogoDuotone } from "react-icons/pi";

function App() {
  const [userName, setUserName] = useState("");
  const [userDetails, setUserDetails] = useState({});
  const [error, setError] = useState("");
  const [loader, setLoader] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setUserDetails({});

    if (!userName.trim()) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoader(true);

    try {
      const url = `https://api.github.com/users/${userName.trim()}`;
      const result = await axios.get(url);

      setUserDetails(result.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("GitHub user not found.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="bg-gray-400 flex flex-col items-center justify-center w-full min-h-screen p-4">

      <div className="bg-white p-5 rounded-lg w-full max-w-2xl">

        <h1 className="text-2xl font-bold m-2">
          GitHub User Finder
        </h1>

        <p className="text-gray-500 m-2">
          Search a GitHub username to see profile details.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-3 m-3"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="username"
            id="username"
            placeholder="octocat"
            className="bg-black text-white rounded p-3 w-full"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded cursor-pointer"
            disabled={loader}
          >
            {loader ? "Loading..." : "Search"}
          </button>
        </form>

        {error && (
          <div className="bg-red-200 p-3 text-red-600 rounded">
            {error}
          </div>
        )}

        {Object.keys(userDetails).length === 0 && !error && (
          <div className="text-gray-500 m-2">
            No user yet. Try searching for 'octocat'
          </div>
        )}

        {Object.keys(userDetails).length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 mt-5">

            <img
              src={userDetails.avatar_url}
              alt="User avatar"
              className="w-24 h-24 rounded-full"
            />

            <div className="flex-1 min-w-0">

              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold text-2xl">
                  {userDetails.name || userDetails.login}
                </h2>

                <p className="text-gray-600">
                  @{userDetails.login}
                </p>
              </div>

              <p className="text-gray-500 mt-2">
                {userDetails.bio}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                <span className="bg-gray-200 p-3 rounded">
                  {userDetails.public_repos} Repos
                </span>

                <span className="bg-gray-200 p-3 rounded">
                  {userDetails.followers} Followers
                </span>

                <span className="bg-gray-200 p-3 rounded">
                  {userDetails.following} Following
                </span>
              </div>

              <div className="flex flex-col gap-3 mt-4">

                {userDetails.location && (
                  <div className="flex items-center gap-2">
                    <IoLocationOutline />
                    {userDetails.location}
                  </div>
                )}

                {userDetails.company && (
                  <div className="flex items-center gap-2">
                    <BsBuildingFill />
                    {userDetails.company}
                  </div>
                )}

                {userDetails.blog && (
                  <div className="flex items-center gap-2 min-w-0">
                    <RxGithubLogo />
                    <a
                      href={userDetails.blog.startsWith("http")
                        ? userDetails.blog
                        : `https://${userDetails.blog}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline break-all"
                    >
                      {userDetails.blog}
                    </a>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <PiGithubLogoDuotone />

                  <a
                    href={userDetails.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    View GitHub Profile
                  </a>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
