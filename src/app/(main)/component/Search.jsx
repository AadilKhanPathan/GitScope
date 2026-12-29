"use client";

import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import axios from "axios";
import ProfileCard from "./ProfileCard";
import Repositories from "./Repositories";

export default function Search() {
  const [username, setUsername] = useState("");
  const [userData, setUserdata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getUserDetails = async () => {
    if (!username.trim()) return;

    try {
      setLoading(true);
      setError("");
      setUserdata(null);

      const profile = await axios.get(
        `https://api.github.com/users/${username}`,
      );
      // const profile = await axios.get(
      //   `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      // );

      setUserdata(profile.data);
      console.log(profile.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className=" z-50 flex items-center justify-center">
        <div className="relative flex items-center justify-center bg-background">
          <Input
            type="text"
            className={
              "rounded sm:w-2xl px-4 py-5 bg-black border-2 text-xl light: text-white"
            }
            placeholder="Enter Github Username"
            name=""
            id=""
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
          <SearchIcon
            className="absolute right-2 text-background dark:text-white cursor-pointer"
            onClick={getUserDetails}
          />
        </div>
        {loading && <p>Fetching GitHub profile...</p>}

        {error && <p className="text-red-500">{error}</p>}
      </div>
      {userData && (
        <div className="flex flex-col gap-4 text-foreground font-poppins">
          <ProfileCard userData={userData} />
          <Repositories username={username} />
        </div>
      )}
    </div>
  );
}
